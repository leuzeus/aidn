import assert from 'node:assert/strict';
import fs from 'node:fs';
import { admittedPrRecordHistory } from '../../src/application/runtime/standard-session-pr-record-history.mjs';
import { automaticIntegrationOrigin } from '../../src/core/workflow/standard-automatic-session-pr-open-boundary.mjs';
import { assertRetainedSessionPrOpenBoundary, assertRetainedSessionPrOpenEntry, assertRetainedSessionPrOpenProof, retainedSessionPrOpenContinuation } from '../../src/core/workflow/standard-retained-session-pr-open.mjs';
import { selectStandardEntry } from '../../src/core/workflow/standard-workflow-entry-selection.mjs';
import { createAgenticProcess, advanceAgenticProcess, inspectAgenticProcess } from '../../src/core/workflow/agentic-process.mjs';
import { agenticPolicyPins } from '../../src/core/workflow/agentic-process-model.mjs';
import { standardWorkflowOperationBindings } from '../../src/application/runtime/standard-workflow-operations.mjs';
import { validateJsonSchemaDefinition } from '../../src/core/contracts/json-schema-validator.mjs';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';

const digest = 'a'.repeat(64), bindings = standardWorkflowOperationBindings();
const op = value => 'op_' + H(value).slice(0, 40);
let checks = 0;
const test = (name, fn) => { fn(); checks++; console.log('PASS ' + name); };
function lineageFixture() {
  const instance = { instance_id: 'current', events: [{ kind: 'operation_intent', intent: { operation_id: op('current') } }],
    initial_parameters: { entry_point: { kind: 'retained_session_delivery' } } };
  const source = { source_instance_id: 'original', source_instance_sha256: digest };
  const selected = { record: { intent: { binding_ref: 'workflow_entry_select' } },
    output: { outcome: 'completed', effect_status: 'no_effect', observations: { entry_point: 'retained_session_delivery', continuation: source } } };
  const calls = [], history = { owners: new Map([['original', { instance: { instance_id: 'original', instance_sha256: digest } }]]),
    accepted(id, binding) { calls.push(['historical', id, binding]); return { id, binding, signer: 'origin' }; } };
  return { instance, selected, history, calls, readCurrent(id, binding) { calls.push(['current', id, binding]); return { id, binding, signer: 'current' }; } };
}
test('current receipts use only the current signer; only the two close predecessors use authenticated lineage', () => {
  const f = lineageFixture(), read = admittedPrRecordHistory(f);
  assert.equal(read(op('current'), 'session_pr_open').signer, 'current');
  for (const binding of ['session_close_finalize', 'cycle_close_finalize']) assert.equal(read(op(binding), binding).signer, 'origin');
  assert.deepEqual(f.calls.map(call => call[0]), ['current', 'historical', 'historical']);
  assert.throws(() => read(op('foreign'), 'session_push'), { code: 'STANDARD_PR_RECORD_HISTORY_NOT_ADMITTED' });
  assert.equal(f.calls.length, 3);
});
for (const [name, change] of Object.entries({
  kind: f => f.instance.initial_parameters.entry_point.kind = 'session',
  selection: f => f.selected.record.intent.binding_ref = 'session_pr_admit',
  failed: f => f.selected.output.outcome = 'blocked',
  effect: f => f.selected.output.effect_status = 'unknown',
  entry: f => f.selected.output.observations.entry_point = 'session',
  owner: f => f.selected.output.observations.continuation.source_instance_id = 'foreign',
  version: f => f.selected.output.observations.continuation.source_instance_sha256 = 'b'.repeat(64),
  empty: f => f.history.owners.clear(),
})) test('lineage ' + name + ' substitution refuses before lookup', () => {
  const f = lineageFixture(); change(f);
  assert.throws(() => admittedPrRecordHistory(f), { code: 'STANDARD_PR_RECORD_HISTORY_NOT_ADMITTED' }); assert.equal(f.calls.length, 0);
});

function prefixFixture() {
  const names = ['workflow_entry_select', 'session_delivery_checkpoint', 'cycle_close_completed_select', 'session_branch_integrate', 'session_pr_admit', 'session_push', 'session_pr_open', 'session_pr_record'];
  const model = { contract_version: 'agentic-process-model.v2', model_id: 'fixture-automatic-pr-open', revision: 1,
    participants: [{ id: 'project' }], roles: [], policies: [], entry: 'steps',
    nodes: [{ id: 'steps', kind: 'sequence', participant_ref: 'project', children: names }, ...names.map(id => ({ id, kind: 'operation', participant_ref: 'project', binding_ref: id }))],
    operation_pins: Object.fromEntries(names.map(id => [id, H(bindings.find(b => b.id === id))])),
    data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['entry_point'], inputs: names.map(node_id => ({ node_id, fields: {} })) } };
  let instance = createAgenticProcess({ instanceId: 'fixture-automatic-pr-open', model, policyPins: agenticPolicyPins(model), scopeId: 'fixture',
    parameters: { entry_point: { kind: 'retained_session_delivery', version: 3 } } });
  const records = [];
  for (const [index, name] of names.slice(0, -1).entries()) {
    const occurrence = inspectAgenticProcess(instance).ready[0], id = op(index), binding = bindings.find(b => b.id === name);
    const intent = { contract_version: 'process-operation-intent.v1', operation_id: id, binding_ref: name, binding_sha256: H(binding),
      input_sha256: H({}), preconditions_sha256: digest, authorization_sha256: null, authority_id: 'fixture', scope_id: instance.scope_id,
      instance_id: instance.instance_id, instance_sha256: instance.instance_sha256, model_sha256: instance.model_sha256, occurrence_id: occurrence, instance_revision: instance.revision };
    instance = advanceAgenticProcess(instance, { event_id: 'intent-' + index, kind: 'operation_intent', occurrence_id: occurrence, intent });
    const output = { outcome: 'completed', effect_status: [0, 2, 4].includes(index) ? 'no_effect' : 'confirmed', facts: {}, observations: {} };
    const receipt = { contract_version: 'process-operation-receipt.v1', receipt_id: 'fixture-' + index, operation_id: id, intent_sha256: H(intent), authority_id: 'fixture',
      outcome: 'completed', effect_status: output.effect_status, output_sha256: H(output), facts: {}, evidence_refs: [{ ref: 'fixture:synthetic', sha256: H(output) }] };
    instance = advanceAgenticProcess(instance, { event_id: 'result-' + index, kind: 'operation_result', occurrence_id: occurrence, receipt });
    records.push({ operation_id: id, intent, phase: 'receipted', results: [{ receipt, output }] });
  }
  return { instance, records, entry: { kind: 'retained_session_pr_open', version: 2, boundary: 'pr_open_after_automatic_delivery',
    original_instance_sha256: instance.instance_sha256, original_configuration: { path: 'origin.json', sha256: digest }, open_operation_id: records.at(-1).operation_id } };
}
test('seven settled automatic-delivery operations stop at the PR writer in the real reducer', () => {
  const f = prefixFixture(), before = H(f); assertRetainedSessionPrOpenEntry(f.entry);
  assert.equal(assertRetainedSessionPrOpenBoundary(f).operation_id, f.entry.open_operation_id); assert.equal(H(f), before);
});
function replaceResult(f, index, patch) {
  const result = f.records[index].results[0]; Object.assign(result.output, patch);
  Object.assign(result.receipt, { outcome: result.output.outcome, effect_status: result.output.effect_status, output_sha256: H(result.output) });
  f.instance.events.find(e => e.kind === 'operation_result' && e.receipt.operation_id === f.records[index].operation_id).receipt = structuredClone(result.receipt);
}
for (const [name, change] of Object.entries({
  version: f => f.entry.original_instance_sha256 = digest,
  origin: f => f.instance.initial_parameters.entry_point.version = 2,
  open: f => f.entry.open_operation_id = f.records[0].operation_id,
  missing: f => f.records.pop(), extra: f => f.records.push(f.records[0]), order: f => f.records.reverse(),
  dispatch: f => f.records[6].phase = 'dispatching', retry: f => f.records[6].results.push(f.records[6].results[0]),
  unaccepted: f => f.instance.events.pop(), foreign: f => f.records[4].intent.instance_id = 'foreign',
  scope: f => f.records[4].intent.scope_id = 'foreign', unknown: f => replaceResult(f, 6, { effect_status: 'unknown' }),
  failed: f => replaceResult(f, 6, { outcome: 'blocked' }),
  noIntegration: f => replaceResult(f, 3, { effect_status: 'no_effect' }),
  native: f => f.instance.events.push({ kind: 'native_result' }),
})) test('automatic PR prefix ' + name + ' refuses', () => { const f = structuredClone(prefixFixture()); change(f); assert.throws(() => assertRetainedSessionPrOpenBoundary(f)); });

function authorizationFixture() {
  const finalizer = { record: { operation_id: op('final'), preview: { prepared: { plan: { mode: 'COMMITTING', session_id: 'S001', branch: 'feature/C001-example' } } } },
    output: { effect_status: 'confirmed', facts: { session_close_completed: true } } };
  const delivery = { record: { operation_id: op('delivery') }, output: { effect_status: 'no_effect' } }, closed = { record: { operation_id: op('closed') }, output: { effect_status: 'confirmed' } };
  const canonical = { session_id: 'S001', source_branch: 'feature/C001-example', delivery_operation_id: delivery.record.operation_id,
    delivery_output_sha256: H(delivery.output), closure_operation_id: closed.record.operation_id, closure_output_sha256: H(closed.output) };
  const review = { ...canonical, git: { fixture: 'physical observation' } }, authorization = { kind: 'accepted-session-closure',
    source_operation_id: finalizer.record.operation_id, source_sha256: H(finalizer.output), material_sha256: H({ canonical, closure: finalizer.output, delivery: delivery.output }) };
  const plan = { contract_version: 'standard-session-branch-integrate-plan.v2', review, authorization: { ...authorization, scope_sha256: H(review) }, source_sha256: H({ canonical, authorization }) };
  const integration = { record: { preview: { prepared: { plan } } }, output: { contract_version: 'standard-session-branch-integrate-output.v2',
    effect_status: 'confirmed', facts: { session_branch_integrated: true }, observations: { authorization: structuredClone(plan.authorization) } } };
  return { integration, finalizer, delivery, closed };
}
test('automatic authority derives only from the accepted COMMITTING close and its exact integration scope', () => {
  assert.match(automaticIntegrationOrigin(authorizationFixture()), /^[a-f0-9]{64}$/);
});
for (const [name, change] of Object.entries({
  manual: f => f.integration.output.observations.decision_operation_id = op('fake-human'),
  material: f => f.integration.record.preview.prepared.plan.authorization.material_sha256 = digest,
  scope: f => f.integration.record.preview.prepared.plan.review.session_id = 'S002',
  close: f => f.finalizer.record.operation_id = op('foreign'), mode: f => f.finalizer.record.preview.prepared.plan.mode = 'THINKING',
  unknown: f => f.integration.output.effect_status = 'unknown', delivery: f => f.delivery.output.changed = true,
  closure: f => f.closed.output.changed = true, source: f => f.integration.record.preview.prepared.plan.source_sha256 = digest,
})) test('automatic authorization ' + name + ' refuses', () => { const f = authorizationFixture(); change(f); assert.throws(() => automaticIntegrationOrigin(f)); });
test('v2 contracts bind the original version and contain authorization material instead of a fabricated Human choice', () => {
  const { entry, instance } = prefixFixture(), proof = { version: 2, boundary: entry.boundary, original_instance_id: instance.instance_id,
    original_instance_sha256: instance.instance_sha256, original_configuration_sha256: digest, lineage_sha256: digest,
    provider_sha256: digest, authorization_material_sha256: digest, session_id: 'S001', open_operation_id: entry.open_operation_id };
  assertRetainedSessionPrOpenProof(proof);
  const parameters = { entry_point: entry, session: { session_id: 'S001' }, cycle: { cycle_id: 'C001' } };
  assert.equal(selectStandardEntry(parameters, null, retainedSessionPrOpenContinuation(proof)).facts.retained_session_pr_open_requested, true);
  assert.throws(() => selectStandardEntry(parameters, null, retainedSessionPrOpenContinuation({ ...proof, original_instance_sha256: digest })));
  const missing = { ...proof }; delete missing.authorization_material_sha256; assert.throws(() => assertRetainedSessionPrOpenProof(missing));
  assert.throws(() => assertRetainedSessionPrOpenProof({ ...proof, decision_material_sha256: digest }));
  for (const kind of ['entry', 'proof']) {
    const schema = JSON.parse(fs.readFileSync(new URL('../../src/core/contracts/workflow-definition/standard-retained-session-pr-open-' + kind + '.v2.schema.json', import.meta.url)));
    assert.deepEqual(validateJsonSchemaDefinition(schema, '#', { contractKind: 'workflow-definition' }), []);
  }
});
console.log(JSON.stringify({ status: 'PASS', checks, scope: 'provenance-capability-and-real-reducer-with-synthetic-receipts', live_historical_authentication: 'NOT_RUN', native_calls: 0, human_answer_created: false }));
