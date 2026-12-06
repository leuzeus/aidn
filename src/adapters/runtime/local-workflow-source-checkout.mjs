import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { agentRunPhysicalPath, readAgentRunFile } from '../../application/runtime/agent-run-configuration-service.mjs';
import { createLocalWorkflowBranchIntegration } from './local-workflow-branch-integration.mjs';
import { checkShadowJson, shadowHash } from '../../core/workflow/shadow-json.mjs';

const fail = (code, effect_status = 'no_effect') => { throw Object.assign(Error(code), { code, effect_status }); };
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const key = value => process.platform === 'win32' ? value.toLowerCase() : value;

// A checkout, never a branch advance. Git owns its worktree/index transaction;
// the private operation owns branch locks and an exact HEAD reflog marker.
export function createLocalWorkflowSourceCheckout({ targetRoot, environment = process.env, gitExecutable = 'git' }, { afterCheckout = null } = {}) {
  const root = agentRunPhysicalPath(path.resolve(targetRoot), { directory: true });
  const local = createLocalWorkflowBranchIntegration({ targetRoot: root, environment }, { gitExecutable, isolatedConfig: true });
  const nullFile = process.platform === 'win32' ? 'NUL' : '/dev/null';
  const env = { ...Object.fromEntries(Object.entries(environment).filter(([name]) => !/^GIT_/i.test(name))),
    GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: nullFile, GIT_NO_REPLACE_OBJECTS: '1', GIT_TERMINAL_PROMPT: '0', GIT_OPTIONAL_LOCKS: '0' };
  const fixed = ['--literal-pathspecs', '-C', root, '-c', 'core.hooksPath=' + nullFile,
    '-c', 'core.fsmonitor=false', '-c', 'core.logAllRefUpdates=true', '-c', 'gc.auto=0', '-c', 'maintenance.auto=false'];
  function git(args, extraEnv = {}) {
    const result = spawnSync(gitExecutable, [...fixed, ...args], { env: { ...env, ...extraEnv }, windowsHide: true,
      encoding: 'utf8', timeout: 10000, maxBuffer: 262144, stdio: 'pipe' });
    if (result.error || result.signal || result.status !== 0) fail('WORKFLOW_SOURCE_CHECKOUT_GIT_UNAVAILABLE');
    return result.stdout.trimEnd();
  }
  function repository() {
    const paths = git(['rev-parse', '--path-format=absolute', '--show-toplevel', '--absolute-git-dir', '--git-common-dir']).split(/\r?\n/);
    if (paths.length !== 3 || key(path.resolve(paths[0])) !== key(root)) fail('WORKFLOW_SOURCE_CHECKOUT_REPOSITORY_INVALID');
    return shadowHash(paths.map(name => { const real = agentRunPhysicalPath(name, { directory: true }), stat = fs.statSync(real, { bigint: true });
      return [real, String(stat.dev), String(stat.ino)]; }));
  }
  const repositorySha = repository();
  const gitPath = name => agentRunPhysicalPath(git(['rev-parse', '--path-format=absolute', '--git-path', name]), { missing: true });
  function headLog() {
    const name = gitPath('logs/HEAD');
    return fs.existsSync(name) ? readAgentRunFile(name, { json: false, maxBytes: 4194304 }).value : Buffer.alloc(0);
  }
  function active(signal) { if (signal?.aborted) fail('WORKFLOW_SOURCE_CHECKOUT_ABORTED'); }
  function inspect(plan, owned = []) {
    if (repository() !== repositorySha) fail('WORKFLOW_SOURCE_CHECKOUT_REPOSITORY_CHANGED');
    const view = local.inspect({ source_branch: plan.session_branch, target_branch: plan.source_branch });
    for (const lock of owned) {
      if (fs.lstatSync(lock.path).nlink !== 1 || fs.readFileSync(lock.path, 'utf8') !== lock.token) fail('WORKFLOW_SOURCE_CHECKOUT_LOCK_CHANGED');
      if (lock.ref === view.source_ref) view.source_lock_present = false;
    }
    if (!view.clean || view.lock_present || view.source_lock_present || view.source_symbolic || view.target_symbolic
      || view.target_checked_out_elsewhere || view.source_head !== plan.session_head)
      fail('WORKFLOW_SOURCE_CHECKOUT_PRECONDITIONS_REQUIRED');
    return view;
  }
  function checked(prepared, expectPlan) {
    const plan = prepared?.plan;
    if (!plan || prepared?.can_apply !== true || checkShadowJson(plan) || prepared.plan_sha256 !== expectPlan || shadowHash(plan) !== expectPlan
      || plan.repository_sha256 !== repositorySha || !/^op_[a-f0-9]{40}$/.test(plan.operation_id ?? '')
      || !plan.observed || Object.keys(plan).sort().join(',') !== 'observed,operation_id,repository_sha256,session_branch,session_head,source_branch')
      fail('WORKFLOW_SOURCE_CHECKOUT_PLAN_CHANGED');
    const view = plan.observed;
    if (view.source_branch !== plan.session_branch || view.target_branch !== plan.source_branch || view.source_head !== plan.session_head
      || ![view.source_ref, view.target_ref].includes(view.current_ref)
      || view.head !== (view.current_ref === view.source_ref ? view.source_head : view.target_head)
      || view.current_ref !== view.target_ref && view.filter_context_sha256 !== digest(Buffer.alloc(0)))
      fail('WORKFLOW_SOURCE_CHECKOUT_PLAN_CHANGED');
    return plan;
  }
  const marker = (plan, hash) => 'AIDN-SourceCheckout: ' + plan.operation_id + ' ' + hash;
  function fresh(plan, owned = []) {
    const view = inspect(plan, owned);
    if (shadowHash(view) !== shadowHash(plan.observed)) fail('WORKFLOW_SOURCE_CHECKOUT_PREIMAGE_CHANGED');
    return view;
  }
  function proof(plan, hash, owned = []) {
    const view = inspect(plan, owned), before = plan.observed;
    if (before.current_ref === before.target_ref) {
      if (shadowHash(view) !== shadowHash(before)) fail('WORKFLOW_SOURCE_CHECKOUT_PREIMAGE_CHANGED');
    } else {
      const bytes = headLog(), prefix = before.head_reflog;
      const added = bytes.subarray(prefix.byte_length).toString('utf8').split('\n');
      if (view.current_ref !== before.target_ref || view.head !== before.target_head || view.source_head !== before.source_head
        || view.target_head !== before.target_head || view.worktree_bindings_sha256 !== before.worktree_bindings_sha256
        || view.filter_context_sha256 !== before.filter_context_sha256 || shadowHash(view.target_reflog) !== shadowHash(before.target_reflog)
        || digest(bytes.subarray(0, prefix.byte_length)) !== prefix.sha256 || added.length !== 2 || added[1] !== ''
        || !added[0].startsWith(before.head + ' ' + before.target_head + ' ') || !added[0].endsWith('\t' + marker(plan, hash)))
        fail('WORKFLOW_SOURCE_CHECKOUT_WITNESS_UNAVAILABLE', 'unknown');
    }
    return { previous_ref: before.current_ref, previous_head: before.head, source_ref: before.target_ref, head: view.head,
      session_ref: before.source_ref, session_head: view.source_head, index_sha256: view.index_sha256, plan_sha256: hash };
  }
  return Object.freeze({
    prepare({ sessionBranch, sessionHead, sourceBranch, operationId }) {
      if (sessionBranch === sourceBranch || !/^op_[a-f0-9]{40}$/.test(operationId ?? '')) fail('WORKFLOW_SOURCE_CHECKOUT_SUBJECT_INVALID');
      const plan = { operation_id: operationId, repository_sha256: repositorySha, session_branch: sessionBranch,
        session_head: sessionHead, source_branch: sourceBranch };
      const view = inspect(plan);
      if (![view.source_ref, view.target_ref].includes(view.current_ref) || view.head !== (view.current_ref === view.source_ref ? view.source_head : view.target_head))
        fail('WORKFLOW_SOURCE_CHECKOUT_BRANCH_REQUIRED');
      if (view.current_ref !== view.target_ref && view.filter_context_sha256 !== digest(Buffer.alloc(0)))
        fail('WORKFLOW_SOURCE_CHECKOUT_FILTERS_UNSUPPORTED');
      plan.observed = view;
      return { can_apply: true, plan, plan_sha256: shadowHash(plan) };
    },
    async apply(prepared, { write = false, expectPlan, signal, assertAuthorized } = {}) {
      if (write !== true || typeof assertAuthorized !== 'function') fail('WORKFLOW_SOURCE_CHECKOUT_AUTHORIZATION_REQUIRED');
      const plan = checked(prepared, expectPlan); active(signal); fresh(plan);
      await assertAuthorized(); active(signal); fresh(plan);
      if (plan.observed.current_ref === plan.observed.target_ref) return { ...proof(plan, expectPlan), changed: false };
      const owned = []; let attempted = false, primary = null;
      try {
        for (const ref of [plan.observed.source_ref, plan.observed.target_ref]) {
          const name = gitPath(ref + '.lock'), token = randomUUID();
          fs.mkdirSync(path.dirname(name), { recursive: true });
          fs.writeFileSync(name, token, { flag: 'wx', mode: 0o600 }); owned.push({ ref, path: name, token });
        }
        fresh(plan, owned); await assertAuthorized(); active(signal); fresh(plan, owned);
        attempted = true;
        git(['switch', '--no-overwrite-ignore', '--', plan.source_branch], { GIT_REFLOG_ACTION: marker(plan, expectPlan) });
        afterCheckout?.();
        return { ...proof(plan, expectPlan, owned), changed: true };
      } catch (cause) { primary = cause; cause.effect_status = attempted ? 'unknown' : 'no_effect'; throw cause; }
      finally {
        try { for (const lock of owned.reverse()) {
          if (fs.lstatSync(lock.path).nlink !== 1 || fs.readFileSync(lock.path, 'utf8') !== lock.token) fail('WORKFLOW_SOURCE_CHECKOUT_LOCK_CHANGED');
          fs.unlinkSync(lock.path);
        } } catch (cause) { if (!primary) { cause.effect_status = attempted ? 'unknown' : 'no_effect'; throw cause; } }
      }
    },
    recover(prepared, { expectPlan, signal } = {}) { const plan = checked(prepared, expectPlan); active(signal); return proof(plan, expectPlan); },
  });
}
