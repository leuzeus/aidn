import assert from 'node:assert/strict';
import fs from 'node:fs';
import { reconcileRetainedSessionCycleHistory } from '../../src/application/runtime/standard-retained-session-cycle-history.mjs';
import { retainedPromotionContinuation } from '../../src/core/workflow/standard-retained-promotion.mjs';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';

const digest = 'a'.repeat(64), op = c => 'op_' + c.repeat(40);
const schema = JSON.parse(fs.readFileSync(new URL('../../src/core/contracts/workflow-definition/standard-retained-promotion-proof.v1.schema.json', import.meta.url)));
const proof = Object.fromEntries(schema.required.map(n => [n, n.endsWith('_operation_id') ? op('a') : digest]));
Object.assign(proof, { original_instance_id: 'original', session_id: 'S001', cycle_id: 'C001', cycle_path: 'cycles/C001-feature-fixture', record_operation_id: op('b') });
const record = (id, binding, plan, output) => ({ operation_id: id, intent: { binding_ref: binding }, preview: { prepared: { plan } }, results: [{ output, receipt: { output_sha256: H(output) } }] });
const close = record(op('1'), 'cycle_close_finalize', {}, { effect_status: 'confirmed', facts: { cycle_close_completed: true } });
const baselinePlan = { request: { baseline_id: 'fixture' } }, baselineOutput = { effect_status: 'confirmed', facts: { baseline_recorded: true } };
const baseline = record(op('2'), 'baseline_promotion_record', baselinePlan, baselineOutput);
const finish = record(op('3'), 'baseline_promotion_finalize', { input: { record_operation_id: baseline.operation_id }, record_plan_sha256: H(baselinePlan),
  record_output_sha256: H(baselineOutput), request: baselinePlan.request }, { effect_status: 'confirmed', facts: { baseline_promotion_completed: true } });
const promotion = { proof, promotion: { record_operation_id: baseline.operation_id, plan: baselinePlan, output: baselineOutput }, records: [close, baseline],
  completed: { proof: { session_id: 'S001' }, closed: { record: close, output: close.results[0].output }, terminal: { record_operation_id: op('4') }, records: [close, baseline] } };
const selected = { observations: { closure_operation_id: close.operation_id, receipt_sha256: H(close.results[0].receipt), output_sha256: H(close.results[0].output) } };
const source = { proof: { session_id: 'S001' }, checkpoint: { historical: { records: [
  record(op('5'), 'workflow_entry_select', {}, { observations: { continuation: retainedPromotionContinuation(proof) } }),
  record(op('6'), 'cycle_close_completed_select', {}, selected), finish] } } };
const before = H({ source, promotion }), result = reconcileRetainedSessionCycleHistory(source, promotion);let checks = 1;
assert.deepEqual(result.records.map(x => x.record.operation_id), [close.operation_id, baseline.operation_id, finish.operation_id]);
assert.equal(result.closed.record.operation_id, selected.observations.closure_operation_id);
assert.equal(result.terminal.record_operation_id, promotion.completed.terminal.record_operation_id);
for (const mutate of [
  s => { s.proof.session_id = 'S999'; },
  s => { s.checkpoint.historical.records[1].results[0].output.observations.closure_operation_id = op('f'); },
  s => { s.checkpoint.historical.records[1].results[0].output.observations.receipt_sha256 = digest; },
  s => { s.checkpoint.historical.records[1].results[0].output.observations.output_sha256 = digest; },
  s => { s.checkpoint.historical.records[0].results[0].output.observations.continuation.source_instance_id = 'foreign'; },
  s => { s.checkpoint.historical.records[2].preview.prepared.plan.input.record_operation_id = op('f'); },
  s => { s.checkpoint.historical.records[2].preview.prepared.plan.record_plan_sha256 = digest; },
  s => { s.checkpoint.historical.records[2].preview.prepared.plan.record_output_sha256 = digest; },
  s => { s.checkpoint.historical.records[2].preview.prepared.plan.request = { baseline_id: 'foreign' }; },
  s => { s.checkpoint.historical.records[2].results[0].output.effect_status = 'unknown'; },
  s => { s.checkpoint.historical.records[2].results[0].output.facts.baseline_promotion_completed = false; },
  s => { s.checkpoint.historical.records.push(s.checkpoint.historical.records[2]); },
  (_s, p) => { p.records = structuredClone(p.records);p.records[0].results[0].output.facts.cycle_close_completed = false; },
]) {const x = structuredClone({ source, promotion });mutate(x.source, x.promotion);assert.throws(() => reconcileRetainedSessionCycleHistory(x.source, x.promotion), { code: 'STANDARD_SESSION_INTEGRATION_HISTORY_CHANGED' });checks++;}
assert.equal(H({ source, promotion }), before);
console.log(JSON.stringify({ status: 'PASS', checks, scope: 'authenticated-history-relationship-reconciliation-with-controlled-inputs', historical_authentication: 'NOT_RUN', native_calls: 0 }));
