import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import threads from 'node:worker_threads';
import { syncBuiltinESMExports } from 'node:module';
import { withSessionInitializeWriter, retireUncertainSessionWriter } from '../../src/application/runtime/session-initialize-postgres-writer.mjs';
import { createProjectArtifactStore } from '../../src/application/runtime/project-artifact-store-service.mjs';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'aidn-session-writer-'));
const artifact = { path: 'one.md', content: 'one', content_format: 'utf8', kind: 'other' };
const write = () => createProjectArtifactStore({ targetRoot: root, backend: 'postgres' })
  .compareAndSwapArtifact({ artifact, expectedSha256: null });
const receive = threads.receiveMessageOnPort;
const post = threads.Worker.prototype.postMessage;
const requests = [];
let loseNext = false;
try {
  threads.Worker.prototype.postMessage = function(message, ...args) {
    if (message.port && message.input) requests.push(this.threadId);
    return post.call(this, message, ...args);
  };
  threads.receiveMessageOnPort = function(port) {
    const response = receive(port);
    if (loseNext && response) { loseNext = false; return undefined; }
    return response;
  };
  syncBuiltinESMExports();
  await withSessionInitializeWriter(root, async () => {
    assert.throws(write, /ARTIFACT_BACKEND_CHANGED/);
    assert.throws(write, /ARTIFACT_BACKEND_CHANGED/);
    loseNext = true;
    assert.throws(write, /ARTIFACT_POSTGRES_WORKER_UNAVAILABLE/);
    assert.throws(write, /ARTIFACT_POSTGRES_WORKER_UNAVAILABLE/);
    assert.equal(requests.length, 3);
    await retireUncertainSessionWriter();
    assert.throws(write, /ARTIFACT_BACKEND_CHANGED/);
    assert.equal(requests.length, 3);
  });
  assert.equal(new Set(requests).size, 1);
  assert.deepEqual(fs.readdirSync(root), []);
} finally {
  threads.Worker.prototype.postMessage = post;
  threads.receiveMessageOnPort = receive;
  syncBuiltinESMExports();
  fs.rmdirSync(root);
}
console.log('PASS scoped session writer: one transport, current backend refusals, no resubmit after lost reply, observed child exit and ordinary result transport.');
