import schema from '../contracts/workflow-definition/standard-pr-post-merge-checkout-output.v1.schema.json' with { type: 'json' };
import { validateJsonSchema } from '../contracts/json-schema-validator.mjs';
import { checkShadowJson, shadowHash } from './shadow-json.mjs';
export const postMergeCheckoutOperation = 'session_pr_post_merge_checkout';
export function assertPostMergeCheckoutOutput(value) {
  const fail = () => { throw Object.assign(Error('STANDARD_OPERATION_OUTPUT_INVALID'), {code: 'STANDARD_OPERATION_OUTPUT_INVALID'}); };
  if (checkShadowJson(value) || validateJsonSchema(value, schema, '$', {contractKind: 'workflow-definition'}).length) fail();
  const {outcome, effect_status, observations: {checkout}, evidence_refs: evidence} = value;
  if (outcome !== 'completed') {
    if (checkout || evidence.length || effect_status !== (outcome === 'blocked' ? 'no_effect' : 'unknown')) fail();
    return value;
  }
  if (!checkout || checkout.source_ref === checkout.session_ref
    || effect_status !== (checkout.confirmation === 'executed' ? 'confirmed' : 'no_effect')
    || (checkout.confirmation === 'already_source'
      ? checkout.previous_ref !== checkout.source_ref || checkout.previous_head !== checkout.head
      : checkout.previous_ref !== checkout.session_ref || checkout.previous_head !== checkout.session_head)
    || evidence.length !== 1 || evidence[0].ref !== 'git:HEAD' || evidence[0].sha256 !== shadowHash(checkout)) fail();
  return value;
}
