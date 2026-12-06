import entrySchema from '../contracts/workflow-definition/standard-retained-merge-consent-entry.v1.schema.json' with { type: 'json' };
import proofSchema from '../contracts/workflow-definition/standard-retained-merge-consent-proof.v1.schema.json' with { type: 'json' };
import continuationSchema from '../contracts/workflow-definition/standard-retained-merge-consent-continuation.v1.schema.json' with { type: 'json' };
import { validateJsonSchema } from '../contracts/json-schema-validator.mjs';
import { checkShadowJson, shadowHash as H } from './shadow-json.mjs';
import { inspectAgenticProcess } from './agentic-process.mjs';
import { processFrameNode } from './process-call-model.mjs';
import { mergeConsentQuestion, assertMergeConsentOutput } from './standard-pr-merge-consent.mjs';

const require = (ok, code = 'STANDARD_RETAINED_MERGE_CONSENT_BOUNDARY_CHANGED') => {
  if (!ok) throw Object.assign(Error(code), { code, effect_status: 'no_effect' });
};
const valid = (value, schema) => {
  require(!checkShadowJson(value) && !validateJsonSchema(value, schema, '$', { contractKind: 'workflow-definition' }).length,
    'STANDARD_RETAINED_MERGE_CONSENT_CONTRACT_INVALID'); return value;
};
export const assertRetainedMergeConsentEntry = value => valid(value, entrySchema);
export const assertRetainedMergeConsentProof = value => valid(value, proofSchema);
export const assertRetainedMergeConsentContinuation = value => valid(value, continuationSchema);

export function assertRetainedMergeConsentDeliveryContext(metadata) {
  require(metadata.mode === 'COMMITTING' && metadata.close_gate_satisfied === true && metadata.pr_status === 'open'
    && ['not_needed', 'required'].includes(metadata.post_merge_sync_status),
    'STANDARD_RETAINED_MERGE_CONSENT_SOURCE_CHANGED');
}

// Structural boundary only. The fixed reader authenticates journals, the
// captured Human source, closed Native prefixes and current project/provider.
export function assertAcceptedOrdinaryMergeConsentBoundary({ instance, records, entry }) {
  assertRetainedMergeConsentEntry(entry);
  require(instance.instance_sha256 === entry.original_instance_sha256
    && instance.initial_parameters?.entry_point === 'session');
  const intents = instance.events.filter(row => row.kind === 'operation_intent');
  require(records.length > 0 && records.length <= 512 && records.length === intents.length);
  for (const [i, record] of records.entries()) {
    require(record.phase === 'receipted' && record.results.length === 1
      && H(record.intent) === H(intents[i].intent) && record.intent.instance_id === instance.instance_id
      && record.intent.scope_id === instance.scope_id && record.intent.model_sha256 === instance.model_sha256
      && !['session_pr_merge_execute', 'session_pr_redelivery_push', 'session_pr_review_reply_publish',
        'session_pr_review_thread_resolve', 'session_pr_review_resolution_exception'].includes(record.intent.binding_ref));
    const result = record.results[0];
    require(result.receipt.output_sha256 === H(result.output) && result.receipt.outcome === 'completed'
      && result.output.outcome === 'completed' && ['confirmed', 'no_effect'].includes(result.output.effect_status)
      && result.receipt.effect_status === result.output.effect_status
      && instance.events.findIndex(row => row.kind === 'operation_result' && H(row.receipt) === H(result.receipt))
        > instance.events.indexOf(intents[i]));
  }
  const consent = records.at(-1);
  require(consent.operation_id === entry.consent_operation_id && consent.intent.binding_ref === 'session_pr_merge_consent');
  const question = mergeConsentQuestion(consent), output = assertMergeConsentOutput(consent.results[0].output);
  require(question.contract_version === 'standard-pr-merge-consent-question.v2'
    && output.observations.choice === 'approve_merge' && question.qualification.resolution_expires_at_ms === null
    && output.observations.question_sha256 === H(question) && output.observations.subject_sha256 === H(question.subject));
  const ready = inspectAgenticProcess(instance).occurrences.filter(row => row.status === 'READY');
  require(ready.length === 1 && processFrameNode(instance.model, ready[0])?.binding_ref === 'session_pr_merge_execute');
  return { consent, question };
}

export function retainedMergeConsentContinuation(proof) {
  assertRetainedMergeConsentProof(proof);
  return assertRetainedMergeConsentContinuation({ source_instance_id: proof.original_instance_id,
    source_instance_sha256: proof.original_instance_sha256, session_id: proof.session_id,
    update_operation_id: proof.update_operation_id, triage_operation_id: proof.triage_operation_id,
    checks_operation_id: proof.checks_operation_id, consent_operation_id: proof.consent_operation_id,
    opening_operation_id: proof.opening_operation_id, proof_sha256: H(proof) });
}
