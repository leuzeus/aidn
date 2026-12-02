import path from 'node:path';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { assertRetainedPostMergeDecisionEntry, assertRetainedPostMergeDecisionProof,
  assertAcceptedOrdinaryPostMergeBoundary, assertAcceptedOrdinaryNativeBoundary } from '../../core/workflow/standard-retained-post-merge-decision.mjs';
import { createStandardHostAuthority, readStandardHostInstance } from '../../adapters/runtime/standard-host-authority.mjs';
import { createProcessDecisionInboxStore } from '../../adapters/runtime/process-decision-inbox-store.mjs';
import { createAgenticProcessStore } from '../../adapters/runtime/agentic-process-store.mjs';
import { readAgentRunFile } from './agent-run-configuration-service.mjs';
import { readRetainedPrHistory } from './standard-retained-pr-history.mjs';
import { createStandardWorkflowArtifacts } from './standard-workflow-artifacts.mjs';
import { createStandardHumanDecisions } from './standard-workflow-human-decisions.mjs';
import { createStandardSessionPrPostMergeFetch } from './standard-session-pr-post-merge-fetch.mjs';
import { createStandardPostMergeDecision } from './standard-session-pr-post-merge-decision.mjs';
import { postMergeProjectScope } from './standard-session-pr-post-merge-completion.mjs';
import { readNativeAllocationCheckpoint } from './native-allocation-evidence.mjs';

const require = ok => { if (!ok) throw Object.assign(Error('STANDARD_ACCEPTED_POST_MERGE_SOURCE_CHANGED'),
  { code: 'STANDARD_ACCEPTED_POST_MERGE_SOURCE_CHANGED', effect_status: 'no_effect' }); };

// An immutable ordinary run may supply its accepted R09 choice to a new
// technical suffix. It supplies neither a Native grant nor an effect retry.
export function createAcceptedPostMergeDecisionSource({ configuration, environment }) {
  const artifacts = createStandardWorkflowArtifacts({ targetRoot: configuration.target_root, env: environment });
  const inbox = createProcessDecisionInboxStore({ targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment });
  const instances = createAgenticProcessStore({ targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment });
  function provider(execution) {
    const host = readStandardHostInstance({ targetRoot: execution.target_root, instanceId: execution.instance_id, environment });
    return { manifest: readAgentRunFile(path.join(host.home, host.identity + '.github.json')),
      profile: readAgentRunFile(path.join(host.home, host.identity + '.github', 'config.yml'), { json: false, optional: true })?.sha256 ?? null };
  }
  function capture(entry) {
    assertRetainedPostMergeDecisionEntry(entry); require(entry.version === 2);
    const roots = [configuration.control_root, configuration.review_root, ...configuration.native.protected_roots];
    require(roots.some(root => { const relative = path.relative(root, entry.execution_configuration.path);
      return relative && !path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep); }));
    const executionFile = readAgentRunFile(entry.execution_configuration.path, { sha256: entry.execution_configuration.sha256 });
    require(H(executionFile.value) === H(configuration));
    const history = readRetainedPrHistory({ configuration, environment, originalConfiguration: entry.original_configuration });
    require(history.owners.size === 1);
    const owner = history.owners.values().next().value, { execution, instance, records } = owner;
    require(H(execution.criteria) === H(configuration.criteria) && H(execution.authorities) === H(configuration.authorities)
      && ['executable', 'sha256', 'home', 'model', 'effort'].every(key => execution.native[key] === configuration.native[key]));
    const { decision, question, measurement } = assertAcceptedOrdinaryPostMergeBoundary({ instance, records, entry });
    owner.signer.verify(owner.native);
    const checkpoints = owner.native.allocations.map(allocation => readNativeAllocationCheckpoint(allocation, execution,
      { scopeId: owner.native.scope_id, modelSha256: owner.native.model_sha256 }));
    assertAcceptedOrdinaryNativeBoundary({ instance, journal: owner.native, checkpoints });
    const byId = new Map(records.map(record => [record.operation_id, record]));
    function accepted(_state, id, binding) {
      const record = byId.get(id), result = record?.results.at(-1);
      require(record?.intent.binding_ref === binding && result?.receipt.outcome === 'completed');
      return { record, output: result.output };
    }
    const human = createStandardHumanDecisions({ inbox, signer: owner.signer, source: owner.host.humanSource, projectionRequired: false });
    const material = human.captured(decision);
    require(material.phase === 'receipted' && H(human.output(decision, material)) === H(decision.results[0].output));
    const beforeProvider = provider(execution), currentProvider = provider(configuration);
    require(H({ ...beforeProvider.manifest.value, instance_id: configuration.instance_id }) === H(currentProvider.manifest.value)
      && beforeProvider.profile === currentProvider.profile);
    // The successor's explicit configuration owns its current supervision.
    // Original executable/controller declarations and receipts are never edited.
    const providerExecution = { ...execution, controller: configuration.controller };
    const host = createStandardHostAuthority({ configuration: providerExecution, environment }); require(host.githubProvider);
    const reviewPort = host.githubProvider.sessionReviewPort;
    const postMerge = createStandardSessionPrPostMergeFetch({ readAccepted: accepted, reviewPort,
      readCurrent: id => instances.read(id).record });
    const fetch = postMerge.alignmentSource(instance, { fetch_operation_id: question.subject.alignment.fetch_operation_id });
    const opening = accepted(instance, question.subject.opening_operation_id, 'session_pr_open');
    const merge = accepted(instance, question.subject.merge_operation_id, 'session_pr_merge_execute');
    const consent = accepted(instance, merge.record.preview.input.consent_operation_id, 'session_pr_merge_consent');
    const updateId = merge.record.preview.prepared.plan.qualification.update_operation_id;
    accepted(instance, updateId, 'session_pr_update_push');
    const subjectGuard = createStandardPostMergeDecision({ postMerge, readAccepted: accepted, artifacts,
      scopeSha: () => postMergeProjectScope(artifacts.root, environment), now: Date.now });
    require(question.subject.project_scope_sha256 === postMergeProjectScope(artifacts.root, environment)
      && question.subject.session_id === instance.initial_parameters.session.session_id
      && H(merge.record.results.at(-1).receipt) === question.subject.merge_receipt_sha256
      && consent.output.observations.choice === 'approve_merge');
    const proof = assertRetainedPostMergeDecisionProof({ version: 2, boundary: entry.boundary,
      original_instance_id: instance.instance_id, original_instance_sha256: instance.instance_sha256,
      original_configuration_sha256: H(execution), successor_configuration_sha256: H(configuration),
      lineage_sha256: history.lineage_sha256,
      provider_sha256: H({ previous: beforeProvider.manifest.sha256, current: currentProvider.manifest.sha256, profile: currentProvider.profile }),
      session_id: question.subject.session_id, update_operation_id: updateId,
      opening_operation_id: opening.record.operation_id, opening_receipt_sha256: H(opening.record.results.at(-1).receipt),
      merge_operation_id: merge.record.operation_id, merge_receipt_sha256: H(merge.record.results.at(-1).receipt),
      fetch_operation_id: question.subject.alignment.fetch_operation_id, fetch_receipt_sha256: fetch.receiptSha,
      measurement_operation_id: measurement.operation_id, measurement_receipt_sha256: H(measurement.results.at(-1).receipt),
      native_journal_sha256: H(owner.native), recorded_decision_operation_id: decision.operation_id,
      recorded_decision_receipt_sha256: H(decision.results[0].receipt), recorded_question_sha256: H(question),
      recorded_decision_material_sha256: H(material) });
    function assertOrder(state, ids) {
      const [open, merged, fetched, aligned] = ids;
      const entryIntent = state.events.find(e => e.kind === 'operation_intent' && e.intent.binding_ref === 'workflow_entry_select');
      const selectedAt = state.events.findIndex(e => e.kind === 'operation_result' && e.receipt.operation_id === entryIntent?.intent.operation_id);
      const measuredAt = state.events.findIndex(e => e.kind === 'operation_intent' && e.intent.operation_id === aligned
        && e.intent.binding_ref === 'session_pr_post_merge_measure');
      require(open === proof.opening_operation_id && merged === proof.merge_operation_id && fetched === proof.fetch_operation_id
        && state.initial_parameters?.entry_point?.version === 2 && selectedAt >= 0 && measuredAt > selectedAt);
      return true;
    }
    const result = { proof, owner, opening, fetch, human, consent, decisionOwner: owner,
      recordedDecision: { record: decision, output: decision.results[0].output }, question, reviewPort, assertOrder,
      alignmentSource: input => { require(input.fetch_operation_id === proof.fetch_operation_id); return fetch; } };
    result.verifyRecordedDecision = (signal, options) => verify(entry, result, signal, options);
    result.verifySource = async (signal, alignment) => {
      await human.verifyCaptured(decision, signal, { historical: true, acknowledged: true });
      await human.verifyCaptured(consent.record, signal, { historical: true, acknowledged: true });
      if (alignment) await subjectGuard.assertCurrentSubject(instance, decision.preview.input, decision.preview.prepared, signal);
    };
    return result;
  }
  async function verify(entry, expected, signal, { alignment = true } = {}) {
    require(!signal?.aborted && !artifacts.ownerPending());
    const before = capture(entry); require(H(before.proof) === H(expected.proof));
    await before.verifySource(signal, alignment);
    require(!signal?.aborted && !artifacts.ownerPending() && H(capture(entry).proof) === H(before.proof));
    return before;
  }
  return Object.freeze({ readRecorded: capture, async inspect(entry, { signal } = {}) {
    return verify(entry, capture(entry), signal);
  } });
}
