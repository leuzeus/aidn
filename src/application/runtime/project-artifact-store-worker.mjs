import fs from 'node:fs';
import { isMainThread, parentPort } from 'node:worker_threads';

async function execute(input, readOnly, writerRoot = null) {
  try {
    const request = JSON.parse(input ?? fs.readFileSync(0, 'utf8'));
    if (writerRoot !== null && (request.targetRoot !== writerRoot || !['upsert', 'replace', 'compare-and-swap', 'compare-and-delete'].includes(request.action)))
      throw new Error('ARTIFACT_POSTGRES_WRITE_ACTION_REQUIRED');
    if (readOnly && !['get', 'get-many', 'list', 'list-markdown', 'list-paths', 'list-reconciliation'].includes(request.action)) throw new Error('ARTIFACT_POSTGRES_READ_ACTION_REQUIRED');
    const { executeRuntimeArtifactCommand } = await import('./runtime-artifact-command-service.mjs');
    const result = await executeRuntimeArtifactCommand(request);
    return { status: 0, stdout: JSON.stringify({ ok: true, result }) };
  } catch (error) {
    // PostgreSQL exceptions may contain credentials or private document text.
    const candidate = error?.code === 'ARTIFACT_EXECUTION_SCOPE_RESERVED' ? error.code : error?.message;
    const code = /^ARTIFACT_[A-Z_]+$/.test(candidate) ? candidate : 'ARTIFACT_POSTGRES_COMMAND_FAILED';
    return { status: 1, stdout: JSON.stringify({ ok: false, code }) };
  }
}

if (isMainThread && process.send && process.argv[2] === '--session-writer') {
  let busy = false;
  process.once('disconnect', () => process.exit(0));
  process.on('message', async ({ input, maxBytes, deadline }) => {
    if (busy || typeof input !== 'string' || !Number.isSafeInteger(maxBytes) || maxBytes <= 0
      || !Number.isFinite(deadline) || performance.timeOrigin + performance.now() >= deadline) process.exit(1);
    busy = true;
    const result = await execute(input, false, process.argv[3]);
    busy = false;
    if (process.connected) process.send(Buffer.byteLength(result.stdout) <= maxBytes ? result : { status: null });
  });
} else if (isMainThread) {
  const result = await execute(null, false);
  process.stdout.write(result.stdout);
  process.exitCode = result.status;
} else {
  parentPort.on('message', async ({ input, reply, ready, maxBytes }) => {
    const result = await execute(input, true);
    try {
      reply.postMessage(Buffer.byteLength(result.stdout) > maxBytes ? { status: null, error: { code: 'ENOBUFS' } } : result);
    } finally {
      reply.close();
      Atomics.store(ready, 0, 1);
      Atomics.notify(ready, 0);
    }
  });
}
