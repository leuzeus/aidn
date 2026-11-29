import { inspectAgenticProcess } from './agentic-process.mjs';
import { processFrameNode } from './process-call-model.mjs';
import { shadowHash as H } from './shadow-json.mjs';
const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_RETAINED_SESSION_PR_OPEN_BOUNDARY_CHANGED'), { code: 'STANDARD_RETAINED_SESSION_PR_OPEN_BOUNDARY_CHANGED' }); };
export function automaticIntegrationOrigin({ integration, finalizer, delivery, closed }) {
  const plan = integration?.record?.preview?.prepared?.plan, output = integration?.output, review = plan?.review;
  require(review && output?.facts && output?.observations && finalizer?.record?.preview?.prepared?.plan && finalizer?.output?.facts
    && delivery?.record && closed?.record);
  const { scope_sha256, ...authorization } = plan.authorization ?? {}, { git, ...canonical } = review;
  require(plan.contract_version === 'standard-session-branch-integrate-plan.v2' && authorization.kind === 'accepted-session-closure'
    && output.contract_version === 'standard-session-branch-integrate-output.v2' && output.effect_status === 'confirmed'
    && output.facts.session_branch_integrated === true && !Object.hasOwn(output.observations, 'decision_operation_id')
    && H(output.observations.authorization) === H(plan.authorization) && scope_sha256 === H(review)
    && authorization.source_operation_id === finalizer.record.operation_id && authorization.source_sha256 === H(finalizer.output)
    && authorization.material_sha256 === H({ canonical, closure: finalizer.output, delivery: delivery.output })
    && plan.source_sha256 === H({ canonical, authorization })
    && finalizer.output.effect_status === 'confirmed' && finalizer.output.facts.session_close_completed === true
    && finalizer.record.preview.prepared.plan.mode === 'COMMITTING'
    && finalizer.record.preview.prepared.plan.session_id === review.session_id
    && finalizer.record.preview.prepared.plan.branch === review.source_branch
    && delivery.record.operation_id === review.delivery_operation_id && H(delivery.output) === review.delivery_output_sha256
    && closed.record.operation_id === review.closure_operation_id && H(closed.output) === review.closure_output_sha256);
  return H({ authorization: plan.authorization, source_sha256: plan.source_sha256, integration_output_sha256: H(output) });
}
// The authenticated source and live postconditions are fixed-host duties.
// This boundary accepts no Human answer and replays no completed effect.
export function assertAutomaticSessionPrOpenBoundary({ instance, records, entry }) {
  const names = ['workflow_entry_select', 'session_delivery_checkpoint', 'cycle_close_completed_select', 'session_branch_integrate', 'session_pr_admit', 'session_push', 'session_pr_open'];
  require(entry.version === 2 && entry.boundary === 'pr_open_after_automatic_delivery'
    && instance.instance_sha256 === entry.original_instance_sha256
    && instance.initial_parameters?.entry_point?.kind === 'retained_session_delivery' && instance.initial_parameters.entry_point.version === 3
    && H(records.map(r => r.intent.binding_ref)) === H(names) && records.at(-1).operation_id === entry.open_operation_id);
  const intents = instance.events.filter(e => e.kind === 'operation_intent');require(intents.length === records.length);
  for (const [index, record] of records.entries()) {
    const result = record.results[0];
    require(result?.receipt && result.output);
    require(H(record.intent) === H(intents[index].intent) && record.intent.instance_id === instance.instance_id
      && record.intent.scope_id === instance.scope_id && record.intent.model_sha256 === instance.model_sha256
      && record.phase === 'receipted' && record.results.length === 1 && result.receipt.outcome === 'completed' && result.output.outcome === 'completed'
      && result.receipt.effect_status === result.output.effect_status && result.receipt.intent_sha256 === H(record.intent)
      && result.receipt.output_sha256 === H(result.output)
      && ([0, 2, 4].includes(index) ? result.output.effect_status === 'no_effect'
        : index === 3 ? result.output.effect_status === 'confirmed' : ['confirmed', 'no_effect'].includes(result.output.effect_status))
      && instance.events.filter(e => e.kind === 'operation_result' && H(e.receipt) === H(result.receipt)).length === 1);
  }
  require(instance.events.every(e => ['operation_intent', 'operation_result', 'call_enter', 'call_return'].includes(e.kind)));
  const cursor = inspectAgenticProcess(instance), ready = cursor.occurrences.filter(f => f.status === 'READY');
  require(cursor.status === 'RUNNING' && ready.length === 1 && cursor.ready.length === 1
    && processFrameNode(instance.model, ready[0])?.binding_ref === 'session_pr_record'
    && cursor.occurrences.every(f => f.status !== 'WAITING'));
  return records.at(-1);
}
