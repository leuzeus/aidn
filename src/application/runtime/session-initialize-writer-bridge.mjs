import { fork } from 'node:child_process';
import { parentPort, workerData } from 'node:worker_threads';

// The artifact port is synchronous. This thread services IPC while its caller waits.
const child = fork(new URL('./project-artifact-store-worker.mjs', import.meta.url), ['--session-writer', workerData.targetRoot], {
  execArgv: [], windowsHide: true, stdio: ['ignore', 'ignore', 'ignore', 'ipc']
});
let pending, expiry;
function reply(response) {
  clearTimeout(expiry);
  if (!pending) return;
  const { ready, port } = pending;
  pending = null;
  try { port.postMessage(response); }
  finally { port.close(); Atomics.store(ready, 0, 1); Atomics.notify(ready, 0); }
}
function stop() {
  if (child.exitCode === null && child.signalCode === null) child.kill('SIGKILL');
}
child.on('error', () => { stop(); reply({ status: null }); });
child.once('close', () => {
  reply({ status: null });
  parentPort.postMessage({ childClosed: true });
  parentPort.close();
});
child.on('message', response => {
  if (!pending || typeof response?.stdout !== 'string' || Buffer.byteLength(response.stdout) > pending.maxBytes) {
    stop(); reply({ status: null });
  } else reply(response);
});
parentPort.on('message', request => {
  if (request.close) { stop(); return; }
  pending = request;
  const left = request.deadline - (performance.timeOrigin + performance.now());
  if (!child.connected || left <= 0) { stop(); reply({ status: null }); return; }
  expiry = setTimeout(stop, Math.ceil(left));
  const { input, maxBytes, deadline } = request;
  child.send({ input, maxBytes, deadline }, error => { if (error) { stop(); reply({ status: null }); } });
});
