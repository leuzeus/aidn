import assert from 'node:assert/strict';
import { createOperationJournalSigner } from '../../src/core/workflow/process-operation-journal.mjs';
import { readAcceptedSessionStart } from '../../src/application/runtime/standard-accepted-session-start.mjs';
import { assertAcceptedSessionCheckpointBoundary } from '../../src/core/workflow/standard-accepted-session-checkpoint.mjs';
import { assertRetainedSessionCheckpointEntry } from '../../src/core/workflow/standard-retained-session-checkpoint.mjs';
import { createAgenticProcess, advanceAgenticProcess, inspectAgenticProcess } from '../../src/core/workflow/agentic-process.mjs';
import { agenticPolicyPins } from '../../src/core/workflow/agentic-process-model.mjs';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';

const signer = createOperationJournalSigner(() => Buffer.alloc(32, 7)), hash = 'a'.repeat(64), id = n => 'op_' + String(n).repeat(40);
let checks = 0;
const check = (name, run) => { run(); checks++; console.log('PASS ' + name); };
function startFixture(mutate = () => {}) {
  const configuration = { instance_id: 'original' }, instance = { instance_id: 'original', scope_id: 'scope', model_sha256: hash,
    initial_parameters: { session: { session_id: 'S001' } }, events: [] };
  const intent = { operation_id: id(1), binding_ref: 'session_start_finalize', instance_id: 'original', scope_id: 'scope', model_sha256: hash };
  const output = { operation_ref: 'session_start_finalize', outcome: 'completed', effect_status: 'confirmed', facts: { session_started: true }, observations: {} };
  const receipt = { operation_id: id(1), intent_sha256: H(intent), outcome: 'completed', effect_status: 'confirmed', output_sha256: H(output) };
  const record = { operation_id: id(1), intent, phase: 'receipted', preview: { input: { session_id: 'S001' }, snapshot: { native: { configuration_sha256: H(configuration) } } }, results: [{ receipt, output }] };
  instance.events.push({ kind: 'operation_intent', intent: structuredClone(intent) }, { kind: 'operation_result', receipt: structuredClone(receipt) });
  mutate({ instance, configuration, record });
  record.preview = signer.seal(record.preview);
  return { instance, configuration, sessionId: 'S001', readRecord: () => signer.seal(record), signer };
}
check('retained start is authenticated from its original instance without a new start or Human decision', () => {
  const f = startFixture(), before = H(f.instance);
  assert.equal(readAcceptedSessionStart(f).output.facts.session_started, true); assert.equal(H(f.instance), before);
});
for (const [name, mutate] of [
  ['foreign canonical session', f => { f.instance.initial_parameters.session.session_id = 'S999'; }],
  ['foreign start input', f => { f.record.preview.input.session_id = 'S999'; }],
  ['foreign instance', f => { f.record.intent.instance_id = 'foreign'; }],
  ['foreign scope', f => { f.record.intent.scope_id = 'foreign'; }],
  ['changed configuration', f => { f.configuration.instance_id = 'changed'; }],
  ['unaccepted receipt', f => { f.instance.events.pop(); }],
  ['duplicate start', f => { f.instance.events.push(f.instance.events[0]); }],
  ['duplicate acceptance', f => { f.instance.events.push(f.instance.events[1]); }],
  ['unknown effect', f => { f.record.results[0].output.effect_status = 'unknown'; }],
  ['changed output', f => { f.record.results[0].output.facts.session_started = false; }],
  ['multiple results', f => { f.record.results.push(f.record.results[0]); }],
]) check(name + ' cannot supply the session start', () => assert.throws(() => readAcceptedSessionStart(startFixture(mutate))));
check('an altered software signature cannot supply the session start', () => {
  const f = startFixture(), record = f.readRecord(); record.authentication = '0'.repeat(64); f.readRecord = () => record;
  assert.throws(() => readAcceptedSessionStart(f), { code: 'PROCESS_JOURNAL_NOT_AUTHENTICATED' });
});
function boundaryFixture() {
  const names = ['workflow_entry_select', 'session_closure_decision', 'session_close_record', 'session_close_checkpoint', 'session_close_finalize'];
  const model = { contract_version: 'agentic-process-model.v2', model_id: 'checkpoint-fixture', revision: 1, participants: [{ id: 'project' }], roles: [], policies: [], entry: 'root',
    nodes: [{ id: 'root', kind: 'sequence', participant_ref: 'project', children: names }, ...names.map(name => ({ id: name, kind: 'operation', participant_ref: 'project', binding_ref: name }))],
    operation_pins: Object.fromEntries(names.map(name => [name, hash])),
    data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['session', 'entry_point'], inputs: names.map(node_id => ({ node_id, fields: {} })) } };
  let instance = createAgenticProcess({ instanceId: 'retained', model, scopeId: 'scope', policyPins: agenticPolicyPins(model),
    parameters: { session: { session_id: 'S001' }, entry_point: { kind: 'retained_validation', recovery_operation_id: id(8) } } });
  const records = [];
  for (const [index, name] of names.slice(0, -1).entries()) {
    const occurrence = inspectAgenticProcess(instance).ready[0];
    const intent = { contract_version: 'process-operation-intent.v1', operation_id: id(index + 1), binding_ref: name, binding_sha256: hash,
      input_sha256: H({}), preconditions_sha256: hash, authorization_sha256: null, authority_id: 'fixture', scope_id: 'scope',
      instance_id: instance.instance_id, instance_sha256: instance.instance_sha256, model_sha256: instance.model_sha256, occurrence_id: occurrence, instance_revision: instance.revision };
    instance = advanceAgenticProcess(instance, { event_id: 'intent-' + index, kind: 'operation_intent', occurrence_id: occurrence, intent });
    const output = { outcome: 'completed', effect_status: index < 2 ? 'no_effect' : 'confirmed', facts: {}, observations: {} };
    const receipt = { contract_version: 'process-operation-receipt.v1', receipt_id: 'receipt-' + index, operation_id: intent.operation_id,
      intent_sha256: H(intent), authority_id: 'fixture', outcome: 'completed', effect_status: output.effect_status, output_sha256: H(output), facts: {}, evidence_refs: [{ ref: 'fixture:output', sha256: H(output) }] };
    instance = advanceAgenticProcess(instance, { event_id: 'result-' + index, kind: 'operation_result', occurrence_id: occurrence, receipt });
    records.push({ operation_id: intent.operation_id, intent, phase: 'receipted', results: [{ output, receipt }] });
  }
  const entry = { kind: 'retained_session_checkpoint', version: 2, boundary: 'accepted_validation_session_checkpoint', original_instance_sha256: instance.instance_sha256,
    original_configuration: { path: 'original.json', sha256: hash }, recovery_operation_id: id(8), record_operation_id: id(3), checkpoint_operation_id: id(4) };
  return structuredClone({ entry, instance, records });
}
check('settled checkpoint admits only the not-yet-dispatched final hook', () => {
  const f = boundaryFixture(); assertRetainedSessionCheckpointEntry(f.entry);
  assert.equal(assertAcceptedSessionCheckpointBoundary(f.entry, f.instance, f.records).checkpoint.operation_id, id(4));
});
for (const [name, mutate] of [
  ['changed instance', f => { f.entry.original_instance_sha256 = hash; }],
  ['foreign recovery', f => { f.entry.recovery_operation_id = id(9); }],
  ['foreign writer', f => { f.entry.record_operation_id = id(9); }],
  ['foreign checkpoint', f => { f.entry.checkpoint_operation_id = id(9); }],
  ['different entry kind', f => { f.instance.initial_parameters.entry_point.kind = 'retained_promotion'; }],
  ['unfinished journal', f => { f.records[0].phase = 'dispatching'; }],
  ['unknown effect', f => { f.records.at(-1).results[0].output.effect_status = 'unknown'; }],
  ['unaccepted receipt', f => { f.instance.events.pop(); }],
  ['duplicate journal', f => { f.records.unshift(f.records[0]); }],
  ['later hook intent', f => { f.records.push({ intent: { binding_ref: 'session_close_finalize' } }); }],
]) check(name + ' refuses checkpoint continuation', () => {
  const f = boundaryFixture(); mutate(f); assert.throws(() => assertAcceptedSessionCheckpointBoundary(f.entry, f.instance, f.records));
});
check('the entry cannot author a choice or an effect permission', () => {
  const f = boundaryFixture(); for (const extra of [{ choice: 'close' }, { approved: true }, { boundary: 'any_checkpoint' }])
    assert.throws(() => assertRetainedSessionCheckpointEntry({ ...f.entry, ...extra }));
});
console.log(JSON.stringify({ status: 'PASS', checks, scope: 'signed-start-and-accepted-checkpoint-boundary', native: 'SKIP', postgres: 'SKIP', p0: false }));
