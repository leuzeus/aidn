import path from 'node:path';
import { AsyncLocalStorage } from 'node:async_hooks';
import { MessageChannel, receiveMessageOnPort, Worker } from 'node:worker_threads';

const scope = new AsyncLocalStorage();
const unavailable = () => new Error('ARTIFACT_POSTGRES_WORKER_UNAVAILABLE');

// Stores are opened per artifact. Only this action can share their write transport.
export async function withSessionInitializeWriter(root, effect) {
  const targetRoot = path.resolve(root);
  let bridge, exited, launch, uncertain = false, closing = false, retired = false, completed = false;
  function close() {
    if (!closing) { closing = true; bridge?.postMessage({ close: true }); }
    return exited;
  }
  function select() {
    if (completed) throw unavailable();
    if (retired) return null;
    if (uncertain) throw unavailable();
    // Fall back to the ordinary per-call launch if its environment changed.
    if (launch && (process.cwd() !== launch.cwd || Object.keys(process.env).length !== Object.keys(launch.env).length
      || Object.keys(launch.env).some(key => process.env[key] !== launch.env[key]))) return null;
    return write;
  }
  function write(input, timeout, maxBytes) {
    const deadline = performance.timeOrigin + performance.now() + timeout;
    const ready = new Int32Array(new SharedArrayBuffer(4));
    const { port1, port2 } = new MessageChannel();
    try {
      if (!bridge) {
        launch = { cwd: process.cwd(), env: { ...process.env } };
        bridge = new Worker(new URL('./session-initialize-writer-bridge.mjs', import.meta.url), {
          execArgv: [], env: launch.env, workerData: { targetRoot }
        });
        exited = new Promise(resolve => {
          let childClosed = false;
          bridge.once('message', message => { childClosed = message?.childClosed === true; });
          bridge.once('error', () => { uncertain = true; });
          bridge.once('exit', () => resolve(childClosed));
        });
      }
      bridge.postMessage({ input, maxBytes, deadline, ready, port: port2 }, [port2]);
      const left = deadline - (performance.timeOrigin + performance.now());
      if (left > 0 && Atomics.wait(ready, 0, 0, left) !== 'timed-out' && performance.timeOrigin + performance.now() < deadline) {
        const response = receiveMessageOnPort(port1)?.message;
        if ([0, 1].includes(response?.status)) return response;
      }
      throw unavailable();
    } catch {
      uncertain = true;
      close();
      throw unavailable();
    } finally { port1.close(); port2.close(); }
  }
  function retireUncertain() {
    if (!uncertain) return;
    return Promise.resolve(close()).then(childClosed => {
      if (childClosed !== true) throw unavailable();
      retired = true;
    });
  }
  try { return await scope.run({ targetRoot, select, retireUncertain }, effect); }
  finally { completed = true; await close(); }
}

export function sessionInitializeWriter(targetRoot) {
  const active = scope.getStore();
  return active?.targetRoot === targetRoot ? active.select() : null;
}

// Business dispatch has returned its outcome. Wait for the failed writer to exit
// before the host uses its ordinary transport to persist that result.
export function retireUncertainSessionWriter() {
  return scope.getStore()?.retireUncertain();
}
