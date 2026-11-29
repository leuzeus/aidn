import { inspectAgenticProcess } from './agentic-process.mjs';
import { processFrameNode } from './process-call-model.mjs';
import { shadowHash as H } from './shadow-json.mjs';
import { assertRetainedSessionDeliveryEntry } from './standard-retained-session-delivery.mjs';
const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_PENDING_INTEGRATION_BOUNDARY_CHANGED'), { code: 'STANDARD_PENDING_INTEGRATION_BOUNDARY_CHANGED' }); };
// Pure relationships. Authentication, absence of answers and current canonical
// and physical observations remain fixed-host obligations.
export function assertPendingSessionIntegrationBoundary(entry, instance, records) {
  assertRetainedSessionDeliveryEntry(entry);
  const names = ['workflow_entry_select', 'session_delivery_checkpoint', 'cycle_close_completed_select', 'session_branch_integration_decision'];
  require(entry.version === 3 && instance.instance_sha256 === entry.original_instance_sha256
    && instance.initial_parameters?.entry_point?.kind === 'retained_session_delivery' && instance.initial_parameters.entry_point.version === 2
    && H(records.map(r => r.intent.binding_ref)) === H(names) && records[3].operation_id === entry.pending_operation_id);
  const intents = instance.events.filter(e => e.kind === 'operation_intent');require(intents.length === records.length);
  for (const [i, r] of records.entries()) {
    require(H(r.intent) === H(intents[i].intent) && r.intent.instance_id === instance.instance_id && r.intent.scope_id === instance.scope_id);
    if (i === 3) require(r.phase === 'staged' && r.owner === null && r.results.length === 0);
    else { const result = r.results[0];require(r.phase === 'receipted' && r.results.length === 1 && result.receipt.outcome === 'completed'
      && result.output.outcome === 'completed' && result.receipt.effect_status === 'no_effect' && result.output.effect_status === 'no_effect'
      && result.receipt.output_sha256 === H(result.output)
      && instance.events.filter(e => e.kind === 'operation_result' && H(e.receipt) === H(result.receipt)).length === 1); }
  }
  require(instance.events.every(e => ['operation_intent', 'operation_result', 'call_enter', 'call_return'].includes(e.kind))
    && instance.events.at(-1).kind === 'operation_intent' && H(instance.events.at(-1).intent) === H(records[3].intent));
  const c = inspectAgenticProcess(instance), waits = c.occurrences.filter(f => f.status === 'WAITING');
  require(c.status === 'WAITING' && c.ready.length === 0 && waits.length === 1 && waits[0].wait_reason === 'operation_result'
    && processFrameNode(instance.model, waits[0])?.binding_ref === 'session_branch_integration_decision'
    && waits[0].operation?.intent.operation_id === entry.pending_operation_id);
  return { version: 3, boundary: entry.boundary, pending_operation_id: entry.pending_operation_id, post_boundary_events_sha256: H(instance.events) };
}
