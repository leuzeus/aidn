import { createProcessDecisionInboxStore } from '../../adapters/runtime/process-decision-inbox-store.mjs';
import { assertRetainedClosureTerminalMaterial, retainedClosureContinuation } from '../../core/workflow/standard-retained-closure.mjs';
import { createRetainedClosureSource } from './standard-retained-closure-source.mjs';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { readAgenticProductSnapshot } from './agentic-process-execution-composition.mjs';
import { createStandardHumanDecisions } from './standard-workflow-human-decisions.mjs';

const require = ok => {
  if (!ok) throw Object.assign(Error('STANDARD_RETAINED_SESSION_DELIVERY_SOURCE_CHANGED'),
    { code: 'STANDARD_RETAINED_SESSION_DELIVERY_SOURCE_CHANGED' });
};

// The delivery reader already authenticated every local intent, record and
// receipt. Only the original human retention belongs to the earlier host.
export async function readAutomaticDeliveryHistory(before, { createAuthority, environment, storeOptions, readValidation, signal }) {
  const { instance, execution, host, signer, records, native } = before;
  const product = () => readAgenticProductSnapshot(execution.product_root, execution.product_files);
  const initialProduct = H(product());
  const authority = createAuthority({ configuration: execution, model: instance.model,
    modelSource: records[0].preview.snapshot.model_source, readSigningKey: host.readKey, humanSource: host.humanSource,
    readProductSnapshot: product, readProductSha256: () => H(product()), environment });
  const journal = authority.inspectDiagnostic(instance).journal;
  require(journal?.allocations.length === 3 && H(journal) === H(native)
    && journal.allocations.every(row => row.phase === 'closed' && row.tree_closed === true
      && row.checkpoint && row.closure_ref && !row.first_failure));
  const human = createStandardHumanDecisions({ inbox: createProcessDecisionInboxStore(storeOptions),
    signer, source: host.humanSource, projectionRequired: false });
  async function choice(binding, expected) {
    const record = records.find(row => row.intent.binding_ref === binding);
    const captured = human.captured(record);
    require(captured.phase === 'receipted' && captured.source.choice === expected
      && H(human.output(record, captured)) === H(record.results[0].output));
    await human.verifyCaptured(record, signal, { historical: true, acknowledged: true });
    return { record, question: human.question(record), decision: captured.source };
  }
  const session = await choice('session_closure_decision', 'close');
  const promotion = await choice('baseline_promotion_decision', 'promote');
  const accepted = binding => {
    const record = records.find(row => row.intent.binding_ref === binding);
    return { record, output: record.results[0].output };
  };
  const writer = accepted('cycle_close_record'), plan = writer.record.preview.prepared.plan;
  const entry = instance.initial_parameters.entry_point;
  const selectedEntry = accepted('workflow_entry_select').output;
  const retained = createRetainedClosureSource({ configuration: execution, environment, createAuthority });
  const verified = await retained.readRecorded(entry, { readValidation, signal });
  require(entry.decision_operation_id === plan.input.decision_operation_id && selectedEntry.facts.retained_closure_requested
    && selectedEntry.observations.entry_point === 'retained_closure'
    && H(selectedEntry.observations.continuation) === H(retainedClosureContinuation(verified.proof)));
  assertRetainedClosureTerminalMaterial(plan, writer.output, verified);
  const closed = accepted('cycle_close_finalize'), selection = accepted('cycle_close_completed_select').output;
  const selected = selection.observations, scope = closed.record.preview.prepared.plan.scope;
  const recorded = accepted('baseline_promotion_record'), promoted = accepted('baseline_promotion_finalize');
  require(verified.started?.record.preview.input.session_id === before.plan.session_id
    && verified.question.session_id === before.plan.session_id && session.question.session_id === before.plan.session_id
    && promotion.question.session_id === before.plan.session_id && promotion.question.review.cycle_id === scope.cycle_id
    && recorded.record.preview.prepared.plan.input.decision_operation_id === promotion.record.operation_id
    && recorded.output.facts.baseline_recorded && promoted.output.facts.baseline_promotion_completed
    && promoted.record.preview.prepared.plan.input.record_operation_id === recorded.record.operation_id
    && closed.record.preview.prepared.plan.input.closure_operation_id === writer.record.operation_id
    && selected.closure_operation_id === closed.record.operation_id && selected.output_sha256 === H(closed.output)
    && selected.receipt_sha256 === H(closed.record.results[0].receipt) && H(selection) === H(records.at(-1).results[0].output)
    && verified.proof.product_sha256 === initialProduct && H(product()) === initialProduct);
  const terminal = { record_operation_id: writer.record.operation_id, plan, output: writer.output, closure_question: verified.question };
  const proof = { retention: H(verified.proof), promotion: H(promotion.record), session: H(session.record), product: initialProduct };
  return { ...session, started: verified.started, proof, records, completedClose: selection,
    cycleHistory: { closed, terminal, material_sha256: H(proof), records: [closed, recorded, promoted] } };
}
