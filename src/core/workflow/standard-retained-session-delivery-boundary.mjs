import { inspectAgenticProcess } from './agentic-process.mjs';
import { processFrameNode } from './process-call-model.mjs';
import { shadowHash as H } from './shadow-json.mjs';
import { assertRetainedSessionDeliveryEntry } from './standard-retained-session-delivery.mjs';

const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_RETAINED_SESSION_DELIVERY_BOUNDARY_CHANGED'),
  { code: 'STANDARD_RETAINED_SESSION_DELIVERY_BOUNDARY_CHANGED' }); };
const operations = ['workflow_entry_select', 'session_close_record', 'session_close_checkpoint', 'session_close_finalize',
  'session_delivery_checkpoint', 'cycle_close_completed_select'];
// v4 starts at the accepted retention. All three drift reports have settled,
// and the next node has not yet created an integration intent.
const afterRetention = ['workflow_entry_select', 'cycle_close_record', 'cycle_terminal_checkpoint',
  'drift_completion_select', 'drift_report_evaluate', 'drift_followup_select', 'drift_check_finalize',
  'drift_completion_select', 'cycle_close_finalize', 'cycle_close_completed_select', 'baseline_promotion_decision',
  'baseline_promotion_record', 'baseline_promotion_checkpoint', 'drift_report_evaluate', 'drift_check_finalize',
  'baseline_promotion_finalize', 'session_preclose_checkpoint', 'session_close_admit', 'drift_report_evaluate',
  'drift_check_finalize', 'session_closure_decision', ...operations.slice(1)];
const confirmed = new Set(['cycle_close_record', 'cycle_terminal_checkpoint', 'drift_check_finalize', 'cycle_close_finalize',
  'baseline_promotion_record', 'baseline_promotion_checkpoint', 'baseline_promotion_finalize', 'session_preclose_checkpoint',
  'session_close_record', 'session_close_checkpoint', 'session_close_finalize']);
// Relationships only: the host separately authenticates every record with the
// originating configuration and rechecks the canonical and physical postimages.
export function assertCompletedSessionDeliveryBoundary(entry, instance, records) {
  assertRetainedSessionDeliveryEntry(entry);
  const automatic = entry.version === 4, origin = instance.initial_parameters?.entry_point;
  require(instance.instance_sha256 === entry.original_instance_sha256
    && (automatic ? origin?.kind === 'retained_closure'
      : entry.version === 2 && origin?.kind === 'retained_session_closure' && origin.version === 2)
    && H(records.map(r => r.intent.binding_ref)) === H(automatic ? afterRetention : operations)
    && records.at(-3).operation_id === entry.finalization_operation_id);
  const intents = instance.events.filter(e => e.kind === 'operation_intent');
  require(intents.length === records.length);
  for (const [i, record] of records.entries()) {
    const result = record.results[0];
    require(record.phase === 'receipted' && record.results.length === 1 && result.receipt.outcome === 'completed'
      && result.output.outcome === 'completed' && result.receipt.output_sha256 === H(result.output)
      && result.receipt.effect_status === result.output.effect_status
      && (record.intent.binding_ref === 'session_delivery_checkpoint' ? ['confirmed', 'no_effect'].includes(result.output.effect_status)
        : result.output.effect_status === (confirmed.has(record.intent.binding_ref) ? 'confirmed' : 'no_effect'))
      && H(record.intent) === H(intents[i].intent) && record.intent.instance_id === instance.instance_id
      && record.intent.scope_id === instance.scope_id
      && instance.events.filter(e => e.kind === 'operation_result' && H(e.receipt) === H(result.receipt)).length === 1);
  }
  const events = instance.events;
  if (automatic) {
    require(events.filter(e => e.kind === 'assign').length === 3 && events.filter(e => e.kind === 'result').length === 3
      && events.every(e => ['operation_intent', 'operation_result', 'call_enter', 'call_return', 'assign', 'result'].includes(e.kind))
      && H(events.slice(-4).map(e => e.kind)) === H(['operation_result', 'call_return', 'call_return', 'call_enter']));
  } else {
    require(events.every(e => ['operation_intent', 'operation_result', 'call_enter', 'call_return'].includes(e.kind))
      && events.at(-1).kind === 'operation_result');
  }
  require(H(events.at(automatic ? -4 : -1).receipt) === H(records.at(-1).results[0].receipt));
  const cursor = inspectAgenticProcess(instance), next = cursor.occurrences.find(r => r.occurrence_id === cursor.ready[0]);
  require(cursor.status === 'RUNNING' && cursor.ready.length === 1
    && processFrameNode(instance.model, next)?.binding_ref === (automatic ? 'session_branch_integrate' : 'session_branch_integration_decision')
    && !next.operation && !cursor.occurrences.some(r => r.status === 'WAITING'));
  return { version: entry.version, boundary: entry.boundary, post_close_events_sha256: H(instance.events),
    record_operation_id: records.at(-5).operation_id, checkpoint_operation_id: records.at(-4).operation_id,
    delivery_operation_id: records.at(-2).operation_id, cycle_selection_operation_id: records.at(-1).operation_id };
}
