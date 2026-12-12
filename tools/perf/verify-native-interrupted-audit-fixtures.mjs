import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';
import { isRetainedAuditDeadline } from '../../src/application/runtime/native-readonly-rejected-answer.mjs';
import { auditPublication, interruptedAuditCopies, interruptedAuditPrefix } from '../../src/application/runtime/native-interrupted-audit.mjs';
import { readAgenticProductSnapshot } from '../../src/application/runtime/agentic-process-execution-composition.mjs';
import { interruptedAuditOwnerInactive } from '../../src/adapters/runtime/interrupted-audit-owner.mjs';
import { observeLocalProcess } from '../../src/adapters/runtime/local-process-identity.mjs';

// Test only the new gates. The common owner suite separately exercises the
// exact action, original physical lease, SQL CAS, interruption and cold replay.
const root = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'aidn-audit-owner-'));
try {
  const configuration = { instance_id: 'review', product_files: ['app.mjs'],
    control_root: path.join(root, 'control'), review_root: path.join(root, 'review'),
    controller: { helper_path: 'fixture-controller.exe' }, native: { executable: 'fixture-native.exe' } };
  const subject = { instance_id: configuration.instance_id, scope_id: 'scope', model_sha256: H('model') };
  const instance = { ...subject, instance_sha256: H('accepted'), events: [
    { kind: 'operation_intent', intent: { binding_ref: 'cycle_audit_select', operation_id: 'selection' } },
    { kind: 'operation_result', receipt: { operation_id: 'selection', outcome: 'completed', effect_status: 'no_effect' } }] };
  const closed = { phase: 'closed', generation: 1, tree_closed: true, checkpoint: {}, closure_ref: {}, consumption: { responses: 2 },
    configuration_sha256: H(configuration) };
  const reservation = { phase: 'reserved', generation: 2, initial_instance_sha256: instance.instance_sha256,
    configuration_sha256: H(configuration), tree_closed: false, owned_status: null, owned_result_sha256: null,
    tree_proof_sha256: null, first_failure: null, checkpoint: null, closure_ref: null, consumption: null };
  const journal = { ...subject, allocations: [closed, reservation] };
  const prefix = (i = instance, j = journal) => interruptedAuditPrefix(i, j, configuration);
  assert.equal(prefix(), true);
  for (const delta of [{ instance_sha256: H('later') }, { events: [...instance.events, { kind: 'assign' }] },
    { events: [{ ...instance.events[0], intent: { binding_ref: 'cycle_work_evaluate', operation_id: 'selection' } }, instance.events[1]] },
    { events: [instance.events[0], { kind: 'operation_result', receipt: { ...instance.events[1].receipt, effect_status: 'unknown' } }] }])
    assert.equal(prefix({ ...instance, ...delta }), false);
  for (const delta of [{ phase: 'failed' }, { checkpoint: {} }, { owned_result_sha256: H('return') },
    { consumption: { responses: 0 } }, { tree_closed: true }, { configuration_sha256: H('other') }])
    assert.equal(prefix(instance, { ...journal, allocations: [closed, { ...reservation, ...delta }] }), false);
  for (const delta of [{ consumption: null }, { phase: 'reserved' }, { tree_closed: false }, { closure_ref: null }])
    assert.equal(prefix(instance, { ...journal, allocations: [{ ...closed, ...delta }, reservation] }), false);
  console.log('PASS exact selection and unchanged prefix, no later assignment, no result or debit, closed predecessors');
  const deadline = {
    instance: { initial_parameters: { entry_point: { kind: 'retained_verification' } }, events: [...instance.events, { kind: 'assign' }] },
    entry: { first_failure: 'PROCESS_SESSION_DEADLINE', generation: 1, consumption: { responses_observed: 0 } },
    assessment: { checkpoint: { responses_observed: 0 } },
    configuration: { activity_outputs: { audit_review: 'standard-cycle-audit-report.v1' } },
    frame: { node_id: 'audit_review' }, role: { role: 'auditor', action: 'audit' },
    policy: { mode: 'COMMITTING', independent_review: true, context_isolation_required: true, assurance_profile: 'independent-review.v1' },
  };
  assert.equal(isRetainedAuditDeadline(deadline), true);
  for (const delta of [
    { instance: { ...deadline.instance, initial_parameters: {} } },
    { instance: { ...deadline.instance, events: [...deadline.instance.events, { kind: 'result' }] } },
    { instance: { ...deadline.instance, events: [instance.events[0],
      { kind: 'operation_result', receipt: { ...instance.events[1].receipt, effect_status: 'unknown' } }, { kind: 'assign' }] } },
    { entry: { ...deadline.entry, generation: 2 } },
    { entry: { ...deadline.entry, first_failure: 'PROCESS_SESSION_ANSWER_INVALID' } },
    { entry: { ...deadline.entry, consumption: { responses_observed: 1 } } },
    { assessment: { checkpoint: null } }, { assessment: { checkpoint: { responses_observed: 1 } } },
    { role: { role: 'auditor', action: 'analyze' } }, { role: { role: 'executor', action: 'audit' } },
    { frame: { node_id: 'work' } }, { configuration: { activity_outputs: {} } },
    { policy: { ...deadline.policy, independent_review: false } }, { policy: { ...deadline.policy, context_isolation_required: false } },
    { policy: { ...deadline.policy, mode: 'EXPLORING' } }, { policy: { ...deadline.policy, assurance_profile: null } },
  ]) assert.equal(isRetainedAuditDeadline({ ...deadline, ...delta }), false);
  console.log('PASS first retained audit deadline only, zero observed responses, independent policy and exact selection');
  const control = path.join(configuration.control_root, 'review.g2'), review = path.join(configuration.review_root, 'review.g2-2');
  for (const dir of [control, review]) fs.mkdirSync(dir, { recursive: true });
  const file = path.join(review, 'app.mjs'), publication = path.join(control, '00001-broker-product-republish.json');
  fs.writeFileSync(file, 'export default 7;\n');
  const snapshot = readAgenticProductSnapshot(review, configuration.product_files);
  const evidence = { files: snapshot.map(({ path, bytes, sha256 }) => ({ path, bytes, sha256 })), artifact_sha256: H(snapshot),
    scope: 'Windows controlled product files only; byte-identical broker publication, not a content correction' };
  const copies = () => interruptedAuditCopies(configuration, 2, H(snapshot));
  assert.equal(copies(), null);
  fs.writeFileSync(publication, JSON.stringify({ ...evidence, files: [] }));
  assert.equal(copies(), null);
  fs.writeFileSync(publication, JSON.stringify(evidence));
  assert.match(copies(), /^[a-f0-9]{64}$/);
  assert.equal(interruptedAuditCopies(configuration, 2, H('changed')), null);
  assert.equal(auditPublication(configuration, 2, H(snapshot)), copies());
  fs.appendFileSync(file, 'changed');
  assert.equal(auditPublication(configuration, 2, H(snapshot)), null);
  assert.equal(copies(), null);
  fs.writeFileSync(file, 'export default 7;\n');
  fs.writeFileSync(path.join(control, '00002-native-result.json'), '{}');
  assert.equal(copies(), null);
  console.log('PASS absent or altered evidence, differing review and unexpected output refuse');
  if (process.platform === 'win32') {
    const self = observeLocalProcess(process.pid);
    assert.equal(interruptedAuditOwnerInactive(self, configuration), false);
    assert.equal(interruptedAuditOwnerInactive({ ...self, host: 'foreign-' + self.host }, configuration), false);
    const child = spawnSync(process.execPath, ['--input-type=module', '-e',
      "import { observeLocalProcess } from './src/adapters/runtime/local-process-identity.mjs'; console.log(JSON.stringify(observeLocalProcess(process.pid)))"],
    { cwd: new URL('../../', import.meta.url), windowsHide: true, encoding: 'utf8', timeout: 15000 });
    assert.equal(child.status, 0, child.stderr);
    const ended = JSON.parse(child.stdout);
    assert.equal(ended.pid, child.pid);
    assert.equal(interruptedAuditOwnerInactive(ended, configuration), true);
    assert.equal(interruptedAuditOwnerInactive(ended, { ...configuration, native: { executable: process.execPath } }), false);
    console.log('PASS Windows observation refuses live parent, different host and visible worker image');
  } else console.log('SKIP Windows owner observation');
  console.log('SKIP Native actor, model, provider and complete workflow');
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
