import { inspectAgenticProcess } from './agentic-process.mjs';
import { shadowHash as H } from './shadow-json.mjs';

const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_RETAINED_SESSION_CHECKPOINT_BOUNDARY_CHANGED'), { code: 'STANDARD_RETAINED_SESSION_CHECKPOINT_BOUNDARY_CHANGED' }); };

// Relationship checks on signed history. Source authentication and canonical,
// Native and physical-hook observations belong to the fixed host reader.
export function assertAcceptedSessionCheckpointBoundary(entry, instance, records) {
  require(entry.version === 2 && entry.boundary === 'accepted_validation_session_checkpoint'
    && instance.instance_sha256 === entry.original_instance_sha256
    && instance.initial_parameters?.entry_point?.kind === 'retained_validation'
    && instance.initial_parameters.entry_point.recovery_operation_id === entry.recovery_operation_id);
  require(records.length >= 4 && records.length === instance.events.filter(event => event.kind === 'operation_intent').length
    && new Set(records.map(row => row.operation_id)).size === records.length && records[0].intent.binding_ref === 'workflow_entry_select'
    && records.at(-2).operation_id === entry.record_operation_id && records.at(-2).intent.binding_ref === 'session_close_record'
    && records.at(-1).operation_id === entry.checkpoint_operation_id && records.at(-1).intent.binding_ref === 'session_close_checkpoint'
    && ['session_close_record', 'session_close_checkpoint', 'session_closure_decision'].every(binding => records.filter(row => row.intent.binding_ref === binding).length === 1)
    && !records.some(row => row.intent.binding_ref === 'session_close_finalize'));
  for (const row of records) {
    const result = row.results?.[0];
    require(row.phase === 'receipted' && row.results.length === 1 && row.intent.instance_id === instance.instance_id
      && row.intent.scope_id === instance.scope_id && row.intent.model_sha256 === instance.model_sha256
      && result.receipt.outcome === 'completed' && result.output.outcome === 'completed'
      && ['no_effect', 'confirmed'].includes(result.output.effect_status) && result.receipt.effect_status === result.output.effect_status
      && result.receipt.operation_id === row.operation_id && result.receipt.intent_sha256 === H(row.intent)
      && result.receipt.output_sha256 === H(result.output)
      && instance.events.filter(event => event.kind === 'operation_intent' && H(event.intent) === H(row.intent)).length === 1
      && instance.events.filter(event => event.kind === 'operation_result' && H(event.receipt) === H(result.receipt)).length === 1);
  }
  const cursor = inspectAgenticProcess(instance), frame = cursor.occurrences.find(row => row.occurrence_id === cursor.ready[0]);
  require(cursor.status === 'RUNNING' && cursor.ready.length === 1 && !cursor.waiting.length
    && frame?.node_id === 'session_close_finalize' && !frame.operation);
  return { record: records.at(-2), checkpoint: records.at(-1) };
}
