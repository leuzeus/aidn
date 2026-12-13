import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createStandardOperationDisposition } from '../../src/application/runtime/standard-operation-disposition.mjs';
import { observeLocalProcess } from '../../src/adapters/runtime/local-process-identity.mjs';

// A null recovery probe is not an admission. Any actual candidate must still
// read authenticated history and then reobserve the resource fence.
const temporary = fs.realpathSync(os.tmpdir());
const root = fs.mkdtempSync(path.join(temporary, 'aidn-acceptance-probe-'));
const hash = 'a'.repeat(64), held = { record: { state: 'held' } };
let checks = 0;
function probe(fences, readInstance) {
  let reads = 0, histories = 0;
  const port = createStandardOperationDisposition({ targetRoot: root, stateMode: 'db-only',
    artifacts: { resourceFence: () => ({ read: () => {
      const row = fences[Math.min(reads++, fences.length - 1)];
      if (row instanceof Error) throw row;
      return row;
    } }) },
    readInstance: id => { histories++; return readInstance(id); } });
  return { run: () => port.previewAcceptedControl('probe', { expectedSha256: hash }),
    counts: () => ({ fences: reads, histories }) };
}
const unexpected = () => { throw Error('ABSENT_FENCE_MUST_NOT_READ_HISTORY'); };
try {
  for (const fence of [{ record: null }, { record: { state: 'released' } }]) {
    const p = probe([fence], unexpected);
    assert.equal(p.run(), null); assert.deepEqual(p.counts(), { fences: 1, histories: 0 }); checks++;
  }
  {
    const p = probe([held], () => { throw Object.assign(Error('REVOKED_HISTORY'), { code: 'REVOKED_HISTORY' }); });
    assert.throws(p.run, { code: 'REVOKED_HISTORY' }); assert.equal(p.counts().histories, 1); checks++;
  }
  {
    const p = probe([held], () => ({ instance_sha256: 'b'.repeat(64) }));
    assert.throws(p.run, { code: 'PROCESS_REVISION_CONFLICT' }); checks++;
  }
  {
    const p = probe([held, { record: { state: 'released' } }], () => ({ instance_sha256: hash }));
    assert.equal(p.run(), null); assert.deepEqual(p.counts(), { fences: 2, histories: 1 }); checks++;
  }
  {
    const fence = { record: { state: 'held', process_identity: observeLocalProcess(process.pid) } };
    const p = probe([fence], () => ({ instance_sha256: hash }));
    assert.equal(p.run(), null); assert.equal(p.counts().histories, 1); checks++;
  }
  {
    const p = probe([Error('FENCE_UNAVAILABLE')], unexpected);
    assert.throws(p.run, /FENCE_UNAVAILABLE/); assert.equal(p.counts().histories, 0); checks++;
  }
  console.log(JSON.stringify({ status: 'PASS', checks, scope: 'recovery probe only; candidate authentication remains fresh',
    native: 'NOT_RUN', postgres: 'NOT_RUN', full_standard: 'NOT_RUN' }));
} finally {
  assert.equal(path.dirname(root), temporary);
  assert(path.basename(root).startsWith('aidn-acceptance-probe-'));
  fs.rmSync(root, { recursive: true, force: true });
}
