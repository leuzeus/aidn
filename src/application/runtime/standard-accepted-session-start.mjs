import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';

const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_SESSION_CLOSE_START_REQUIRED'), { code: 'STANDARD_SESSION_CLOSE_START_REQUIRED' }); };

// The caller supplies authenticated configuration/instance history, never a
// model-selected record or run ID. Physical run/event freshness stays in the
// ordinary close hook, immediately before its separately authorized effect.
export function readAcceptedSessionStart({ instance, configuration, sessionId, readRecord, signer }) {
  const starts = instance.events.filter(event => event.kind === 'operation_intent' && event.intent.binding_ref === 'session_start_finalize');
  require(starts.length === 1 && instance.initial_parameters?.session?.session_id === sessionId);
  const record = readRecord(starts[0].intent.operation_id), result = record?.results?.at(-1);
  require(record); signer.verify(record); signer.verify(record.preview);
  require(record.phase === 'receipted' && record.results.length === 1 && H(record.intent) === H(starts[0].intent)
    && record.intent.instance_id === instance.instance_id && record.intent.scope_id === instance.scope_id
    && record.intent.model_sha256 === instance.model_sha256 && record.preview.snapshot.native.configuration_sha256 === H(configuration)
    && record.preview.input.session_id === sessionId && result.receipt.outcome === 'completed'
    && result.receipt.effect_status === 'confirmed' && result.output.outcome === 'completed' && result.output.effect_status === 'confirmed'
    && result.output.operation_ref === 'session_start_finalize' && result.output.facts.session_started === true
    && result.receipt.operation_id === record.operation_id && result.receipt.intent_sha256 === H(record.intent)
    && result.receipt.output_sha256 === H(result.output)
    && instance.events.filter(event => event.kind === 'operation_result' && H(event.receipt) === H(result.receipt)).length === 1);
  return { record, output: result.output };
}
