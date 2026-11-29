import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { assertRetainedSessionPrOpenEntry } from '../../core/workflow/standard-retained-session-pr-open.mjs';
import { readRetainedPrHistory } from './standard-retained-pr-history.mjs';

const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_PR_RETAINED_OPENING_NOT_ADMITTED'),
  { code: 'STANDARD_PR_RETAINED_OPENING_NOT_ADMITTED' }); };

// The accepted entry authorizes one immutable historical lookup, not a live
// provider binding or a new effect. Each predecessor keeps its original key.
export function admittedRetainedPrOpening({ instance, selected, history, readCurrent }) {
  const entry = assertRetainedSessionPrOpenEntry(instance.initial_parameters?.entry_point);
  const source = selected?.output?.observations?.continuation;
  const owner = history.owners.get(source?.source_instance_id);
  const origin = history.lineage.find(row => row.instance_id === source?.source_instance_id);
  const entries = instance.events.filter(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'workflow_entry_select');
  require(owner && origin && H(origin.configuration_ref) === H(entry.original_configuration)
    && typeof readCurrent === 'function' && entries.length === 1
    && H(selected.record.intent) === H(entries[0].intent)
    && selected.record.intent.instance_id === instance.instance_id
    && selected.output.outcome === 'completed' && selected.output.effect_status === 'no_effect'
    && selected.output.observations.entry_point === 'retained_session_pr_open'
    && source.source_instance_sha256 === (entry.version === 2 ? owner.instance.instance_sha256 : H(owner.instance))
    && source.open_operation_id === entry.open_operation_id);
  const opening = history.accepted(source.open_operation_id, 'session_pr_open');
  require(opening.record.intent.instance_id === owner.instance.instance_id);
  function resultPosition(state, row) {
    const receipt = row.record.results.at(-1)?.receipt;
    return state.events.findIndex(event => event.kind === 'operation_result' && H(event.receipt) === H(receipt));
  }
  function assertOrder(state, ids) {
    require(ids[0] === opening.record.operation_id && state.instance_id === instance.instance_id);
    let previous = resultPosition(state, selected);
    require(previous >= 0);
    const aligned = state.events.find(row => row.kind === 'operation_intent' && row.intent.operation_id === ids[3])?.intent.binding_ref;
    require(['session_pr_post_merge_measure', 'session_pr_post_merge_alignment'].includes(aligned));
    for (const [id, binding] of [[ids[1], 'session_pr_merge_execute'], [ids[2], 'session_pr_post_merge_fetch'], [ids[3], aligned]]) {
      const row = readCurrent(state, id, binding);
      const start = state.events.findIndex(event => event.kind === 'operation_intent' && event.intent.operation_id === id);
      const end = resultPosition(state, row);
      require(row.record.intent.instance_id === state.instance_id && start > previous && end > start);
      previous = end;
    }
    return true;
  }
  return { opening, assertOrder };
}

export function readRetainedPrOpeningHistory({ configuration, environment, instance, selected, readCurrent }) {
  require(configuration.instance_id === instance.instance_id);
  const history = readRetainedPrHistory({ configuration, environment,
    originalConfiguration: instance.initial_parameters.entry_point.original_configuration });
  return admittedRetainedPrOpening({ instance, selected, history, readCurrent });
}
