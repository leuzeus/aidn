import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash, generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { execFileSync, spawnSync, fork } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createFreshStandardWorkflowFixture } from './standard-workflow-fixture-lib.mjs';
import { createGithubReviewFixture } from './github-review-evidence-fixture-lib.mjs';
import { createAgenticProcessStore } from '../../src/adapters/runtime/agentic-process-store.mjs';
import { createProcessControlInboxStore } from '../../src/adapters/runtime/process-control-inbox-store.mjs';
import { createProcessDecisionInboxStore } from '../../src/adapters/runtime/process-decision-inbox-store.mjs';
import { createProcessDispatchRecordStore } from '../../src/adapters/runtime/process-dispatch-record-store.mjs';
import { observeLocalProcessOwner } from '../../src/adapters/runtime/local-process-identity.mjs';
import { createProcessOperationJournalStore } from '../../src/adapters/runtime/process-operation-journal-store.mjs';
import { assertStandardOperationOutput } from '../../src/core/workflow/standard-operation-contracts.mjs';
import { createStandardHostAuthority } from '../../src/adapters/runtime/standard-host-authority.mjs';
import { createStandardProcessAuthority } from '../../src/application/runtime/standard-process-authority.mjs';
import { resolveStandardProcessInput } from '../../src/application/runtime/standard-process-inputs.mjs';
import { createStandardPrReviewControlSource } from '../../src/application/runtime/standard-session-pr-review-control-source.mjs';
import { createStandardSessionPrReviewContentObservation } from '../../src/application/runtime/standard-session-pr-review-observe.mjs';
import { loadStandardWorkflowAssets } from '../../src/application/runtime/standard-workflow-composition.mjs';
import { createStandardWorkflowMixedHost } from '../../src/application/runtime/standard-workflow-mixed-composition.mjs';
import { runStandardWorkflowAction } from '../../src/application/runtime/standard-workflow-entry.mjs';
import { agenticProcessImplementationPins } from '../../src/application/runtime/agentic-process-implementation-pins.mjs';
import { CODEX_STARTUP_ENVIRONMENT_PROFILES } from '../../src/core/agents/codex-startup-arguments.mjs';
import { createStandardWorkflowOperationHost } from '../../src/application/runtime/standard-workflow-operation-host.mjs';
import { standardWorkflowOperationBindings } from '../../src/application/runtime/standard-workflow-operations.mjs';
import { advanceAgenticProcess, inspectAgenticProcess } from '../../src/core/workflow/agentic-process.mjs';
import { simulateAgenticProcess } from '../../src/core/workflow/agentic-process-simulation.mjs';
import { processModelIdentity } from '../../src/core/workflow/process-call-model.mjs';
import { controlDelivery, controlReservationId } from '../../src/core/workflow/process-control-inbox.mjs';
import { createStandardControlInbox } from '../../src/application/runtime/standard-workflow-control-inbox.mjs';
import { decisionInboxId } from '../../src/core/workflow/process-decision-inbox.mjs';
import { createOperationJournalSigner, operationJournalId, operationOutputRef } from '../../src/core/workflow/process-operation-journal.mjs';
import { shadowHash } from '../../src/core/workflow/shadow-json.mjs';
import { artifactContentHash, artifactMetadataHash } from '../../src/core/workflow/artifact-compare-swap.mjs';
import { createProjectArtifactStore } from '../../src/application/runtime/project-artifact-store-service.mjs';
import { buildCanonicalFromMarkdown } from '../../src/lib/workflow/markdown-render-lib.mjs';
import { renderStandardSessionPrRecord } from '../../src/core/workflow/standard-session-pr-record.mjs';
import { runStartSessionAdmitUseCase } from '../../src/application/runtime/start-session-admit-use-case.mjs';
import { runPrOrchestrateAdmitUseCase } from '../../src/application/runtime/pr-orchestrate-admit-use-case.mjs';
import { runCycleCreateAdmitUseCase } from '../../src/application/runtime/cycle-create-admit-use-case.mjs';
import { readStandardPostMergeContinuity } from '../../src/application/runtime/standard-post-merge-continuity.mjs';
import { standardPrIncidentId } from '../../src/application/runtime/standard-pr-incident-evidence.mjs';
import { createStandardWorkflowArtifacts, STANDARD_ARTIFACT_MAX_BYTES } from '../../src/application/runtime/standard-workflow-artifacts.mjs';
import { decodePrIncidentClosurePlan } from '../../src/core/workflow/standard-pr-incident-close.mjs';
import { preWriteAdmit } from '../runtime/pre-write-admit.mjs';
import { qualifyPostMergeFormWait } from './codex-form-post-merge-fixture-lib.mjs';

const { model: published } = loadStandardWorkflowAssets();
const bindings = new Map(standardWorkflowOperationBindings().map(binding => [binding.id, binding]));
const publishedModels = [published, ...published.call_targets.map(row => row.model)];
const target = published.call_targets.find(row => row.model_id === 'aidn-standard-pr-review-completion');
const captureTarget = published.call_targets.find(row => row.model_id === 'aidn-standard-pr-review-capture');
const pretriageTarget = published.call_targets.find(row => row.model_id === 'aidn-standard-pr-pretriage-completion');
const externalRef = 'aidn:external-merge';
const eventRef = 'REVIEW_fixture';
const response = 'Technical reply from the accepted fixture triage.';
const mergeOid = 'c'.repeat(40), baseTip = 'd'.repeat(40), advancedBase = 'f'.repeat(40);
const dummy = 'op_' + 'a'.repeat(40);
const pin = path => ({ path, sha256: createHash('sha256').update(fs.readFileSync(path)).digest('hex') });
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const save = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
const incidentModeArguments = process.argv.filter(value => value.startsWith('--incident-state-mode='));
const incidentStateMode = incidentModeArguments[0]?.slice('--incident-state-mode='.length) ?? 'dual';
const continuationRaceArguments = process.argv.filter(value => value.startsWith('--incident-continuation-race='));
const continuationRace = continuationRaceArguments[0]?.slice('--incident-continuation-race='.length) ?? null;
const continuationHistoryArguments = process.argv.filter(value => value.startsWith('--incident-continuation-history='));
const continuationHistory = continuationHistoryArguments[0]?.slice('--incident-continuation-history='.length) ?? null;
if (continuationRaceArguments.length > 1 || continuationRace !== null && !['reserved', 'active-owner'].includes(continuationRace)
  || continuationHistoryArguments.length > 1 || continuationHistory !== null && !['rewrite', 'reorder', 'truncate'].includes(continuationHistory))
  throw Error('FIXTURE_INCIDENT_CONTINUATION_RACE_UNSUPPORTED');
const continuationCutArguments = process.argv.filter(value => value.startsWith('--incident-continuation-cut='));
const continuationCut = continuationCutArguments[0]?.slice('--incident-continuation-cut='.length) ?? null;
if (continuationCutArguments.length > 1 || continuationCut !== null && !['disposition_recorded', 'disposition_receipted', 'disposition_acceptance_committed'].includes(continuationCut))
  throw Error('FIXTURE_INCIDENT_CONTINUATION_CUT_UNSUPPORTED');
if (incidentModeArguments.length > 1 || !['dual', 'db-only'].includes(incidentStateMode)
  || incidentModeArguments.length && (!['--case=external-premerge', '--case=external-pretriage-session'].includes(process.argv[2])
    || !['--incident-receipt-loss', '--incident-partial-write'].some(flag => process.argv.includes(flag))))
  throw Error('FIXTURE_INCIDENT_STATE_MODE_UNSUPPORTED');

// The reduced entry retains the published PR completion targets unchanged.
function fixtureModel(prefix, fetchOnly, external = false, pretriage = false) {
  const corrective = prefix === 'correction';
  const update = corrective ? 'correction_pr_redelivery_push' : 'session_pr_update_push';
  const observe = prefix + '_pr_review_observe', wait = prefix + '_pr_review_wait', receive = prefix + '_pr_review_receive';
  const select = prefix + '_pr_triage_select', triage = prefix + '_pr_triage_evaluate', call = prefix + '_pr_effects_pending';
  const waitNode = captureTarget.model.nodes[0];
  const reviewNodes = captureTarget.model.nodes.slice(0, 3).map(row => {
    const rename = id => id.replace('session_pr_', prefix + '_pr_');
    return { ...row, id: rename(row.id), ...(row.branches ? { branches: row.branches.slice(0, 2)
      .map(branch => ({ ...branch, node_id: rename(branch.node_id) })) } : {}) };
  });
  const node = id => {
    const value = publishedModels.flatMap(model => model.nodes).find(row => row.id === id) ?? reviewNodes.find(row => row.id === id);
    const changedTarget = [target, pretriageTarget].find(row => row.model_id === value?.target?.model_id);
    return changedTarget ? { ...value, target: { ...value.target, model_sha256: changedTarget.model_sha256 } } : value;
  };
  const literal = value => ({ source: 'literal', value });
  const input = (id, fields) => ({ node_id: id, fields: Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, literal(value)])) });
  const fields = id => published.data_bindings.inputs.find(row => row.node_id === id);
  if (pretriage) {
    const capture = prefix + '_pr_review_capture', route = prefix + '_pr_review_event_route';
    const choice = prefix + '_pr_pretriage_route', nominal = prefix + '_pr_nominal_review';
    const externalCall = prefix + '_pr_pretriage_completion';
    const root = { id: 'fixture', kind: 'sequence', participant_ref: 'project',
      children: ['session_pr_open', update, observe, capture, route, choice] };
    const nodes = [root, ...root.children.map(node), node(externalCall), { ...node(nominal), children: [receive] }, node(receive)];
    const model = { contract_version: published.contract_version, model_id: 'fixture-r08-pretriage', revision: 1,
      participants: published.participants, policies: [], roles: [], entry: root.id, nodes,
      operation_pins: Object.fromEntries(nodes.filter(row => row.binding_ref).map(row => [row.binding_ref, published.operation_pins[row.binding_ref]])),
      call_targets: [captureTarget, pretriageTarget], data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: [
        input('session_pr_open', { contract_version: bindings.get('session_pr_open').input_contract, push_operation_id: dummy }),
        input(update, { contract_version: bindings.get(node(update).binding_ref).input_contract,
          ...(corrective ? { integration_operation_id: dummy, cycle_operation_id: dummy } : { checkpoint_operation_id: dummy }) }),
        ...[observe, capture, route, externalCall, receive].map(fields),
      ] } };
    return { model, update, observe, capture, wait: waitNode.id, call: externalCall, receive };
  }
  if (fetchOnly) {
    const entry = target.model.nodes.find(row => row.id === target.model.entry);
    const children = ['pr_merge_execute', ...entry.children.slice(entry.children.indexOf('pr_merge_basis'))];
    const byId = new Map(target.model.nodes.map(row => [row.id, row]));
    const subtree = id => {
      const row = byId.get(id);
      return [row, ...(row.children ?? row.branches?.map(branch => branch.node_id) ?? []).flatMap(subtree)];
    };
    const exact = children.flatMap(subtree), ids = new Set(exact.map(row => row.id));
    const child = { ...target.model, model_id: 'fixture-post-merge-target', nodes: [
      { ...entry, children }, ...exact,
    ], operation_pins: Object.fromEntries(exact.filter(row => row.binding_ref).map(row => [row.binding_ref, target.model.operation_pins[row.binding_ref]])),
    data_bindings: { ...target.model.data_bindings, inputs: [
      { node_id: 'pr_merge_execute', fields: { ...input('pr_merge_execute', {
        contract_version: 'standard-pr-merge-execute-input.v1', checks_operation_id: dummy, consent_operation_id: dummy,
      }).fields, triage_operation_id: { source: 'parameter', key: 'triage_operation_id', path: [] } } },
      ...target.model.data_bindings.inputs.filter(row => ids.has(row.node_id) && row.node_id !== 'pr_merge_execute'),
    ] } };
    const identity = processModelIdentity(child);
    const model = { contract_version: published.contract_version, model_id: 'fixture-r09', revision: 1, participants: published.participants,
      policies: [], roles: [], entry: 'fixture', nodes: [
        { id: 'fixture', kind: 'sequence', participant_ref: 'project', children: ['session_pr_open', triage, call] },
        node('session_pr_open'), node(triage), { ...node(call), target: identity },
      ], operation_pins: { session_pr_open: publishedModels.find(model => model.operation_pins.session_pr_open).operation_pins.session_pr_open, [node(triage).binding_ref]: published.operation_pins[node(triage).binding_ref] },
      call_targets: [{ ...identity, model: child }],
      data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: [
        input('session_pr_open', { contract_version: bindings.get('session_pr_open').input_contract, push_operation_id: dummy }),
        input(triage, { contract_version: bindings.get(node(triage).binding_ref).input_contract, report_occurrence_id: 'fixture_report' }),
        fields(call),
      ] } };
    return { model, triage, call };
  }
  const root = { id: 'fixture', kind: 'sequence', participant_ref: 'project', children: [...(external ? ['session_pr_open'] : []), update, observe, wait, receive, select, triage, call] };
  const nodes = [root, ...root.children.map(node), ...node(wait).branches.map(branch => node(branch.node_id))];
  const model = { contract_version: published.contract_version, model_id: 'fixture-r08', revision: 1, participants: published.participants,
    policies: [], roles: [], entry: root.id, nodes,
    operation_pins: Object.fromEntries(nodes.filter(row => row.binding_ref).map(row => [row.binding_ref, published.operation_pins[row.binding_ref]])),
    call_targets: [target], data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: [
      ...(external ? [input('session_pr_open', { contract_version: bindings.get('session_pr_open').input_contract, push_operation_id: dummy })] : []),
      input(update, { contract_version: bindings.get(node(update).binding_ref).input_contract,
        ...(corrective ? { integration_operation_id: dummy, cycle_operation_id: dummy } : { checkpoint_operation_id: dummy }) }),
      fields(observe), fields(receive), fields(select),
      input(triage, { contract_version: bindings.get(node(triage).binding_ref).input_contract, report_occurrence_id: 'fixture_report' }),
      fields(call),
    ] } };
  return { model, update, observe, wait, receive, select, triage, call };
}

function open(base, { initializeKey = false, providerNow, closeReceiptLoss = false, cutBoundary = null, concurrencyBoundary = null } = {}) {
  const configurationFile = path.join(base, 'configuration.json');
  const data = json(configurationFile);
  const { configuration, binding, pr, prefix, behavior, submittedAt, fetchFixture } = data;
  const pretriage = behavior.startsWith('external-pretriage-');
  const exception = behavior.startsWith('exception-'), external = behavior.startsWith('external-');
  const instanceId = configuration.instance_id, targetRoot = configuration.target_root;
  const options = { targetRoot, stateMode: data.state_mode ?? 'dual' };
  assert.equal(createStandardWorkflowArtifacts({ targetRoot }).describe().state_mode, options.stateMode);
  const providerFile = path.join(base, 'provider.json'), state = json(providerFile);
  const fixture = createGithubReviewFixture({ workingDirectory: base, pullRequest: pr });
  const review = fixture.state.reviews[0];
  Object.assign(review, { submittedAt, updatedAt: submittedAt, author: {
    id: binding.reviewer.node_id, login: binding.reviewer.login, __typename: binding.reviewer.type,
  } });
  const author = { ...review.author };
  const rootComment = { id: 'C_root', author, body: 'Inline finding.', createdAt: submittedAt, updatedAt: submittedAt,
    publishedAt: submittedAt, state: 'SUBMITTED', isMinimized: false, commit: { oid: pr.head_oid }, originalCommit: { oid: pr.head_oid }, replyTo: null };
  const roots = exception || prefix === 'session' && behavior === 'normal'
    ? [rootComment, { ...rootComment, id: 'C_other' }] : [rootComment];
  const connection = nodes => ({ nodes, totalCount: nodes.length, pageInfo: { hasNextPage: false, endCursor: null } });
  const ok = value => ({ status: 0, stdout: typeof value === 'string' ? value : JSON.stringify(value) });
  let permitted, denied = false, revokeAt = null, grants = 0, calls = 0, crash = false, interruptCapture = false;
  let onceDeniedPredicate = null;
  const providerTransport = {
    runGithub() { assert.fail('Unexpected GitHub effect'); },
    runRemoteGit(executable, args) {
      assert.ok(fetchFixture, 'Unexpected Git transport');
      assert.equal(executable, binding.git.path);
      const separator = args.indexOf('--');
      assert.equal(args[separator + 1], 'https://github.com/fixture/repository.git');
      const localUrl = pathToFileURL(fetchFixture.remote).href;
      const request = args.at(-1);
      if (args.includes('ls-remote'))
        return ok(execFileSync(executable, ['-C', targetRoot, 'ls-remote', '--refs', '--', localUrl, request], { encoding: 'utf8', windowsHide: true }));
      assert.deepEqual(args.slice(args.indexOf('fetch'), separator), ['fetch', '--no-write-fetch-head', '--no-tags', '--no-prune',
        '--no-recurse-submodules', '--no-auto-maintenance', '--refmap=']);
      execFileSync(executable, ['-C', targetRoot, ...args.slice(args.indexOf('fetch'), separator), '--', localUrl, request],
        { encoding: 'utf8', windowsHide: true, stdio: 'pipe' });
      state.fetchSends = (state.fetchSends ?? 0) + 1;
      save(providerFile, state);
      return ok('');
    },
    async runGithubRead(binary, args, options) {
      assert.equal(binary, binding.gh.path);
      calls++;
      if (args[0] === 'auth') return ok('fixture-only-token');
      if (args.at(-1) === 'user') return ok({ node_id: binding.actor.node_id, login: binding.actor.login });
      if (args.at(-1) === 'repos/fixture/repository') return ok({ node_id: pr.repository_id, full_name: 'fixture/repository' });
      const endpoint = args.at(-1), currentBase = state.currentBase ?? pr.base_oid, target = state.currentTarget ?? pr.base_branch;
      if (args[0] === 'api' && args[1] === '--hostname') {
        assert.deepEqual(args.slice(0, -1), ['api', '--hostname', 'github.com', '--method', 'GET']);
        const commit = 'repos/fixture/repository/commits/' + pr.head_oid;
        if (endpoint === commit + '/check-runs?filter=all&per_page=100') {
          const runs = [{ name: 'Required CI', node_id: state.checkId ?? 'CR_ci',
            head_sha: pr.head_oid, app: { node_id: 'A_ci' }, details_url: state.checkDetails ?? 'https://example.com/ci',
            status: state.pendingCheck ? 'in_progress' : 'completed', conclusion: state.pendingCheck ? null : state.failedCheck ? 'failure' : 'success' }];
          return ok({ total_count: runs.length, check_runs: runs });
        }
        if (endpoint === commit + '/status?per_page=100') return ok({ sha: pr.head_oid, total_count: 0, statuses: [] });
        if (endpoint === 'repos/fixture/repository/compare/' + pr.base_oid + '...' + currentBase + '?per_page=1') {
          return ok({ status: state.baseHistory ?? 'ahead', behind_by: state.baseHistory === 'diverged' ? 1 : 0, ahead_by: 2,
            base_commit: { sha: pr.base_oid }, merge_base_commit: { sha: pr.base_oid } });
        }
        assert.equal(endpoint, 'repos/fixture/repository/pulls/' + pr.number);
        return ok({ node_id: pr.node_id, number: pr.number, state: 'open', draft: false, merged: false,
          head: { ref: pr.head_branch, sha: state.wrongHead ?? pr.head_oid, repo: { node_id: pr.repository_id } },
          base: { ref: target, sha: currentBase, repo: { node_id: pr.repository_id } } });
      }
      const { query, variables } = JSON.parse(options.input);
      const externalMerge = external && state.mergeVisible ? {
        state: 'MERGED', merged: true, mergedAt: state.mergedAt,
        mergeCommit: { oid: fetchFixture.merged, messageBody: 'External fixture merge',
          parents: connection(state.squashed ? [{ oid: pr.base_oid }] : [{ oid: state.wrongBase ?? pr.base_oid }, { oid: pr.head_oid }]) },
        baseRef: { target: { oid: state.advancedTip ?? fetchFixture.merged } },
      } : {};
      if (query.startsWith('query AidnPrMerge')) return ok({ data: { repository: {
        id: state.wrongRepo ?? pr.repository_id, nameWithOwner: 'fixture/repository',
        pullRequest: { id: pr.node_id, number: pr.number, headRefOid: state.wrongHead ?? pr.head_oid, headRefName: pr.head_branch,
          baseRefName: target, headRepository: { id: pr.repository_id }, isDraft: false, state: 'OPEN',
          merged: false, mergedAt: null, mergeCommit: null, mergeable: 'MERGEABLE', mergeStateStatus: state.mergeStateStatus ?? 'CLEAN',
          mergeQueue: state.queued ? { url: 'https://example.com/queue' } : null,
          autoMergeRequest: null, baseRef: { target: { oid: state.baseMoved ? baseTip : currentBase } },
          ...(state.mergeVisible && !external ? { state: 'MERGED', merged: true, mergedAt: state.mergedAt,
            mergedBy: { id: binding.actor.node_id, login: binding.actor.login },
            mergeCommit: { oid: mergeOid, messageBody: state.external ? 'External merge' : state.mergeBody,
              parents: connection([{ oid: state.mergedFromBase ?? pr.base_oid }, { oid: pr.head_oid }]) },
            baseRef: { target: { oid: baseTip } } } : {}),
          ...(state.closed ? { state: 'CLOSED' } : {}), ...externalMerge },
      } } });
      if (query.startsWith('query AidnPrReviewEvent')) {
        assert.deepEqual(variables, { id: eventRef });
        return ok({ data: { node: { __typename: 'PullRequestReview', ...review, isMinimized: false,
          repository: { id: pr.repository_id, nameWithOwner: 'fixture/repository' },
          pullRequest: { id: pr.node_id, number: pr.number, headRefOid: pr.head_oid, baseRefOid: currentBase,
            headRefName: pr.head_branch, baseRefName: target, isDraft: false, state: 'OPEN', merged: false, mergedAt: null, mergeCommit: null,
            baseRef: { target: { oid: currentBase } }, headRepository: { id: pr.repository_id }, baseRepository: { id: pr.repository_id }, ...externalMerge },
        } } });
      }
      fixture.state.threads = roots.map((root, index) => ({
        id: 'T_' + root.id, path: 'product.mjs', line: index + 1, isResolved: state.resolved || state.resolvedThreads?.includes('T_' + root.id) === true, isOutdated: false,
        comments: connection([root, ...state.replies.filter(reply => reply.replyTo.id === root.id)]),
      }));
      fixture.state.checks[0].id = state.checkId ?? 'CHECK_fixture';
      const result = fixture.run(binary, args, options), value = JSON.parse(result.stdout);
      if (state.reviewChanged && value.data.repository.pullRequest.reviews)
        value.data.repository.pullRequest.reviews.nodes[0].body += ' changed';
      const observed = value.data.repository.pullRequest;
      if (Object.hasOwn(observed, 'baseRefOid')) observed.baseRefOid = currentBase;
      if (Object.hasOwn(observed, 'baseRefName')) observed.baseRefName = target;
      if (currentBase !== pr.base_oid && Object.hasOwn(observed, 'updatedAt'))
        observed.updatedAt = new Date(Date.parse(submittedAt) + 1000).toISOString();
      observed.headRepository = { id: pr.repository_id };
      return ok(value);
    },
    async runGithubMerge(binary, args, options) {
      assert.equal(binary, binding.gh.path);
      assert.deepEqual(args, ['api', 'graphql', '--hostname', 'github.com', '--input', '-']);
      const { query, variables: { input } } = JSON.parse(options.input);
      assert.match(query, /^mutation AidnMergePullRequest/);
      assert.equal(options.timeout, 10000);
      const active = inspect().cursor.occurrences.filter(row => row.node_id === 'pr_merge_execute'
        && row.status === 'WAITING' && row.operation?.intent && !row.operation.receipt);
      assert.equal(active.length, 1);
      const record = host.readJournal(active[0].operation.intent.operation_id);
      assert.equal(record.phase, 'dispatching');
      assert.equal(record.owner.pid, process.pid);
      assert.equal(record.intent.authorization_sha256, shadowHash(record.grant));
      const plan = record.preview.prepared.plan.provider.plan;
      assert.deepEqual(input, { pullRequestId: pr.node_id, expectedHeadOid: pr.head_oid, mergeMethod: 'MERGE',
        commitBody: 'AIDN-Merge: ' + plan.correlation_id, clientMutationId: plan.correlation_id });
      assert.deepEqual(state.mergeSends, []);
      assert.equal(plan.request.expected_base_oid, state.currentBase ?? pr.base_oid);
      state.mergeSends.push(input.clientMutationId);
      state.mergedFromBase = plan.request.expected_base_oid;
      state.mergedAt = new Date().toISOString();
      state.mergeBody = input.commitBody;
      state.mergeVisible = ['merge-consent-session', 'merge-consent-elapsed', 'merge-consent-transport', 'merge-consent-grant-expired', 'merge-consent-target-advanced', 'merge-consent-retained-source'].includes(behavior);
      save(providerFile, state);
      if (!state.mergeVisible) throw Error('Fixture lost the merge acknowledgement');
      return ok({ data: { mergePullRequest: { clientMutationId: input.clientMutationId,
        pullRequest: { id: pr.node_id, merged: true, mergeCommit: { oid: mergeOid } } } } });
    },
    async runGithubResolution(binary, args, options) {
      assert.ok(!exception, 'Unexpected resolution during exception fixture');
      assert.equal(binary, binding.gh.path);
      assert.deepEqual(args, ['api', 'graphql', '--hostname', 'github.com', '--input', '-']);
      const { query, variables: { input } } = JSON.parse(options.input);
      assert.equal(query, 'mutation AidnPrReviewResolution($input:ResolveReviewThreadInput!) { resolveReviewThread(input:$input) { clientMutationId thread { id isResolved } } }');
      assert.deepEqual(Object.keys(input).sort(), ['clientMutationId', 'threadId']);
      assert.equal(input.threadId, 'T_C_root');
      const record = host.readJournal(input.clientMutationId);
      assert.equal(record.phase, 'dispatching');
      assert.equal(record.intent.binding_ref, 'session_pr_review_thread_resolve');
      assert.equal(record.intent.authorization_sha256, shadowHash(record.grant));
      assert.equal(record.owner.pid, process.pid);
      const { plan } = record.preview.prepared.plan.provider;
      assert.deepEqual(plan.actor, binding.actor);
      assert.equal(plan.repository_id, pr.repository_id);
      assert.equal(plan.request.thread_id, input.threadId);
      assert.deepEqual(plan.request.pull_request, { contract_version: 'github-pr-observation-request.v2', pull_request_number: pr.number,
        expected_pull_request_id: pr.node_id, expected_head_oid: pr.head_oid, expected_base_oid: pr.base_oid,
        expected_head_ref: pr.head_branch, expected_base_ref: pr.base_branch });
      assert.deepEqual(state.resolutionSends, []);
      state.resolutionSends.push(input.threadId);
      if (behavior === 'resolve-interrupted') state.resolvedThreads.push(input.threadId);
      save(providerFile, state);
      return ok({ data: { resolveReviewThread: { clientMutationId: input.clientMutationId, thread: { id: input.threadId, isResolved: true } } } });
    },
    async runGithubReply(binary, args, options) {
      assert.ok(!exception, 'Unexpected reply during exception fixture');
      assert.equal(binary, binding.gh.path);
      assert.deepEqual(args, ['api', 'graphql', '--hostname', 'github.com', '--input', '-']);
      const { query, variables: { input } } = JSON.parse(options.input);
      assert.match(query, /^mutation AidnPrReviewReply/);
      const root = roots.find(root => input.pullRequestReviewThreadId === 'T_' + root.id);
      assert.ok(root);
      assert.equal(input.body, response);
      const record = host.readJournal(input.clientMutationId);
      assert.equal(record.phase, 'dispatching');
      assert.equal(record.preview.prepared.plan.provider.plan.request.target_comment_id, root.id);
      assert.equal(record.intent.authorization_sha256, shadowHash(record.grant));
      assert.equal(record.owner.pid, process.pid);
      assert.ok(!state.sent.includes(root.id));
      state.sent.push(root.id);
      if (behavior !== 'missing') {
        const date = new Date().toISOString();
        state.replies.push({ ...root, id: 'R_' + root.id, author: { id: binding.actor.node_id, login: binding.actor.login, __typename: 'User' },
          body: input.body, createdAt: date, updatedAt: date, publishedAt: date, replyTo: { id: root.id } });
      }
      save(providerFile, state);
      if (behavior === 'lost') throw Error('Fixture lost acknowledgement');
      return ok({ data: { addPullRequestReviewThreadReply: { clientMutationId: input.clientMutationId,
        comment: { id: 'R_' + root.id, replyTo: { id: root.id } } } } });
    },
  };
  const environment = { ...process.env, AIDN_STANDARD_HOST_HOME: data.home };
  const wallClock = Date.now;
  let authority;
  try {
    if (providerNow) Date.now = providerNow;
    authority = createStandardHostAuthority({ configuration, environment }, { providerTransport });
  } finally { Date.now = wallClock; }
  const { githubProvider: provider, readKey } = authority;
  if (initializeKey) authority.ensureKey();
  const signer = createOperationJournalSigner(readKey), graph = fixtureModel(prefix, Boolean(fetchFixture) && !external, external, pretriage), { model } = graph;
  const now = () => json(configurationFile).clock_ms ?? wallClock();
  // The protected reader is synchronous. Use the same fixture time for
  // envelope authentication and the H host, while leaving process deadlines
  // and real Git/transport timing on the wall clock.
  const humanSource = data.recovery ? Object.fromEntries(['read', 'verify'].map(method => [method, input => {
    const clock = Date.now;
    try { Date.now = now; return authority.humanSource[method](input); }
    finally { Date.now = clock; }
  }])) : authority.humanSource;
  const mixed = (authorize, dispositionSource = null) => createStandardWorkflowMixedHost({ configuration, environment, now, readSigningKey: readKey, authorize, dispositionSource,
    humanSource, sessionReviewPort: provider.sessionReviewPort,
    ...(pretriage ? { sessionPushPort: provider.sessionPushPort, sessionPullRequestPort: provider.sessionPullRequestPort,
      sessionReviewEventPort: provider.sessionReviewEventPort } : {}) });
  const processAuthority = createStandardProcessAuthority({ configuration, model, readSigningKey: readKey,
    readProductSha256: () => data.checkout_recovery ? pin(path.join(targetRoot, 'AGENTS.md')).sha256
      : data.recovery || pretriage ? shadowHash([{ path: 'fixture.mjs', present: false }]) : pin(path.join(targetRoot, 'AGENTS.md')).sha256 });
  const entry = options => runStandardWorkflowAction({ request: { fixture: 'R09' }, configuration, modelSource: null, parameters: {}, ...options },
    { authority, compose: mixed });
  const host = createStandardWorkflowOperationHost({ targetRoot, model, processAuthority, now, readSigningKey: readKey,
    humanSource,
    dispositionSource: {
      async authorize({ request }) {
        return { contract_version: 'process-disposition-authorization-grant.v2', authority_id: 'fixture_incident_operator',
          authorized: !denied, request_sha256: shadowHash(request), principal_sha256: shadowHash({ fixture: 'incident-operator' }),
          grant_sha256: shadowHash({ request, fixture: 'fresh-explicit-incident-consent' }), observed_at_ms: now(),
          evidence_refs: [{ ref: 'fixture:fresh-incident-disposition-consent', sha256: shadowHash(request) }] };
      },
      async verify({ request, grant }) {
        return { outcome: denied ? 'revoked' : 'verified', authority_id: grant.authority_id,
          request_sha256: shadowHash(request), grant_sha256: shadowHash(grant) };
      },
    },
    sessionPushPort: provider.sessionPushPort, sessionPullRequestPort: provider.sessionPullRequestPort,
    sessionReviewPort: provider.sessionReviewPort, sessionReviewEventPort: fetchFixture && !external ? null : provider.sessionReviewEventPort,
    authorize(input) {
      grants++;
      const controlledDenial = onceDeniedPredicate?.() === true;
      if (controlledDenial) onceDeniedPredicate = null;
      return authority.authorizeOperation(input, denied || grants === revokeAt || controlledDenial ? null : permitted);
    } }, { dispatchCheckpoint(point, operationId) {
      if (concurrencyBoundary) return concurrencyBoundary(point, operationId);
      if (cutBoundary === point) {
        const canonical = createStandardWorkflowArtifacts({ targetRoot }), fence = canonical.resourceFence().read();
        const captured = JSON.parse(canonical.read('workflows/operation-dispositions/' + operationId + '.json', { required: true }).content);
        signer.verify(captured);
        assert.equal(captured.output.outcome, 'completed'); assert.equal(captured.effect_knowledge, 'known_prefix');
        assert.equal(host.readJournal(operationId).results.length, point === 'disposition_recorded' ? 1 : 2);
        assert.equal(fence.record.state, 'held'); assert.equal(fence.record.process_identity.pid, process.pid);
        save(path.join(base, 'continuation-cut.json'), { point, operation_id: operationId, identity: fence.record.process_identity,
          audit_sha256: shadowHash(captured), receipt_sha256: shadowHash(captured.receipt), fence,
          journal_results: host.readJournal(operationId).results.length });
        process.exit(42);
      }
      if (interruptCapture && ['post_merge_decision_reserved', 'external_merge_disposition_reserved', 'pr_review_control_reserved'].includes(point)) throw Object.assign(Error('Fixture interrupted capture'), { code: 'FIXTURE_CAPTURE_INTERRUPTED' });
      if (crash && point === 'effect_returned') throw Object.assign(Error('Fixture interrupted owner'), { code: 'FIXTURE_DISPATCH_INTERRUPTED' });
      if (closeReceiptLoss && point === 'dispatch_returned'
        && host.readJournal(operationId).intent.binding_ref === 'session_pr_incident_close')
        throw Object.assign(Error('Fixture lost completed close receipt'), { code: 'FIXTURE_CLOSE_RECEIPT_LOST' });
    } });
  const instances = createAgenticProcessStore(options), journal = createProcessOperationJournalStore(options);
  const control = createProcessControlInboxStore(options);
  const inspect = () => host.inspect(instanceId), preview = (extra = {}) => {
    const { record, cursor } = inspect();
    const frame = cursor.occurrences.find(row => row.status === 'READY' || ['blocked', 'deferred'].includes(row.operation?.receipt?.outcome));
    return host.preview({ instanceId, expectedSha256: record.instance_sha256, occurrenceId: frame.occurrence_id, ...extra });
  };
  const stage = value => host.stage(value, { write: true, expectedPreviewSha256: shadowHash(value) });
  async function run(value = null) {
    value ??= await preview();
    permitted = shadowHash(value);
    const { operation_id: id } = await stage(value);
    const dispatched = await host.dispatch(id, { write: true });
    assert.equal(dispatched.status, 'receipted');
    await host.accept(id, { write: true });
    return host.readJournal(id);
  }
  // Only the upstream business receipts are seeded. Provider observations and
  // the child call, authorization, intent, owner, CAS, receipt and replay are real.
  function seed(id, output, prepared = null) {
    const before = instances.read(instanceId), { record: current } = before;
    const frame = inspectAgenticProcess(current).occurrences.find(row => row.node_id === id && row.status === 'READY');
    assert.ok(frame, id);
    const occurrenceId = frame.occurrence_id, operationId = operationJournalId(current, occurrenceId);
    const node = model.nodes.find(row => row.id === id) ?? model.call_targets[0].model.nodes.find(row => row.id === id);
    const binding = bindings.get(node.binding_ref);
    const { input, input_resolution } = resolveStandardProcessInput({ instance: current, occurrenceId, readOperation: id => journal.read(id).record });
    const snapshot = processAuthority.snapshot();
    const preview = signer.seal({ contract_version: 'standard-operation-preview.v1', instance_id: instanceId, instance_sha256: current.instance_sha256,
      scope_id: current.scope_id, model_sha256: current.model_sha256, occurrence_id: occurrenceId, binding, input, input_resolution,
      prepared, snapshot, prepared_at_ms: Date.now() });
    const intent = { contract_version: 'process-operation-intent.v1', operation_id: operationId, binding_ref: binding.id,
      binding_sha256: shadowHash(binding), input_sha256: shadowHash(input), preconditions_sha256: shadowHash({ snapshot, prepared }),
      authorization_sha256: null, authority_id: 'standard_operation_host', scope_id: current.scope_id, instance_id: instanceId,
      instance_sha256: current.instance_sha256, model_sha256: current.model_sha256, occurrence_id: occurrenceId, instance_revision: current.revision };
    if (typeof output === 'function') output = output(operationId);
    output = { contract_version: binding.output_contract, operation_ref: binding.id, outcome: 'completed', effect_status: 'no_effect',
      evidence_refs: [], ...output };
    const receipt = { contract_version: 'process-operation-receipt.v1', receipt_id: 'receipt_' + operationId,
      operation_id: operationId, intent_sha256: shadowHash(intent), authority_id: intent.authority_id, outcome: output.outcome,
      effect_status: output.effect_status, output_sha256: shadowHash(output), facts: output.facts,
      evidence_refs: [{ ref: operationOutputRef(operationId), sha256: shadowHash(output) }] };
    journal.compareAndSwap(signer.seal({ contract_version: 'process-operation-journal.v1', operation_id: operationId, revision: 3,
      phase: 'receipted', preview, intent, grant: null, owner: { generation: randomUUID(), pid: process.pid }, results: [{ output, receipt }] }), null);
    const staged = advanceAgenticProcess(current, { kind: 'operation_intent', event_id: 'intent_' + operationId, occurrence_id: occurrenceId, intent });
    const accepted = advanceAgenticProcess(staged, { kind: 'operation_result', event_id: 'result_' + operationId, occurrence_id: occurrenceId, receipt });
    instances.compareAndSwap(accepted, before.content_sha256);
    return operationId;
  }
  async function seedPrefix({ initialized = false, stopBeforePremerge = false, stopAtReview = false } = {}) {
    if (!initialized) {
      const initial = host.initialize({ instanceId });
      host.initialize({ instanceId, write: true, expectedResultSha256: initial.record.instance_sha256 });
    }
    const update = seed(graph.update, { facts: { session_pr_head_confirmed: true }, observations: { pull_request: pr } },
      { plan: { prepared_at_ms: Date.parse(submittedAt) - 1000 } });
    const input = { contract_version: 'standard-session-pr-review-observe-input.v1', update_operation_id: update };
    const observerFor = reviewPort => createStandardSessionPrReviewContentObservation({ reviewPort,
      readCurrent: () => inspect().record,
      readConfirmedHead: () => ({ update_operation_id: update, pull_request: pr, head: pr.head_oid,
        session_id: 'S001', material_sha256: shadowHash(pr) }) });
    const observed = await observerFor(provider.sessionReviewPort).observe(inspect().record, input);
    assert.equal(observed.outcome, 'completed', observed.observations.reason_code);
    seed(graph.observe, observed);
    if (graph.capture) {
      const waiting = inspect(), call = waiting.cursor.occurrences.find(row => row.node_id === graph.capture);
      await host.enterCall({ instanceId, expectedSha256: waiting.record.instance_sha256, occurrenceId: call.occurrence_id,
        eventId: 'enter_review_capture', write: true });
    }
    const before = instances.read(instanceId), { record, cursor } = inspect();
    const frame = cursor.occurrences.find(row => row.node_id === graph.wait);
    const request = host.prepareControl({ instanceId, expectedSha256: record.instance_sha256, occurrenceId: frame.occurrence_id });
    const adapter = createStandardPrReviewControlSource({ ...provider.sessionReviewEventPort,
      observer: observerFor(provider.sessionReviewPort), observerFor,
      readContext: () => ({ instance: record, request_sha256: shadowHash(request), input,
        reviewSubject: { repository_id: pr.repository_id, pull_request_id: pr.node_id, pull_request_number: pr.number,
          head_oid: pr.head_oid, base_oid: pr.base_oid, head_ref: pr.head_branch, base_ref: pr.base_branch,
          not_before_ms: Date.parse(submittedAt) - 1000 } }),
    });
    if (stopAtReview) return { request, adapter, update };
    const { source, payload } = await adapter.readReview({ request, sourceRef: eventRef });
    const delivery = controlDelivery(request, source), id = delivery.delivery_id;
    const delivered = advanceAgenticProcess(record, { kind: 'control', event_id: id, occurrence_id: frame.occurrence_id, delivery });
    control.compareAndSwap(signer.seal({ contract_version: 'process-control-inbox.v2', inbox_id: id, source_ref: eventRef,
      request, source, payload, delivery, phase: 'delivered', delivered_instance_sha256: delivered.instance_sha256 }), null);
    instances.compareAndSwap(delivered, before.content_sha256);
    const received = seed(graph.receive, { facts: { session_pr_review_event_received: true },
      observations: { inbox_id: id, payload, delivery_sha256: shadowHash(delivery) } });
    const payload_sha256 = shadowHash(payload);
    const selected = seed(graph.select, { facts: { session_pr_triage_source_selected: true },
      observations: { received_operation_id: received, payload, payload_sha256 } });
    const triage = seed(graph.triage, { facts: { session_pr_findings_classified: true,
      session_pr_corrections_required: false, session_pr_responses_required: true },
    observations: { selection_operation_id: selected, received_operation_id: received, payload_sha256, head_oid: pr.head_oid, base_oid: pr.base_oid,
      triage_completion: 'pending-effects-and-verification', merge_authorization: 'not-established', checks_acceptance: 'not-established',
      dispositions: roots.map(root => ({ kind: 'comment', thread_id: 'T_' + root.id, node_id: root.id,
        ...(exception && root.id === 'C_other' ? { disposition: 'not_a_finding', proposed_response: '' }
          : { disposition: 'invalid', proposed_response: response }) })) } });
    const waiting = inspect(), call = waiting.cursor.occurrences.find(row => row.node_id === graph.call);
    await host.enterCall({ instanceId, expectedSha256: waiting.record.instance_sha256, occurrenceId: call.occurrence_id,
      eventId: 'call_review', write: true });
    if (stopBeforePremerge) return;
    const premerge = await preview();
    assert.equal(premerge.input.triage_operation_id, triage);
    assert.equal((await run(premerge)).results[0].output.observations.reason_code, 'STANDARD_PR_PREMERGE_OPEN');
  }
  function observePublishedReply() {
    const date = new Date().toISOString();
    state.replies.push({ ...rootComment, id: 'R_C_root', author: { id: binding.actor.node_id, login: binding.actor.login, __typename: 'User' },
      body: response, createdAt: date, updatedAt: date, publishedAt: date, replyTo: { id: rootComment.id } });
    save(providerFile, state);
  }
  return { host, preview, stage, run, inspect, seedPrefix, seed, graph, observePublishedReply, state, providerFile, calls: () => calls, allow: sha => { permitted = sha; },
    signer, journal, control, instances, inbox: createProcessDecisionInboxStore(options), providerTransport, entry, mixed,
    now, interruptCapture: () => { interruptCapture = true; },
    deny: value => { denied = value; }, denyOnceWhen: predicate => { onceDeniedPredicate = predicate; }, revokeAt: value => { revokeAt = grants + value; }, interrupt: () => { crash = true; } };
}


function configureActionFixture(base, configuration, graph) {
  const model = path.join(base, 'r09-model.json'), criteria = path.join(base, 'criteria.md');
  save(model, graph.model);
  fs.writeFileSync(criteria, 'R09 question recovery fixture.\n');
  const product = path.join(configuration.target_root, 'product');
  fs.mkdirSync(product);
  Object.assign(configuration, { contract_version: 'agentic-process-execution.v1', model: pin(model), criteria: pin(criteria),
    implementation_sha256: agenticProcessImplementationPins().sha256, product_root: product, product_files: ['fixture.mjs'],
    authorities: { project: pin(path.join(configuration.target_root, 'AGENTS.md')) }, skills: {}, instructions: {}, controller: {} });
  Object.assign(configuration.native, { executable: process.execPath, sha256: pin(process.execPath).sha256,
    model: 'fixture-no-native', effort: 'medium', hook_hashes: { work: ['sha256:' + 'a'.repeat(64), 'sha256:' + 'b'.repeat(64)], review: [] },
    startup: { mcp_server_ids: [], plugin_ids: [], app_ids: [], environment_override_names: [],
      environment_names: [...CODEX_STARTUP_ENVIRONMENT_PROFILES.worker], log_dir: configuration.control_root, sqlite_home: configuration.control_root } });
}

function arrange(prefix, behavior, stateMode = 'dual') {
  const base = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), behavior.startsWith('resolve-') ? 'aidn-source121-r08-' : 'aidn-source120-r08-'));
  const targetRoot = createFreshStandardWorkflowFixture(stateMode);
  const dirs = Object.fromEntries(['host', 'control', 'review', 'native'].map(name => {
    const dir = path.join(base, name);
    fs.mkdirSync(dir);
    return [name, dir];
  }));
  const configuration = { instance_id: 'r08-' + prefix, target_root: targetRoot, control_root: dirs.control, review_root: dirs.review,
    native: { home: dirs.native, tool_roots: [], protected_roots: [dirs.host] } };
  const gitPath = fs.realpathSync(execFileSync(process.platform === 'win32' ? 'where.exe' : 'which', ['git'],
    { encoding: 'utf8', windowsHide: true }).split(/\r?\n/).find(Boolean));
  const git = (...args) => execFileSync(gitPath, ['-C', targetRoot, ...args], { encoding: 'utf8', windowsHide: true }).trim();
  git('config', 'remote.origin.url', 'https://github.com/fixture/repository.git');
  git('switch', '-c', 'S001-r08');
  const head_oid = git('rev-parse', 'HEAD'), head_branch = git('branch', '--show-current');
  const pr = { repository_id: 'R_fixture', node_id: 'PR_fixture', number: 7, head_oid, base_oid: 'b'.repeat(40),
    head_branch, base_branch: 'dev', state: 'OPEN', draft: false, url: 'https://github.com/fixture/repository/pull/7' };
  let fetchFixture;
  if (behavior === 'post-merge-fetch' || behavior.startsWith('external-')) {
    const baseOid = git('rev-parse', 'refs/heads/dev'), tree = git('rev-parse', 'HEAD^{tree}');
    pr.base_oid = baseOid;
    pr.head_oid = git('commit-tree', tree, '-p', baseOid, '-m', 'fixture session commit');
    const merged = git('commit-tree', tree, '-p', baseOid, '-p', pr.head_oid, '-m', 'fixture merge');
    const remote = path.join(base, 'remote.git');
    git('init', '--bare', remote);
    git('--git-dir=' + remote, 'fetch', '--no-write-fetch-head', '--', pathToFileURL(targetRoot).href, merged);
    git('--git-dir=' + remote, 'update-ref', 'refs/heads/dev', merged);
    git('switch', 'dev');
    fetchFixture = { remote, merged };
  }
  const binding = { contract_version: 'standard-host-github.v1', instance_id: configuration.instance_id, target_root: targetRoot,
    repository: { host: 'github.com', owner: 'fixture', name: 'repository', node_id: pr.repository_id },
    actor: { login: 'fixture-actor', node_id: 'U_actor' }, reviewer: { login: 'fixture-reviewer', node_id: 'U_reviewer', type: 'User' },
    git: pin(gitPath), gh: pin(fs.realpathSync(process.platform === 'win32' ? path.join(process.env.SystemRoot, 'System32', 'where.exe') : '/usr/bin/env')) };
  if (behavior.includes('consent') || behavior === 'merge-refusals' || behavior === 'external-checks') binding.required_checks = { contract_version: 'standard-github-required-checks.v1',
    base_ref: pr.base_branch, entries: [{ name: 'Required CI', kind: 'check_run', producer_id: 'A_ci' }] };
  if (['merge-consent-session', 'merge-consent-correction', 'merge-consent-elapsed', 'merge-consent-transport', 'merge-consent-grant-expired', 'merge-consent-target-advanced', 'merge-consent-retained-source', 'merge-consent-retained-source-refusals',
    'merge-refusals', 'exception-merge-consent-correction', 'exception-merge-consent-correction-grant-expired', 'external-checks'].includes(behavior)) binding.merge_method = 'MERGE';
  const key = shadowHash({ target: process.platform === 'win32' ? targetRoot.toLowerCase() : targetRoot, instance: configuration.instance_id });
  fs.mkdirSync(path.join(dirs.host, key + '.github'));
  save(path.join(dirs.host, key + '.github.json'), binding);
  if (behavior.startsWith('external-pretriage-')) configureActionFixture(base, configuration, fixtureModel(prefix, false, true, true));
  save(path.join(base, 'configuration.json'), { configuration, home: dirs.host, binding, pr, prefix, behavior, fetchFixture, state_mode: stateMode,
    submittedAt: new Date(Date.now() - 1000).toISOString() });
  save(path.join(base, 'provider.json'), { sent: [], replies: [], resolved: false, reviewChanged: false, resolvedThreads: [], resolutionSends: [], mergeSends: [] });
  console.log(JSON.stringify({ evidence: base, project: targetRoot, prefix, behavior, state_mode: stateMode }));
  return base;
}

function replay(f) {
  const { record } = f.inspect(), calls = f.calls();
  const result = simulateAgenticProcess({ instanceId: record.instance_id, scopeId: record.scope_id, model: record.model,
    policyPins: record.policy_pins, parameters: record.initial_parameters, events: record.events });
  assert.equal(result.trace.at(-1).instance_sha256, record.instance_sha256);
  assert.equal(f.calls(), calls);
}

function verifyRetained(base) {
  const { prefix, behavior } = json(path.join(base, 'configuration.json')), f = open(base);
  const before = f.inspect(), { record, cursor } = before;
  const rows = record.events.filter(event => event.kind === 'operation_intent' && event.intent.binding_ref === 'session_pr_review_reply_publish')
    .map(event => f.host.readJournal(event.intent.operation_id));
  const replies = rows.flatMap(row => row.results.filter(result => result.receipt.effect_status === 'confirmed'));
  assert.equal(record.events.filter(event => event.kind === 'call_enter').length, 1);
  assert.deepEqual(f.state.sent, behavior === 'normal' ? ['C_root', 'C_other'] : ['C_root']);
  assert.equal(f.state.replies.length, behavior === 'missing' ? 0 : f.state.sent.length);
  assert.equal(replies.length, f.state.replies.length);
  if (behavior === 'normal') {
    const retainedTarget = record.model.call_targets.find(row => row.model_id === target.model_id);
    const boundary = retainedTarget.model.nodes.some(row => row.id === 'pr_checks_accept') ? 'pr_checks_accept' : 'pr_merge_observe';
    assert.equal(cursor.occurrences.find(row => row.status === 'READY')?.node_id, boundary);
    assert.deepEqual(rows.flatMap(row => row.results.filter(result => result.receipt.outcome === 'blocked')
      .map(result => result.output.observations.reason_code)),
    ['STANDARD_HOST_EXACT_OPERATION_REQUIRED', 'STANDARD_PR_EFFECTS_REVIEW_CHANGED']);
  } else {
    assert.equal(rows.length, 1);
    assert.equal(rows[0].results.length, behavior === 'lost' ? 2 : 1);
    if (behavior === 'missing' || behavior === 'lost') assert.equal(rows[0].results[0].receipt.effect_status, 'unknown');
    if (behavior === 'missing') assert.equal(cursor.status, 'WAITING');
    else {
      assert.equal(replies[0].output.observations.reply.action, 'recovered');
      assert.equal(cursor.occurrences.find(row => row.status === 'READY')?.node_id, 'pr_reply_select');
    }
  }
  replay(f);
  const diagnostic = f.host.inspectDiagnostic('r08-' + prefix);
  assert.deepEqual(diagnostic.native, { journal: null, checkpoint: null, written: false, native_started: false });
  assert.equal(diagnostic.content_sha256, before.content_sha256);
  assert.equal(f.inspect().content_sha256, before.content_sha256);
  assert.equal(f.calls(), 0);
  console.log('PASS published R08 ' + prefix + ' ' + behavior + ' with seeded signed upstream receipts and real FILES operation ports');
}

function recoverProcess(base, id) {
  return JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--recover', base, id],
    { encoding: 'utf8', timeout: 180000, windowsHide: true }));
}

async function qualifyResolution(behavior) {
  const prefix = behavior === 'resolve-interrupted' ? 'correction' : 'session';
  const base = arrange(prefix, behavior), f = open(base, { initializeKey: true });
  await f.seedPrefix();
  f.observePublishedReply();
  assert.equal((await f.run()).results[0].output.facts.session_pr_replies_observed, true);
  const selected = await f.run();
  assert.equal(selected.results[0].output.observations.selection.thread_id, 'T_C_root');
  const plan = await f.preview();
  const chosen = selected.results[0].output.observations.selection;
  assert.equal(plan.prepared.plan.reply_proof_sha256, chosen.reply_proof_sha256);
  assert.equal(plan.prepared.plan.provider.plan.request.basis_sha256, chosen.basis_sha256);
  let applied = plan;
  if (behavior === 'resolve-missing') {
    f.allow(shadowHash(plan));
    f.revokeAt(5); // stage, intent, dispatch, port admission, protected send edge
    const { operation_id: refusedId } = await f.stage(plan);
    const refusal = await f.host.dispatch(refusedId, { write: true });
    assert.equal(refusal.receipt.effect_status, 'no_effect');
    await f.host.accept(refusedId, { write: true });
    assert.equal(f.host.readJournal(refusedId).results[0].output.observations.reason_code, 'STANDARD_HOST_EXACT_OPERATION_REQUIRED');
    assert.deepEqual(f.state.resolutionSends, []);

    const changed = await f.preview();
    f.state.reviewChanged = true;
    const blocked = await f.run(changed);
    assert.equal(blocked.results[0].output.observations.reason_code, 'STANDARD_PR_EFFECTS_REVIEW_CHANGED');
    assert.deepEqual(f.state.resolutionSends, []);
    f.state.reviewChanged = false;
    applied = await f.preview();
  }
  f.allow(shadowHash(applied));
  const { operation_id: id } = await f.stage(applied);
  if (behavior === 'resolve-interrupted') {
    f.interrupt();
    await assert.rejects(f.host.dispatch(id, { write: true }), { code: 'FIXTURE_DISPATCH_INTERRUPTED' });
    assert.equal(f.host.readJournal(id).phase, 'dispatching');
  } else {
    assert.equal((await f.host.dispatch(id, { write: true })).receipt.effect_status, 'unknown');
    await f.host.accept(id, { write: true });
    const before = f.inspect().record.instance_sha256;
    const absent = recoverProcess(base, id);
    assert.deepEqual(absent, { status: 'reconciliation_required', effect_status: 'unknown', count: 0, resolution_count: 1,
      result_count: 1, instance: before });
    f.state.resolvedThreads.push('T_C_root'); // A later read can finally prove the exact postimage.
    save(f.providerFile, f.state);
  }
  assert.deepEqual(f.state.resolutionSends, ['T_C_root']);
  const recovered = recoverProcess(base, id), again = recoverProcess(base, id);
  assert.equal(recovered.status, 'receipted');
  assert.equal(recovered.effect_status, 'confirmed');
  assert.equal(recovered.resolution_count, 1);
  assert.equal(recovered.result_count, behavior === 'resolve-missing' ? 2 : 1);
  assert.deepEqual(again, { ...recovered, status: 'retained_result' });
  const resumed = open(base);
  const result = resumed.host.readJournal(id).results.at(-1).output.observations.resolution;
  assert.equal(result.action, 'recovered');
  assert.equal(result.thread_id, 'T_C_root');
  assert.equal((await resumed.run()).results[0].output.facts.session_pr_threads_observed_resolved, true);
  assert.equal((await resumed.run()).results[0].output.facts.session_pr_review_effects_verified, true);
  assert.equal(resumed.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_checks_accept');
  replay(resumed);
  console.log('PASS published R08 resolution ' + prefix + ' ' + behavior + ' with seeded signed upstream receipts and real FILES operation ports');
}

async function qualifyException(behavior) {
  const prefix = behavior.includes('correction') ? 'correction' : 'session';
  const choice = ['refused', 'deferred', 'cancelled'].find(value => behavior === 'exception-' + value) ?? 'accept_resolution_exception';
  const base = arrange(prefix, behavior), f = open(base, { initializeKey: true });
  const { home, pr } = json(path.join(base, 'configuration.json'));
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const authority_id = 'fixture-human-r08', sourceRef = 'documented_exception';
  const authorityInbox = path.join(home, 'inbox');
  fs.mkdirSync(authorityInbox);
  save(path.join(home, 'principals.json'), { contract_version: 'standard-host-principals.v1',
    principals: [{ authority_id, kinds: ['human'], public_key: publicKey.export({ type: 'spki', format: 'pem' }) }] });

  await f.seedPrefix();
  f.observePublishedReply();
  f.state.resolvedThreads.push('T_C_root');
  save(f.providerFile, f.state);
  assert.equal((await f.run()).results[0].output.facts.session_pr_replies_observed, true);
  const selection = await f.run();
  assert.deepEqual(selection.results[0].output.facts, { session_pr_threads_observed_resolved: false,
    session_pr_resolution_exception_required: true, session_pr_resolution_gate_met: false });
  const { operation_id: id } = await f.stage(await f.preview());
  const { status, question } = await f.host.dispatch(id, { write: true });
  assert.equal(status, 'waiting_for_human');
  assert.equal(question.selection_operation_id, selection.operation_id);
  assert.equal(question.subject.head_oid, pr.head_oid);
  assert.equal(question.subject.base_oid, pr.base_oid);
  assert.equal(question.subject.head_ref, pr.head_branch);
  assert.equal(question.subject.base_ref, pr.base_branch);
  assert.equal(question.subject.repository_id, pr.repository_id);
  assert.equal(question.subject.pull_request_id, pr.node_id);
  assert.equal(question.subject.pull_request_number, pr.number);
  assert.deepEqual(question.subject.unresolved_thread_ids, ['T_C_other']);
  assert.equal(shadowHash(question.subject), selection.results[0].output.observations.exception_subject_sha256);
  const deliver = () => f.host.receiveDecision(id, { sourceRef, write: true });
  const claim = { contract_version: 'human-pr-review-resolution-exception.v1', source_kind: 'human', authority_id,
    source_event_id: 'r08_fixture_decision', question_sha256: shadowHash(question), subject_sha256: shadowHash(question.subject),
    choice, rationale: 'The remaining inline note is an informational duplicate documented by triage.',
    evidence_refs: [{ ref: 'github:pr-review-thread/T_C_other', sha256: question.subject.thread_observation_sha256 }] };
  function publish(payload, { subject = question, expired = false } = {}) {
    const now = Date.now(), body = { contract_version: 'standard-host-source.v1', kind: 'human', authority_id,
      source_ref: sourceRef, subject_sha256: shadowHash(subject), payload, issued_at_ms: now - 2000, expires_at_ms: expired ? now - 1000
        : behavior.endsWith('-grant-expired') ? question.expires_at_ms - 1000 : now + 300000 };
    save(path.join(authorityInbox, sourceRef + '.json'), { ...body,
      signature: sign(null, Buffer.from(shadowHash(body)), privateKey).toString('base64') });
  }
  if (behavior === 'exception-session') {
    assert.equal((await deliver()).status, 'waiting_for_human');
    publish({ ...claim, rationale: '  \n  ' });
    await assert.rejects(deliver, { code: 'STANDARD_PR_RESOLUTION_EXCEPTION_DECISION_INVALID' });
    publish(claim, { expired: true });
    await assert.rejects(deliver, { code: 'STANDARD_HOST_SOURCE_INVALID' });
    publish({ ...claim, subject_sha256: shadowHash({ ...question.subject, head_oid: 'e'.repeat(40) }) });
    await assert.rejects(deliver, { code: 'PROCESS_HUMAN_QUESTION_CHANGED' });
    publish(claim);
    f.state.resolvedThreads.length = 0;
    await assert.rejects(deliver, { code: 'STANDARD_PR_RESOLUTION_EXCEPTION_STALE' });
    f.state.resolvedThreads.push('T_C_root');
    assert.equal(f.inbox.read(decisionInboxId(claim)).record, null);
    assert.equal(f.host.readJournal(id).phase, 'staged');
  }
  publish(claim);
  if (behavior === 'exception-correction') {
    const accepted = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--receive-exception', base, id, sourceRef],
      { encoding: 'utf8', timeout: 240000, windowsHide: true }));
    assert.equal(accepted.outcome, 'completed');
  } else {
    assert.equal((await deliver()).status, 'receipted');
    await f.host.accept(id, { write: true });
  }
  if (behavior.startsWith('exception-merge-consent-correction')) {
    await qualifyConsent(base, privateKey, authority_id, { exceptionSource: sourceRef, fixture: f });
    return;
  }
  const resumed = open(base), { record, cursor } = resumed.inspect();
  const result = resumed.host.readJournal(id).results[0], capture = resumed.inbox.read(decisionInboxId(claim)).record;
  resumed.signer.verify(capture);
  assert.equal(capture.contract_version, 'process-decision-inbox.v13');
  assert.equal(capture.phase, 'receipted');
  assert.deepEqual(capture.source, claim);
  assert.equal(capture.receipt_sha256, shadowHash(result.receipt));
  assert.equal(result.output.contract_version, 'standard-pr-review-resolution-exception-output.v1');
  assert.equal(result.output.effect_status, 'no_effect');
  const approved = choice === 'accept_resolution_exception';
  assert.deepEqual(result.output.facts, approved ? {
    session_pr_resolution_exception_accepted: true, session_pr_resolution_gate_met: true,
  } : {});
  assert.equal(result.receipt.outcome, approved ? 'completed' : choice === 'refused' ? 'rejected' : choice);
  assert.equal(cursor.occurrences.some(row => row.node_id === 'pr_checks_accept' && row.status === 'READY'), approved);
  assert.deepEqual(resumed.state.sent, []);
  assert.deepEqual(resumed.state.resolutionSends, []);
  assert.deepEqual(resumed.state.resolvedThreads, ['T_C_root']);
  assert.ok(!record.events.some(row => row.intent?.binding_ref === 'session_pr_review_effects_verify'));
  assert.equal((await resumed.host.receiveDecision(id, { sourceRef, write: true })).status, 'retained_result');
  await resumed.host.accept(id, { write: true });
  assert.equal(resumed.inspect().record.instance_sha256, record.instance_sha256);
  replay(resumed);
  assert.equal(resumed.calls(), 0);
  console.log('PASS published R08 ' + prefix + ' ' + choice + ', signed authority, FILES inbox/journal, offline replay');
  if (behavior === 'exception-consent-correction') await qualifyConsent(base, privateKey, authority_id, { exceptionSource: sourceRef });
}

async function qualifyConsent(base, privateKey, authority_id, { exceptionSource, choice = 'approve_merge', fixture } = {}) {
  const { home, pr, prefix, binding, behavior } = json(path.join(base, 'configuration.json'));
  const f = fixture ?? open(base), authorityInbox = path.join(home, 'inbox'), sourceRef = 'merge_consent';
  if (!exceptionSource && !binding.merge_method) {
    f.state.pendingCheck = true;
    const pending = (await f.run()).results[0].output;
    assert.equal(pending.outcome, 'deferred');
    assert.equal(pending.observations.reason_code, 'STANDARD_PR_CHECK_PENDING');
    assert.deepEqual(pending.facts, {});
    f.state.pendingCheck = false;
  }
  const checks = await f.run(), evidence = checks.results[0].output;
  assert.equal(evidence.outcome, 'completed', evidence.observations.reason_code);
  assert.deepEqual(evidence.facts, { session_pr_required_checks_accepted: true });
  if (exceptionSource) {
    assert.ok(evidence.observations.subject.resolution_expires_at_ms > evidence.observations.observed_at_ms);
    assert.equal(f.host.readJournal(evidence.observations.subject.resolution_operation_id).intent.binding_ref,
      'session_pr_review_resolution_exception');
  }
  if (exceptionSource && !binding.merge_method) {
    const file = path.join(authorityInbox, exceptionSource + '.json'), envelope = json(file);
    const { signature, ...body } = envelope;
    const expired = { ...body, issued_at_ms: Date.now() - 2000, expires_at_ms: Date.now() - 1000 };
    save(file, { ...expired, signature: sign(null, Buffer.from(shadowHash(expired)), privateKey).toString('base64') });
    const before = f.inspect().record.instance_sha256;
    try {
      await assert.rejects(f.preview, { code: 'STANDARD_HOST_SOURCE_INVALID' });
      assert.equal(f.inspect().record.instance_sha256, before);
    } finally {
      save(file, envelope);
    }
    replay(f);
    assert.deepEqual(f.state.sent, []);
    assert.deepEqual(f.state.resolutionSends, []);
    console.log('PASS published R08 corrective checks refuse an expired signed source and bind an active documented exception');
    return;
  }
  const { operation_id: id } = await f.stage(await f.preview());
  const { status, question } = await f.host.dispatch(id, { write: true });
  assert.equal(status, 'waiting_for_human');
  assert.equal(question.checks_operation_id, checks.operation_id);
  assert.equal(question.contract_version, 'standard-pr-merge-consent-question.v2');
  assert.equal(Object.hasOwn(question, 'expires_at_ms'), false);
  assert.deepEqual(question.subject, { repository_id: pr.repository_id, pull_request_id: pr.node_id,
    pull_request_number: pr.number, head_oid: pr.head_oid, base_ref: pr.base_branch });
  assert.deepEqual(question.qualification, evidence.observations.subject);
  for (const [key, value] of Object.entries({ base_oid: pr.base_oid, head_ref: pr.head_branch, actor_id: 'U_actor' }))
    assert.equal(question.qualification[key], value);
  assert.deepEqual(question.qualification.checks.map(({ result_sha256, ...check }) => {
    assert.match(result_sha256, /^[a-f0-9]{64}$/);
    return check;
  }), [{ name: 'Required CI', kind: 'check_run', producer_id: 'A_ci', result_id: 'CR_ci' }]);
  assert.equal(question.qualification.resolution_expires_at_ms !== null, Boolean(exceptionSource));
  const claim = { contract_version: 'human-pr-merge-consent.v1', source_kind: 'human', authority_id,
    source_event_id: 'r08_fixture_merge_consent', question_sha256: shadowHash(question), subject_sha256: shadowHash(question.subject),
    choice, rationale: 'I reviewed the exact published checks and R08 proof.',
    evidence_refs: evidence.evidence_refs };
  const deliver = () => f.host.receiveDecision(id, { sourceRef, write: true });
  if (!binding.merge_method) assert.equal((await deliver()).status, 'waiting_for_human');
  const body = { contract_version: 'standard-host-source.v1', kind: 'human', authority_id, source_ref: sourceRef,
    subject_sha256: shadowHash(question), payload: claim, issued_at_ms: Date.now(), expires_at_ms: Date.now() + 7200000 };
  const publish = (value = body) => save(path.join(authorityInbox, sourceRef + '.json'),
    { ...value, signature: sign(null, Buffer.from(shadowHash(value)), privateKey).toString('base64') });
  if (!binding.merge_method) {
    assert.ok(Date.now() > question.issued_at_ms + 1);
    publish({ ...body, issued_at_ms: question.issued_at_ms, expires_at_ms: question.issued_at_ms + 1 });
    await assert.rejects(deliver, { code: 'STANDARD_HOST_SOURCE_INVALID' });
    assert.equal(f.inbox.read(decisionInboxId(claim)).record, null);
    assert.equal(f.host.readJournal(id).phase, 'staged');

    publish({ ...body, issued_at_ms: question.issued_at_ms - 1 });
    await assert.rejects(deliver, { code: 'STANDARD_HOST_SOURCE_INVALID' });
    publish({ ...body, payload: { ...claim, subject_sha256: shadowHash({ ...question.subject, head_oid: 'e'.repeat(40) }) } });
    await assert.rejects(deliver, { code: 'PROCESS_HUMAN_QUESTION_CHANGED' });
    publish();
    f.state.pendingCheck = true;
    await assert.rejects(deliver, { code: 'STANDARD_PR_CHECK_PENDING' });
    assert.equal(f.inbox.read(decisionInboxId(claim)).record, null);
    assert.equal(f.host.readJournal(id).phase, 'staged');
    delete f.state.pendingCheck;
  } else publish();
  save(f.providerFile, f.state);
  const approved = choice === 'approve_merge';
  if (prefix === 'correction' && !binding.merge_method) {
    const outcome = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--receive-exception', base, id, sourceRef],
      { encoding: 'utf8', timeout: 240000, windowsHide: true }));
    assert.equal(outcome.outcome, 'completed');
  } else {
    assert.equal((await deliver()).status, 'receipted');
    await f.host.accept(id, { write: true });
  }
  if (approved && binding.merge_method) {
    await qualifyMerge(f, { base, id, checks, question, behavior, privateKey, exceptionSource, sourceFile: path.join(authorityInbox, sourceRef + '.json') });
    return;
  }
  const resumed = open(base), capture = resumed.inbox.read(decisionInboxId(claim)).record;
  const result = resumed.host.readJournal(id).results[0];
  resumed.signer.verify(capture);
  assert.equal(capture.contract_version, 'process-decision-inbox.v18');
  assert.equal(capture.grant_sha256, shadowHash(json(path.join(authorityInbox, sourceRef + '.json'))));
  assert.equal(capture.receipt_sha256, shadowHash(result.receipt));
  assert.equal(result.output.outcome, approved ? 'completed' : 'rejected');
  assert.deepEqual(result.output.facts, approved ? { session_pr_merge_consent_accepted: true } : {});
  assert.equal(result.output.effect_status, 'no_effect');
  assert.equal(result.output.contract_version, 'standard-pr-merge-consent-output.v2');
  assert.equal(Object.hasOwn(result.output.observations, 'expires_at_ms'), false);
  const state = resumed.inspect();
  assert.equal(state.cursor.occurrences.some(row => row.node_id === 'pr_merge_execute' && row.status === 'READY'), approved);
  await resumed.host.accept(id, { write: true });
  assert.equal(resumed.inspect().record.instance_sha256, state.record.instance_sha256);
  replay(resumed);
  assert.equal(resumed.host.inspectDiagnostic('r08-' + prefix).content_sha256, state.content_sha256);
  assert.equal(resumed.calls(), 0);
  assert.deepEqual(resumed.state.sent, []);
  assert.deepEqual(resumed.state.resolutionSends, []);
  if (approved && !binding.merge_method) {
    await assert.rejects(resumed.preview, { code: 'STANDARD_PR_MERGE_METHOD_AUTHORITY_REQUIRED' });
    assert.equal(resumed.inspect().record.instance_sha256, state.record.instance_sha256);
  }
  console.log('PASS published R08 exact checks and signed ' + choice + ' at ' + prefix + ', FILES, GitHub transport doubled');
}

async function qualifyMerge(f, { base, id, checks, question, behavior, privateKey, exceptionSource, sourceFile }) {
  if (behavior.startsWith('merge-consent-retained-source')) {
    const RealDate = Date, envelope = fs.readFileSync(sourceFile);
    const captureId = f.host.readJournal(id).results[0].output.observations.inbox_id;
    const captureHash = shadowHash(f.inbox.read(captureId).record);
    const origin = RealDate.now(), after = json(sourceFile).expires_at_ms + 1;
    globalThis.Date = class extends RealDate {
      constructor(...args) { super(...(args.length ? args : [after + RealDate.now() - origin])); }
      static now() { return after + RealDate.now() - origin; }
    };
    try {
      assert.ok(Date.now() >= json(sourceFile).expires_at_ms);
      const resumed = open(base);
      // A new host must authenticate the accepted capture after source ingress expiry.
      await resumed.preview();
      const registryFile = path.join(path.dirname(path.dirname(sourceFile)), 'principals.json');
      const registryBytes = fs.readFileSync(registryFile), beforeInstance = resumed.inspect().record.instance_sha256;
      try {
        const registry = JSON.parse(registryBytes);
        save(registryFile, { ...registry, principals: registry.principals.filter(row => row.authority_id !== json(sourceFile).authority_id) });
        await assert.rejects(async () => open(base).preview());
        assert.deepEqual(json(resumed.providerFile).mergeSends, []);
      } finally {
        fs.writeFileSync(registryFile, registryBytes);
      }
      assert.equal(resumed.inspect().record.instance_sha256, beforeInstance);
      console.log('PASS current authority revocation refuses the retained expired ingress source without a send');
      await qualifyMerge(resumed, { base, id, checks, question, privateKey, exceptionSource, sourceFile,
        behavior: behavior.endsWith('-refusals') ? 'merge-refusals' : 'merge-consent-session' });
      assert.equal(shadowHash(resumed.inbox.read(captureId).record), captureHash);
      assert.deepEqual(fs.readFileSync(sourceFile), envelope);
      assert.ok(resumed.calls() > 0, 'Current provider checks must be observed after restart');
      const intents = resumed.inspect().record.events.filter(row => row.kind === 'operation_intent'
        && row.intent.binding_ref === 'session_pr_merge_consent');
      assert.equal(intents.length, 1);
    } finally {
      globalThis.Date = RealDate;
    }
    console.log('PASS retained signed merge consent after ingress expiry, unchanged capture, one Human decision, zero Native calls');
    return;
  }
  const elapsed = behavior === 'merge-consent-elapsed', transport = behavior === 'merge-consent-transport';
  const advance = behavior === 'merge-consent-target-advanced';
  const initial = behavior === 'merge-consent-session' || elapsed || transport || advance
    || behavior === 'merge-consent-grant-expired', refusals = behavior === 'merge-refusals';
  const grantExpired = behavior === 'merge-consent-grant-expired';
  const exceptionGrantExpired = behavior === 'exception-merge-consent-correction-grant-expired';
  let finalClock = null, sampled = false;
  if (transport || grantExpired || exceptionGrantExpired) {
    const wallClock = Date.now;
    f = open(base, { providerNow: () => {
      if (finalClock !== null && /\bassertSendFresh\b/.test(new Error().stack)) {
        sampled = true;
        return finalClock;
      }
      return wallClock();
    } });
  }
  if (behavior === 'merge-consent-session') f.state.checkId = 'CR_rerun';
  const waiting = () => {
    const { cursor } = f.inspect();
    assert.notEqual(cursor.status, 'COMPLETED');
    assert.ok(['RUNNING', 'WAITING'].includes(cursor.occurrences.find(row => row.node_id.endsWith('_pr_effects_pending')).status));
    assert.ok(!cursor.occurrences.some(row => row.status === 'READY' && row.node_id.includes('cycle')));
  };
  let preview = await f.preview();
  if (advance) {
    assert.equal(preview.prepared.plan.qualification.base_oid, question.qualification.base_oid);
    f.state.currentBase = advancedBase;
    f.state.baseHistory = 'diverged';
    await assert.rejects(f.preview, { code: 'STANDARD_PR_TARGET_ADVANCE_UNPROVEN' });
    delete f.state.baseHistory;
    f.state.currentTarget = 'main';
    await assert.rejects(f.preview, { code: 'STANDARD_PR_CHECK_SUBJECT_CHANGED' });
    delete f.state.currentTarget;
    f.state.reviewChanged = true;
    await assert.rejects(f.preview, { code: 'STANDARD_PR_EFFECTS_REVIEW_CHANGED' });
    delete f.state.reviewChanged;
    const stale = (await f.run(preview)).results[0].output;
    assert.equal(stale.effect_status, 'no_effect');
    assert.equal(stale.observations.reason_code, 'STANDARD_PR_MERGE_QUALIFICATION_CHANGED');
    assert.deepEqual(f.state.mergeSends, []);
    preview = await f.preview();
  }
  if (refusals) waiting();
  if (refusals) {
    await assert.rejects(f.stage(preview), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
    const tampered = structuredClone(preview);
    tampered.prepared.plan.provider.plan.request.expected_head_oid = 'e'.repeat(40);
    await assert.rejects(f.stage(tampered), { code: 'PROCESS_JOURNAL_NOT_AUTHENTICATED' });
    const envelope = json(sourceFile);
    save(sourceFile, { ...envelope, payload: { ...envelope.payload, rationale: 'Changed after signature' } });
    try {
      await assert.rejects(f.preview, { code: 'STANDARD_HOST_SOURCE_NOT_AUTHENTICATED' });
    } finally { save(sourceFile, envelope); }
    const { signature, ...body } = envelope;
    const replacement = { ...body, expires_at_ms: body.expires_at_ms + 1000 };
    save(sourceFile, { ...replacement, signature: sign(null, Buffer.from(shadowHash(replacement)), privateKey).toString('base64') });
    try {
      await assert.rejects(f.preview, { code: 'STANDARD_PR_MERGE_CONSENT_GRANT_CHANGED' });
    } finally { save(sourceFile, envelope); }

    f.state.checkId = 'CR_replaced';
    const changed = (await f.run(preview)).results[0].output;
    assert.equal(changed.effect_status, 'no_effect');
    assert.equal(changed.observations.reason_code, 'STANDARD_PR_MERGE_QUALIFICATION_CHANGED');
    delete f.state.checkId;

    const beforeBase = await f.preview();
    f.state.baseMoved = true;
    const moved = (await f.run(beforeBase)).results[0].output;
    assert.equal(moved.effect_status, 'no_effect');
    assert.equal(moved.observations.reason_code, 'GITHUB_PR_SOURCE_CHANGED');
    delete f.state.baseMoved;

    const beforeQueue = await f.preview();
    f.state.queued = true;
    assert.equal((await f.run(beforeQueue)).results[0].output.observations.reason_code, 'GITHUB_PR_MERGE_DIRECT_REQUIRED');
    delete f.state.queued;

    const beforeProtection = await f.preview();
    f.state.mergeStateStatus = 'BLOCKED';
    assert.equal((await f.run(beforeProtection)).results[0].output.observations.reason_code, 'GITHUB_PR_MERGE_ELIGIBILITY_UNCONFIRMED');
    delete f.state.mergeStateStatus;

    const beforeFailure = await f.preview();
    f.state.failedCheck = true;
    assert.equal((await f.run(beforeFailure)).results[0].output.observations.reason_code, 'STANDARD_PR_CHECK_FAILED');
    delete f.state.failedCheck;

    const beforeHead = await f.preview();
    f.state.wrongHead = 'e'.repeat(40);
    assert.equal((await f.run(beforeHead)).results[0].output.effect_status, 'no_effect');
    delete f.state.wrongHead;

    const beforeRevocation = await f.preview();
    fs.renameSync(sourceFile, sourceFile + '.revoked');
    try {
      const revoked = (await f.run(beforeRevocation)).results[0].output;
      assert.equal(revoked.effect_status, 'no_effect');
      assert.equal(revoked.observations.reason_code, 'STANDARD_HOST_SOURCE_CHANGED');
    } finally { fs.renameSync(sourceFile + '.revoked', sourceFile); }
    assert.deepEqual(f.state.mergeSends, []);
    replay(f);
    console.log('PASS published R08 refused substituted plan, grant, signed consent, checks, base and provider eligibility with zero sends');
    return;
  }
  if (elapsed) {
    const after = question.issued_at_ms + 300001;
    await new Promise(resolve => setTimeout(resolve, Math.max(after - Date.now() + 10, 0)));
    assert.ok(Date.now() >= after);
  }
  // A legacy plan would have under ten seconds at the transport boundary.
  if (transport) finalClock = question.issued_at_ms + 290001;
  if (grantExpired) finalClock = json(sourceFile).expires_at_ms;
  if (exceptionGrantExpired) {
    finalClock = json(path.join(path.dirname(sourceFile), exceptionSource + '.json')).expires_at_ms;
    assert.ok(finalClock < question.qualification.resolution_expires_at_ms);
    assert.ok(finalClock < json(sourceFile).expires_at_ms);
  }
  const applied = await f.run(preview), outcome = applied.results[0].output;
  if (transport || grantExpired || exceptionGrantExpired) assert.equal(sampled, true);
  if (exceptionGrantExpired) {
    assert.equal(outcome.effect_status, 'no_effect');
    assert.equal(outcome.observations.reason_code, exceptionGrantExpired
      ? 'STANDARD_PR_RESOLUTION_EXCEPTION_STALE' : 'STANDARD_PR_MERGE_CONSENT_GRANT_EXPIRED');
    assert.deepEqual(f.state.mergeSends, []);
    replay(f);
    console.log('PASS the signed ' + (exceptionGrantExpired ? 'review exception' : 'merge grant') + ' expired at the transport boundary with zero sends');
    return;
  }
  const plan = preview.prepared.plan, provider = plan.provider.plan;
  assert.equal(preview.input.consent_operation_id, id);
  assert.equal(preview.input.checks_operation_id, checks.operation_id);
  assert.equal(provider.contract_version, 'github-pr-merge-plan.v2');
  assert.equal(Object.hasOwn(provider, 'expires_at_ms'), false);
  if (behavior === 'merge-consent-session') {
    assert.equal(plan.qualification.checks[0].result_id, 'CR_rerun');
    assert.equal(question.qualification.checks[0].result_id, 'CR_ci');
  }
  const acceptedConsent = f.host.readJournal(id).results[0];
  assert.equal(plan.consent_receipt_sha256, shadowHash(acceptedConsent.receipt));
  assert.equal(acceptedConsent.output.observations.grant_sha256, shadowHash(json(sourceFile)));
  assert.equal(plan.checks_receipt_sha256, shadowHash(checks.results[0].receipt));
  const plannedBase = advance ? advancedBase : question.qualification.base_oid;
  assert.equal(provider.request.expected_base_oid, plannedBase);
  if (advance) {
    const { qualification, qualification_proof: proof } = plan;
    assert.equal(qualification.base_oid, plannedBase);
    assert.equal(proof.prior_base_oid, question.qualification.base_oid);
    assert.equal(proof.observed_base_oid, plannedBase);
    assert.equal(proof.base_ahead_by, 2);
    const prior = f.host.readJournal(qualification.resolution_operation_id).results.at(-1).output.observations.proof;
    assert.equal(proof.threads_sha256, prior.threads_sha256);
    assert.equal(proof.reviews_sha256, prior.reviews_sha256);
    assert.notEqual(proof.thread_observation_sha256, prior.thread_observation_sha256);
    assert.notEqual(proof.review_evidence_sha256, prior.review_evidence_sha256);
  }
  assert.equal(f.state.mergeSends.length, 1);
  if (initial) {
    assert.equal(outcome.outcome, 'completed');
    assert.equal(outcome.effect_status, 'confirmed');
    assert.equal(outcome.observations.merge.confirmation, 'acknowledged');
  } else {
    assert.equal(outcome.outcome, 'reconciliation_required');
    assert.equal(outcome.effect_status, 'unknown');
    waiting();
    const operation = applied.operation_id, before = f.inspect().record.instance_sha256;
    const recover = () => JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--recover-merge', base, operation],
      { encoding: 'utf8', timeout: 240000, windowsHide: true }));
    assert.deepEqual(recover(), { status: 'reconciliation_required', sends: 1, results: 1, instance: before });
    f.state.mergeVisible = true;
    f.state.external = true;
    save(f.providerFile, f.state);
    assert.deepEqual(recover(), { status: 'reconciliation_required', sends: 1, results: 1, instance: before });
    delete f.state.external;
    save(f.providerFile, f.state);
    const recovered = recover();
    assert.equal(recovered.status, 'receipted');
    assert.equal(recovered.sends, 1);
    assert.equal(recovered.results, 2);
    assert.deepEqual(recover(), { ...recovered, status: 'retained_result' });
  }
  const resumed = open(base), retained = resumed.host.readJournal(applied.operation_id);
  const result = retained.results.at(-1).output, { merge } = result.observations;
  assert.equal(result.effect_status, initial ? 'confirmed' : 'no_effect');
  assert.equal(merge.confirmation, initial ? 'acknowledged' : 'observed');
  assert.deepEqual(result.facts, { session_pr_merge_completed: true });
  assert.equal(merge.provider.pull_request.merge_oid, mergeOid);
  assert.equal(merge.provider.pull_request.observed_base_tip_oid, baseTip);
  assert.deepEqual(merge.provider.pull_request.merge_parent_oids, [plannedBase, question.subject.head_oid]);
  assert.throws(() => assertStandardOperationOutput({ ...result, effect_status: 'unknown' }), { code: 'STANDARD_OPERATION_OUTPUT_INVALID' });
  assert.equal(resumed.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_merge_basis');
  assert.equal(resumed.calls(), 0);
  replay(resumed);
  if (advance) {
    const basis = (await resumed.run()).results[0].output;
    assert.equal(basis.observations.merge_operation_id, applied.operation_id);
    assert.equal(resumed.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_post_merge_checkout');
  }
  assert.equal(resumed.state.mergeSends.length, 1);
  console.log('PASS published R08 merge ' + (initial ? 'acknowledged' : 'observed after lost ACK and cold recovery' + (question.qualification.resolution_expires_at_ms ? ' with documented exception' : ''))
    + (elapsed ? ' after five minutes' : transport ? ' without legacy transport margin' : advance ? ' on an advanced target with the original consent' : '')
    + ', exact postimage and R09 fetch ready, no second send');
}

function qualifyPostMergeDecision({ base, home, measurement, fetch, localBefore, merged, git, bare, tip, continuity }) {
  const authority_id = 'fixture-human-r09', { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const authorityInbox = path.join(home, 'inbox'), principalFile = path.join(home, 'principals.json');
  fs.mkdirSync(authorityInbox, { recursive: true });
  save(principalFile, { contract_version: 'standard-host-principals.v1',
    principals: [...(fs.existsSync(principalFile) ? json(principalFile).principals : []),
      { authority_id, kinds: ['human'], public_key: publicKey.export({ type: 'spki', format: 'pem' }) }] });
  return {
    async answer(choice, { negatives = false, cold = false } = {}) {
      const f = open(base), preview = await f.preview();
      assert.equal(preview.binding.id, 'session_pr_post_merge_decision');
      assert.equal(preview.input.measurement_operation_id, measurement.operation_id);
      const { alignment } = preview.prepared.subject;
      assert.equal(alignment.local_head, localBefore);
      assert.equal(alignment.remote_head, merged);
      assert.equal(alignment.fetch_operation_id, measurement.preview.input.fetch_operation_id);
      assert.equal(preview.prepared.subject.measurement_receipt_sha256, shadowHash(measurement.results[0].receipt));
      assert.equal(preview.prepared.subject.merge_receipt_sha256, fetch.merge_receipt_sha256);
      assert.equal(preview.prepared.subject.session_id, 'S001');
      assert.equal(preview.prepared.subject.pull_request_id, 'PR_fixture');
      f.allow(shadowHash(preview));
      const { operation_id: id } = await f.stage(preview);
      const { status, question } = await f.host.dispatch(id, { write: true });
      assert.equal(status, 'waiting_for_human');
      assert.deepEqual(question.choices, alignment.ahead === 0
        ? ['reconcile_manually', 'fast_forward', 'refused', 'deferred', 'cancelled']
        : ['reconcile_manually', 'refused', 'deferred', 'cancelled']);
      assert.equal(question.scope_id, f.inspect().record.scope_id);
      assert.equal(question.intent_sha256, shadowHash(f.host.readJournal(id).intent));
      const sourceRef = 'r09_' + choice;
      const claim = { contract_version: 'human-pr-post-merge-decision.v1', source_kind: 'human', authority_id,
        source_event_id: sourceRef, question_sha256: shadowHash(question), subject_sha256: shadowHash(question.subject), choice,
        rationale: 'The operator will control reconciliation separately after reviewing the source history.',
        evidence_refs: [{ ref: 'git:' + fetch.proof_ref, sha256: shadowHash(alignment) }] };
      function publish(payload, { early = false } = {}) {
        const body = { contract_version: 'standard-host-source.v1', kind: 'human', authority_id, source_ref: sourceRef,
          subject_sha256: shadowHash(question), payload, issued_at_ms: early ? question.issued_at_ms - 1 : Date.now(),
          expires_at_ms: question.expires_at_ms };
        save(path.join(authorityInbox, sourceRef + '.json'), { ...body,
          signature: sign(null, Buffer.from(shadowHash(body)), privateKey).toString('base64') });
      }
      const deliver = () => f.host.receiveDecision(id, { sourceRef, write: true });
      let moved;
      if (negatives) {
        const before = f.inspect().record.instance_sha256;
        assert.deepEqual(await deliver(), { status: 'waiting_for_human', question });
        assert.equal(f.inspect().record.instance_sha256, before);
        publish({ ...claim, rationale: ' ' });
        await assert.rejects(deliver, { code: 'STANDARD_PR_POST_MERGE_DECISION_INVALID' });
        publish({ ...claim, subject_sha256: shadowHash({ ...question.subject, session_id: 'S002' }) });
        await assert.rejects(deliver, { code: 'PROCESS_HUMAN_QUESTION_CHANGED' });
        publish(claim, { early: true });
        await assert.rejects(deliver, { code: 'STANDARD_HOST_SOURCE_INVALID' });
        publish(claim);
        const tree = git('rev-parse', merged + '^{tree}');
        moved = git('commit-tree', tree, '-p', merged, '-m', 'fixture question moves');
        git(bare, 'fetch', '--no-write-fetch-head', '--', git('rev-parse', '--show-toplevel'), moved);
        git(bare, 'update-ref', tip, moved, merged);
        await assert.rejects(deliver, { code: 'STANDARD_PR_POST_MERGE_DECISION_SUBJECT_CHANGED' });
        assert.equal(f.inbox.read(decisionInboxId(claim)).record, null);
        assert.equal(f.host.readJournal(id).phase, 'staged');
        git(bare, 'update-ref', tip, merged, moved);
      }
      publish(claim);
      if (cold) {
        const result = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--receive-exception', base, id, sourceRef],
          { encoding: 'utf8', timeout: 240000, windowsHide: true }));
        assert.equal(result.outcome, 'completed');
      } else {
        assert.equal((await deliver()).status, 'receipted');
        if (negatives) {
          const sourceFile = path.join(authorityInbox, sourceRef + '.json'), original = fs.readFileSync(sourceFile);
          const envelope = JSON.parse(original);
          save(sourceFile, { ...envelope, signature: Buffer.alloc(64).toString('base64') });
          try { await assert.rejects(f.host.accept(id, { write: true }), { code: 'STANDARD_HOST_SOURCE_NOT_AUTHENTICATED' }); }
          finally { fs.writeFileSync(sourceFile, original); }
          git(bare, 'update-ref', tip, moved, merged);
          await assert.rejects(f.host.accept(id, { write: true }), { code: 'STANDARD_PR_POST_MERGE_DECISION_SUBJECT_CHANGED' });
          assert.ok(!f.inspect().record.events.some(event => event.receipt?.operation_id === id));
          git(bare, 'update-ref', tip, merged, moved);
        }
        await f.host.accept(id, { write: true });
      }
      const resumed = open(base), result = resumed.host.readJournal(id).results[0];
      const capture = resumed.inbox.read(decisionInboxId(claim)).record;
      resumed.signer.verify(capture);
      assert.equal(capture.contract_version, 'process-decision-inbox.v15');
      assert.equal(capture.phase, 'receipted');
      assert.deepEqual(capture.source, claim);
      assert.equal(capture.receipt_sha256, shadowHash(result.receipt));
      assert.equal(result.output.effect_status, 'no_effect');
      assert.deepEqual(result.output.facts, result.output.outcome === 'completed'
        ? { session_pr_post_merge_fast_forward: choice === 'fast_forward' } : {});
      assert.equal(result.output.observations.choice, choice);
      assert.equal(continuity().completion ?? null, null);
      assert.equal(git('rev-parse', 'HEAD'), localBefore);
      assert.equal(resumed.state.fetchSends, 1);
      assert.deepEqual(resumed.state.mergeSends, []);
      if (choice === 'deferred' || choice === 'refused' || choice === 'cancelled') {
        const frame = resumed.inspect().cursor.occurrences.find(row => row.node_id === 'pr_post_merge_decision');
        assert.equal(frame.status, { deferred: 'WAITING', refused: 'FAILED', cancelled: 'CANCELLED' }[choice]);
      }
      assert.equal((await resumed.host.receiveDecision(id, { sourceRef, write: true })).status, 'retained_result');
      await resumed.host.accept(id, { write: true });
      replay(resumed);
      return result.receipt.outcome;
    },
  };
}

async function qualifyQuestionRecovery({ base, scenario, git, bare, tip, merged, localBefore, continuity }) {
  const config = path.join(base, 'configuration.json');
  const setClock = clock_ms => save(config, { ...json(config), clock_ms });
  setClock(Date.now());
  const f = open(base), preview = await f.preview(), { operation_id: id } = await f.stage(preview);
  const question = f.host.prepareDecision(id), staged = f.journal.read(id);
  assert.equal(question.expires_at_ms - question.issued_at_ms, 300000);
  const expectedSha256 = f.inspect().record.instance_sha256;
  const args = { expectedSha256 };
  const prepare = () => f.host.prepareQuestionRecovery(id, args);
  const inventory = () => [git('show-ref'), git(bare, 'show-ref'), git('status', '--porcelain=v1')];
  const assertClosed = () => assert.equal(continuity().completion, null);
  const apply = (plan, host = f) => host.host.applyQuestionRecovery(plan, { write: true, expectedPlanSha256: shadowHash(plan) });
  const { publicKey, privateKey } = generateKeyPairSync('ed25519'), authority_id = 'fixture-human-r09-recovery';
  const home = json(config).home, inbox = path.join(home, 'inbox');
  fs.mkdirSync(inbox);
  save(path.join(home, 'principals.json'), { contract_version: 'standard-host-principals.v1',
    principals: [{ authority_id, kinds: ['human'], public_key: publicKey.export({ type: 'spki', format: 'pem' }) }] });
  function publish(sourceRef, subject, { invalid = false, old = false } = {}) {
    const payload = { contract_version: 'human-pr-post-merge-decision.v1', source_kind: 'human', authority_id,
      source_event_id: sourceRef, question_sha256: shadowHash(subject), subject_sha256: invalid ? '0'.repeat(64) : shadowHash(subject.subject),
      choice: 'reconcile_manually', rationale: 'The operator will control any subsequent Git operation.',
      evidence_refs: [{ ref: 'git:' + subject.subject.alignment.proof_ref, sha256: shadowHash(subject.subject.alignment) }] };
    const body = { contract_version: 'standard-host-source.v1', kind: 'human', authority_id, source_ref: sourceRef,
      subject_sha256: shadowHash(subject), payload, issued_at_ms: old ? subject.issued_at_ms : f.now(), expires_at_ms: subject.expires_at_ms };
    save(path.join(inbox, sourceRef + '.json'), { ...body,
      signature: sign(null, Buffer.from(shadowHash(body)), privateKey).toString('base64') });
    return payload;
  }
  publish('old-r09', question, { old: true });
  setClock(question.expires_at_ms - 1);
  const live = await f.entry();
  assert.equal(live.preview.kind, 'dispatch');
  assert.equal(live.can_apply, false);
  assert.deepEqual(live.preview.payload, { operation_id: id, journal_sha256: shadowHash(staged.record), question });
  assert.deepEqual(f.host.prepareDecisionDispatch(id), live.preview.payload);
  if (scenario === 'recover-expired') assert.equal(await prepare(), null);
  assert.equal(f.journal.read(id).content_sha256, staged.content_sha256);
  assertClosed();
  let advanced = merged;
  if (scenario === 'recover-expired') setClock(question.expires_at_ms);
  else if (scenario === 'recover-aligned') git('merge', '--ff-only', merged);
  else {
    advanced = git('commit-tree', merged + '^{tree}', '-p', merged, '-m', 'fresh remote subject');
    git(bare, 'fetch', '--no-write-fetch-head', '--', git('rev-parse', '--show-toplevel'), advanced);
    git(bare, 'update-ref', tip, advanced, merged);
  }
  const exactGit = inventory();
  const ordinary = await f.entry();
  assert.equal(ordinary.preview.kind, 'question_recovery');
  assert.equal(ordinary.written, false);
  const plan = ordinary.preview.payload.recovery_plan;
  assert.equal(plan.reason, scenario === 'recover-expired' ? 'expired' : 'subject_changed');
  assert.equal(plan.observed_at_ms, question.expires_at_ms - (scenario === 'recover-expired' ? 0 : 1));
  assert.equal(plan.next_subject.alignment.remote_head, advanced);
  assert.equal(plan.journal_sha256, shadowHash(staged.record));
  assert.equal(f.inspect().record.instance_sha256, expectedSha256);
  assert.equal(f.journal.read(id).content_sha256, staged.content_sha256);
  await assert.rejects(f.entry({ preparedAction: ordinary.preview, execute: true, expectPlan: 'a'.repeat(64) }),
    { code: 'STANDARD_ENTRY_EXACT_ACTION_REQUIRED' });
  await assert.rejects(apply({ ...plan, reason: 'aligned_without_question' }), { code: 'PROCESS_JOURNAL_NOT_AUTHENTICATED' });
  await assert.rejects(apply(plan), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
  await assert.rejects(f.host.prepareQuestionRecovery(id, { expectedSha256: 'a'.repeat(64) }), { code: 'PROCESS_REVISION_CONFLICT' });
  if (scenario === 'recover-moved') {
    git(bare, 'update-ref', tip, merged, advanced);
    f.allow(shadowHash(plan));
    await assert.rejects(apply(plan), { code: 'STANDARD_PR_POST_MERGE_RECOVERY_PLAN_CHANGED' });
    git(bare, 'update-ref', tip, advanced, merged);
  }
  assert.equal(f.journal.read(id).content_sha256, staged.content_sha256);
  assert.deepEqual(inventory(), exactGit);

  // Persist the disposition, then simulate a lost acknowledgement before
  // reducer acceptance. The ordinary action in a new process adopts that receipt.
  f.allow(shadowHash(plan));
  const persisted = await apply(plan);
  const disposed = f.host.readJournal(id);
  assert.throws(() => f.host.prepareDecisionDispatch(id), { code: 'STANDARD_PR_POST_MERGE_QUESTION_DISPOSED' });
  assert.deepEqual(disposed.preview, staged.record.preview);
  assert.deepEqual(disposed.intent, staged.record.intent);
  assert.deepEqual(disposed.grant, staged.record.grant);
  assert.equal(disposed.results.length, 1);
  // An aligned checkout completes without authorizing a fast-forward.
  // Deferred recoveries must not select a route.
  assert.deepEqual(disposed.results[0].receipt.facts, scenario === 'recover-aligned'
    ? { session_pr_post_merge_fast_forward: false } : {});
  assert.equal(disposed.results[0].output.observations.choice, undefined);
  assertClosed();
  assert.equal(f.inspect().record.instance_sha256, expectedSha256);
  const actionFile = path.join(base, 'recovery-action.json');
  save(actionFile, ordinary.preview);
  const cold = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--apply-question-recovery', base, actionFile, ordinary.action_sha256],
    { encoding: 'utf8', timeout: 240000, windowsHide: true }));
  assert.equal(cold.status, 'retained_result');
  assert.equal(cold.receiptId, persisted.receipt.receipt_id);
  assert.equal(cold.outcome, scenario === 'recover-aligned' ? 'completed' : 'deferred');
  assert.deepEqual(f.host.readJournal(id), disposed);
  assertClosed();
  assert.deepEqual(inventory(), exactGit);
  await assert.rejects(apply(plan), { code: 'PROCESS_REVISION_CONFLICT' });
  await assert.rejects(f.host.receiveDecision(id, { sourceRef: 'old-r09', write: true }), { code: 'STANDARD_PR_POST_MERGE_QUESTION_DISPOSED' });
  if (scenario !== 'recover-aligned') {
    setClock(question.expires_at_ms + 1);
    const next = await f.entry(), { preview: action } = next;
    assert.equal(action.kind, 'operation');
    const successor = await f.entry({ preparedAction: action, expectPlan: next.action_sha256, execute: true });
    const nextQuestion = successor.result.details.question, nextId = nextQuestion.operation_id;
    assert.notEqual(nextId, id);
    assert.deepEqual(nextQuestion.replaces, { operation_id: id, intent_sha256: shadowHash(disposed.intent),
      disposition_receipt_sha256: shadowHash(persisted.receipt) });
    assert.equal(nextQuestion.subject.alignment.remote_head, advanced);
    assert.equal(nextQuestion.subject.alignment.local_head, localBefore);
    const submit = async sourceRef => {
      const next = await f.entry({ decisionSource: sourceRef });
      return f.entry({ decisionSource: sourceRef, preparedAction: next.preview, expectPlan: next.action_sha256, execute: true });
    };
    await assert.rejects(submit('old-r09'), { code: 'STANDARD_HOST_SOURCE_INVALID' });
    publish('bad-subject', nextQuestion, { invalid: true });
    await assert.rejects(submit('bad-subject'), { code: 'PROCESS_HUMAN_QUESTION_CHANGED' });
    const fresh = publish('fresh-r09', nextQuestion);
    const freshId = decisionInboxId(fresh);
    if (scenario === 'recover-moved') {
      const before = f.inspect().record.instance_sha256;
      f.interruptCapture();
      await assert.rejects(f.host.receiveDecision(nextId, { sourceRef: 'fresh-r09', write: true }), { code: 'FIXTURE_CAPTURE_INTERRUPTED' });
      assert.equal(f.inbox.read(freshId).record.phase, 'reserved');
      assert.equal(f.host.readJournal(nextId).phase, 'dispatching');
      assert.equal(f.host.readJournal(nextId).results.length, 0);
      await assert.rejects(f.host.prepareQuestionRecovery(nextId, { expectedSha256: before }),
        { code: 'STANDARD_PR_POST_MERGE_CAPTURE_RECONCILIATION_REQUIRED' });
      const competing = publish('competing-r09', nextQuestion);
      await assert.rejects(submit('competing-r09'), { code: 'STANDARD_PR_POST_MERGE_CAPTURE_RECONCILIATION_REQUIRED' });
      assert.equal(f.inbox.read(decisionInboxId(competing)).record, null);
    }
    const answer = await submit('fresh-r09');
    assert.equal(answer.result.operation_outcome, 'completed');
    assert.equal(f.inbox.read(freshId).record.phase, 'receipted');
    assert.deepEqual(f.inbox.read(freshId).record.source, fresh);
    await assert.rejects(f.host.prepareQuestionRecovery(nextId, { expectedSha256: f.inspect().record.instance_sha256 }),
      { code: 'STANDARD_PR_POST_MERGE_RECOVERY_WAIT_REQUIRED' });
  }
  setClock(null);
  assert.deepEqual(inventory(), exactGit);
  assertClosed();
  const calls = f.calls();
  for (const observation of ['replay', 'simulate']) {
    const observed = await f.entry({ observation });
    assert.equal(observed.result.instance_sha256, f.inspect().record.instance_sha256);
    assert.equal(observed.written, false);
  }
  assert.equal(f.calls(), calls);
  assert.equal(open(base).state.fetchSends, 1);
  console.log(JSON.stringify({ recovery: scenario, operation_id: id, receipt_id: persisted.receipt.receipt_id,
    intent_sha256: shadowHash(disposed.intent), plan_sha256: shadowHash(plan), before_instance_sha256: expectedSha256,
    after_instance_sha256: f.inspect().record.instance_sha256, git_unchanged: true, continuity_before_proof: 'blocked' }));
  return advanced;
}

// Explicit upstream fixture DATA uses the configured canonical port from the
// start. No visible-file import or state-mode conversion repairs an accepted prefix.
async function writeFixtureArtifacts(targetRoot, documents) {
  const artifacts = createStandardWorkflowArtifacts({ targetRoot });
  const changes = documents.map(document => ({ path: document.path, after: document.content,
    before_sha256: artifacts.read(document.path).sha256,
    before_metadata_sha256: artifacts.metadataHash(document.path) }));
  await artifacts.withLocalEffectOwner(shadowHash({ fixture: 'pr-review-upstream-data', changes }), () => {
    for (const change of changes) artifacts.compareAndSwapPreservingMetadata(change);
    artifacts.project(changes.map(change => change.path));
    return { effect_status: 'confirmed' };
  });
}

// Controlled negative DATA, outside the business dispatcher. Preserve all eleven
// metadata pins (including updated_at) when restoring the completed postimage.
async function withFixtureArtifactConflict(targetRoot, name, inspectConflict) {
  const artifacts = createStandardWorkflowArtifacts({ targetRoot });
  const original = artifacts.read(name, { required: true }), changed = original.content + '\nfixture-postimage-conflict\n';
  if (!artifacts.describe().database) {
    const file = path.resolve(targetRoot, 'docs/audit', name);
    fs.writeFileSync(file, changed);
    try { await inspectConflict(); } finally { fs.writeFileSync(file, original.content); }
    return;
  }
  const reader = createProjectArtifactStore({ targetRoot, readOnly: true, existingOnly: true });
  let retained;
  try { retained = reader.getArtifact(name); } finally { reader.close(); }
  const metadata = artifactMetadataHash(retained);
  assert.equal(metadata, artifacts.metadataHash(name));
  async function write(content, expectedSha256) {
    await artifacts.withLocalEffectOwner(shadowHash({ fixture: 'controlled-postimage-conflict', name, content }), () => {
      const store = createProjectArtifactStore({ targetRoot, existingOnly: true });
      try {
        store.compareAndSwapArtifact({ expectedSha256, expectedMetadataSha256: metadata, artifact: { ...retained,
          content, sha256: undefined, size_bytes: undefined, mtime_ns: undefined, canonical_json: undefined,
          canonical: buildCanonicalFromMarkdown(content, { relativePath: name,
            classification: { kind: retained.kind, family: retained.family, ...(retained.subtype ? { subtype: retained.subtype } : {}) } }) } });
      } finally { store.close(); }
      artifacts.project([name]);
      assert.equal(artifacts.metadataHash(name), metadata);
      return { effect_status: 'confirmed' };
    });
  }
  await write(changed, original.sha256);
  try { await inspectConflict(); } finally { await write(original.content, artifactContentHash(changed)); }
  assert.equal(artifacts.read(name).sha256, original.sha256);
  assert.equal(artifacts.metadataHash(name), metadata);
}

function readFixtureArtifactRows(targetRoot, names) {
  if (!createStandardWorkflowArtifacts({ targetRoot }).describe().database) return names.map(() => null);
  const store = createProjectArtifactStore({ targetRoot, readOnly: true, existingOnly: true });
  try { return names.map(name => store.getArtifact(name)); } finally { store.close(); }
}

async function seedPrOpening(f, pr, targetRoot) {
  const link = { ...pr, contract_version: 'github-pr-link.v1', title_sha256: shadowHash('fixture title'), body_sha256: shadowHash('fixture body') };
  const openId = f.seed('session_pr_open', { facts: { session_pr_open_confirmed: true },
    observations: { session_id: 'S001', pull_request: link }, evidence_refs: [{ ref: 'github:pr/fixture', sha256: shadowHash(link) }] });
  const audit = path.join(targetRoot, 'docs/audit'), sessionPath = 'sessions/S001.md', sessionFile = path.join(audit, sessionPath);
  const fields = { state: 'CLOSED', session_id: 'S001', session_closure_status: 'completed', mode: 'COMMITTING',
    updated_at: new Date().toISOString(), session_branch: pr.head_branch, pr_status: 'none', pr_url: 'none',
    pr_number: 'none', pr_base_branch: 'none', pr_head_branch: 'none', pr_review_status: 'unknown',
    post_merge_sync_status: 'not_needed', post_merge_sync_basis: 'none' };
  const session = '# Session S001\n\n' + Object.entries(fields).map(([key, value]) => key + ': ' + value).join('\n')
    + '\n\n### Session close gate satisfied?\n- [x] Yes\n';
  const artifacts = createStandardWorkflowArtifacts({ targetRoot });
  const current = artifacts.read('CURRENT-STATE.md', { required: true }).content
    .replace(/^active_session:.*$/m, 'active_session: S001').replace(/^mode:.*$/m, 'mode: COMMITTING')
    .replace(/^branch_kind:.*$/m, 'branch_kind: source');
  const documents = [[sessionPath, session], ['CURRENT-STATE.md', current],
    ['snapshots/context-snapshot.md', artifacts.read('snapshots/context-snapshot.md', { required: true }).content]]
    .map(([path, content]) => ({ path, content, sha256: artifactContentHash(content) }));
  await writeFixtureArtifacts(targetRoot, renderStandardSessionPrRecord({ source: { session_id: 'S001', session_path: sessionPath,
    open_operation_id: openId, pull_request: link }, documents, preparedAt: Date.now() })
    .map(document => ({ path: document.path, content: document.text_chunks.join('') })));
  return { openId, audit, sessionFile };
}

async function qualifyPostMergeFetch(prefix, scenario = 'reconcile') {
  const base = arrange(prefix, 'post-merge-fetch');
  const configurationFile = path.join(base, 'configuration.json');
  const checkoutRecovery = scenario === 'checkout-recovery';
  if (scenario.startsWith('recover-') || scenario.startsWith('form-wait-') || scenario === 'fast-forward-aged' || checkoutRecovery) {
    const data = json(configurationFile), { configuration } = data;
    configureActionFixture(base, configuration, fixtureModel(prefix, true));
    save(configurationFile, { ...data, recovery: true, ...(checkoutRecovery ? {checkout_recovery: true} : {}) });
  }
  const f = open(base, { initializeKey: true });
  const data = json(configurationFile), { configuration: { instance_id: instanceId, target_root: targetRoot }, binding, pr, fetchFixture } = data;
  const git = (...args) => execFileSync(binding.git.path, ['-C', targetRoot, ...args], { encoding: 'utf8', windowsHide: true }).trim();
  const bare = '--git-dir=' + fetchFixture.remote;
  // The controlled provider's synthetic delivered commit must also be the
  // local session tip required by the real R09 checkout guard.
  git('update-ref', 'refs/heads/' + pr.head_branch, pr.head_oid);
  const initial = f.host.initialize({ instanceId });
  f.host.initialize({ instanceId, write: true, expectedResultSha256: initial.record.instance_sha256 });
  const deliveredSession = scenario === 'delivered-session' || checkoutRecovery;
  if (deliveredSession) git('switch', pr.head_branch);
  if (checkoutRecovery) {
    fs.appendFileSync(path.join(targetRoot, 'AGENTS.md'), '\nFixture delivered product observation.\n');
    git('add', '--', 'AGENTS.md');
  }
  const { openId, audit, sessionFile } = await seedPrOpening(f, pr, targetRoot);
  const fastForward = scenario === 'fast-forward' || scenario === 'fast-forward-aged' || deliveredSession;
  if (scenario === 'fast-forward' || scenario === 'fast-forward-aged') {
    fs.writeFileSync(path.join(targetRoot, 'fixture-update.txt'), 'before\n');
    fs.writeFileSync(path.join(targetRoot, 'fixture-remove.txt'), 'remove\n');
    git('add', '--', 'fixture-update.txt', 'fixture-remove.txt');
    fs.appendFileSync(path.join(targetRoot, '.git/info/exclude'), '\nfixture-ignore.txt\n');
    fs.writeFileSync(path.join(targetRoot, 'fixture-ignore.txt'), 'preserve\n');
  }
  git('add', '--', 'docs/audit');
  git('commit', '-m', 'fixture PR opening marker');
  const deliveredHead = deliveredSession ? git('rev-parse', 'HEAD') : pr.head_oid;
  const deliveredTree = git('rev-parse', 'HEAD^{tree}');
  if (deliveredSession) {
    git('switch', 'dev');
    assert.equal(fs.existsSync(sessionFile), false);
  }
  const sourceHead = git('rev-parse', 'HEAD'), sourceTree = git('rev-parse', 'HEAD^{tree}');
  let mergedTree = deliveredTree;
  if (scenario === 'fast-forward' || scenario === 'fast-forward-aged') {
    const altIndex = path.join(base, 'remote.index');
    const alt = (...args) => execFileSync(binding.git.path, ['-C', targetRoot, ...args],
      { env: { ...process.env, GIT_INDEX_FILE: altIndex }, encoding: 'utf8', windowsHide: true }).trim();
    const blob = path.join(base, 'remote-blob');
    fs.writeFileSync(blob, 'after\n');
    const blobOid = git('hash-object', '-w', blob);
    alt('read-tree', sourceTree);
    alt('update-index', '--add', '--cacheinfo', '100644,' + blobOid + ',fixture-update.txt');
    alt('update-index', '--add', '--cacheinfo', '100644,' + blobOid + ',fixture-add.txt');
    alt('update-index', '--force-remove', '--', 'fixture-remove.txt');
    mergedTree = alt('write-tree');
  }
  const merged = git('commit-tree', mergedTree, '-p', sourceHead, '-p', deliveredHead, '-m', 'fixture accepted merge');
  git(bare, 'fetch', '--no-write-fetch-head', '--', targetRoot, merged);
  git(bare, 'update-ref', 'refs/heads/dev', merged, fetchFixture.merged);
  fetchFixture.merged = merged;
  save(configurationFile, data);
  // The corrective case has two lines of history and therefore no FF strategy.
  const ambiguous = prefix === 'correction' && !fastForward;
  if (ambiguous) git('commit', '--allow-empty', '-m', 'fixture local-only source commit');
  if (scenario === 'nominal') git('merge', '--ff-only', merged);
  const localBefore = git('rev-parse', 'HEAD');
  git('update-ref', 'refs/remotes/origin/dev', sourceHead);
  git('config', 'remote.origin.fetch', '+refs/heads/*:refs/remotes/origin/*');
  git('branch', '--set-upstream-to=origin/dev', 'dev');
  process.env.AIDN_STANDARD_HOST_HOME = data.home;
  const start = () => runStartSessionAdmitUseCase({ targetRoot });
  const cycle = () => runCycleCreateAdmitUseCase({ targetRoot, mode: 'COMMITTING' });
  const prewrite = () => preWriteAdmit({ targetRoot, skill: 'cycle-create' }, { providerTransport: f.providerTransport });
  const continuity = (sessionId = 'S001', content = fs.existsSync(sessionFile) ? fs.readFileSync(sessionFile, 'utf8') : '') =>
    readStandardPostMergeContinuity({ targetRoot, sessionId, content });
  assert.equal(continuity().completion, deliveredSession ? undefined : null);
  assert.notEqual((await start()).action, 'create_session_allowed');
  assert.equal((await cycle()).reason_code, deliveredSession && !checkoutRecovery ? 'CYCLE_CREATE_POST_MERGE_SYNC_REQUIRED' : 'CYCLE_CREATE_SESSION_PR_OPEN');
  if (!deliveredSession) assert.equal((await prewrite()).checks.git_cycle_create_upstream_sync.pass, false);
  if (checkoutRecovery) git('switch', pr.head_branch); // Fixture preimage: merge finishes on its session branch.
  f.seed(f.graph.triage, { facts: {}, observations: {} });
  const beforeCall = f.inspect(), call = beforeCall.cursor.occurrences.find(row => row.node_id === f.graph.call);
  await f.host.enterCall({ instanceId, expectedSha256: beforeCall.record.instance_sha256, occurrenceId: call.occurrence_id,
    eventId: 'call_review', write: true });
  const stamp = new Date().toISOString();
  const mergeId = f.seed('pr_merge_execute', id => {
    const provider = { contract_version: 'github-pr-merge-observation.v2', observed_from: stamp, observed_until: stamp,
      repository: { node_id: pr.repository_id, owner: binding.repository.owner, name: binding.repository.name },
      pull_request: { node_id: pr.node_id, number: pr.number, head_repository_id: pr.repository_id,
        head_ref: pr.head_branch, head_oid: deliveredHead, base_ref: pr.base_branch, observed_base_tip_oid: fetchFixture.merged,
        state: 'MERGED', is_draft: false, merged: true, merged_at: stamp, merge_oid: fetchFixture.merged,
        merge_parent_oids: [sourceHead, deliveredHead], merged_by: binding.actor, commit_body_sha256: shadowHash('fixture marker') } };
    const merge = { operation_id: id, plan_sha256: shadowHash('merge plan'), consent_receipt_sha256: shadowHash('consent'),
      checks_receipt_sha256: shadowHash('checks'), method: 'MERGE', confirmation: 'observed', provider };
    return { facts: { session_pr_merge_completed: true }, observations: { merge }, evidence_refs: [{ ref: 'github:pr-merge/' + pr.node_id, sha256: shadowHash(merge) }] };
  });
  const mergeReceipt = f.host.readJournal(mergeId).results[0].receipt;
  await f.run(); // Select the exact accepted merge basis in the shared call.
  const checkout = await f.preview();
  assert.equal(checkout.binding.id, 'session_pr_post_merge_checkout');
  if (checkoutRecovery) {
    const beforeRefs = git('show-ref'), productBefore = pin(path.join(targetRoot, 'AGENTS.md')).sha256;
    f.allow(shadowHash(checkout));
    const {operation_id: checkoutId} = await f.stage(checkout);
    f.interrupt();
    await assert.rejects(f.host.dispatch(checkoutId, {write: true}), {code: 'FIXTURE_DISPATCH_INTERRUPTED'});
    assert.equal(f.host.readJournal(checkoutId).phase, 'dispatching');
    assert.equal(git('branch', '--show-current'), 'dev');
    assert.equal(git('show-ref'), beforeRefs);
    assert.notEqual(pin(path.join(targetRoot, 'AGENTS.md')).sha256, productBefore);
    const witnessBefore = git('reflog', '--format=%gs', 'HEAD');
    const recover = () => JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--recover-post-merge-fetch', base, checkoutId],
      {encoding: 'utf8', timeout: 240000, windowsHide: true}));
    const canonical = createStandardWorkflowArtifacts({targetRoot}), baseline = canonical.read('baseline/current.md', {required: true});
    await writeFixtureArtifacts(targetRoot, [{path: baseline.path, content: baseline.content + '\nFixture unrelated canonical change.\n'}]);
    const changedDocuments = recover();
    assert.equal(changedDocuments.status, 'reconciliation_required'); assert.equal(changedDocuments.results, 0);
    assert.equal(git('show-ref'), beforeRefs); assert.equal(git('reflog', '--format=%gs', 'HEAD'), witnessBefore);
    await writeFixtureArtifacts(targetRoot, [{path: baseline.path, content: baseline.content}]); // Restore the isolated test preimage.
    for (let attempt = 0; attempt < 2; attempt++) {
      const cold = recover();
      assert.equal(cold.status, attempt ? 'retained_result' : 'receipted');
      assert.equal(cold.results, 1);
      assert.equal(git('show-ref'), beforeRefs); assert.equal(git('reflog', '--format=%gs', 'HEAD'), witnessBefore);
    }
    const reopened = open(base), recovered = reopened.host.readJournal(checkoutId).results[0];
    assert.equal(recovered.output.observations.checkout.confirmation, 'observed');
    assert.equal(recovered.receipt.effect_status, 'no_effect');
    assert.equal(reopened.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_post_merge_fetch');
    assert.equal(git('status', '--porcelain'), '');
    assert.equal(reopened.state.sent.length, 0); replay(reopened);
    console.log('PASS R09 checkout: interrupted host dispatch, changed branch/HEAD/product, cold authenticated recovery, one physical checkout');
    return;
  }
  assert.equal((await f.run(checkout)).results[0].output.observations.checkout.confirmation, 'already_source');
  const preview = await f.preview();
  assert.deepEqual(preview.input, { contract_version: 'standard-pr-post-merge-fetch-input.v1', merge_operation_id: mergeId });
  assert.equal(preview.prepared.plan.merge_receipt_sha256, shadowHash(mergeReceipt));
  assert.equal(preview.prepared.plan.git.plan.merge_oid, fetchFixture.merged);
  assert.equal(preview.prepared.plan.git.plan.source_ref, 'refs/heads/dev');
  assert.equal(f.state.fetchSends ?? 0, 0);
  await assert.rejects(f.stage(preview), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
  const interruptFetch = prefix === 'correction' && !fastForward;
  let id;
  if (!interruptFetch) {
    id = (await f.run(preview)).operation_id;
  } else {
    f.allow(shadowHash(preview));
    ({ operation_id: id } = await f.stage(preview));
    f.interrupt();
    await assert.rejects(f.host.dispatch(id, { write: true }), { code: 'FIXTURE_DISPATCH_INTERRUPTED' });
    assert.equal(f.state.fetchSends, 1);
    assert.equal(f.host.readJournal(id).phase, 'dispatching');
    const cold = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--recover-post-merge-fetch', base, id],
      { encoding: 'utf8', timeout: 240000, windowsHide: true }));
    assert.deepEqual(cold, { status: 'receipted', sends: 1, reads: 0, results: 1 });
  }
  let resumed = open(base);
  const record = resumed.host.readJournal(id), output = record.results[0].output, { fetch } = output.observations;
  assert.equal(output.outcome, 'completed');
  assert.equal(output.effect_status, interruptFetch ? 'no_effect' : 'confirmed');
  assert.equal(fetch.confirmation, interruptFetch ? 'observed' : 'executed');
  assert.equal(fetch.merge_operation_id, mergeId);
  assert.equal(fetch.merge_receipt_sha256, shadowHash(mergeReceipt));
  assert.equal(fetch.fetched_head, fetchFixture.merged);
  assert.equal(fetch.ahead, ambiguous ? 1 : 0);
  assert.equal(fetch.behind, scenario === "nominal" ? 0 : 2);
  assert.deepEqual(output.facts, {});
  assert.throws(() => assertStandardOperationOutput({ ...output, facts: { post_merge_sync_complete: true } }),
    { code: 'STANDARD_OPERATION_OUTPUT_INVALID' });
  let advanced = merged;
  const tip = 'refs/heads/dev';
  const measurementPreview = await resumed.preview();
  assert.deepEqual(measurementPreview.input, { contract_version: 'standard-pr-post-merge-alignment-input.v1', fetch_operation_id: id });
  assert.equal(measurementPreview.prepared.fetch_receipt_sha256, shadowHash(record.results[0].receipt));
  const measurement = await resumed.run(measurementPreview), first = measurement.results[0].output;
  assert.equal(first.outcome, 'completed');
  assert.equal(first.effect_status, 'no_effect');
  assert.equal(first.observations.alignment.fetch_receipt_sha256, shadowHash(record.results[0].receipt));
  assert.equal(first.observations.alignment.remote_head, merged);
  assert.equal(first.observations.alignment.local_head, git('rev-parse', 'HEAD'));

  if (scenario === 'nominal') {
    assert.equal(first.observations.reason_code, 'STANDARD_PR_POST_MERGE_ALIGNED');
    assert.deepEqual(first.facts, { session_pr_post_merge_diverged: false });
    assert.equal(resumed.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_post_merge_complete');
  } else {
    assert.equal(first.observations.reason_code, 'STANDARD_PR_POST_MERGE_DIVERGENCE');
    assert.equal(first.observations.alignment.ahead, ambiguous ? 1 : 0);
    assert.equal(first.observations.alignment.behind, 2);
    assert.deepEqual(first.facts, { session_pr_post_merge_diverged: true });
    assert.throws(() => assertStandardOperationOutput({ ...first, outcome: 'deferred' }), { code: 'STANDARD_OPERATION_OUTPUT_INVALID' });
    const historical = { ...first, contract_version: 'standard-pr-post-merge-alignment-output.v1',
      operation_ref: 'session_pr_post_merge_alignment', outcome: 'deferred', facts: {} };
    assert.deepEqual(assertStandardOperationOutput(historical), historical);
    assert.throws(() => assertStandardOperationOutput({ ...historical, outcome: 'completed' }), { code: 'STANDARD_OPERATION_OUTPUT_INVALID' });
    if (scenario.startsWith('form-wait-')) {
      await qualifyPostMergeFormWait({ base, open, git, bare, tip, merged, continuity, scenario });
      return;
    } else if (scenario.startsWith('recover-')) {
      advanced = await qualifyQuestionRecovery({ base, scenario, git, bare, tip, merged, localBefore, continuity });
      resumed = open(base);
      assert.equal(resumed.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_post_merge_alignment');
      assert.notEqual((await start()).action, 'create_session_allowed');
      assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
      if (scenario !== 'recover-aligned') {
        assert.equal((await resumed.run()).results[0].output.outcome, 'deferred');
        if (ambiguous) {
          git('merge', '--no-ff', '--no-edit', advanced);
          const converged = git('rev-parse', 'HEAD');
          git(bare, 'fetch', '--no-write-fetch-head', '--', targetRoot, converged);
          git(bare, 'update-ref', tip, converged, advanced);
          advanced = converged;
        } else git('merge', '--ff-only', advanced);
      }
    } else if (fastForward) {
      const human = qualifyPostMergeDecision({ base, home: data.home, measurement, fetch, localBefore, merged, git, bare, tip, continuity });
      assert.equal(await human.answer('fast_forward'), 'completed');
      if (scenario === 'fast-forward-aged') save(configurationFile, { ...json(configurationFile), clock_ms: Date.now() + 3600000 });
      if (deliveredSession) {
        assert.equal(fs.existsSync(sessionFile), false);
        assert.equal(git('rev-parse', 'HEAD'), localBefore);
        assert.equal(git('status', '--porcelain'), '');
        assert.equal((await start()).reason_code, 'START_SESSION_POST_MERGE_SYNC_REQUIRED');
        assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_POST_MERGE_SYNC_REQUIRED');
      }
      resumed = open(base);
      const ff = await resumed.preview();
      assert.equal(ff.binding.id, 'session_pr_post_merge_fast_forward');
      assert.equal(ff.prepared.plan.git.source_ref, tip);
      assert.equal(ff.prepared.plan.git.local_head, localBefore);
      assert.equal(ff.prepared.plan.git.remote_head, merged);
      assert.equal(ff.prepared.plan.git.behind, 2);
      await assert.rejects(resumed.stage(ff), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
      resumed.allow(shadowHash(ff));
      const { operation_id: effectId } = await resumed.stage(ff);
      resumed.deny(true);
      await assert.rejects(resumed.host.dispatch(effectId, { write: true }), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
      assert.equal(git('rev-parse', 'HEAD'), localBefore);
      assert.equal(resumed.host.readJournal(effectId).phase, 'staged');
      resumed.deny(false);
      const marker = 'AIDN post-merge fast-forward ' + shadowHash(ff.prepared.plan.git);
      if (prefix === 'correction') {
        resumed.interrupt();
        await assert.rejects(resumed.host.dispatch(effectId, { write: true }), { code: 'FIXTURE_DISPATCH_INTERRUPTED' });
        assert.equal(resumed.host.readJournal(effectId).phase, 'dispatching');
        assert.equal(git('rev-parse', 'HEAD'), merged);
        const cold = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--recover-post-merge-fetch', base, effectId],
          { encoding: 'utf8', timeout: 240000, windowsHide: true }));
        assert.deepEqual(cold, { status: 'receipted', sends: 1, reads: 0, results: 1 });
      } else {
        const dispatch = await resumed.host.dispatch(effectId, { write: true });
        assert.equal(dispatch.receipt.outcome, 'completed', JSON.stringify(resumed.host.readJournal(effectId).results));
        assert.equal(dispatch.receipt.effect_status, 'confirmed');
        await resumed.host.accept(effectId, { write: true });
      }
      assert.equal(git('symbolic-ref', 'HEAD'), tip);
      assert.equal(git('rev-parse', 'HEAD'), merged);
      assert.equal(git(bare, 'rev-parse', tip), merged);
      assert.equal(git('write-tree'), mergedTree);
      assert.equal(git('status', '--porcelain'), '');
      assert.equal(git('reflog', '--format=%gs', 'HEAD').split(/\r?\n/).filter(row => row === marker).length, 1);
      assert.equal(git('reflog', '--format=%gs', tip).split(/\r?\n/).filter(row => row === marker).length, 1);
      if (deliveredSession) {
        const content = execFileSync(binding.git.path, ['-C', targetRoot, 'cat-file', 'blob', merged + ':docs/audit/sessions/S001.md'],
          { windowsHide: true });
        assert.deepEqual(fs.readFileSync(sessionFile), content);
      } else {
        assert.equal(fs.readFileSync(path.join(targetRoot, 'fixture-update.txt'), 'utf8').trim(), 'after');
        assert.equal(fs.readFileSync(path.join(targetRoot, 'fixture-add.txt'), 'utf8').trim(), 'after');
        assert.equal(fs.existsSync(path.join(targetRoot, 'fixture-remove.txt')), false);
        assert.equal(fs.readFileSync(path.join(targetRoot, 'fixture-ignore.txt'), 'utf8'), 'preserve\n');
      }
      assert.equal(continuity().completion, null);
      assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
      console.log('PASS R09 ' + prefix + ' exact signed choice, separate grant, real checkout and one local ref advance');
    } else {
      const human = qualifyPostMergeDecision({ base, home: data.home, measurement, fetch, localBefore, merged, git, bare, tip, continuity });
      const outcome = await human.answer(scenario === 'reconcile' ? (ambiguous ? 'reconcile_manually' : 'deferred') : scenario,
        { negatives: scenario === 'reconcile' && !ambiguous });
      if (scenario === 'refused' || scenario === 'cancelled') {
        assert.equal(outcome, scenario === 'refused' ? 'rejected' : 'cancelled');
        assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
        console.log('PASS R09 signed ' + scenario + ', FILES, continuity blocked');
        return;
      }
      if (outcome === 'deferred') await human.answer('reconcile_manually', { cold: true });
      resumed = open(base);
      assert.equal(resumed.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_post_merge_alignment');
      assert.equal(continuity().completion, null);
      assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
      assert.equal(git('rev-parse', 'HEAD'), localBefore);

      if (!ambiguous) {
        // A deleted ref and a newly advertised OID absent locally cannot prove sync.
        git(bare, 'update-ref', '-d', tip, merged);
        const absent = (await resumed.run()).results[0].output;
        assert.equal(absent.outcome, 'blocked');
        assert.equal(absent.observations.reason_code, 'WORKFLOW_POST_MERGE_REMOTE_REF_REQUIRED');
        advanced = git(bare, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid',
          'commit-tree', sourceTree, '-p', merged, '-m', 'fixture target advances');
        git(bare, 'update-ref', tip, advanced);
        const missing = (await resumed.run()).results[0].output;
        assert.equal(missing.outcome, 'deferred');
        assert.equal(missing.observations.reason_code, 'WORKFLOW_POST_MERGE_FRESH_FETCH_REQUIRED');
        git('fetch', '--no-write-fetch-head', '--refmap=', '--', pathToFileURL(fetchFixture.remote).href, advanced);
        git('merge', '--ff-only', advanced);
      } else {
        const stillDiverged = (await resumed.run()).results[0].output;
        assert.equal(stillDiverged.outcome, 'deferred');
        assert.equal(stillDiverged.observations.alignment.ahead, 1);
        assert.equal(stillDiverged.observations.alignment.behind, 2);
        // The operator merges the two tips. An independent remote fixture actor
        // then adopts the resulting history, with no push or provider mutation.
        git('merge', '--no-ff', '--no-edit', merged);
        advanced = git('rev-parse', 'HEAD');
        assert.equal(git('rev-parse', 'HEAD^1'), localBefore);
        assert.equal(git('rev-parse', 'HEAD^2'), merged);
        git(bare, 'fetch', '--no-write-fetch-head', '--', targetRoot, advanced);
        git(bare, 'update-ref', tip, advanced, merged);
      }
    }
    resumed = open(base);
    const confirmed = (await resumed.run()).results[0].output;
    assert.equal(confirmed.outcome, 'completed');
    assert.equal(confirmed.effect_status, 'no_effect');
    assert.equal(confirmed.observations.reason_code, 'STANDARD_PR_POST_MERGE_ALIGNED');
    assert.equal(confirmed.observations.alignment.fetch_receipt_sha256, shadowHash(record.results[0].receipt));
    assert.equal(confirmed.observations.alignment.local_head, advanced);
    assert.equal(confirmed.observations.alignment.remote_head, advanced);
    assert.equal(confirmed.observations.alignment.fetched_head, merged);
    assert.deepEqual(confirmed.facts, {});
  }
  const completionPreview = await resumed.preview();
  assert.equal(completionPreview.prepared.plan.opening_operation_id, openId);
  assert.equal(completionPreview.prepared.plan.merge_receipt_sha256, shadowHash(mergeReceipt));
  assert.equal(completionPreview.prepared.plan.aligned_head, advanced);
  assert.equal(continuity().completion, null);
  await assert.rejects(resumed.stage(completionPreview), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
  resumed.allow(shadowHash(completionPreview));
  const { operation_id: completionId } = await resumed.stage(completionPreview);
  if (prefix === 'correction' && !fastForward) {
    resumed.interrupt();
    await assert.rejects(resumed.host.dispatch(completionId, { write: true }), { code: 'FIXTURE_DISPATCH_INTERRUPTED' });
  } else {
    assert.equal((await resumed.host.dispatch(completionId, { write: true })).receipt.outcome, 'completed');
    assert.equal(continuity().completion, null, 'a signed but unaccepted completion cannot admit');
    assert.notEqual((await runPrOrchestrateAdmitUseCase({ targetRoot })).action, 'post_merge_sync_complete');
    assert.notEqual((await start()).action, 'create_session_allowed');
    assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
    const original = fs.readFileSync(sessionFile, 'utf8');
    fs.writeFileSync(sessionFile, original.replace(/^pr_status: open$/m, 'pr_status: merged')
      .replace(/^post_merge_sync_status: not_needed$/m, 'post_merge_sync_status: done'));
    try {
      assert.notEqual((await start()).action, 'create_session_allowed');
      assert.notEqual((await runPrOrchestrateAdmitUseCase({ targetRoot })).action, 'post_merge_sync_complete',
        'a visible completion marker must not replace unaccepted canonical R09 history');
      // Every scenario here uses the same dual fixture. A forged visible
      // completion cannot replace the canonical opening before acceptance.
      const blocked = await cycle();
      assert.equal(blocked.continuity_context_source, 'runtime-canonical-sqlite');
      assert.equal(blocked.action, 'stop_pr_continuity');
      assert.equal(blocked.reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
    } finally { fs.writeFileSync(sessionFile, original); }
    if (advanced !== merged) {
      git(bare, 'update-ref', tip, merged, advanced);
      await assert.rejects(resumed.host.accept(completionId, { write: true }), { code: 'STANDARD_PR_POST_MERGE_COMPLETION_ALIGNMENT_CHANGED' });
      git(bare, 'update-ref', tip, advanced, merged);
    }
  }
  const cold = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--recover-post-merge-completion', base, completionId],
    { encoding: 'utf8', timeout: 240000, windowsHide: true }));
  assert.deepEqual(cold, { outcome: 'completed', result: 'COMPLETED', sends: 1 });
  resumed = open(base);
  // A later workflow's key is distinct. Admission still locates the accepted
  // result and its key from the opening journal of the origin instance.
  const successor = createStandardHostAuthority({ configuration: { ...data.configuration, instance_id: 'fixture-successor' },
    environment: process.env }, { useProvider: false });
  successor.ensureKey();
  assert.notEqual(successor.keyId(), resumed.signer.keyId);
  const proof = continuity().completion;
  assert.equal(proof?.instanceId, instanceId);
  assert.equal(proof?.plan.aligned_head, advanced);
  assert.equal((await start()).action, 'create_session_allowed');
  const artifacts = createStandardWorkflowArtifacts({ targetRoot });
  const sessionBefore = artifacts.read('sessions/S001.md', { required: true });
  const instanceBefore = resumed.inspect().record.instance_sha256;
  const delivered = await runPrOrchestrateAdmitUseCase({ targetRoot, mode: 'COMMITTING' });
  assert.equal(delivered.action, 'post_merge_sync_complete', 'accepted R09 must supersede the opening snapshot in delivery admission');
  assert.equal(delivered.pr_status, 'merged');
  assert.equal(delivered.post_merge_sync_status, 'done');
  assert.equal(delivered.mapped_session.pr_status, 'merged');
  assert.equal(delivered.mapped_session.post_merge_sync_status, 'done');
  assert.equal(delivered.pr_review_status, 'pending', 'completion must not invent formal review approval');
  assert.equal(artifacts.read('sessions/S001.md').sha256, sessionBefore.sha256, 'a diagnostic must not rewrite the opening artifact');
  assert.equal(resumed.inspect().record.instance_sha256, instanceBefore);
  if (scenario === 'fast-forward-aged') {
    const original = resumed.journal.read(completionId);
    resumed.journal.compareAndSwap({ ...original.record, authentication: 'f'.repeat(64) }, original.content_sha256);
    try {
      assert.notEqual((await runPrOrchestrateAdmitUseCase({ targetRoot })).action, 'post_merge_sync_complete',
        'an unauthenticated canonical completion must not supersede the opening snapshot');
    } finally {
      resumed.journal.compareAndSwap(original.record, resumed.journal.read(completionId).content_sha256);
    }
    assert.equal((await runPrOrchestrateAdmitUseCase({ targetRoot })).action, 'post_merge_sync_complete');
  }
  assert.notEqual((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
  assert.equal(git('rev-parse', 'refs/remotes/origin/dev'), sourceHead);
  assert.equal((await prewrite()).checks.git_cycle_create_upstream_sync.pass, true);
  assert.equal(git('rev-parse', 'refs/remotes/origin/dev'), sourceHead);
  assert.equal(git('status', '--porcelain'), '');
  git('update-ref', 'refs/heads/' + pr.head_branch, advanced);
  git('switch', pr.head_branch);
  assert.equal((await cycle()).action, 'proceed_r2_session_base_with_import');
  git('switch', 'dev');

  if (prefix === 'session' && scenario === 'reconcile') {
    const journalFile = path.join(audit, 'workflows/operation-records', completionId + '.json');
    const saved = fs.readFileSync(journalFile), completionRecord = JSON.parse(saved);
    const rejects = async altered => {
      save(journalFile, altered);
      try {
        assert.equal(continuity().completion, null);
        assert.notEqual((await start()).action, 'create_session_allowed');
        assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
      } finally { fs.writeFileSync(journalFile, saved); }
    };
    await rejects({ ...completionRecord, authentication: 'f'.repeat(64) });
    await rejects(resumed.signer.seal({ ...completionRecord, preview: resumed.signer.seal({ ...completionRecord.preview, instance_id: 'other-instance' }) }));
    const retainedSession = fs.readFileSync(sessionFile, 'utf8');
    for (const text of [retainedSession.replace(pr.node_id, 'PR_other'), retainedSession.replace(openId, dummy)]) {
      fs.writeFileSync(sessionFile, text);
      try { assert.equal(continuity().completion, null); } finally { fs.writeFileSync(sessionFile, retainedSession); }
    }
    assert.equal(continuity('S002', retainedSession).completion, null);
    const witness = git('rev-parse', '--path-format=absolute', '--git-path', 'logs/' + fetch.proof_ref);
    const witnessBytes = fs.readFileSync(witness);
    fs.writeFileSync(witness, 'invalid fixture witness\n');
    try { assert.equal(continuity().completion, null); } finally { fs.writeFileSync(witness, witnessBytes); }
    git(bare, 'update-ref', 'refs/heads/dev', merged, advanced);
    assert.equal((await prewrite()).checks.git_cycle_create_upstream_sync.pass, false);
    git(bare, 'update-ref', 'refs/heads/dev', advanced, merged);
  }
  replay(resumed);
  assert.equal(resumed.state.fetchSends, 1);
  assert.equal(git('status', '--porcelain'), '');
  if (scenario === 'nominal') assert.ok(!resumed.inspect().record.events.some(event =>
    event.intent?.binding_ref === 'session_pr_post_merge_decision'));
  console.log('PASS R09 ' + prefix + ' ' + scenario + ' call, accepted canonical proof, admissions, stale tracking, refusals, cold recovery and replay');

}

async function qualifyIncidentReceiptLoss(base, first, close, gitState) {
  first.allow(shadowHash(close));
  const { operation_id: id } = await first.stage(close);
  const child = JSON.parse(execFileSync(process.execPath,
    [fileURLToPath(import.meta.url), '--lose-incident-close-receipt', base, id],
    { encoding: 'utf8', windowsHide: true }));
  assert.equal(child.live_assessment, 'unknown');
  const fresh = open(base), data = json(path.join(base, 'configuration.json'));
  const targetRoot = data.configuration.target_root;
  const capsules = createProcessDispatchRecordStore({ targetRoot, stateMode: data.state_mode ?? 'dual' });
  const capsule = capsules.read(id).record;
  fresh.signer.verify(capsule);
  assert.equal(shadowHash(capsule), child.capsule_sha256);
  assert.equal(observeLocalProcessOwner(capsule.process_identity), 'terminated');
  assert.equal(capsule.phase, 'returned');
  assert.equal(capsule.output.outcome, 'completed');
  assert.equal(capsule.leases.length, 1);
  assert.equal(capsule.leases[0].status, 'released');
  const original = fresh.host.readJournal(id);
  assert.equal(original.phase, 'dispatching');
  assert.equal(original.results.length, 0);
  assert.equal(shadowHash(original.preview), shadowHash(close));
  const inner = decodePrIncidentClosurePlan(close.prepared.plan);
  const canonical = createStandardWorkflowArtifacts({ targetRoot });
  const paths = [inner.incident_path, ...inner.traces.map(row => row.path)];
  const business = () => shadowHash({
    artifacts: paths.map(name => ({ path: name, sha256: canonical.read(name).sha256,
      metadata_sha256: canonical.metadataHash(name),
      visible_sha256: fs.existsSync(path.resolve(targetRoot, 'docs/audit', name))
        ? pin(path.resolve(targetRoot, 'docs/audit', name)).sha256 : null })),
    git: gitState(), provider: json(fresh.providerFile),
    capsule_sha256: shadowHash(capsules.read(id).record), owner_pending: canonical.ownerPending(),
  });
  assert.equal(canonical.read(inner.incident_path).sha256, null);
  assert.equal(canonical.ownerPending(), false);
  for (const change of inner.traces) assert.equal(canonical.read(change.path).sha256, artifactContentHash(change.after));
  fresh.allow(shadowHash(close));
  let prepared = await fresh.host.prepareOperationDisposition(id, { expectedSha256: fresh.inspect().record.instance_sha256 });
  assert.equal(prepared.assessment, 'confirmed_original');
  const unchanged = business();
  await withFixtureArtifactConflict(targetRoot, inner.traces[0].path, async () => {
    const conflict = await fresh.host.prepareOperationDisposition(id, { expectedSha256: fresh.inspect().record.instance_sha256 });
    assert.equal(conflict.assessment, 'unknown', 'a completed output cannot override a changed postimage');
    assert.equal(fresh.host.readJournal(id).results.length, 0);
  });
  assert.equal(business(), unchanged);
  // The controlled DB mutation advances its fence. Reobserve a current plan;
  // the original preview, intent, grant, capsule and producer stay immutable.
  prepared = await fresh.host.prepareOperationDisposition(id, { expectedSha256: fresh.inspect().record.instance_sha256 });
  assert.equal(prepared.assessment, 'confirmed_original');
  const deniedWitness = () => shadowHash({ business: business(), instance: fresh.inspect().record,
    journal: fresh.host.readJournal(id), fence: canonical.resourceFence().read(),
    audit: canonical.read('workflows/operation-dispositions/' + id + '.json'),
    controls: canonical.read('workflows/operation-control-intents/' + id + '.json') });
  const deniedBefore = deniedWitness();
  fresh.deny(true);
  await assert.rejects(fresh.host.applyOperationDisposition(prepared,
    { write: true, expectedPlanSha256: shadowHash(prepared) }), { code: 'PROCESS_DISPOSITION_AUTHORIZATION_REQUIRED' });
  assert.equal(deniedWitness(), deniedBefore, 'denied current consent must not reserve, fence or mutate');
  fresh.deny(false);
  const recovered = await fresh.host.applyOperationDisposition(prepared,
    { write: true, expectedPlanSha256: shadowHash(prepared) });
  assert.equal(recovered.status, 'receipted');
  const receipted = fresh.host.readJournal(id);
  assert.equal(receipted.results.length, 1);
  assert.deepEqual(receipted.results[0].output, capsule.output);
  for (const key of ['preview', 'intent', 'grant', 'owner']) assert.deepEqual(receipted[key], original[key]);
  assert.equal(business(), unchanged, 'receipt recovery must not replay business effects');
  await fresh.host.accept(id, { write: true });
  assert.equal(business(), unchanged, 'receipt acceptance must not replay business effects');
  assert.equal((await fresh.host.applyOperationDisposition(prepared,
    { write: true, expectedPlanSha256: shadowHash(prepared) })).status, 'retained_result');
  assert.equal(business(), unchanged);
  console.log(JSON.stringify({ published_incident_receipt_recovery: 'PASS', producer: 'terminated-real-node-child',
    interruption: 'controlled-after-returned-capsule-before-final-receipt', live_producer_refused: true,
    denied_current_consent_no_effect: true, recovered_original_output: true, business_effects_replayed: false,
    genuine_native: 'NOT_RUN', full_standard_workflow: false }));
  return fresh.host.readJournal(id);
}



// Trusted fixture barriers coordinate real controllers; no barrier is read from product actions.
async function continuationController(task) {
  let fixture;
  const artifacts = createStandardWorkflowArtifacts({ targetRoot: json(path.join(task.base, 'configuration.json')).configuration.target_root });
  const gates = new Map(), release = message => {
    if (message?.kind === 'release') { const resolve = gates.get(message.point); if (resolve) resolve(); else gates.set(message.point, true); }
  };
  const pause = point => gates.get(point) === true ? Promise.resolve() : new Promise(resolve => gates.set(point, resolve));
  process.on('message', release);
  fixture = open(task.base, { concurrencyBoundary: async (point, id) => {
    assert.equal(id, task.operation_id);
    if (point === 'disposition_control_reserved') {
      const control = JSON.parse(artifacts.read('workflows/operation-control-intents/' + id + '.json', { required: true }).content);
      fixture.signer.verify(control);
      const proposal = control.attempts.at(-1).resource_fence.record;
      assert.equal(proposal.process_identity.pid, process.pid);
      process.send({ kind: 'reserved', label: task.label, identity: proposal.process_identity, proposal });
      if (task.race === 'reserved' || task.label === 'B') await pause('acquire');
    } else if (point === 'disposition_fence_acquired') {
      const fence = artifacts.resourceFence().read();
      assert.equal(fence.record.process_identity.pid, process.pid);
      process.send({ kind: 'acquired', label: task.label, lease: fence.record });
      if (task.label === 'A') await pause('continue');
    } else if (task.history && task.label === 'A' && point === 'incident_continuation_after_trace_0') {
      process.send({ kind: 'observed_history', label: task.label });
      await pause('history');
    }
  } });
  try {
    const result = await fixture.host.applyOperationDisposition(task.plan, { write: true, expectedPlanSha256: shadowHash(task.plan) });
    process.send({ kind: 'outcome', label: task.label, result, error: null });
  } catch (cause) {
    process.send({ kind: 'outcome', label: task.label, result: null, error: cause.code ?? cause.message });
    process.exitCode = 1;
  } finally {
    process.removeListener('message', release);
    if (process.connected) process.disconnect();
  }
}

async function qualifyConcurrentContinuation({ base, id, fresh, artifacts, plan, business, original }) {
  const children = [], beforeBusiness = business();
  const send = (row, point) => row.child.send({ kind: 'release', point });
  const start = (label, nextPlan) => {
    const file = path.join(base, 'continuation-controller-' + label + '.json');
    save(file, { label, base, operation_id: id, plan: nextPlan, race: continuationRace, history: continuationHistory });
    const child = fork(fileURLToPath(import.meta.url), ['--continue-incident-controller', file],
      { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe', 'ipc'] });
    const row = { label, child, messages: [], stdout: '', stderr: '', closed: null }, waiters = [];
    children.push(row);
    child.stdout.on('data', bytes => { row.stdout = (row.stdout + bytes).slice(-16384); });
    child.stderr.on('data', bytes => { row.stderr = (row.stderr + bytes).slice(-16384); });
    child.on('message', message => {
      row.messages.push(message);
      for (const waiter of [...waiters]) if (waiter.kind === message.kind) {
        waiters.splice(waiters.indexOf(waiter), 1); waiter.resolve(message);
      }
    });
    row.ended = new Promise(resolve => child.once('close', (code, signal) => {
      row.closed = { code, signal };
      for (const waiter of waiters.splice(0)) waiter.reject(Error('CONTROLLER_CLOSED_BEFORE_' + waiter.kind + ':' + row.stderr));
      resolve(row.closed);
    }));
    row.wait = kind => {
      const found = row.messages.find(message => message.kind === kind);
      if (found) return Promise.resolve(found);
      if (row.closed) return Promise.reject(Error('CONTROLLER_ALREADY_CLOSED_BEFORE_' + kind + ':' + row.stderr));
      return new Promise((resolve, reject) => waiters.push({ kind, resolve, reject }));
    };
    return row;
  };
  try {
    const a = start('A', plan), reservedA = await a.wait('reserved');
    if (continuationRace === 'active-owner') await a.wait('acquired');
    assert.equal(observeLocalProcessOwner(reservedA.identity), 'active');
    const second = open(base), planB = await second.host.prepareOperationDisposition(id,
      { expectedSha256: second.inspect().record.instance_sha256 });
    const b = start('B', planB), reservedB = await b.wait('reserved');
    assert.notEqual(reservedA.identity.pid, reservedB.identity.pid);
    assert.equal(observeLocalProcessOwner(reservedA.identity), 'active');
    assert.equal(observeLocalProcessOwner(reservedB.identity), 'active');
    if (continuationRace === 'reserved') { send(a, 'acquire'); await a.wait('acquired'); }
    send(b, 'acquire');
    const controlPath = 'workflows/operation-control-intents/' + id + '.json';
    const control = JSON.parse(artifacts.read(controlPath, { required: true }).content);
    fresh.signer.verify(control); assert.equal(control.attempts.length, 2);
    assert.equal(shadowHash(control.attempts[0].resource_fence.record), shadowHash(reservedA.proposal));
    assert.equal(shadowHash(control.attempts[1].resource_fence.record), shadowHash(reservedB.proposal));
    assert.notEqual(control.attempts[0].grant.request.nonce, control.attempts[1].grant.request.nonce);
    const outcomeB = await b.wait('outcome'); await b.ended;
    assert.equal(b.closed.code, 1);
    assert.equal(observeLocalProcessOwner(reservedB.identity), 'terminated');
    assert.equal(outcomeB.error, continuationRace === 'active-owner'
      ? 'STANDARD_RESOURCE_FENCE_RECONCILIATION_REQUIRED' : 'PROCESS_DISPOSITION_OBSERVATION_CHANGED');
    assert(!b.messages.some(message => message.kind === 'acquired'), 'only one controller may acquire');
    assert.equal(observeLocalProcessOwner(reservedA.identity), 'active');
    send(a, 'continue');
    if (continuationHistory) {
      await a.wait('observed_history');
      assert.deepEqual(business(), beforeBusiness, 'the barrier precedes every remaining business write');
      const changed = structuredClone(control), { key_id, authentication, ...body } = changed;
      if (continuationHistory === 'rewrite') body.attempts[0] = structuredClone(body.attempts[1]);
      else if (continuationHistory === 'reorder') body.attempts.reverse();
      else { body.attempts.pop(); body.revision--; }
      const signed = fresh.signer.seal(body); fresh.signer.verify(signed);
      save(path.join(base, 'continuation-history-before.json'), control);
      save(path.join(base, 'continuation-history-mutated.json'), signed);
      // Deliberate, host-signed canonical FILES corruption is retained, never repaired.
      save(path.resolve(artifacts.root, 'docs/audit', controlPath), signed);
      send(a, 'history');
    }
    const outcomeA = await a.wait('outcome'); await a.ended;
    assert.equal(observeLocalProcessOwner(reservedA.identity), 'terminated');
    const fence = artifacts.resourceFence().read();
    if (continuationHistory) {
      assert.equal(a.closed.code, 1); assert.equal(outcomeA.error, 'PROCESS_DISPOSITION_OBSERVATION_CHANGED');
      assert.deepEqual(business(), beforeBusiness); assert.deepEqual(fresh.host.readJournal(id), original);
      assert.equal(fence.record.state, 'held'); assert.equal(shadowHash(fence.record), shadowHash(reservedA.proposal));
    } else {
      assert.equal(a.closed.code, 0, a.stderr); assert.equal(outcomeA.error, null);
      assert.equal(outcomeA.result.status, 'receipted'); assert.equal(fence.record.state, 'released');
      const retained = JSON.parse(artifacts.read(controlPath, { required: true }).content);
      fresh.signer.verify(retained); assert.deepEqual(retained.attempts, control.attempts);
    }
    console.log(JSON.stringify({ concurrent_continuation: 'PASS', schedule: continuationRace, state_mode: artifacts.describe().state_mode,
      history_change: continuationHistory, history_change_refused_before_remaining_effect: Boolean(continuationHistory),
      original_unknown_preserved: true, actual_controllers_terminated: 2, single_acquiring_controller: true,
      A_exit_code: a.closed.code, B_exit_code: b.closed.code, B_error: outcomeB.error,
      genuine_native: 'NOT_RUN', full_A6: 'NOT_PROVEN', full_standard_workflow: false }));
    return continuationHistory ? null : outcomeA.result;
  } finally {
    for (const row of children) {
      if (row.child.exitCode === null && row.child.signalCode === null) row.child.kill();
      await row.ended;
      save(path.join(base, 'continuation-controller-' + row.label + '-exit.json'),
        { messages: row.messages, exit: row.closed, stdout: row.stdout, stderr: row.stderr });
    }
  }
}

async function verifyPostAcceptanceProfile({ data, fresh, plan, witness }) {
  assert(data.configuration.model?.path, 'ordinary model must exist before the continuation');
  assert.equal(pin(data.configuration.model.path).sha256, data.configuration.model.sha256);
  const before = witness(), preview = await fresh.entry({});
  assert.equal(preview.preview.kind, 'operation_disposition'); assert.equal(witness(), before);
  const provenance = new Set(['prepared_at_ms', 'nonce', 'key_id', 'authentication', 'inventory_sha256']);
  const material = value => Object.fromEntries(Object.entries(value).filter(([key]) => !provenance.has(key)));
  assert.deepEqual(material(preview.preview.payload.disposition_plan), material(plan), 'direct/Mixed subject must transfer beyond the declared inventory alias');
}
async function qualifyAcceptedContinuationOrphan({ base, id, fresh, artifacts, business, completedBusiness, continued }) {
  const worker = spawnSync(process.execPath, [fileURLToPath(import.meta.url), '--produce-continuation-cut', base, id, 'disposition_acceptance_committed'],
    { encoding: 'utf8', windowsHide: true, maxBuffer: 8388608 });
  save(path.join(base, 'continuation-acceptance-cut-exit.json'), { status: worker.status, signal: worker.signal, stdout: worker.stdout, stderr: worker.stderr });
  assert.equal(worker.status, 42, worker.stderr); assert.equal(worker.signal, null);
  const cut = json(path.join(base, 'continuation-cut.json'));
  assert.equal(cut.identity.pid, worker.pid); assert.equal(observeLocalProcessOwner(cut.identity), 'terminated');
  assert.equal(cut.point, 'disposition_acceptance_committed'); assert.equal(cut.journal_results, 2);
  assert.deepEqual(business(), completedBusiness);
  const cold = open(base), accepted = cold.inspect().record, journal = cold.host.readJournal(id);
  assert.deepEqual(journal, continued);
  const events = accepted.events.filter(row => row.kind === 'operation_result' && row.receipt.operation_id === id);
  assert.equal(events.length, 2); for (let i = 0; i < 2; i++) assert.deepEqual(events[i].receipt, continued.results[i].receipt);
  const auditPath = 'workflows/operation-dispositions/' + id + '.json', controlPath = 'workflows/operation-control-intents/' + id + '.json';
  const audit = JSON.parse(artifacts.read(auditPath, { required: true }).content), control = JSON.parse(artifacts.read(controlPath, { required: true }).content);
  cold.signer.verify(audit); cold.signer.verify(control);
  const snapshot = () => shadowHash({ business: business(), instance: cold.inspect().record, journal: cold.host.readJournal(id),
    canonical: artifacts.observeInventory(), fence: artifacts.resourceFence().read() });
  const beforeDenied = snapshot(); cold.deny(true);
  try { await assert.rejects(cold.host.accept(id, { write: true }), { code: 'PROCESS_DISPOSITION_AUTHORIZATION_REQUIRED' }); }
  finally { cold.deny(false); }
  assert.equal(snapshot(), beforeDenied, 'current denial cannot retire an accepted continuation owner');
  const entry = await cold.entry({}); assert.equal(entry.preview.kind, 'operation_disposition_accept');
  assert.equal(snapshot(), beforeDenied, 'preparing control-only retirement is read-only');
  const completed = await cold.entry({ preparedAction: entry.preview, execute: true, expectPlan: entry.action_sha256 });
  assert.equal(completed.written, true); assert.deepEqual(cold.inspect().record, accepted); assert.deepEqual(cold.host.readJournal(id), journal);
  assert.deepEqual(business(), completedBusiness);
  const released = artifacts.resourceFence().read(); assert.equal(released.record.state, 'released');
  assert.equal(released.record.revision, cut.fence.record.revision + 1);
  for (const [key, value] of Object.entries(cut.fence.record)) if (!['state', 'revision'].includes(key)) assert.deepEqual(released.record[key], value);
  assert.equal(artifacts.ownerPending(), false);
  const afterAudit = JSON.parse(artifacts.read(auditPath, { required: true }).content), afterControl = JSON.parse(artifacts.read(controlPath, { required: true }).content);
  cold.signer.verify(afterAudit); cold.signer.verify(afterControl);
  for (const key of ['plan', 'grant', 'output', 'receipt', 'resource_fence', 'effect_knowledge', 'results']) assert.deepEqual(afterAudit[key], audit[key]);
  assert.deepEqual(afterControl.attempts.slice(0, control.attempts.length), control.attempts);
  const added = afterControl.attempts.slice(control.attempts.length); assert.equal(added.length, 1); assert.equal(added[0].action, 'acceptance');
  assert.deepEqual(added[0].resource_fence.record, cut.fence.record);
  assert.equal(added[0].resource_fence.previous_sha256, cut.fence.content_sha256, 'cold adoption CAS names the already-held lease');
  const retired = snapshot(); cold.deny(true);
  try { assert.equal((await cold.host.accept(id, { write: true })).written, false); } finally { cold.deny(false); }
  assert.equal(snapshot(), retired, 'duplicate accepted history cannot renew permission or retire again');
  await assert.rejects(cold.entry({ preparedAction: entry.preview, execute: true, expectPlan: entry.action_sha256 }), { code: 'STANDARD_ENTRY_ACTION_CHANGED' });
  assert.equal(snapshot(), retired, 'stale ordinary retirement action cannot write');
  console.log(JSON.stringify({ accepted_continuation_control_retirement: 'PASS', cut: cut.point, state_mode: artifacts.describe().state_mode,
    actual_child_exit: 42, original_unknown_and_new_confirmation_unchanged: true, current_denial_no_write: true,
    ordinary_entry_exact_dead_lease_retirement: true, accepted_instance_unchanged: true, no_replacement_lease: true,
    no_business_replay: true, duplicate_no_write: true, stale_action_refused: true, genuine_native: 'NOT_RUN', full_A6: 'NOT_PROVEN' }));
}

async function qualifyKnownPartialContinuation(base, first, close, gitState) {
  first.allow(shadowHash(close));
  const { operation_id: id } = await first.stage(close);
  const child = JSON.parse(execFileSync(process.execPath,
    [fileURLToPath(import.meta.url), '--produce-partial-incident-close', base, id],
    { encoding: 'utf8', windowsHide: true }));
  assert.equal(child.live_assessment, 'unknown');
  const fresh = open(base), data = json(path.join(base, 'configuration.json')), targetRoot = data.configuration.target_root;
  const artifacts = createStandardWorkflowArtifacts({ targetRoot }), inner = decodePrIncidentClosurePlan(close.prepared.plan);
  const names = [inner.incident_path, ...inner.traces.map(row => row.path)];
  const capsule = createProcessDispatchRecordStore({ targetRoot, stateMode: artifacts.describe().state_mode }).read(id).record;
  fresh.signer.verify(capsule); assert.equal(shadowHash(capsule), child.capsule_sha256);
  assert.equal(observeLocalProcessOwner(capsule.process_identity), 'terminated');
  const original = fresh.host.readJournal(id), originalInstance = fresh.inspect().record;
  assert.equal(original.results.length, 1); assert.equal(original.results[0].receipt.effect_status, 'unknown');
  assert.equal(artifacts.ownerPending(), false);
  for (const [index, row] of inner.traces.entries()) {
    assert.equal(artifacts.read(row.path).sha256, index === 0 ? row.after_sha256 : row.before_sha256);
    assert.equal(artifacts.metadataHash(row.path), index === 0 ? row.after_metadata_sha256 : row.before_metadata_sha256);
  }
  const business = () => ({ artifacts: names.map(name => ({ path: name, sha256: artifacts.read(name).sha256,
    metadata_sha256: artifacts.metadataHash(name), visible_sha256: fs.existsSync(path.resolve(targetRoot, 'docs/audit', name))
      ? pin(path.resolve(targetRoot, 'docs/audit', name)).sha256 : null })), git: gitState(), provider: json(fresh.providerFile) });
  const before = business(), witness = () => shadowHash({ business: business(), instance: fresh.inspect().record,
    journal: fresh.host.readJournal(id), inventory: artifacts.inventory().paths, fence: artifacts.resourceFence().read() });
  const readonly = witness(), ordinary = process.argv.includes("--incident-continuation-entry");
  const preparedEntry = ordinary ? await fresh.entry({}) : null;
  if (ordinary) assert.equal(preparedEntry.preview.kind, "operation_disposition");
  let plan = ordinary ? preparedEntry.preview.payload.disposition_plan : await fresh.host.prepareOperationDisposition(id,
    { expectedSha256: fresh.inspect().record.instance_sha256 });
  assert.equal(plan.assessment, 'known_partial_incident_close');
  assert.equal(plan.contract_version, 'process-operation-disposition-plan.v2');
  assert.equal(witness(), readonly, 'preparing a continuation is read-only');
  if (['disposition_receipted', 'disposition_acceptance_committed'].includes(continuationCut))
    await verifyPostAcceptanceProfile({ data, fresh, plan, witness });
  if (ordinary) {
    const principalFile = path.join(data.home, 'principals.json'), retainedPrincipals = fs.readFileSync(principalFile);
    const principals = JSON.parse(retainedPrincipals), { publicKey } = generateKeyPairSync('ed25519');
    principals.principals.push({ authority_id: 'fixture-continuation-authority-change', kinds: ['human'],
      public_key: publicKey.export({ type: 'spki', format: 'pem' }) });
    try {
      save(principalFile, principals);
      await assert.rejects(fresh.entry({ preparedAction: preparedEntry.preview, execute: true, expectPlan: preparedEntry.action_sha256 }),
        { code: 'STANDARD_ENTRY_PRECONDITIONS_CHANGED' });
      assert.equal(witness(), readonly, 'a changed protected authority cannot acquire a lease or change the known prefix');
    } finally { fs.writeFileSync(principalFile, retainedPrincipals); }
    assert.deepEqual(fs.readFileSync(principalFile), retainedPrincipals);
  } else {
    fresh.deny(true);
    await assert.rejects(fresh.host.applyOperationDisposition(plan, { write: true, expectedPlanSha256: shadowHash(plan) }),
      { code: 'PROCESS_DISPOSITION_AUTHORIZATION_REQUIRED' });
    assert.equal(witness(), readonly, 'a revoked current operator cannot acquire a lease or change the known prefix');
    fresh.deny(false);
  }
  const concurrentResult = continuationRace ? await qualifyConcurrentContinuation({ base, id, fresh, artifacts, plan, business, original }) : null;
  if (continuationHistory) return;
  let captured = null, capturedBusiness = null, receiptedCut = null;
  if (['disposition_recorded', 'disposition_receipted'].includes(continuationCut)) {
    const planFile = path.join(base, 'continuation-cut-plan.json'); save(planFile, plan);
    const worker = spawnSync(process.execPath, [fileURLToPath(import.meta.url), '--produce-continuation-cut', base, id, continuationCut, planFile],
      { encoding: 'utf8', windowsHide: true, maxBuffer: 8388608 });
    save(path.join(base, 'continuation-cut-exit.json'), { status: worker.status, signal: worker.signal, stdout: worker.stdout, stderr: worker.stderr });
    assert.equal(worker.status, 42, worker.stderr); assert.equal(worker.signal, null);
    const cut = json(path.join(base, 'continuation-cut.json'));
    assert.equal(cut.identity.pid, worker.pid); assert.equal(observeLocalProcessOwner(cut.identity), 'terminated');
    if (continuationCut === 'disposition_receipted') {
      receiptedCut = cut;
      const audit = JSON.parse(artifacts.read('workflows/operation-dispositions/' + id + '.json', { required: true }).content);
      fresh.signer.verify(audit); assert.equal(shadowHash(audit), cut.audit_sha256);
      const journal = fresh.host.readJournal(id); assert.equal(journal.results.length, 2);
      assert.deepEqual(journal.results[0], original.results[0]); assert.deepEqual(journal.results[1], { output: audit.output, receipt: audit.receipt });
      assert.deepEqual(fresh.inspect().record, originalInstance, 'the captured confirmation is not yet an accepted process result');
      assert.equal(artifacts.ownerPending(), true);
      const retained = witness(); fresh.deny(true);
      try {
        const duplicate = await fresh.host.applyOperationDisposition(plan, { write: true, expectedPlanSha256: shadowHash(plan) });
        assert.equal(duplicate.status, 'retained_result'); assert.equal(duplicate.written, false);
        assert.equal(witness(), retained, 'retaining an already journaled confirmation cannot grant acceptance or replay effects');
      } finally { fresh.deny(false); }
    } else {
      captured = JSON.parse(artifacts.read('workflows/operation-dispositions/' + id + '.json', { required: true }).content);
      fresh.signer.verify(captured); assert.equal(shadowHash(captured), cut.audit_sha256);
      assert.equal(shadowHash(captured.receipt), cut.receipt_sha256); assert.equal(captured.results.length, 1);
      assert.deepEqual(fresh.host.readJournal(id), original); capturedBusiness = business();
      const capturedWitness = witness();
      plan = await fresh.host.prepareOperationDisposition(id, { expectedSha256: fresh.inspect().record.instance_sha256 });
      assert.equal(witness(), capturedWitness, 'preparing adoption preserves the capture and business state');
      assert.notEqual(shadowHash(plan), shadowHash(captured.plan));
      assert.equal(plan.fence_sha256, artifacts.resourceFence().read().content_sha256);
      fresh.deny(true);
      try {
        await assert.rejects(fresh.host.applyOperationDisposition(plan, { write: true, expectedPlanSha256: shadowHash(plan) }),
          { code: 'PROCESS_DISPOSITION_AUTHORIZATION_REQUIRED' });
        assert.equal(witness(), capturedWitness, 'a capture does not supply continuing permission for its adoption');
      } finally { fresh.deny(false); }
    }
  }
  const result = concurrentResult ?? (ordinary ? (await fresh.entry({ preparedAction: preparedEntry.preview, execute: true, expectPlan: preparedEntry.action_sha256 })).result.details
    : await fresh.host.applyOperationDisposition(plan, { write: true, expectedPlanSha256: shadowHash(plan) }));
  assert.equal(result.status, receiptedCut ? 'retained_result' : 'receipted');
  const continued = fresh.host.readJournal(id);
  if (captured) {
    const adopted = JSON.parse(artifacts.read('workflows/operation-dispositions/' + id + '.json', { required: true }).content);
    fresh.signer.verify(adopted);
    assert.deepEqual(adopted.results, captured.results, 'adoption retains every captured result byte');
    for (const key of ['plan', 'grant', 'output', 'receipt', 'resource_fence', 'effect_knowledge']) assert.deepEqual(adopted[key], captured[key]);
    assert.equal(adopted.attempts.length, captured.attempts.length + 1);
    assert.deepEqual(continued.results[1], { output: captured.output, receipt: captured.receipt });
    assert.deepEqual(business(), capturedBusiness, 'adopting a capture never repeats business writes');
    assert.equal(artifacts.resourceFence().read().record.state, 'released');
  }
  assert.equal(continued.results.length, 2);
  assert.deepEqual(continued.results[0], original.results[0], 'the original unknown stays byte-equivalent');
  for (const key of ['preview', 'intent', 'grant', 'owner']) assert.deepEqual(continued[key], original[key]);
  assert.equal(continued.results[1].output.outcome, 'completed'); assert.equal(continued.results[1].output.effect_status, 'confirmed');
  assert.equal(artifacts.read(inner.incident_path).sha256, null);
  for (const row of inner.traces) {
    assert.equal(artifacts.read(row.path).sha256, row.after_sha256);
    assert.equal(artifacts.metadataHash(row.path), row.after_metadata_sha256);
  }
  assert.deepEqual(business().artifacts[1], before.artifacts[1], 'the confirmed first trace and metadata are not rewritten');
  if (artifacts.describe().state_mode === 'db-only')
    assert.deepEqual(business().artifacts.slice(1).map(row => row.visible_sha256), before.artifacts.slice(1).map(row => row.visible_sha256));
  const unownedGit = ({ status, ...identity }) => ({ ...identity, status: status.split("\n").filter(row => {
    const line = row.trimStart();
    return !names.some((name, index) => line === (index === 0 ? "D " : "M ") + "docs/audit/" + name);
  }).join("\n") });
  // The exact owned postimages above account for their expected tracked diff.
  // Git identity/refs and every other working-tree status remain unchanged.
  assert.deepEqual(unownedGit(business().git), unownedGit(before.git));
  assert.deepEqual(business().provider, before.provider);
  assert.equal(artifacts.ownerPending(), Boolean(receiptedCut));
  const completedBusiness = business();
  if (continuationCut === 'disposition_acceptance_committed')
    await qualifyAcceptedContinuationOrphan({ base, id, fresh, artifacts, business, completedBusiness, continued });
  else if (receiptedCut) {
    const beforeAcceptance = witness();
    const acceptance = await fresh.entry({}); assert.equal(acceptance.preview.kind, 'operation_disposition_accept');
    assert.deepEqual(fresh.inspect().record, originalInstance);
    assert.equal(witness(), beforeAcceptance, 'ordinary acceptance preparation is read-only');
    save(path.join(base, 'receipted-acceptance-action.json'), acceptance.preview);
    const accepted = await fresh.entry({ preparedAction: acceptance.preview, execute: true, expectPlan: acceptance.action_sha256 });
    assert.equal(accepted.written, true); assert.deepEqual(fresh.host.readJournal(id), continued);
    assert.equal(artifacts.ownerPending(), false); assert.equal(artifacts.resourceFence().read().record.state, 'released');
    const audit = JSON.parse(artifacts.read('workflows/operation-dispositions/' + id + '.json', { required: true }).content);
    const control = JSON.parse(artifacts.read('workflows/operation-control-intents/' + id + '.json', { required: true }).content);
    fresh.signer.verify(audit); fresh.signer.verify(control);
    assert.equal(shadowHash(audit.receipt), receiptedCut.receipt_sha256);
    assert(audit.admissions.some(row => row.receipt_sha256 === receiptedCut.receipt_sha256
      && row.grant.request.action === 'operation_disposition_accept' && row.grant.verification.outcome === 'verified'));
    assert(control.attempts.some(row => row.action === 'acceptance' && row.receipt_sha256 === receiptedCut.receipt_sha256
      && row.resource_fence.previous_sha256 === receiptedCut.fence.content_sha256), 'cold acceptance transfers the exact abandoned lease');
    const afterAcceptance = witness(); fresh.deny(true);
    try { assert.equal((await fresh.host.accept(id, { write: true })).written, false); } finally { fresh.deny(false); }
    assert.equal(witness(), afterAcceptance, 'duplicate acceptance cannot write or request fresh permission');
    await assert.rejects(fresh.entry({ preparedAction: acceptance.preview, execute: true, expectPlan: acceptance.action_sha256 }),
      { code: 'STANDARD_ENTRY_PRECONDITIONS_CHANGED' });
    assert.equal(witness(), afterAcceptance);
    console.log(JSON.stringify({ receipted_continuation_cold_acceptance: 'PASS', cut: receiptedCut.point, state_mode: artifacts.describe().state_mode,
      actual_child_exit: 42, original_unknown_unchanged: true, journaled_confirmation_retained: true, separate_ordinary_acceptance: true,
      dead_lease_transfer_verified: true, current_acceptance_grant: true, no_business_replay: true, duplicate_no_write: true, full_A6: 'NOT_PROVEN' }));
  } else if (ordinary) {
    const acceptance = await fresh.entry({});
    assert.equal(acceptance.preview.kind, "operation_disposition_accept");
    await fresh.entry({ preparedAction: acceptance.preview, execute: true, expectPlan: acceptance.action_sha256 });
  } else await fresh.host.accept(id, { write: true });
  assert.deepEqual(business(), completedBusiness);
  const after = fresh.inspect().record;
  assert.deepEqual(after.events.slice(0, originalInstance.events.length), originalInstance.events);
  const accepted = after.events.filter(row => row.kind === 'operation_result' && row.receipt.operation_id === id);
  assert.equal(accepted.length, 2); assert.deepEqual(accepted[0].receipt, original.results[0].receipt);
  assert.deepEqual(accepted[1].receipt, continued.results[1].receipt);
  if (ordinary) {
    const acceptedWitness = witness();
    await assert.rejects(fresh.entry({ preparedAction: preparedEntry.preview, execute: true, expectPlan: preparedEntry.action_sha256 }),
      { code: 'STANDARD_ENTRY_PRECONDITIONS_CHANGED' });
    assert.equal(witness(), acceptedWitness, 'the stale ordinary action cannot replay a completed continuation');
  } else assert.equal((await fresh.host.applyOperationDisposition(plan, { write: true, expectedPlanSha256: shadowHash(plan) })).status, 'retained_result');
  assert.deepEqual(business(), completedBusiness); replay(open(base));
  console.log(JSON.stringify({ published_known_partial_continuation: 'PASS', state_mode: artifacts.describe().state_mode,
    producer: 'terminated-real-node-child', original_unknown_preserved: true,
    current_revocation_no_effect: ordinary ? 'NOT_RUN' : true, protected_authority_change_no_effect: ordinary ? true : 'NOT_RUN',
    original_closure_remaining_writes: true, confirmed_prefix_unchanged: true, canonical_metadata_confirmed: true,
    db_only_trace_projections_unchanged: artifacts.describe().state_mode === 'db-only',
    separate_confirmation_accepted: true, duplicate_no_replay: true, ordinary_entry: ordinary ? 'PASS' : 'NOT_RUN', genuine_native: 'NOT_RUN', full_standard_workflow: false }));
  if (captured) console.log(JSON.stringify({ captured_result_cold_adoption: 'PASS', cut: continuationCut,
    state_mode: artifacts.describe().state_mode, original_capture_preserved: true, current_plan_and_permission: true, business_replayed: false }));
}

async function qualifyKnownPartialIncidentClose(base, first, close, gitState) {
  if (process.argv.includes("--incident-partial-continuation")) return qualifyKnownPartialContinuation(base, first, close, gitState);
  const { configuration: { target_root: targetRoot } } = json(path.join(base, 'configuration.json'));
  const artifacts = createStandardWorkflowArtifacts({ targetRoot }), inner = decodePrIncidentClosurePlan(close.prepared.plan);
  const names = [inner.incident_path, ...inner.traces.map(trace => trace.path)];
  const visible = () => names.map(name => { const file = path.resolve(targetRoot, 'docs/audit', name);
    return fs.existsSync(file) ? pin(file).sha256 : null; });
  const projectionsBefore = visible();
  const prior = first.inspect().record.events.filter(event => event.kind === 'operation_result').map(event => event.receipt);
  let deniedAtKnownPrefix = false;
  first.denyOnceWhen(() => {
    const [written, pending] = inner.traces;
    const stop = artifacts.read(written.path).sha256 === written.after_sha256
      && artifacts.read(pending.path).sha256 === pending.before_sha256;
    if (stop) deniedAtKnownPrefix = true;
    return stop;
  });
  const journal = await first.run(close), output = journal.results.at(-1).output;
  assert.equal(deniedAtKnownPrefix, true, 'one current admission must be refused after the first actual trace');
  assert.equal(journal.phase, 'receipted'); assert.equal(journal.results.length, 1);
  assert.equal(output.outcome, 'reconciliation_required'); assert.equal(output.effect_status, 'unknown');
  assert.deepEqual(output.facts, {}); assert.deepEqual(output.evidence_refs, []);
  const legacyOutput = { ...output, outcome: 'blocked', effect_status: 'confirmed',
    evidence_refs: [{ ref: 'docs/audit/' + inner.traces[0].path, sha256: inner.traces[0].after_sha256 }] };
  assert.deepEqual(assertStandardOperationOutput(legacyOutput), legacyOutput, 'historical v1 business output remains readable');
  const capsules = createProcessDispatchRecordStore({ targetRoot, stateMode: artifacts.describe().state_mode });
  const capsule = capsules.read(journal.operation_id).record;
  first.signer.verify(journal); first.signer.verify(journal.preview); first.signer.verify(capsule);
  assert.equal(capsule.phase, 'returned'); assert.deepEqual(capsule.output, output);
  assert.equal(capsule.leases.length, 1); assert.equal(capsule.leases[0].status, 'released');
  assert.equal(artifacts.ownerPending(), false);
  assert.equal(artifacts.read(inner.incident_path).sha256, inner.incident_sha256);
  assert.equal(artifacts.metadataHash(inner.incident_path), inner.incident_metadata_sha256);
  for (const [index, trace] of inner.traces.entries()) {
    assert.equal(artifacts.read(trace.path).sha256, index === 0 ? trace.after_sha256 : trace.before_sha256);
    assert.equal(artifacts.metadataHash(trace.path), index === 0 ? trace.after_metadata_sha256 : trace.before_metadata_sha256);
  }
  if (artifacts.describe().state_mode === 'db-only') assert.deepEqual(visible(), projectionsBefore);
  const frame = first.inspect().cursor.occurrences.find(row => row.operation?.intent?.operation_id === journal.operation_id);
  assert.equal(frame.status, 'WAITING'); assert.equal(frame.operation.receipt.effect_status, 'unknown');
  assert.deepEqual(first.inspect().record.events.filter(event => event.kind === 'operation_result').slice(0, prior.length)
    .map(event => event.receipt), prior);
  const witness = () => shadowHash({ instance: first.inspect().record, journal: first.host.readJournal(journal.operation_id),
    capsule: capsules.read(journal.operation_id).record, fence: artifacts.resourceFence().read(), owner: artifacts.ownerPending(),
    artifacts: names.map(name => ({ path: name, sha256: artifacts.read(name).sha256, metadata: artifacts.metadataHash(name) })),
    projections: visible(), git: gitState(), provider: json(first.providerFile) });
  const before = witness();
  assert.equal((await first.host.dispatch(journal.operation_id, { write: true })).status, 'retained_result');
  assert.equal(witness(), before, 'a duplicate dispatch must retain the unresolved receipt and known business prefix');
  const fresh = open(base);
  assert.equal(shadowHash(fresh.host.readJournal(journal.operation_id)), shadowHash(journal));
  assert.equal(fresh.inspect().record.instance_sha256, first.inspect().record.instance_sha256);
  const disposition = await fresh.host.prepareOperationDisposition(journal.operation_id,
    { expectedSha256: fresh.inspect().record.instance_sha256 });
  assert.equal(witness(), before, 'fresh inspection and disposition preparation must remain read-only');
  replay(fresh); assert.equal(witness(), before);
  console.log(JSON.stringify({ published_known_partial_receipt: 'PASS', scope: 'partial persistence only',
    state_mode: artifacts.describe().state_mode, operation_id: journal.operation_id, outcome: output.outcome, effect_status: output.effect_status,
    source: 'one controlled admission denial after actual trace0', prior_receipts_preserved: true, canonical_prefix: ['after', 'before'],
    owner_released: true, tracker_retained: true, duplicate_dispatch_no_effect: true, exact_replay: true,
    disposition_assessment_observed: disposition.assessment, authorized_continuation: 'NOT_EXECUTED',
    upstream: 'fixture-seeded', human: 'signed-fixture', git: 'real', https: 'double', genuine_native: 'NOT_RUN', full_standard_workflow: false }));
}

async function qualifyExternalMerge(scenario) {
  if (continuationRace && (scenario !== 'premerge' || !process.argv.includes('--incident-partial-continuation')
    || continuationCut || process.argv.includes('--incident-continuation-entry'))
    || continuationHistory && (continuationRace !== 'active-owner' || incidentStateMode !== 'files'))
    throw Error('FIXTURE_INCIDENT_CONTINUATION_RACE_SCENARIO_UNSUPPORTED');
  if (continuationCut && (!process.argv.includes('--incident-partial-continuation')
    || scenario !== (continuationCut === 'disposition_recorded' ? 'premerge' : 'pretriage-session')
    || process.argv.includes('--incident-continuation-entry'))) throw Error('FIXTURE_INCIDENT_CONTINUATION_CUT_SCENARIO_UNSUPPORTED');
  if (process.argv.includes("--incident-continuation-entry") && (!process.argv.includes("--incident-partial-continuation")
    || scenario !== "pretriage-session")) throw Error("FIXTURE_INCIDENT_CONTINUATION_ENTRY_SCENARIO_UNSUPPORTED");
  if (process.argv.includes("--incident-partial-continuation") && !process.argv.includes("--incident-partial-write"))
    throw Error("FIXTURE_INCIDENT_CONTINUATION_PARTIAL_REQUIRED");
  if (process.argv.includes('--incident-partial-write') && (!['premerge', 'pretriage-session'].includes(scenario)
    || ['--incident-receipt-loss', '--incident-evidence', '--incident-tracking', '--incident-cleanup', '--incident-low-severity'].some(flag => process.argv.includes(flag))))
    throw Error('FIXTURE_INCIDENT_PARTIAL_WRITE_SCENARIO_UNSUPPORTED');
  if (process.argv.includes('--incident-receipt-loss') && (!['premerge', 'pretriage-session'].includes(scenario)
    || ['--incident-evidence', '--incident-tracking', '--incident-cleanup', '--incident-low-severity'].some(flag => process.argv.includes(flag))))
    throw Error('FIXTURE_INCIDENT_RECEIPT_LOSS_SCENARIO_UNSUPPORTED');
  if (process.argv.includes('--incident-low-severity') && (scenario !== 'premerge'
    || ['--incident-evidence', '--incident-tracking', '--incident-cleanup'].some(flag => process.argv.includes(flag))))
    throw Error('FIXTURE_INCIDENT_LOW_SEVERITY_SCENARIO_UNSUPPORTED');
  if ((process.argv.includes('--incident-tracking') || process.argv.includes('--incident-cleanup')) && !['premerge', 'pretriage-session'].includes(scenario))
    throw Error('FIXTURE_INCIDENT_TRACKING_SCENARIO_UNSUPPORTED');
  const checks = scenario === 'checks', pretriage = scenario.startsWith('pretriage-');
  const nominal = scenario === 'pretriage-nominal';
  const prefix = checks || scenario === 'pretriage-session' || nominal ? 'session' : 'correction';
  const base = arrange(prefix, pretriage ? 'external-' + scenario : checks ? 'external-checks' : 'external-premerge', incidentStateMode);
  const configFile = path.join(base, 'configuration.json'), data = json(configFile);
  const { home, configuration: { target_root: targetRoot, instance_id: instanceId }, binding, pr, fetchFixture } = data;
  const git = (...args) => execFileSync(binding.git.path, ['-C', targetRoot, ...args],
    { encoding: 'utf8', windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const authority_id = 'fixture-human-external', { publicKey, privateKey } = generateKeyPairSync('ed25519');
  fs.mkdirSync(path.join(home, 'inbox'));
  save(path.join(home, 'principals.json'), { contract_version: 'standard-host-principals.v1',
    principals: [{ authority_id, kinds: ['human'], public_key: publicKey.export({ type: 'spki', format: 'pem' }) }] });
  let f = open(base, { initializeKey: true });
  const initial = f.host.initialize({ instanceId });
  f.host.initialize({ instanceId, write: true, expectedResultSha256: initial.record.instance_sha256 });
  const { audit, sessionFile } = await seedPrOpening(f, pr, targetRoot);
  git('add', '--', 'docs/audit');
  git('commit', '--allow-empty', '-m', 'fixture PR opening marker');
  pr.base_oid = git('rev-parse', 'HEAD');
  const merged = git('commit-tree', 'HEAD^{tree}', '-p', pr.base_oid, '-p', pr.head_oid, '-m', 'fixture external merge');
  const bare = '--git-dir=' + fetchFixture.remote;
  git(bare, 'fetch', '--no-write-fetch-head', '--', targetRoot, merged);
  git(bare, 'update-ref', 'refs/heads/dev', pr.base_oid, fetchFixture.merged);
  git('update-ref', 'refs/remotes/origin/dev', pr.base_oid);
  git('config', 'remote.origin.fetch', '+refs/heads/*:refs/remotes/origin/*');
  git('branch', '--set-upstream-to=origin/dev', 'dev');
  fetchFixture.merged = merged;
  save(configFile, data);
  process.env.AIDN_STANDARD_HOST_HOME = home;
  const artifacts = createStandardWorkflowArtifacts({ targetRoot });
  const readArtifact = name => artifacts.read(name, { required: true }).content;
  const visibleHash = name => fs.existsSync(path.resolve(audit, name)) ? pin(path.resolve(audit, name)).sha256 : null;
  assert.deepEqual({ state_mode: artifacts.describe().state_mode, backend: artifacts.describe().backend },
    { state_mode: incidentStateMode, backend: 'sqlite' });
  const continuity = () => readStandardPostMergeContinuity({ targetRoot, sessionId: 'S001', content: readArtifact('sessions/S001.md') });
  const start = () => runStartSessionAdmitUseCase({ targetRoot });
  const cycle = () => runCycleCreateAdmitUseCase({ targetRoot, mode: 'COMMITTING' });
  const assertLocked = async () => {
    assert.equal(continuity().completion, null);
    assert.notEqual((await start()).action, 'create_session_allowed');
    assert.equal((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
  };
  git('update-ref', 'refs/heads/' + pr.head_branch, pr.head_oid);
  git('switch', pr.head_branch);
  f = open(base);
  const atReview = await f.seedPrefix({ initialized: true, stopBeforePremerge: !checks, stopAtReview: pretriage });
  const updateProvider = changes => { Object.assign(f.state, changes); save(f.providerFile, f.state); };
  const prior = f.inspect().record.events.filter(e => e.kind === 'operation_result').map(e => e.receipt);
  const controlPreview = () => f.entry({ controlSource: externalRef });
  const applyCall = async () => {
    const { record, cursor } = f.inspect();
    const call = cursor.occurrences.find(row => ['call_entry', 'call_return'].includes(row.wait_reason));
    assert.ok(call);
    const enter = call.wait_reason === 'call_entry';
    return f.host[enter ? 'enterCall' : 'returnCall']({ instanceId, expectedSha256: record.instance_sha256,
      occurrenceId: call.occurrence_id, eventId: (enter ? 'enter_' : 'return_') + call.node_id, write: true });
  };
  let observed, externalEvidence;
  if (pretriage) {
    const { request, update, adapter } = atReview, slot = controlReservationId(request);
    const readOnlyObservation = () => f.host.previewExternalMerge({ instanceId, expectedSha256: request.instance_sha256,
      occurrenceId: request.occurrence_id });
    assert.equal((await controlPreview()).preview.payload.reason, 'external_merge_open');
    assert.equal(f.control.read(slot).record, null);
    assert.equal(f.inspect().record.instance_sha256, request.instance_sha256);
    updateProvider({ closed: true });
    await assert.rejects(readOnlyObservation(), { code: 'STANDARD_PR_MERGE_CLOSED_UNMERGED' });
    updateProvider({ closed: false });
    if (nominal) {
      // The nominal review source reads and verifies the doubled provider using
      // the signed prefix's resolved delivery context. Only the prefix authority
      // is supplied by the fixture. Reserve through the actual FILES inbox.
      const inbox = createStandardControlInbox({ store: f.control, signer: f.signer, source: adapter });
      const capture = await inbox.reserveReview(request, eventRef);
      assert.equal(f.control.read(slot).record.capture_id, capture.inbox_id);
      assert.equal(capture.phase, 'reserved');
      await assert.rejects(readOnlyObservation(), { code: 'PROCESS_CONTROL_CAPTURE_RECONCILIATION_REQUIRED' });
      const delivery = await inbox.verifyDelivery(capture.inbox_id);
      const before = f.instances.read(instanceId);
      const accepted = advanceAgenticProcess(before.record, { kind: 'control', occurrence_id: request.occurrence_id,
        event_id: 'control_' + capture.inbox_id.slice(8), delivery });
      f.instances.compareAndSwap(accepted, before.content_sha256);
      inbox.acknowledge(capture.inbox_id, accepted.instance_sha256);
      await applyCall();
      const routed = await f.run();
      assert.equal(routed.results[0].receipt.facts.session_pr_pretriage_external, false);
      assert.equal((await f.preview()).binding.id, 'session_pr_review_receive');
      assert.equal(f.inspect().record.events.filter(row => row.kind === 'control').length, 1);
      replay(f);
      console.log(JSON.stringify({ verdict: 'PASS', scenario, nominal_capture: capture.inbox_id,
        incident_capture_refused: true, next: f.graph.receive }));
      return;
    }
    git(bare, 'update-ref', 'refs/heads/dev', merged, pr.base_oid);
    const mergedAt = new Date().toISOString();
    const substitutions = [{ wrongHead: 'a'.repeat(40) }, { wrongBase: 'a'.repeat(40) }, { wrongRepo: 'R_other' },
      { mergedAt: new Date(0).toISOString() }, { advancedTip: baseTip }, { squashed: true }];
    for (const changes of prefix === 'session' ? substitutions : [substitutions[0]]) {
      updateProvider({ mergeVisible: true, mergedAt, ...changes });
      await assert.rejects(readOnlyObservation(), error => /^GITHUB_|^STANDARD_PR_/.test(error.code));
      assert.equal(f.control.read(slot).record, null);
      for (const key of Object.keys(changes)) delete f.state[key];
    }
    updateProvider({ mergeVisible: true, mergedAt });
    const planned = await controlPreview();
    assert.equal(planned.preview.kind, 'control');
    assert.equal(f.control.read(slot).record, null);
    assert.equal(f.inspect().record.instance_sha256, request.instance_sha256);
    const input = { instanceId, expectedSha256: request.instance_sha256, occurrenceId: request.occurrence_id, sourceRef: externalRef };
    await assert.rejects(f.host.captureControl({ ...input, write: true }), { code: 'PROCESS_CONTROL_EXTERNAL_MERGE_EXACT_PLAN_REQUIRED' });
    await assert.rejects(f.entry({ controlSource: externalRef, preparedAction: planned.preview, expectPlan: 'f'.repeat(64), execute: true }),
      { code: 'STANDARD_ENTRY_EXACT_ACTION_REQUIRED' });
    await assert.rejects(f.host.captureControl({ ...input, write: true, expectedSubjectSha256: 'f'.repeat(64) }),
      { code: 'PROCESS_CONTROL_EXTERNAL_MERGE_PLAN_CHANGED' });
    assert.equal(f.control.read(slot).record, null);
    f.interruptCapture();
    await assert.rejects(f.host.captureControl({ ...input, expectedSubjectSha256: planned.preview.payload.merge_subject_sha256, write: true }),
      { code: 'FIXTURE_CAPTURE_INTERRUPTED' });
    const { capture_id: id } = f.control.read(slot).record;
    assert.equal(f.control.read(id).record.phase, 'reserved');
    if (prefix === 'session') {
      save(configFile, { ...data, clock_ms: Date.now() + 300001 });
      await assert.rejects(f.host.deliverControl(id, { write: true }), { code: 'STANDARD_PR_EXTERNAL_MERGE_CAPTURE_EXPIRED' });
      save(configFile, data);
      assert.equal(f.control.read(id).record.phase, 'reserved');
      assert.equal(f.inspect().record.instance_sha256, request.instance_sha256);
    }
    await assert.rejects(f.host.captureControl({ ...input, sourceRef: eventRef, write: true }),
      { code: 'PROCESS_CONTROL_CAPTURE_RECONCILIATION_REQUIRED' });
    const actionFile = path.join(base, 'pretriage-action.json');
    save(actionFile, planned.preview);
    const cold = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--deliver-pretriage', base, actionFile, planned.action_sha256],
      { encoding: 'utf8', timeout: 180000, windowsHide: true }));
    assert.equal(cold.written, true);
    f = open(base);
    const capture = f.control.read(id).record;
    assert.equal(capture.phase, 'delivered');
    assert.equal(capture.payload.update_operation_id, update);
    assert.equal(f.inspect().record.events.filter(row => row.kind === 'control').length, 1);
    externalEvidence = capture.source.evidence_refs;
    await applyCall();
    assert.equal((await f.run()).results[0].receipt.facts.session_pr_pretriage_external, true);
    await applyCall();
    git('switch', 'dev');
    console.log(JSON.stringify({ scenario, captured: id, occurrence: request.occurrence_id, action_sha256: planned.action_sha256,
      transport: 'github_double', persisted: artifacts.describe().state_mode, denied_substitution: true }));
  } else {
    git('switch', 'dev');
    if (checks) {
      f.observePublishedReply();
      f.state.resolvedThreads.push('T_C_root');
      f.state.pendingCheck = true;
      save(f.providerFile, f.state);
      // The two preceding selections are synthetic signed prefix receipts.
      f.seed('pr_reply_select', { facts: { session_pr_replies_observed: true }, observations: { selection: null } });
      f.seed('pr_resolution_select', { facts: { session_pr_threads_observed_resolved: true,
        session_pr_resolution_gate_met: true, session_pr_resolution_exception_required: false }, observations: { selection: null } });
      await f.run();
      const waiting = await f.run();
      assert.equal(waiting.results[0].output.observations.reason_code, 'STANDARD_PR_CHECK_PENDING');
      assert.equal(waiting.results[0].receipt.outcome, 'deferred');
    } else {
      updateProvider({ closed: true });
      const closed = await f.run();
      assert.equal(closed.results[0].receipt.outcome, 'blocked');
      assert.equal(closed.results[0].output.observations.reason_code, 'STANDARD_PR_MERGE_CLOSED_UNMERGED');
      updateProvider({ closed: false });
    }
    prior.splice(0, prior.length, ...f.inspect().record.events.filter(e => e.kind === 'operation_result').map(e => e.receipt));
    git(bare, 'update-ref', 'refs/heads/dev', merged, pr.base_oid);
    if (scenario === 'premerge') {
      for (const changes of [{ wrongHead: 'a'.repeat(40) }, { wrongBase: 'a'.repeat(40) }, { wrongRepo: 'R_other' },
        { mergedAt: new Date(0).toISOString() }, { advancedTip: baseTip }, { squashed: true }]) {
        updateProvider({ mergeVisible: true, mergedAt: new Date().toISOString(), ...changes });
        const rejected = (await f.run()).results[0].output;
        assert.equal(rejected.outcome, 'blocked', JSON.stringify(rejected));
        assert.deepEqual(rejected.facts, {});
        for (const key of Object.keys(changes)) delete f.state[key];
      }
    }
    updateProvider({ mergeVisible: true, mergedAt: new Date().toISOString() });
    observed = await f.run();
    assert.equal(observed.results[0].output.contract_version, 'standard-pr-external-merge-observation-output.v1', JSON.stringify(observed.results));
    assert.equal(observed.results[0].receipt.effect_status, 'no_effect');
    externalEvidence = observed.results[0].output.evidence_refs;
  }
  const preview = await f.preview();
  assert.equal(preview.binding.id, 'session_pr_external_merge_disposition');
  f.allow(shadowHash(preview));
  const { operation_id: id } = await f.stage(preview);
  const { status, question } = await f.host.dispatch(id, { write: true });
  assert.equal(status, 'waiting_for_human');
  if (pretriage) {
    assert.equal(question.contract_version, 'standard-pr-external-merge-disposition-question.v2');
    assert.equal(question.subject.update_operation_id, atReview.update);
    assert.equal(Object.hasOwn(question.subject, 'triage_operation_id'), false);
  } else assert.equal(question.subject.observation_operation_id, observed.operation_id);
  assert.equal(question.subject.merge_observation.provider.pull_request.merge_oid, merged);
  assert.equal(question.subject.incident, 'R08_PREMERGE_CONTROLS_UNESTABLISHED');
  const choice = ['refused', 'cancelled'].includes(scenario) ? scenario : 'acknowledge_external_merge_for_r09';
  const sourceRef = 'external_disposition';
  assert.equal((await f.host.receiveDecision(id, { sourceRef, write: true })).status, 'waiting_for_human');
  await assertLocked();
  const claim = { contract_version: 'human-pr-external-merge-disposition.v1', source_kind: 'human', authority_id,
    source_event_id: sourceRef, question_sha256: shadowHash(question), subject_sha256: shadowHash(question.subject), choice,
    severity: process.argv.includes('--incident-low-severity') ? 'L1_LOW' : 'L2_MEDIUM', rationale: 'I reviewed the incident and its exact external postimage.',
    evidence_refs: externalEvidence };
  const body = { contract_version: 'standard-host-source.v1', kind: 'human', authority_id, source_ref: sourceRef,
    subject_sha256: shadowHash(question), payload: claim, issued_at_ms: Date.now(), expires_at_ms: question.expires_at_ms };
  const sourceFile = path.join(home, 'inbox', sourceRef + '.json');
  const signature = sign(null, Buffer.from(shadowHash(body)), privateKey).toString('base64');
  save(sourceFile, { ...body, signature: 'A'.repeat(86) + '==' });
  await assert.rejects(f.host.receiveDecision(id, { sourceRef, write: true }), { code: 'STANDARD_HOST_SOURCE_NOT_AUTHENTICATED' });
  if (pretriage) {
    const high = { ...body, payload: { ...claim, severity: 'L3_HIGH' } };
    save(sourceFile, { ...high, signature: sign(null, Buffer.from(shadowHash(high)), privateKey).toString('base64') });
    await assert.rejects(f.host.receiveDecision(id, { sourceRef, write: true }),
      { code: 'STANDARD_PR_EXTERNAL_MERGE_DECISION_INVALID' });
  }
  save(sourceFile, { ...body, signature });
  f.interruptCapture();
  await assert.rejects(f.host.receiveDecision(id, { sourceRef, write: true }), { code: 'FIXTURE_CAPTURE_INTERRUPTED' });
  assert.equal(f.host.readJournal(id).phase, 'dispatching');
  const reserved = f.inbox.read(decisionInboxId(claim));
  assert.equal(reserved.record.phase, 'reserved');
  if (scenario.startsWith('premerge')) {
    const alternateRef = 'alternate_disposition', journal = f.journal.read(id);
    const alternate = { ...body, source_ref: alternateRef, payload: { ...claim, source_event_id: alternateRef } };
    save(path.join(home, 'inbox', alternateRef + '.json'), { ...alternate,
      signature: sign(null, Buffer.from(shadowHash(alternate)), privateKey).toString('base64') });
    await assert.rejects(f.host.receiveDecision(id, { sourceRef: alternateRef, write: true }),
      { code: 'STANDARD_PR_EXTERNAL_MERGE_CAPTURE_RECONCILIATION_REQUIRED' });
    assert.equal(f.journal.read(id).content_sha256, journal.content_sha256);
    assert.equal(f.inbox.read(decisionInboxId(claim)).content_sha256, reserved.content_sha256);
    assert.equal(f.inbox.read(decisionInboxId(alternate.payload)).record, null);
  }
  const cold = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--receive-exception', base, id, sourceRef],
    { encoding: 'utf8', timeout: 180000, windowsHide: true }));
  assert.equal(cold.outcome, choice === 'refused' ? 'rejected' : choice === 'cancelled' ? 'cancelled' : 'completed');
  f = open(base);
  const disposition = f.host.readJournal(id), receipt = disposition.results[0].receipt;
  assert.equal(disposition.results.length, 1);
  assert.deepEqual(receipt.facts, {});
  await assertLocked();
  if (choice === 'acknowledge_external_merge_for_r09') {
    const basis = (await f.run()).results[0].output;
    assert.equal(basis.contract_version, 'standard-pr-merge-basis-output.v2');
    assert.equal(basis.observations.merge_operation_id, id);
    assert.equal(basis.facts.session_pr_incident_tracking_required, claim.severity === 'L2_MEDIUM');
    assert.deepEqual(assertStandardOperationOutput(basis), basis);
    const historicalBasis = { ...basis, contract_version: 'standard-pr-merge-basis-output.v1', facts: {} };
    assert.deepEqual(assertStandardOperationOutput(historicalBasis), historicalBasis);
    for (const facts of [{}, { session_pr_incident_tracking_required: 'true' },
      { session_pr_incident_tracking_required: 1 }, { ...basis.facts, foreign: true }])
      assert.throws(() => assertStandardOperationOutput({ ...basis, facts }), { code: 'STANDARD_OPERATION_OUTPUT_INVALID' });
    const blockedBasis = { ...basis, outcome: 'blocked', facts: {}, observations: { reason_code: 'SOURCE_REQUIRED' } };
    assert.deepEqual(assertStandardOperationOutput(blockedBasis), blockedBasis);
    assert.throws(() => assertStandardOperationOutput({ ...blockedBasis, facts: basis.facts }), { code: 'STANDARD_OPERATION_OUTPUT_INVALID' });
    assert.throws(() => assertStandardOperationOutput({ ...basis, facts: {}, observations: blockedBasis.observations }), { code: 'STANDARD_OPERATION_OUTPUT_INVALID' });
    let tracked;
    const gitState = () => ({ head: git('rev-parse', 'HEAD'), branch: git('branch', '--show-current'),
      status: git('status', '--porcelain=v1', '--untracked-files=all'), refs: git('show-ref') });
    if (basis.facts.session_pr_incident_tracking_required) {
      const before = gitState(), recorded = (await f.run()).results[0];
      assert.equal(recorded.output.operation_ref, 'session_pr_incident_record');
      assert.equal(recorded.output.facts.session_pr_incident_tracking_recorded, true);
      const incidentId = standardPrIncidentId(question), tracker = path.join(targetRoot, 'docs/audit/incidents', incidentId + '.md');
      const content = readArtifact('incidents/' + incidentId + '.md');
      assert.match(content, /^status: OPEN$/m); assert.match(content, /^lifecycle_status: triaged$/m);
      assert.ok(content.includes('owner: human:' + authority_id));
      assert.ok(content.includes('checkpoint_sha256: ' + disposition.intent.instance_sha256));
      assert.equal(artifactContentHash(content), recorded.output.observations.tracker_sha256);
      assert.deepEqual(gitState(), before, 'normal R10 tracking must preserve actual Git identity and cleanliness');
      tracked = { incidentId, tracker, record_operation_id: recorded.operation_id };
    }
    if (scenario === 'premerge-boundary' || scenario === 'pretriage-correction') {
      const next = await f.preview();
      assert.equal(next.binding.id, 'session_pr_post_merge_fetch');
      assert.equal(next.input.merge_operation_id, id);
      assert.equal(next.prepared.plan.merge_receipt_sha256, shadowHash(receipt));
      assert.equal(next.prepared.plan.git.plan.merge_oid, merged);
      assert.equal(f.state.fetchSends ?? 0, 0);
    } else {
      const fetch = (await f.run()).results[0].output.observations.fetch;
      assert.equal(fetch.merge_receipt_sha256, shadowHash(receipt));
      assert.equal(fetch.merge_oid, merged);
      const measurement = await f.run();
      assert.equal(measurement.results[0].output.facts.session_pr_post_merge_diverged, true);
      await assertLocked();
      const decision = qualifyPostMergeDecision({ base, home, measurement, fetch, localBefore: pr.base_oid,
        merged, git, bare, tip: 'refs/heads/dev', continuity });
      await decision.answer('reconcile_manually');
      git('merge', '--ff-only', merged);
      f = open(base);
      await f.run(); // Fresh zero/zero alignment.
      await assertLocked();
      const completePlan = await f.preview();
      f.allow(shadowHash(completePlan));
      const { operation_id: completionId } = await f.stage(completePlan);
      assert.equal((await f.host.dispatch(completionId, { write: true })).receipt.outcome, 'completed');
      await assertLocked();
      const verifyIncident = process.argv.includes('--incident-evidence') ? prepareIncidentEvidenceFixture({
        base, f, question, completionId, sessionId: completePlan.prepared.plan.session_id, owner: 'human:' + authority_id, git }) : null;
      await f.host.accept(completionId, { write: true });
      verifyIncident?.();
      if (tracked) {
        const before = gitState(), resolved = (await f.run()).results[0];
        assert.equal(resolved.output.operation_ref, 'session_pr_incident_resolve');
        assert.equal(resolved.output.facts.session_pr_incident_resolution_verified, true);
        const content = readArtifact('incidents/' + tracked.incidentId + '.md');
        assert.match(content, /^status: RESOLVED$/m); assert.match(content, /^lifecycle_status: closed$/m);
        assert.ok(content.includes('aidn:pr-incident-resolution:' + completionId));
        const request = { instance_id: instanceId, incident_id: tracked.incidentId, incident_sha256: artifactContentHash(content) };
        const evidence = f.host.readPrIncidentClosureEvidence(request);
        assert.equal(evidence.checkpoint_sha256, disposition.intent.instance_sha256);
        assert.equal(evidence.resume_ref.sha256, shadowHash(f.host.readJournal(completionId).results.at(-1).receipt));
        assert.deepEqual(open(base).host.readPrIncidentClosureEvidence(request), evidence);
        assert.deepEqual(gitState(), before, 'normal verified resolution must preserve Git identity and cleanliness');
        {
          const sessionPath = path.join(targetRoot, 'docs/audit/sessions', completePlan.prepared.plan.session_id + '.md');
          const snapshotPath = path.join(targetRoot, 'docs/audit/snapshots/context-snapshot.md');
          if (process.argv.includes('--incident-cleanup')) {
            // A fresh read-only preview determines the exact trace overhead. No
            // grant or persisted preparation is reused after the fixture notes change.
            const sizing = await f.preview(), sizingPlan = decodePrIncidentClosurePlan(sizing.prepared.plan);
            assert.equal(sizing.binding.id, 'session_pr_incident_close');
            for (const change of sizingPlan.traces) {
              const file = path.resolve(targetRoot, 'docs/audit', change.path);
              assert.ok([sessionPath, snapshotPath].map(name => path.resolve(name)).includes(file));
              const padding = STANDARD_ARTIFACT_MAX_BYTES - Buffer.byteLength(change.after, 'utf8');
              assert.ok(padding > 0);
              fs.appendFileSync(file, String.fromCharCode(0).repeat(padding));
            }
          }
          const traceNames = ['sessions/' + completePlan.prepared.plan.session_id + '.md', 'snapshots/context-snapshot.md'];
          const beforeSession = readArtifact(traceNames[0]), beforeSnapshot = readArtifact(traceNames[1]);
          const metadataBefore = readFixtureArtifactRows(targetRoot, traceNames);
          const projectionsBefore = traceNames.map(visibleHash);
          const witness = () => shadowHash({ instance: f.inspect().record,
            traces: traceNames.map(name => artifacts.read(name)),
            metadata: traceNames.map(name => artifacts.metadataHash(name)),
            projections: traceNames.map(visibleHash),
            tracker: artifacts.read('incidents/' + tracked.incidentId + '.md') });
          const close = await f.preview(), beforeDenied = witness();
          assert.equal(close.binding.id, 'session_pr_incident_close');
          assert.equal(close.prepared.plan.closure_plan_encoding, 'base64-trace-utf8-v1');
          if (process.argv.includes('--incident-cleanup')) {
            assert.ok(close.prepared.plan.closure_plan_chunks.length > 1, 'canonical artifact capacity must survive the ordinary shadow string limit');
            assert.ok(decodePrIncidentClosurePlan(close.prepared.plan).traces.every(change => Buffer.byteLength(change.after, 'utf8') === STANDARD_ARTIFACT_MAX_BYTES));
            const encodedPlan = JSON.parse(close.prepared.plan.closure_plan_chunks.join(''));
            const malformed = structuredClone(encodedPlan);
            assert.ok(malformed.traces[0].after.endsWith('='));
            malformed.traces[0].after = malformed.traces[0].after.slice(0, -1);
            assert.ok(Buffer.from(malformed.traces[0].after, 'base64').equals(Buffer.from(encodedPlan.traces[0].after, 'base64')));
            const malformedText = JSON.stringify(malformed), malformedWrapper = structuredClone(close.prepared.plan);
            malformedWrapper.closure_plan_chunks = [];
            for (let at = 0; at < malformedText.length; at += 8192) malformedWrapper.closure_plan_chunks.push(malformedText.slice(at, at + 8192));
            assert.throws(() => decodePrIncidentClosurePlan(malformedWrapper), { code: 'STANDARD_PR_INCIDENT_CLOSE_PLAN_INVALID' });
            assert.equal(witness(), beforeDenied, 'a noncanonical encoding must not touch actual source state');
          }
          f.deny(true);
          await assert.rejects(f.stage(close), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
          assert.equal(witness(), beforeDenied); f.deny(false);
          if (process.argv.includes('--incident-partial-write')) {
            await qualifyKnownPartialIncidentClose(base, f, close, gitState);
            return;
          }
          const closedJournal = process.argv.includes('--incident-receipt-loss')
            ? await qualifyIncidentReceiptLoss(base, f, close, gitState) : await f.run(close);
          const closed = closedJournal.results[0].output;
          assert.ok(Buffer.byteLength(JSON.stringify(closedJournal), 'utf8') < 8 * 1024 * 1024, 'the original workflow-record read limit must not be raised');
          assert.equal(closed.facts.session_pr_incident_cleanup_completed, true);
          assert.equal(closed.effect_status, 'confirmed');
          assert.equal(fs.existsSync(tracked.tracker), false);
          const canonical = createStandardWorkflowArtifacts({ targetRoot });
          assert.equal(canonical.read('incidents/' + tracked.incidentId + '.md').sha256, null);
          assert.equal(canonical.ownerPending(), false);
          assert.equal(closed.evidence_refs.length, 2);
          const metadataAfter = readFixtureArtifactRows(targetRoot, traceNames);
          const originalClosure = decodePrIncidentClosurePlan(close.prepared.plan);
          for (const [index, before] of [beforeSession, beforeSnapshot].entries()) {
            const name = traceNames[index], file = path.resolve(audit, name), after = readArtifact(name);
            const expected = originalClosure.traces.find(trace => trace.path === name);
            assert.equal(artifacts.metadataHash(name), expected.after_metadata_sha256, 'closure must confirm its original metadata postimage');
            if (metadataBefore[index])
              assert.equal(artifactMetadataHash({ ...metadataAfter[index], updated_at: metadataBefore[index].updated_at }),
                artifactMetadataHash(metadataBefore[index]), 'closure must preserve every classification field; its planned write timestamp may advance');
            assert.equal(visibleHash(name), incidentStateMode === 'db-only' ? projectionsBefore[index] : artifactContentHash(after),
              'db-only must not materialize traces; DUAL must reflect the canonical postimage');
            assert.ok(after.startsWith(before));
            assert.ok(after.includes('aidn:incident-closure:' + tracked.incidentId + ':'));
            assert.ok(after.includes('checkpoint ' + disposition.intent.instance_sha256));
            assert.equal(closed.evidence_refs.find(row => path.resolve(targetRoot, row.ref) === path.resolve(file))?.sha256, artifactContentHash(after));
          }
          assert.equal(open(base).host.inspect(instanceId).record.instance_sha256, f.inspect().record.instance_sha256);
          console.log(JSON.stringify({ published_incident_cleanup: 'PASS', incident_id: tracked.incidentId, state_mode: incidentStateMode, backend: artifacts.describe().backend, trace_bytes: traceNames.map(name => Buffer.byteLength(readArtifact(name), 'utf8')), metadata_postimages_confirmed: true, classification_preserved: true, db_only_no_projection: incidentStateMode === 'db-only', denied_grant_no_effect: true, canonical_tracker_removed: true, owner_released: true, targets: 'published-PR-completion', upstream: 'fixture-seeded', human: 'signed-fixture', git: 'real', https: 'double', genuine_native: 'NOT_RUN', full_standard_workflow: false }));
        }
      }
      if (!basis.facts.session_pr_incident_tracking_required) {
        const canonical = createStandardWorkflowArtifacts({ targetRoot });
        assert.equal(canonical.inventory().paths.filter(name => /^incidents\/INC-TMP-/.test(name)).length, 0);
        assert.ok(!f.inspect().record.events.some(event => ['session_pr_incident_record', 'session_pr_incident_resolve', 'session_pr_incident_close'].includes(event.intent?.binding_ref)));
        assert.equal(canonical.ownerPending(), false);
        console.log('PASS: published L1 path skips every incident writer and leaves no temporary tracker or owner.');
      }
      assert.equal(continuity().completion?.plan.merge_receipt_sha256, shadowHash(receipt));
      assert.equal((await start()).action, 'create_session_allowed');
      assert.notEqual((await cycle()).reason_code, 'CYCLE_CREATE_SESSION_PR_OPEN');
      assert.equal(f.state.fetchSends, 1);
    }
  }
  if (pretriage && prefix === 'session') await applyCall();
  const record = f.inspect().record;
  if (pretriage) assert.ok(!record.events.some(e => ['session_pr_review_receive', 'session_pr_triage_evaluate', 'session_pr_checks_accept'].includes(e.intent?.binding_ref)));
  assert.deepEqual(record.events.filter(e => e.kind === 'operation_result').slice(0, prior.length).map(e => e.receipt), prior);
  assert.ok(!record.events.some(event => ['session_pr_merge_consent', 'session_pr_merge_execute'].includes(event.intent?.binding_ref)));
  assert.deepEqual(f.state.mergeSends, []);
  assert.deepEqual(f.state.sent, []);
  assert.deepEqual(f.state.resolutionSends, []);
  replay(f);
  console.log(JSON.stringify({ verdict: 'PASS', scenario, instance_sha256: record.instance_sha256, revision: record.revision, audit }));
}

function prepareIncidentEvidenceFixture({ base, f, question, completionId, sessionId, owner, git }) {
  const { configuration: { target_root: targetRoot, instance_id: instanceId } } = json(path.join(base, 'configuration.json'));
  const incidentId = standardPrIncidentId(question), tracker = path.join(targetRoot, 'docs/audit/incidents', incidentId + '.md');
  const originalTrackingContent = fs.readFileSync(tracker);
  fs.mkdirSync(path.dirname(tracker), { recursive: true });
  const content = `incident_id: ${incidentId}\nseverity: L2_MEDIUM\nowner: ${owner}\nstatus: RESOLVED\nlifecycle_status: closed\nsession: ${sessionId}\n<!-- aidn:pr-incident-origin:${question.operation_id} -->\n`;
  fs.writeFileSync(tracker, content);
  const request = () => ({ instance_id: instanceId, incident_id: incidentId, incident_sha256: artifactContentHash(fs.readFileSync(tracker, 'utf8')) });
  const read = extra => f.host.readPrIncidentClosureEvidence({ ...request(), ...extra });
  assert.throws(() => read(), { code: 'STANDARD_PR_INCIDENT_COMPLETION_REQUIRED' });
  assert.equal(git('status', '--porcelain=v1', '--untracked-files=all'), '', 'temporary tracker must not weaken or block R09 clean-source checks');
  return () => {
    const snapshot = () => ({ head: git('rev-parse', 'HEAD'), status: git('status', '--porcelain=v1', '--untracked-files=all'),
      instance: shadowHash(f.inspect().record), tracker: artifactContentHash(fs.readFileSync(tracker, 'utf8')),
      origin: shadowHash(f.host.readJournal(question.operation_id)), completion: shadowHash(f.host.readJournal(completionId)) });
    const before = snapshot(), evidence = read();
    assert.equal(evidence.incident_id, incidentId);
    assert.equal(evidence.checkpoint_sha256, f.host.readJournal(question.operation_id).intent.instance_sha256);
    assert.equal(evidence.resume_ref.sha256, shadowHash(f.host.readJournal(completionId).results.at(-1).receipt));
    assert.equal(evidence.resolution_verified, true); assert.equal(evidence.resume_confirmed, true);
    assert.equal(evidence.workflow_rules_changed, false); assert.equal(evidence.stop_observed, false);
    assert.deepEqual(snapshot(), before, 'fixed evidence reader must not write');
    assert.deepEqual(open(base).host.readPrIncidentClosureEvidence(request()), evidence, 'a fresh host must authenticate the same retained chain');
    assert.throws(() => read({ resolution_verified: true }), { code: 'STANDARD_PR_INCIDENT_SOURCE_REQUIRED' });
    assert.throws(() => read({ incident_sha256: 'f'.repeat(64) }), { code: 'STANDARD_PR_INCIDENT_SOURCE_REQUIRED' });
    for (const changed of [content.replace('L2_MEDIUM', 'L3_HIGH'), content.replace(sessionId, 'S999999'), content.replace(owner, 'human:foreign'),
      content.replace(question.operation_id, completionId), content + `<!-- aidn:pr-incident-origin:${question.operation_id} -->\n`,
      content.replace('status: RESOLVED', 'status: DEFERRED')]) {
      fs.writeFileSync(tracker, changed);
      assert.throws(() => read(), error => /^STANDARD_PR_INCIDENT_/.test(error.code));
      fs.writeFileSync(tracker, content);
    }
    const rules = path.join(targetRoot, 'docs/audit/SPEC.md'), originalRules = fs.readFileSync(rules);
    fs.appendFileSync(rules, '\nFixture rule drift.\n');
    assert.throws(() => read(), { code: 'STANDARD_PR_INCIDENT_RULES_CHANGED' });
    fs.writeFileSync(rules, originalRules);
    const configFile = path.join(base, 'configuration.json'), configurationBytes = fs.readFileSync(configFile);
    const clock = json(configFile); clock.clock_ms = question.expires_at_ms + 1; save(configFile, clock);
    assert.deepEqual(open(base).host.readPrIncidentClosureEvidence(request()), evidence,
      'an accepted historical question must not acquire a new preparation-age ceiling');
    fs.writeFileSync(configFile, configurationBytes);
    assert.deepEqual(snapshot(), before);
    fs.writeFileSync(tracker, originalTrackingContent);
    console.log('PASS: fixture-seeded private R10 reader vectors restore the original tracking preimage; accepted H and exact R09 chain; pending completion, forged lookup, severity/session/rule drift and JSON claims refuse; cold and historical reads are mutation-free (FILES, real local Git, signed fixture Human, doubled HTTPS).');
  };
}

async function qualifyNominalConsent(prefix, choice, behavior = 'consent-session') {
  const base = arrange(prefix, behavior), f = open(base, { initializeKey: true });
  const { home } = json(path.join(base, 'configuration.json'));
  const authority_id = 'fixture-human-r08', { publicKey, privateKey } = generateKeyPairSync('ed25519');
  fs.mkdirSync(path.join(home, 'inbox'));
  save(path.join(home, 'principals.json'), { contract_version: 'standard-host-principals.v1',
    principals: [{ authority_id, kinds: ['human'], public_key: publicKey.export({ type: 'spki', format: 'pem' }) }] });
  await f.seedPrefix();
  f.observePublishedReply();
  f.state.resolvedThreads.push('T_C_root');
  save(f.providerFile, f.state);
  assert.equal((await f.run()).results[0].output.facts.session_pr_replies_observed, true);
  assert.equal((await f.run()).results[0].output.facts.session_pr_threads_observed_resolved, true);
  assert.equal((await f.run()).results[0].output.facts.session_pr_review_effects_verified, true);
  await qualifyConsent(base, privateKey, authority_id, { choice });
}

if (process.argv[2] === '--continue-incident-controller') {
  await continuationController(json(process.argv[3]));
} else if (process.argv[2] === '--produce-continuation-cut') {
  const [, , , base, id, point, planFile] = process.argv;
  if (!['disposition_recorded', 'disposition_receipted', 'disposition_acceptance_committed'].includes(point)) throw Error('FIXTURE_INCIDENT_CONTINUATION_CUT_UNSUPPORTED');
  const f = open(base, { cutBoundary: point });
  if (['disposition_recorded', 'disposition_receipted'].includes(point)) {
    const plan = json(planFile); assert.equal(plan.operation_id, id);
    await f.host.applyOperationDisposition(plan, { write: true, expectedPlanSha256: shadowHash(plan) });
  } else await f.host.accept(id, { write: true });
  throw Error('FIXTURE_INCIDENT_CONTINUATION_CUT_NOT_REACHED');
} else if (process.argv[2] === '--produce-partial-incident-close') {
  const [, , , base, id] = process.argv, f = open(base), record = f.host.readJournal(id);
  const data = json(path.join(base, 'configuration.json')), artifacts = createStandardWorkflowArtifacts({ targetRoot: data.configuration.target_root });
  const inner = decodePrIncidentClosurePlan(record.preview.prepared.plan);
  f.allow(shadowHash(record.preview)); let stopped = false;
  f.denyOnceWhen(() => {
    const stop = artifacts.read(inner.traces[0].path).sha256 === inner.traces[0].after_sha256
      && artifacts.read(inner.traces[1].path).sha256 === inner.traces[1].before_sha256;
    if (stop) stopped = true; return stop;
  });
  assert.equal((await f.host.dispatch(id, { write: true })).status, 'receipted');
  await f.host.accept(id, { write: true }); assert.equal(stopped, true);
  const partial = f.host.readJournal(id); assert.equal(partial.results[0].receipt.effect_status, 'unknown');
  const capsule = createProcessDispatchRecordStore({ targetRoot: data.configuration.target_root, stateMode: data.state_mode ?? 'dual' }).read(id).record;
  f.signer.verify(capsule); assert.equal(capsule.phase, 'returned'); assert.equal(capsule.leases[0].status, 'released');
  const live = await f.host.prepareOperationDisposition(id, { expectedSha256: f.inspect().record.instance_sha256 });
  assert.equal(live.assessment, 'unknown');
  console.log(JSON.stringify({ capsule_sha256: shadowHash(capsule), live_assessment: live.assessment }));
} else if (process.argv[2] === '--lose-incident-close-receipt') {
  const [, , , base, id] = process.argv, f = open(base, { closeReceiptLoss: true });
  const original = f.host.readJournal(id);
  assert.equal(original.intent.binding_ref, 'session_pr_incident_close');
  f.allow(shadowHash(original.preview));
  await assert.rejects(f.host.dispatch(id, { write: true }), { code: 'FIXTURE_CLOSE_RECEIPT_LOST' });
  const { configuration: { target_root: targetRoot }, state_mode: stateMode = 'dual' } = json(path.join(base, 'configuration.json'));
  const capsule = createProcessDispatchRecordStore({ targetRoot, stateMode }).read(id).record;
  f.signer.verify(capsule);
  assert.equal(capsule.phase, 'returned');
  assert.equal(capsule.output.outcome, 'completed');
  assert.equal(capsule.leases.length, 1);
  assert.equal(capsule.leases[0].status, 'released');
  assert.equal(f.host.readJournal(id).phase, 'dispatching');
  assert.equal(f.host.readJournal(id).results.length, 0);
  const live = await f.host.prepareOperationDisposition(id, { expectedSha256: f.inspect().record.instance_sha256 });
  assert.equal(live.assessment, 'unknown', 'a live producer must never be disposed by this profile');
  console.log(JSON.stringify({ capsule_sha256: shadowHash(capsule), live_assessment: live.assessment }));
} else if (process.argv[2] === '--deliver-pretriage') {
  const [, , , base, actionFile, expectPlan] = process.argv;
  const result = await open(base).entry({ controlSource: externalRef, actionFile, expectPlan, execute: true });
  console.log(JSON.stringify({ written: result.written }));
} else if (/^--case=external-(checks|premerge|premerge-boundary|refused|cancelled|pretriage-session|pretriage-correction|pretriage-nominal)$/.test(process.argv[2])) {
  await qualifyExternalMerge(process.argv[2].slice('--case=external-'.length));
} else if (process.argv[2] === '--finish-external-call') {
  const f = open(process.argv[3]), before = f.inspect();
  const call = before.cursor.occurrences.find(row => row.node_id === f.graph.call && row.wait_reason === 'call_return');
  assert.ok(call, 'Expected a finished R09 child awaiting its call return');
  const completed = await f.host.returnCall({ instanceId: before.record.instance_id, expectedSha256: before.record.instance_sha256,
    occurrenceId: call.occurrence_id, eventId: 'return_external_r09', write: true });
  assert.equal(completed.cursor.status, 'COMPLETED');
  replay(f);
  assert.equal(f.calls(), 0);
  console.log(JSON.stringify({ verdict: 'PASS', result: completed.cursor.status, revision: completed.record.revision,
    instance_sha256: completed.record.instance_sha256, provider_reads: 0 }));
} else if (/^--case=post-merge-form-wait-(live|cold|changed)$/.test(process.argv[2])) {
  await qualifyPostMergeFetch('session', process.argv[2].slice('--case=post-merge-'.length));
} else if (/^--case=post-merge-recover-(expired|moved|aligned)$/.test(process.argv[2])) {
  const mode = process.argv[2].slice('--case=post-merge-'.length);
  await qualifyPostMergeFetch(mode === 'recover-moved' ? 'correction' : 'session', mode);
} else if (process.argv[2] === '--apply-question-recovery') {
  const [, , , base, actionFile, expectPlan] = process.argv;
  const result = await open(base).entry({ actionFile, expectPlan, execute: true });
  assert.equal(result.result.action_kind, 'question_recovery');
  assert.equal(result.result.effect_status, 'no_effect');
  assert.equal(result.result.native_started, false);
  assert.equal(result.result.workflow_completed, false);
  console.log(JSON.stringify({ status: result.result.details.status, outcome: result.result.operation_outcome,
    receiptId: result.result.details.receipt.receipt_id }));
} else if (process.argv[2] === '--case=post-merge-checkout-recovery') {
  await qualifyPostMergeFetch('session', 'checkout-recovery');
} else if (process.argv[2] === '--case=post-merge-fast-forward-aged') {
  await qualifyPostMergeFetch('session', 'fast-forward-aged');
} else if (/^--case=post-merge-fast-forward-(session|correction)$/.test(process.argv[2])) {
  await qualifyPostMergeFetch(process.argv[2].split('-').at(-1), 'fast-forward');
} else if (process.argv[2] === '--case=post-merge-delivered-session') {
  await qualifyPostMergeFetch('session', 'delivered-session');
} else if (/^--case=post-merge-fetch-(session|correction|nominal|refused|cancelled)$/.test(process.argv[2])) {
  const mode = process.argv[2].slice('--case=post-merge-fetch-'.length);
  await qualifyPostMergeFetch(mode === 'correction' ? 'correction' : 'session',
    ['session', 'correction'].includes(mode) ? 'reconcile' : mode);
} else if (process.argv[2] === '--case=merge-consent-retained-source') {
  await qualifyNominalConsent('session', 'approve_merge', 'merge-consent-retained-source');
  await qualifyNominalConsent('session', 'approve_merge', 'merge-consent-retained-source-refusals');
} else if (['--case=merge-consent-session', '--case=merge-consent-correction', '--case=merge-consent-elapsed',
  '--case=merge-consent-transport', '--case=merge-consent-grant-expired', '--case=merge-consent-target-advanced', '--case=merge-refusals'].includes(process.argv[2])) {
  await qualifyNominalConsent(process.argv[2].endsWith('correction') ? 'correction' : 'session', 'approve_merge', process.argv[2].slice('--case='.length));
} else if (['--case=exception-merge-consent-correction', '--case=exception-merge-consent-correction-grant-expired'].includes(process.argv[2])) {
  await qualifyException(process.argv[2].slice('--case='.length));
} else if (['--case=consent-session', '--case=consent-refused', '--case=consent-correction'].includes(process.argv[2])) {
  await qualifyNominalConsent(process.argv[2] === '--case=consent-correction' ? 'correction' : 'session',
    process.argv[2] === '--case=consent-refused' ? 'refused' : 'approve_merge');
} else if (/^--case=exception-(session|correction|consent-correction|refused|deferred|cancelled)$/.test(process.argv[2])) {
  await qualifyException(process.argv[2].slice('--case='.length));
} else if (process.argv[2] === '--receive-exception') {
  const [, , , base, id, sourceRef] = process.argv, f = open(base);
  const before = f.host.readJournal(id);
  if (before.intent.binding_ref === 'session_pr_external_merge_disposition') {
    assert.equal(before.phase, 'dispatching');
    assert.match(before.decision_claim_sha256, /^[a-f0-9]{64}$/);
  } else assert.equal((await f.host.dispatch(id, { write: true })).status, 'waiting_for_human');
  const { status, receipt } = await f.host.receiveDecision(id, { sourceRef, write: true });
  assert.equal(status, 'receipted');
  await f.host.accept(id, { write: true });
  console.log(JSON.stringify({ outcome: receipt.outcome }));
} else if (['--case=resolve-missing', '--case=resolve-interrupted'].includes(process.argv[2])) {
  await qualifyResolution(process.argv[2].slice('--case='.length));
} else if (process.argv[2] === '--verify-retained') {
  verifyRetained(process.argv[3]);
} else if (process.argv[2] === '--recover-post-merge-completion') {
  const f = open(process.argv[3]), id = process.argv[4], before = f.host.readJournal(id);
  f.allow(shadowHash(before.preview));
  const dispatched = await f.host.dispatch(id, { write: true });
  assert.ok(['retained_result', 'receipted'].includes(dispatched.status));
  const result = await f.host.accept(id, { write: true });
  const after = f.host.readJournal(id);
  assert.deepEqual(after.grant, before.grant);
  assert.deepEqual(after.owner, before.owner);
  assert.deepEqual(after.intent, before.intent);
  assert.deepEqual(after.results.slice(0, before.results.length), before.results);
  const call = result.cursor.occurrences.find(row => row.wait_reason === 'call_return');
  assert.equal(call?.node_id, f.graph.call);
  const returned = await f.host.returnCall({ instanceId: result.record.instance_id, expectedSha256: result.record.instance_sha256,
    occurrenceId: call.occurrence_id, eventId: 'return_review', write: true });
  replay(f);
  console.log(JSON.stringify({ outcome: dispatched.receipt.outcome, result: returned.cursor.status, sends: f.state.fetchSends }));
} else if (['--recover-merge', '--recover-post-merge-fetch'].includes(process.argv[2])) {
  const f = open(process.argv[3]), id = process.argv[4], before = f.host.readJournal(id);
  f.allow(shadowHash(before.preview));
  const result = await f.host.dispatch(id, { write: true });
  if (result.status === 'receipted') await f.host.accept(id, { write: true });
  const after = f.host.readJournal(id);
  assert.deepEqual(after.owner, before.owner);
  assert.deepEqual(after.intent, before.intent);
  assert.deepEqual(after.grant, before.grant);
  assert.deepEqual(after.results.slice(0, before.results.length), before.results);
  replay(f);
  console.log(JSON.stringify(process.argv[2] === '--recover-merge' ? { status: result.status, sends: f.state.mergeSends.length,
    results: after.results.length, instance: f.inspect().record.instance_sha256 }
    : { status: result.status, sends: f.state.fetchSends, reads: f.calls(), results: after.results.length }));
} else if (process.argv[2] === '--recover') {
  const f = open(process.argv[3]), id = process.argv[4], before = f.host.readJournal(id);
  f.allow(shadowHash(before.preview));
  const result = await f.host.dispatch(id, { write: true });
  if (result.status === 'receipted') await f.host.accept(id, { write: true });
  const after = f.host.readJournal(id);
  assert.deepEqual(after.owner, before.owner);
  assert.deepEqual(after.results.slice(0, before.results.length), before.results);
  assert.deepEqual(after.intent, before.intent);
  assert.deepEqual(after.grant, before.grant);
  replay(f);
  console.log(JSON.stringify({ status: result.status, effect_status: after.results.at(-1)?.receipt.effect_status ?? null,
    count: f.state.sent.length, resolution_count: f.state.resolutionSends?.length ?? 0, result_count: after.results.length, instance: f.inspect().record.instance_sha256 }));
} else {
  const cases = [['session', 'normal'], ['correction', 'lost'], ['correction', 'missing'], ['correction', 'interrupted']];
  const selected = process.argv[2] ? cases.filter(([, behavior]) => process.argv[2] === '--case=' + behavior) : cases;
  assert.ok(selected.length && process.argv.length <= 3, 'Invalid R08 fixture case');
  for (const [prefix, behavior] of selected) {
    const base = arrange(prefix, behavior), f = open(base, { initializeKey: true });
    await f.seedPrefix();
    const select = await f.run();
    assert.equal(select.results[0].output.facts.session_pr_replies_observed, false);
    assert.equal(select.results[0].output.observations.selection.target_comment_id, 'C_root');
    await assert.rejects(f.preview({ input: { body: 'untrusted' } }), { code: 'PROCESS_INPUT_OVERRIDE_FORBIDDEN' });
    const publish = await f.preview();
    f.deny(true);
    await assert.rejects(f.stage(publish), { code: 'STANDARD_HOST_EXACT_OPERATION_REQUIRED' });
    f.deny(false);
    f.allow(shadowHash(publish));
    if (behavior === 'normal') {
      // stage and intent verification take two grants. The next checks are
      // dispatch, provider preparation, pre-send and the protected send edge.
      f.revokeAt(6);
      const { operation_id: refusedId } = await f.stage(publish);
      assert.equal((await f.host.dispatch(refusedId, { write: true })).receipt.effect_status, 'no_effect');
      await f.host.accept(refusedId, { write: true });
      assert.deepEqual(f.state.sent, []);
      f.revokeAt(10000);
      await f.run();
      assert.deepEqual(f.state.sent, ['C_root']);
      assert.equal((await f.run()).results[0].output.observations.selection.target_comment_id, 'C_other');
      const second = await f.preview();
      f.state.reviewChanged = true;
      const refused = await f.run(second);
      assert.equal(refused.results[0].output.observations.reason_code, 'STANDARD_PR_EFFECTS_REVIEW_CHANGED');
      assert.deepEqual(f.state.sent, ['C_root']);
      f.state.reviewChanged = false;
      await f.run();
      assert.deepEqual(f.state.sent, ['C_root', 'C_other']);
      assert.equal((await f.run()).results[0].output.facts.session_pr_replies_observed, true);
      f.state.resolved = true;
      assert.equal((await f.run()).results[0].output.facts.session_pr_threads_observed_resolved, true);
      assert.equal((await f.run()).results[0].output.facts.session_pr_review_effects_verified, true);
      assert.equal(f.inspect().cursor.occurrences.find(row => row.status === 'READY').node_id, 'pr_checks_accept');
    } else {
      const { operation_id: id } = await f.stage(publish);
      if (behavior === 'interrupted') {
        f.interrupt();
        await assert.rejects(f.host.dispatch(id, { write: true }), { code: 'FIXTURE_DISPATCH_INTERRUPTED' });
        assert.equal(f.host.readJournal(id).phase, 'dispatching');
      } else {
        assert.equal((await f.host.dispatch(id, { write: true })).receipt.effect_status, 'unknown');
        await f.host.accept(id, { write: true });
      }
      assert.deepEqual(f.state.sent, ['C_root']);
      const before = f.inspect().record.instance_sha256;
      for (let attempt = 0; attempt < 2; attempt++) {
        const result = JSON.parse(execFileSync(process.execPath, [fileURLToPath(import.meta.url), '--recover', base, id],
          { encoding: 'utf8', timeout: 120000, windowsHide: true }));
        assert.equal(result.count, 1);
        if (behavior === 'missing') {
          assert.equal(result.status, 'reconciliation_required');
          assert.equal(result.effect_status, 'unknown');
          assert.equal(result.result_count, 1);
          assert.equal(result.instance, before);
        } else {
          assert.equal(result.status, attempt ? 'retained_result' : 'receipted');
          assert.equal(result.effect_status, 'confirmed');
          assert.equal(result.result_count, behavior === 'lost' ? 2 : 1);
        }
      }
    }
    verifyRetained(base);
  }
}
