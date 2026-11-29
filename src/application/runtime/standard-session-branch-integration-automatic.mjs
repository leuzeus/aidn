import { createLocalWorkflowBranchIntegration } from '../../adapters/runtime/local-workflow-branch-integration.mjs';
import { createStandardWorkflowArtifacts } from './standard-workflow-artifacts.mjs';
import { assertSessionBranchIntegrationReview } from '../../core/workflow/standard-session-branch-integration-decision.mjs';
import { shadowHash as H, checkShadowJson } from '../../core/workflow/shadow-json.mjs';
import { validateJsonSchema } from '../../core/contracts/json-schema-validator.mjs';
import inputSchema from '../../core/contracts/workflow-definition/standard-session-branch-integrate-input.v3.schema.json' with { type: 'json' };
import planSchema from '../../core/contracts/workflow-definition/standard-session-branch-integrate-plan.v2.schema.json' with { type: 'json' };
import outputSchema from '../../core/contracts/workflow-definition/standard-session-branch-integrate-output.v2.schema.json' with { type: 'json' };
const fail = code => { throw Object.assign(Error(code), { code }); };
const valid = (v, schema) => !checkShadowJson(v) && !validateJsonSchema(v, schema, '$', { contractKind: 'workflow-definition' }).length;

// The fixed host reads an authenticated accepted session close and its delivery
// chain. This is a routine delivery effect, never a synthesized Human decision.
export function createAutomaticSessionBranchIntegration({ targetRoot, readSource, readCurrent, now = Date.now }) {
  if (![readSource, readCurrent].every(f => typeof f === 'function')) fail('STANDARD_SESSION_INTEGRATION_AUTHORITY_REQUIRED');
  const artifacts = createStandardWorkflowArtifacts({ targetRoot }), port = () => createLocalWorkflowBranchIntegration({ targetRoot: artifacts.root });
  async function source(instance, input) {
    if (!valid(input, inputSchema)) fail('STANDARD_SESSION_INTEGRATION_INPUT_INVALID');
    const value = await readSource(instance, input), a = value?.authorization, c = value?.canonical;
    if (checkShadowJson(value) || a?.kind !== 'accepted-session-closure' || !/^op_[a-f0-9]{40}$/.test(a.source_operation_id ?? '')
      || !/^[a-f0-9]{64}$/.test(a.source_sha256 ?? '') || !/^[a-f0-9]{64}$/.test(a.material_sha256 ?? '')
      || c?.delivery_operation_id !== input.delivery_operation_id || c.closure_operation_id !== input.closure_operation_id)
      fail('STANDARD_SESSION_INTEGRATION_CLOSURE_AUTHORIZATION_REQUIRED');
    return value;
  }
  async function prepare(instance, input, operationId, at, acquired = false) {
    if (!/^op_[a-f0-9]{40}$/.test(operationId ?? '')) fail('STANDARD_SESSION_INTEGRATION_INPUT_INVALID');
    if (!acquired && artifacts.ownerPending()) return { can_apply: false, reason_code: 'STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED' };
    const value = await source(instance, input), review = assertSessionBranchIntegrationReview({ ...value.canonical, git: port().inspect(value.canonical) });
    const plan = { contract_version: 'standard-session-branch-integrate-plan.v2', operation_ref: 'session_branch_integrate', input,
      operation_id: operationId, prepared_at_ms: at, source_sha256: H(value), authorization: { ...value.authorization, scope_sha256: H(review) }, review };
    if (!valid(plan, planSchema)) fail('STANDARD_SESSION_INTEGRATION_PLAN_INVALID');
    return { can_apply: true, plan, plan_sha256: H(plan) };
  }
  function emit(outcome, effect_status, observations, facts = {}, evidence_refs = []) {
    const out = { contract_version: 'standard-session-branch-integrate-output.v2', operation_ref: 'session_branch_integrate', outcome, effect_status, observations, facts, evidence_refs };
    if (!valid(out, outputSchema)) fail('STANDARD_SESSION_INTEGRATION_OUTPUT_INVALID');return out;
  }
  return Object.freeze({ prepare: (instance, input, id) => prepare(instance, input, id, now()),
    async apply(instance, prepared, { write = false, expectPlan, assertAuthorized } = {}) {
      const plan = prepared?.plan;
      if (!valid(plan, planSchema) || !prepared.can_apply || write !== true || prepared.plan_sha256 !== expectPlan || H(plan) !== expectPlan || typeof assertAuthorized !== 'function')
        throw Object.assign(Error('STANDARD_SESSION_INTEGRATION_EXPLICIT_EFFECT_REQUIRED'), { code: 'STANDARD_SESSION_INTEGRATION_EXPLICIT_EFFECT_REQUIRED', effect_status: 'no_effect' });
      return artifacts.withLocalEffectOwner(expectPlan, async () => {
        try {
          await assertAuthorized();const fresh = await prepare(instance, plan.input, plan.operation_id, plan.prepared_at_ms, true);
          if (!fresh.can_apply || fresh.plan_sha256 !== expectPlan || readCurrent(instance.instance_id).instance_sha256 !== instance.instance_sha256)
            fail('STANDARD_SESSION_INTEGRATION_PREVIEW_CHANGED');
        } catch (cause) { cause.effect_status = 'no_effect';throw cause; }
        let attempted = false, result = null;
        try {
          const git = port(), gitPlan = { operation_id: plan.operation_id, plan_sha256: expectPlan, observed: plan.review.git };
          attempted = true;result = await git.integrate(gitPlan, { write: true, assertAuthorized });
          if (git.inspectIntegration(gitPlan).status !== 'confirmed' || H(await source(instance, plan.input)) !== plan.source_sha256
            || readCurrent(instance.instance_id).instance_sha256 !== instance.instance_sha256) fail('STANDARD_SESSION_INTEGRATION_UNCONFIRMED');
          await assertAuthorized();
          return emit('completed', 'confirmed', { authorization: plan.authorization, git: result }, { session_branch_integrated: true },
            [{ ref: 'git:session-integration/' + plan.operation_id, sha256: H(result) }]);
        } catch (cause) {
          const noEffect = result?.effect_status !== 'confirmed' && (!attempted || cause.effect_status === 'no_effect');
          return emit(noEffect ? 'blocked' : 'reconciliation_required', noEffect ? 'no_effect' : 'unknown', { reason_code: cause.code ?? 'STANDARD_SESSION_INTEGRATION_UNCONFIRMED' });
        }
      });
    } });
}
