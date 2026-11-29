import { readRetainedPrHistory } from './standard-retained-pr-history.mjs';
const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_PR_RECORD_HISTORY_NOT_ADMITTED'), { code: 'STANDARD_PR_RECORD_HISTORY_NOT_ADMITTED' }); };
// Immutable, authenticated predecessors only. The fixed lineage loader uses
// each originating configuration/key; the normal PR authority still observes
// physical closure and the live provider, and the writer owns canonical CAS.
export function readSessionPrRecordHistory({ configuration, environment, instance, selected, readCurrent }) {
  require(configuration?.instance_id === instance.instance_id);
  const entry = instance.initial_parameters?.entry_point;
  require(entry?.original_configuration);
  const history = readRetainedPrHistory({ configuration, environment, originalConfiguration: entry.original_configuration });
  return admittedPrRecordHistory({ instance, selected, history, readCurrent });
}
export function admittedPrRecordHistory({ instance, selected, history, readCurrent }) {
  const kind = instance.initial_parameters?.entry_point?.kind;
  require(['retained_session_closure', 'retained_session_checkpoint', 'retained_session_delivery'].includes(kind)
    && typeof readCurrent === 'function' && selected?.record?.intent?.binding_ref === 'workflow_entry_select' && selected.output.outcome === 'completed'
    && selected.output.effect_status === 'no_effect' && selected.output.observations.entry_point === kind);
  const owner = history.owners.values().next().value, source = selected.output.observations.continuation;
  require(owner && source?.source_instance_id === owner.instance.instance_id
    && source.source_instance_sha256 === owner.instance.instance_sha256);
  return (id, binding, code) => {
    if (instance.events.some(e => e.kind === 'operation_intent' && e.intent.operation_id === id)) return readCurrent(id, binding, code);
    require(['session_close_finalize', 'cycle_close_finalize'].includes(binding));
    return history.accepted(id, binding);
  };
}
