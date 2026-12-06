import { shadowHash } from '../../core/workflow/shadow-json.mjs';
import { assertPostMergeCheckoutOutput, postMergeCheckoutOperation } from '../../core/workflow/standard-pr-post-merge-checkout.mjs';
const fail = code => { throw Object.assign(Error(code), {code, effect_status: 'no_effect'}); };

export function createStandardSessionPrPostMergeCheckout({ postMerge, reviewPort, readCurrent }) {
  const port = reviewPort?.postMergeCheckout;
  function source(instance, input) { return postMerge.readMergeSource(instance, input); }
  function assertGit(git, merge, id) {
    const pull = merge.provider.pull_request, plan = git?.plan;
    if (!plan || git.can_apply !== true || git.plan_sha256 !== shadowHash(plan) || plan.operation_id !== id
      || plan.source_branch !== pull.base_ref || plan.session_branch !== pull.head_ref || plan.session_head !== pull.head_oid)
      fail('STANDARD_PR_POST_MERGE_CHECKOUT_PLAN_CHANGED');
  }
  function checked(instance, input, prepared, id) {
    const {merge, receiptSha} = source(instance, input), plan = prepared?.plan;
    if (!plan || prepared.can_apply !== true || prepared.plan_sha256 !== shadowHash(plan)
      || plan.merge_operation_id !== input.merge_operation_id || plan.merge_receipt_sha256 !== receiptSha)
      fail('STANDARD_PR_POST_MERGE_CHECKOUT_SOURCE_CHANGED');
    assertGit(plan.git, merge, id); return plan;
  }
  function output(plan, value, confirmation) {
    const before = plan.git.plan.observed;
    if (value?.plan_sha256 !== plan.git.plan_sha256 || value.previous_ref !== before.current_ref || value.previous_head !== before.head
      || value.source_ref !== before.target_ref || value.head !== before.target_head
      || value.session_ref !== before.source_ref || value.session_head !== before.source_head)
      throw Object.assign(Error('STANDARD_PR_POST_MERGE_CHECKOUT_POSTIMAGE_CHANGED'), {code: 'STANDARD_PR_POST_MERGE_CHECKOUT_POSTIMAGE_CHANGED', effect_status: 'unknown'});
    const checkout = {...value, merge_receipt_sha256: plan.merge_receipt_sha256, confirmation}; delete checkout.changed;
    return assertPostMergeCheckoutOutput({contract_version: 'standard-pr-post-merge-checkout-output.v1', operation_ref: postMergeCheckoutOperation,
      outcome: 'completed', effect_status: confirmation === 'executed' ? 'confirmed' : 'no_effect', facts: {}, observations: {checkout},
      evidence_refs: [{ref: 'git:HEAD', sha256: shadowHash(checkout)}]});
  }
  return Object.freeze({
    async prepare(instance, input, id) {
      const {merge, receiptSha} = source(instance, input);
      if (!['prepare', 'apply', 'recover'].every(name => typeof port?.[name] === 'function')) fail('STANDARD_PR_POST_MERGE_CHECKOUT_HOST_REQUIRED');
      const pull = merge.provider.pull_request;
      const git = await port.prepare({providerRepository: merge.provider.repository, sourceBranch: pull.base_ref,
        sessionBranch: pull.head_ref, sessionHead: pull.head_oid, operationId: id});
      assertGit(git, merge, id);
      if (readCurrent(instance.instance_id).instance_sha256 !== instance.instance_sha256) fail('STANDARD_PR_POST_MERGE_CHECKOUT_CONTEXT_CHANGED');
      const plan = {merge_operation_id: input.merge_operation_id, merge_receipt_sha256: receiptSha, git};
      return {can_apply: true, plan, plan_sha256: shadowHash(plan)};
    },
    async apply(instance, input, prepared, {operationId, signal, assertAuthorized}) {
      const plan = checked(instance, input, prepared, operationId);
      const value = await port.apply(plan.git, {write: true, expectPlan: plan.git.plan_sha256, signal, assertAuthorized});
      return output(plan, value, value.changed ? 'executed' : 'already_source');
    },
    async recover(instance, input, prepared, {operationId, signal}) {
      try {
        const plan = checked(instance, input, prepared, operationId);
        const value = await port.recover(plan.git, {expectPlan: plan.git.plan_sha256, signal});
        return output(plan, value, plan.git.plan.observed.current_ref === plan.git.plan.observed.target_ref ? 'already_source' : 'observed');
      } catch { return {reason_code: 'STANDARD_PR_POST_MERGE_CHECKOUT_WITNESS_UNAVAILABLE'}; }
    },
  });
}
