import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { createLocalWorkflowSourceCheckout } from '../../src/adapters/runtime/local-workflow-source-checkout.mjs';
import { createStandardSessionPrPostMergeCheckout } from '../../src/application/runtime/standard-session-pr-post-merge-checkout.mjs';
import { assertPostMergeCheckoutOutput } from '../../src/core/workflow/standard-pr-post-merge-checkout.mjs';
import { shadowHash } from '../../src/core/workflow/shadow-json.mjs';
const parent = fs.realpathSync(os.tmpdir()), base = fs.mkdtempSync(path.join(parent, 'aidn-source-checkout-'));
const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key)));
const nullFile = process.platform === 'win32' ? 'NUL' : '/dev/null';
let cases = 0;
function fixture(name, callbacks) {
  const root = path.join(base, name); fs.mkdirSync(root);
  const git = args => { const r = spawnSync('git', ['-C', root, '-c', 'core.hooksPath=' + nullFile, ...args],
    {env, encoding: 'utf8', windowsHide: true, timeout: 10000, maxBuffer: 65536}); assert.equal(r.status, 0, r.stderr); return r.stdout.trim(); };
  git(['init', '--initial-branch=dev']); git(['config', 'user.name', 'Fixture']); git(['config', 'user.email', 'fixture@example.invalid']); git(['config', 'commit.gpgSign', 'false']);
  fs.writeFileSync(path.join(root, 'product.txt'), 'base\n'); git(['add', 'product.txt']); git(['commit', '-m', 'base']); const source = git(['rev-parse', 'HEAD']);
  git(['switch', '-c', 'session']); fs.writeFileSync(path.join(root, 'product.txt'), 'retained result\n'); git(['commit', '-am', 'session']);
  const session = git(['rev-parse', 'HEAD']);
  const adapter = createLocalWorkflowSourceCheckout({targetRoot: root, environment: env}, callbacks);
  const prepare = () => adapter.prepare({sessionBranch: 'session', sessionHead: session, sourceBranch: 'dev', operationId: 'op_' + 'a'.repeat(40)});
  const observe = () => ({head: git(['rev-parse', 'HEAD']), branch: git(['branch', '--show-current']), refs: git(['show-ref']),
    status: git(['status', '--porcelain=v1', '--untracked-files=all']), product: fs.readFileSync(path.join(root, 'product.txt'), 'utf8'),
    log: fs.readFileSync(path.join(root, '.git/logs/HEAD'), 'utf8')});
  return {root, git, source, session, adapter, prepare, observe};
}
try {
  const f = fixture('nominal'), before = f.observe(), prepared = f.prepare();
  assert.deepEqual(f.observe(), before); cases++;
  await assert.rejects(f.adapter.apply(prepared, {expectPlan: prepared.plan_sha256, assertAuthorized() {}}), {code: 'WORKFLOW_SOURCE_CHECKOUT_AUTHORIZATION_REQUIRED'});
  assert.deepEqual(f.observe(), before); cases++;
  const output = await f.adapter.apply(prepared, {write: true, expectPlan: prepared.plan_sha256, assertAuthorized() {}});
  assert.equal(output.changed, true); assert.equal(output.head, f.source);
  assert.equal(f.observe().branch, 'dev'); assert.equal(f.observe().product, 'base\n');
  assert.equal(f.observe().refs, before.refs); assert.equal(f.observe().status, ''); cases++;
  const after = f.observe(); assert.equal(f.adapter.recover(prepared, {expectPlan: prepared.plan_sha256}).head, f.source);
  assert.deepEqual(f.observe(), after); cases++;
  const ready = f.prepare();
  assert.equal((await f.adapter.apply(ready, {write: true, expectPlan: ready.plan_sha256, assertAuthorized() {}})).changed, false);
  assert.deepEqual(f.observe(), after); cases++;

  // The application binds the accepted merge to the exact Git result. This
  // synthetic accepted-source double supplies no provider authentication.
  const instance = {instance_id: 'fixture', instance_sha256: '1'.repeat(64)}, input = {merge_operation_id: 'op_' + 'b'.repeat(40)};
  const merge = {provider: {pull_request: {base_ref: 'dev', head_ref: 'session', head_oid: f.session}}};
  const receiptSha = '2'.repeat(64), id = 'op_' + 'a'.repeat(40);
  let mutation = null;
  const wrapped = {prepare: () => ready,
    async apply(plan, options) { const value = await f.adapter.apply(plan, options); return mutation ? {...value, ...mutation} : value; },
    recover: (plan, options) => f.adapter.recover(plan, options)};
  const service = createStandardSessionPrPostMergeCheckout({postMerge: {readMergeSource: () => ({merge, receiptSha})},
    reviewPort: {postMergeCheckout: wrapped}, readCurrent: () => instance});
  const preparedService = await service.prepare(instance, input, id);
  const options = {operationId: id, assertAuthorized() {}};
  const recorded = await service.apply(instance, input, preparedService, options);
  assert.equal(recorded.observations.checkout.merge_receipt_sha256, receiptSha);
  assert.equal(recorded.observations.checkout.confirmation, 'already_source'); assert.equal(recorded.effect_status, 'no_effect'); cases++;
  for (const change of [{plan_sha256: '3'.repeat(64)}, {head: f.session}, {session_ref: 'refs/heads/other'}]) {
    mutation = change;
    await assert.rejects(service.apply(instance, input, preparedService, options), {code: 'STANDARD_PR_POST_MERGE_CHECKOUT_POSTIMAGE_CHANGED', effect_status: 'unknown'});
    cases++;
  }
  const wrongEvidence = structuredClone(recorded); wrongEvidence.evidence_refs[0].sha256 = '4'.repeat(64);
  assert.throws(() => assertPostMergeCheckoutOutput(wrongEvidence), {code: 'STANDARD_OPERATION_OUTPUT_INVALID'}); cases++;
  const wrongEffect = structuredClone(recorded); wrongEffect.effect_status = 'confirmed';
  assert.throws(() => assertPostMergeCheckoutOutput(wrongEffect), {code: 'STANDARD_OPERATION_OUTPUT_INVALID'}); cases++;
  assert.deepEqual(f.observe(), after);

  const lost = fixture('lost-return', {afterCheckout() {throw Error('LOST_CHECKOUT_RETURN');}}), lostPlan = lost.prepare();
  await assert.rejects(lost.adapter.apply(lostPlan, {write: true, expectPlan: lostPlan.plan_sha256, assertAuthorized() {}}),
    error => error.message === 'LOST_CHECKOUT_RETURN' && error.effect_status === 'unknown');
  const lostAfter = lost.observe(); assert.equal(lost.adapter.recover(lostPlan, {expectPlan: lostPlan.plan_sha256}).head, lost.source);
  assert.deepEqual(lost.observe(), lostAfter); cases++;
  const cold = createLocalWorkflowSourceCheckout({targetRoot: lost.root, environment: env});
  assert.equal(cold.recover(lostPlan, {expectPlan: lostPlan.plan_sha256}).head, lost.source);
  assert.deepEqual(lost.observe(), lostAfter); cases++;

  const dirty = fixture('dirty'); fs.appendFileSync(path.join(dirty.root, 'product.txt'), 'uncommitted\n'); const dirtyBefore = dirty.observe();
  assert.throws(dirty.prepare, {code: 'WORKFLOW_SOURCE_CHECKOUT_PRECONDITIONS_REQUIRED'}); assert.deepEqual(dirty.observe(), dirtyBefore); cases++;
  const foreign = fixture('foreign'); foreign.git(['switch', '-c', 'foreign']); const foreignBefore = foreign.observe();
  assert.throws(foreign.prepare, {code: 'WORKFLOW_SOURCE_CHECKOUT_BRANCH_REQUIRED'}); assert.deepEqual(foreign.observe(), foreignBefore); cases++;
  const changed = fixture('changed'), changedPlan = changed.prepare();
  changed.git(['update-ref', 'refs/heads/dev', changed.session, changed.source]); const changedBefore = changed.observe();
  await assert.rejects(changed.adapter.apply(changedPlan, {write: true, expectPlan: changedPlan.plan_sha256, assertAuthorized() {}}), {code: 'WORKFLOW_SOURCE_CHECKOUT_PREIMAGE_CHANGED'});
  assert.deepEqual(changed.observe(), changedBefore); cases++;
  const denied = fixture('denied'), deniedPlan = denied.prepare(), deniedBefore = denied.observe();
  await assert.rejects(denied.adapter.apply(deniedPlan, {write: true, expectPlan: deniedPlan.plan_sha256, assertAuthorized() {throw Error('REVOKED');}}), /REVOKED/);
  assert.deepEqual(denied.observe(), deniedBefore); cases++;
  const unowned = fixture('unowned'), unownedPlan = unowned.prepare(); unowned.git(['switch', 'dev']); const unownedAfter = unowned.observe();
  assert.throws(() => unowned.adapter.recover(unownedPlan, {expectPlan: unownedPlan.plan_sha256}), {code: 'WORKFLOW_SOURCE_CHECKOUT_WITNESS_UNAVAILABLE'});
  assert.deepEqual(unowned.observe(), unownedAfter); cases++;
  const tampered = structuredClone(unownedPlan); tampered.plan.observed.current_ref = 'refs/heads/foreign'; tampered.plan_sha256 = shadowHash(tampered.plan);
  assert.throws(() => unowned.adapter.recover(tampered, {expectPlan: tampered.plan_sha256}), {code: 'WORKFLOW_SOURCE_CHECKOUT_PLAN_CHANGED'}); cases++;
  const filters = fixture('filters'); filters.git(['config', 'filter.fixture.smudge', 'unsupported-filter']);
  assert.throws(filters.prepare, {code: 'WORKFLOW_BRANCH_FILTER_CONTEXT_CHANGED'}); cases++;
  const configuredFilters = createLocalWorkflowSourceCheckout({targetRoot: filters.root, environment: env});
  assert.throws(() => configuredFilters.prepare({sessionBranch: 'session', sessionHead: filters.session, sourceBranch: 'dev', operationId: 'op_' + 'b'.repeat(40)}),
    {code: 'WORKFLOW_SOURCE_CHECKOUT_FILTERS_UNSUPPORTED'}); cases++;
  console.log(JSON.stringify({status: 'PASS', cases, real_git: true, references_never_advanced: true, owned_recovery_read_only: true, Native: 'NOT_RUN'}));
} finally {
  const resolved = fs.realpathSync(base); assert(resolved.startsWith(parent + path.sep)); assert(path.basename(resolved).startsWith('aidn-source-checkout-'));
  fs.rmSync(resolved, {recursive: true, force: true});
}
