import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createAgenticProcess, advanceAgenticProcess, inspectAgenticProcess } from '../../src/core/workflow/agentic-process.mjs';
import { agenticPolicyPins } from '../../src/core/workflow/agentic-process-model.mjs';
import { standardWorkflowOperationBindings } from '../../src/application/runtime/standard-workflow-operations.mjs';
import { assertCompletedSessionDeliveryBoundary } from '../../src/core/workflow/standard-retained-session-delivery-boundary.mjs';
import { assertRetainedSessionDeliveryEntry, assertRetainedSessionDeliveryProof, retainedSessionDeliveryContinuation } from '../../src/core/workflow/standard-retained-session-delivery.mjs';
import { selectStandardEntry } from '../../src/core/workflow/standard-workflow-entry-selection.mjs';
import { validateJsonSchemaDefinition } from '../../src/core/contracts/json-schema-validator.mjs';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';

const digest = 'a'.repeat(64), bindings = standardWorkflowOperationBindings();
const names = ['workflow_entry_select', 'session_close_record', 'session_close_checkpoint', 'session_close_finalize', 'session_delivery_checkpoint', 'cycle_close_completed_select'];
const nodes = [...names, 'session_branch_integration_decision'].map(id => ({ id, kind: 'operation', participant_ref: 'project', binding_ref: id }));
nodes.at(-1).id = 'session_branch_integration_decide';
const model = { contract_version: 'agentic-process-model.v2', model_id: 'fixture-completed-delivery', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'steps',
  nodes: [{ id: 'steps', kind: 'sequence', participant_ref: 'project', children: nodes.map(n => n.id) }, ...nodes],
  operation_pins: Object.fromEntries(nodes.map(n => [n.binding_ref, H(bindings.find(b => b.id === n.binding_ref))])),
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['entry_point'], inputs: nodes.map(n => ({ node_id: n.id, fields: {} })) } };
let instance = createAgenticProcess({ instanceId: 'fixture-completed-delivery', model, policyPins: agenticPolicyPins(model), scopeId: 'fixture',
  parameters: { entry_point: { kind: 'retained_session_closure', version: 2 } } });
const records = [];
for (const [index, name] of names.entries()) {
  const frame = inspectAgenticProcess(instance).occurrences.find(f => f.status === 'READY');assert.equal(frame.node_id, name);
  const id = 'op_' + H({ index }).slice(0, 40), binding = bindings.find(b => b.id === name);
  const intent = { contract_version: 'process-operation-intent.v1', operation_id: id, binding_ref: name, binding_sha256: H(binding), input_sha256: H({}),
    preconditions_sha256: digest, authorization_sha256: null, authority_id: 'fixture', scope_id: instance.scope_id, instance_id: instance.instance_id,
    instance_sha256: instance.instance_sha256, model_sha256: instance.model_sha256, occurrence_id: frame.occurrence_id, instance_revision: instance.revision };
  instance = advanceAgenticProcess(instance, { event_id: 'intent_' + index, kind: 'operation_intent', occurrence_id: frame.occurrence_id, intent });
  const effect = index === 0 || index >= 4 ? 'no_effect' : 'confirmed', output = { outcome: 'completed', effect_status: effect, facts: {}, observations: {} };
  const receipt = { contract_version: 'process-operation-receipt.v1', receipt_id: 'fixture_' + index, operation_id: id, intent_sha256: H(intent), authority_id: 'fixture',
    outcome: 'completed', effect_status: effect, output_sha256: H(output), facts: output.facts, evidence_refs: [{ ref: 'fixture:synthetic', sha256: H(output) }] };
  instance = advanceAgenticProcess(instance, { event_id: 'result_' + index, kind: 'operation_result', occurrence_id: frame.occurrence_id, receipt });
  records.push({ operation_id: id, intent, phase: 'receipted', results: [{ receipt, output }] });
}
const entry = { kind: 'retained_session_delivery', version: 2, boundary: 'completed_delivery_before_integration', original_instance_sha256: instance.instance_sha256,
  original_configuration: { path: 'origin.json', sha256: digest }, finalization_operation_id: records[3].operation_id };
const before = H({ entry, instance, records }), boundary = assertCompletedSessionDeliveryBoundary(entry, instance, records);let checks = 1;
const proof = { ...boundary, original_instance_id: instance.instance_id, original_instance_sha256: instance.instance_sha256,
  original_configuration_sha256: digest, journals_sha256: digest, native_journal_sha256: digest, session_id: 'S001', finalizer_sha256: digest,
  closure_proof_sha256: digest, postimages_sha256: digest, finalization_operation_id: entry.finalization_operation_id, metadata_basis: 'confirmed_postimages' };
assertRetainedSessionDeliveryEntry(entry);assertRetainedSessionDeliveryProof(proof);
const parameters = { entry_point: entry, session: { session_id: 'S001' }, cycle: { cycle_id: 'C001' } };
const continuation = retainedSessionDeliveryContinuation(proof), selection = selectStandardEntry(parameters, null, continuation);
assert.equal(selection.facts.mode_committing, true);assert.equal(selection.facts.session_closure_requested, true);checks++;
for (const mutate of [
  e => { e.original_instance_sha256 = digest; }, e => { e.finalization_operation_id = records[1].operation_id; },
  e => { e.boundary = 'arbitrary_resume'; }, e => { e.choice = 'close'; },
  (_e, _i, rows) => { rows[2].results[0].receipt.effect_status = 'unknown'; },
  (_e, _i, rows) => { rows[3].results[0].output.outcome = 'blocked'; },
  (_e, _i, rows) => { rows[4].phase = 'dispatched'; },
  (_e, _i, rows) => { rows[1].results.push(rows[1].results[0]); },
  (_e, _i, rows) => { rows.splice(2, 1); }, (_e, _i, rows) => { rows.push(rows[0]); },
  (_e, _i, rows) => { rows[2].intent.instance_id = 'foreign'; },
  (_e, i) => { i.events.splice(i.events.findIndex(e => e.event_id === 'result_3'), 1); },
]) { const x = structuredClone({ entry, instance, records });mutate(x.entry, x.instance, x.records);assert.throws(() => assertCompletedSessionDeliveryBoundary(x.entry, x.instance, x.records));checks++; }
const later = advanceAgenticProcess(instance, { event_id: 'later', kind: 'facts', facts: { irrelevant: true } });
assert.throws(() => assertCompletedSessionDeliveryBoundary({ ...entry, original_instance_sha256: later.instance_sha256 }, later, records));checks++;
assert.throws(() => selectStandardEntry(parameters, null, { ...continuation, source_instance_sha256: digest }));checks++;
for (const field of ['closure_proof_sha256', 'delivery_operation_id', 'post_close_events_sha256']) {
  const x = structuredClone(proof);delete x[field];assert.throws(() => assertRetainedSessionDeliveryProof(x));checks++;
}
const automatic = { version: 4, boundary: 'completed_delivery_before_automatic_integration' };
const automaticEntry = { ...entry, ...automatic }, automaticProof = { ...proof, ...automatic };
assertRetainedSessionDeliveryEntry(automaticEntry);
const automaticContinuation = retainedSessionDeliveryContinuation(automaticProof);
assert.equal(selectStandardEntry({ ...parameters, entry_point: automaticEntry }, null, automaticContinuation).facts.mode_committing, true);
assert.notEqual(automaticContinuation.proof_sha256, continuation.proof_sha256);
// A v2 origin waiting for a human integration decision cannot self-upgrade.
assert.throws(() => assertCompletedSessionDeliveryBoundary(automaticEntry, instance, records));
assert.throws(() => assertRetainedSessionDeliveryEntry({ ...entry, boundary: automatic.boundary }));
assert.throws(() => assertRetainedSessionDeliveryEntry({ ...automaticEntry, boundary: entry.boundary }));
assert.throws(() => assertRetainedSessionDeliveryProof({ ...automaticProof, version: 2 }));
checks += 7;
for (const version of [2, 4]) for (const kind of ['entry', 'proof']) {
  const schema = JSON.parse(fs.readFileSync(new URL('../../src/core/contracts/workflow-definition/standard-retained-session-delivery-' + kind + '.v' + version + '.schema.json', import.meta.url)));
  assert.deepEqual(validateJsonSchemaDefinition(schema, '#', { contractKind: 'workflow-definition' }), []);checks++;}
assert.equal(H({ entry, instance, records }), before);
console.log(JSON.stringify({ status: 'PASS', checks, scope: 'completed-delivery-boundary-with-real-reducer-and-synthetic-receipts', historical_authentication: 'NOT_RUN', native_calls: 0 }));
