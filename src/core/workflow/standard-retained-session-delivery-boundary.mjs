import { inspectAgenticProcess } from './agentic-process.mjs';
import { processFrameNode } from './process-call-model.mjs';
import { shadowHash as H } from './shadow-json.mjs';
import { assertRetainedSessionDeliveryEntry } from './standard-retained-session-delivery.mjs';

const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_RETAINED_SESSION_DELIVERY_BOUNDARY_CHANGED'),
  { code: 'STANDARD_RETAINED_SESSION_DELIVERY_BOUNDARY_CHANGED' }); };
const operations = ['workflow_entry_select', 'session_close_record', 'session_close_checkpoint', 'session_close_finalize',
  'session_delivery_checkpoint', 'cycle_close_completed_select'];
// Relationships only: the host separately authenticates every record with the
// originating configuration and rechecks the canonical and physical postimages.
export function assertCompletedSessionDeliveryBoundary(entry, instance, records) {
  assertRetainedSessionDeliveryEntry(entry);
  require(entry.version === 2 && instance.instance_sha256 === entry.original_instance_sha256
    && instance.initial_parameters?.entry_point?.kind === 'retained_session_closure'
    && instance.initial_parameters.entry_point.version === 2
    && H(records.map(r => r.intent.binding_ref)) === H(operations)
    && records[3].operation_id === entry.finalization_operation_id);
  const intents = instance.events.filter(e => e.kind === 'operation_intent');
  require(intents.length === records.length);
  for (const [i, record] of records.entries()) {
    const result = record.results[0];
    require(record.phase === 'receipted' && record.results.length === 1 && result.receipt.outcome === 'completed'
      && result.output.outcome === 'completed' && result.receipt.output_sha256 === H(result.output)
      && result.receipt.effect_status === result.output.effect_status
      && (i === 0 || i === 5 ? result.output.effect_status === 'no_effect'
        : i === 4 ? ['confirmed', 'no_effect'].includes(result.output.effect_status) : result.output.effect_status === 'confirmed')
      && H(record.intent) === H(intents[i].intent) && record.intent.instance_id === instance.instance_id
      && record.intent.scope_id === instance.scope_id
      && instance.events.filter(e => e.kind === 'operation_result' && H(e.receipt) === H(result.receipt)).length === 1);
  }
  require(instance.events.every(e => ['operation_intent', 'operation_result', 'call_enter', 'call_return'].includes(e.kind))
    && instance.events.at(-1).kind === 'operation_result'
    && H(instance.events.at(-1).receipt) === H(records.at(-1).results[0].receipt));
  const cursor = inspectAgenticProcess(instance), next = cursor.occurrences.find(r => r.occurrence_id === cursor.ready[0]);
  require(cursor.status === 'RUNNING' && cursor.ready.length === 1 && processFrameNode(instance.model, next)?.binding_ref === 'session_branch_integration_decision'
    && !next.operation && !cursor.occurrences.some(r => r.status === 'WAITING'));
  return { version: 2, boundary: entry.boundary, post_close_events_sha256: H(instance.events),
    record_operation_id: records[1].operation_id, checkpoint_operation_id: records[2].operation_id,
    delivery_operation_id: records[4].operation_id, cycle_selection_operation_id: records[5].operation_id };
}
