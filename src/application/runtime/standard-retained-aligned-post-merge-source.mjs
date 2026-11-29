import path from 'node:path';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { assertRetainedPostMergeEntry, assertRetainedPostMergeProof, assertRetainedAlignedPostMergeBoundary, assertRetainedAlignedNativeBoundary } from '../../core/workflow/standard-retained-post-merge.mjs';
import { createStandardHostAuthority, readStandardHostInstance } from '../../adapters/runtime/standard-host-authority.mjs';
import { createProcessDecisionInboxStore } from '../../adapters/runtime/process-decision-inbox-store.mjs';
import { readAgentRunFile } from './agent-run-configuration-service.mjs';
import { readRetainedPrHistory } from './standard-retained-pr-history.mjs';
import { admittedRetainedPrOpening } from './standard-retained-pr-opening-history.mjs';
import { createStandardWorkflowArtifacts } from './standard-workflow-artifacts.mjs';
import { createStandardHumanDecisions } from './standard-workflow-human-decisions.mjs';
import { createStandardSessionPrPostMergeFetch } from './standard-session-pr-post-merge-fetch.mjs';
import { postMergeSessionSource, assertPostMergeSessionLink } from './standard-session-pr-post-merge-completion.mjs';
import { assertPostMergeMeasureOutput } from '../../core/workflow/standard-pr-post-merge-fetch.mjs';
import { readNativeAllocationCheckpoint } from './native-allocation-evidence.mjs';

const require = (ok, code = 'STANDARD_RETAINED_ALIGNED_POST_MERGE_SOURCE_CHANGED') => {
  if (!ok) throw Object.assign(Error(code), { code });
};
export function createRetainedAlignedPostMergeSource({ configuration, environment }) {
  const artifacts = createStandardWorkflowArtifacts({ targetRoot: configuration.target_root, env: environment });
  const options = { targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment };
  function provider(owner) {
    const host = readStandardHostInstance({ targetRoot: owner.target_root, instanceId: owner.instance_id, environment });
    const manifest = readAgentRunFile(path.join(host.home, host.identity + '.github.json'));
    const profile = readAgentRunFile(path.join(host.home, host.identity + '.github', 'config.yml'), { optional: true, json: false });
    require(manifest.value.instance_id === owner.instance_id && manifest.value.target_root === owner.target_root);
    return { manifest, profile_sha256: profile?.sha256 ?? null };
  }
  function capture(entry) {
    assertRetainedPostMergeEntry(entry); require(entry.version === 2);
    const history = readRetainedPrHistory({ configuration, environment, originalConfiguration: entry.original_configuration });
    const owner = history.owners.values().next().value, { execution, instance, records } = owner;
    require(H(execution.criteria) === H(configuration.criteria) && H(execution.authorities) === H(configuration.authorities)
      && H(execution.controller) === H(configuration.controller)
      && ['executable', 'sha256', 'home', 'model', 'effort'].every(key => execution.native[key] === configuration.native[key]),
      'STANDARD_RETAINED_ALIGNED_POST_MERGE_BINDING_CHANGED');
    const boundary = assertRetainedAlignedPostMergeBoundary({ instance, records, entry });
    const byId = new Map(records.map(record => [record.operation_id, record]));
    function accepted(_state, id, binding) {
      const record = byId.get(id), output = record?.results.at(-1)?.output;
      require(record?.intent.binding_ref === binding && output?.outcome === 'completed');
      return { record, output };
    }
    const entries = records.filter(record => record.intent.binding_ref === 'workflow_entry_select'); require(entries.length === 1);
    const selected = accepted(instance, entries[0].operation_id, 'workflow_entry_select');
    const inherited = admittedRetainedPrOpening({ instance, selected, history, readCurrent: accepted });
    const fetchRecord = accepted(instance, entry.fetch_operation_id, 'session_pr_post_merge_fetch');
    const merge = accepted(instance, fetchRecord.record.preview.input.merge_operation_id, 'session_pr_merge_execute');
    const consent = accepted(instance, merge.record.preview.input.consent_operation_id, 'session_pr_merge_consent');
    require(consent.output.observations.choice === 'approve_merge' && consent.output.facts.session_pr_merge_consent_accepted === true);
    const human = createStandardHumanDecisions({ inbox: createProcessDecisionInboxStore(options), signer: owner.signer,
      source: owner.host.humanSource, projectionRequired: false });
    const captured = human.captured(consent.record);
    require(captured.phase === 'receipted' && H(human.output(consent.record, captured)) === H(consent.output),
      'STANDARD_RETAINED_ALIGNED_POST_MERGE_DECISION_CHANGED');
    require(owner.native?.instance_id === instance.instance_id && owner.native.scope_id === instance.scope_id
      && owner.native.model_sha256 === instance.model_sha256 && owner.native.allocations.length === 1,
      'STANDARD_RETAINED_ALIGNED_POST_MERGE_NATIVE_UNSETTLED');
    owner.signer.verify(owner.native);
    const allocation = owner.native.allocations[0];
    require(allocation.phase === 'closed' && allocation.tree_closed === true && allocation.first_failure === null,
      'STANDARD_RETAINED_ALIGNED_POST_MERGE_NATIVE_UNSETTLED');
    const checkpoint = readNativeAllocationCheckpoint(allocation, execution, { scopeId: owner.native.scope_id, modelSha256: owner.native.model_sha256 });
    assertRetainedAlignedNativeBoundary({ instance, journal: owner.native, checkpoint });
    const previous = provider(execution), current = provider(configuration);
    require(H({ ...previous.manifest.value, instance_id: configuration.instance_id }) === H(current.manifest.value)
      && previous.profile_sha256 === current.profile_sha256, 'STANDARD_RETAINED_ALIGNED_POST_MERGE_PROVIDER_CHANGED');
    const host = createStandardHostAuthority({ configuration: execution, environment });
    require(host.githubProvider, 'STANDARD_RETAINED_ALIGNED_POST_MERGE_PROVIDER_REQUIRED');
    const reviewPort = host.githubProvider.sessionReviewPort;
    const postMerge = createStandardSessionPrPostMergeFetch({ readAccepted: accepted, reviewPort });
    const fetch = postMerge.alignmentSource(instance, { fetch_operation_id: entry.fetch_operation_id });
    const session = postMergeSessionSource({ instance, readAccepted: accepted, artifacts, readRetainedOpening: () => inherited.opening });
    const measurement = assertPostMergeMeasureOutput(boundary.measurement.results.at(-1).output), measured = measurement.observations.alignment;
    inherited.assertOrder(instance, [inherited.opening.record.operation_id, merge.record.operation_id, fetchRecord.record.operation_id, boundary.measurement.operation_id]);
    assertPostMergeSessionLink(session, fetch.merge, measured);
    require(measured.ahead === 0 && measured.behind === 0 && measured.local_head === measured.remote_head
      && measured.remote_head === fetch.fetch.fetched_head && measured.merge_oid === fetch.fetch.merge_oid,
      'STANDARD_RETAINED_ALIGNED_POST_MERGE_ALIGNMENT_CHANGED');
    const updateId = merge.record.preview.prepared?.plan?.qualification?.update_operation_id;
    accepted(instance, updateId, 'session_pr_update_push');
    const proof = assertRetainedPostMergeProof({ version: 2, boundary: entry.boundary,
      original_instance_id: instance.instance_id, original_instance_sha256: instance.instance_sha256,
      original_configuration_sha256: H(execution), lineage_sha256: history.lineage_sha256,
      provider_sha256: H({ previous: previous.manifest.sha256, current: current.manifest.sha256, profile: current.profile_sha256 }),
      session_id: session.sessionId, update_operation_id: updateId, inherited_entry_receipt_sha256: H(selected.record.results.at(-1).receipt),
      opening_operation_id: inherited.opening.record.operation_id, opening_receipt_sha256: H(inherited.opening.record.results.at(-1).receipt),
      consent_operation_id: consent.record.operation_id, consent_receipt_sha256: H(consent.record.results.at(-1).receipt),
      merge_operation_id: merge.record.operation_id, merge_receipt_sha256: H(merge.record.results.at(-1).receipt),
      fetch_operation_id: fetchRecord.record.operation_id, fetch_receipt_sha256: fetch.receiptSha,
      measurement_operation_id: boundary.measurement.operation_id, measurement_receipt_sha256: H(boundary.measurement.results.at(-1).receipt),
      native_journal_sha256: H(owner.native) });
    function assertOrder(state, ids) {
      const [open, merged, fetched, aligned] = ids;
      const entryIntent = state.events.find(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'workflow_entry_select');
      const entryResult = state.events.findIndex(row => row.kind === 'operation_result' && row.receipt.operation_id === entryIntent?.intent.operation_id);
      const alignmentIntent = state.events.findIndex(row => row.kind === 'operation_intent' && row.intent.operation_id === aligned
        && row.intent.binding_ref === 'session_pr_post_merge_measure');
      require(open === proof.opening_operation_id && merged === proof.merge_operation_id && fetched === proof.fetch_operation_id
        && state.initial_parameters?.entry_point?.version === 2 && entryResult >= 0 && alignmentIntent > entryResult,
        'STANDARD_RETAINED_ALIGNED_POST_MERGE_ORDER_CHANGED');
      return true;
    }
    return { proof, owner, opening: inherited.opening, fetch, human, consent, reviewPort, assertOrder,
      alignmentSource: input => { require(input.fetch_operation_id === proof.fetch_operation_id); return fetch; } };
  }
  async function inspect(entry, { signal } = {}) {
    require(!signal?.aborted && !artifacts.ownerPending(), 'STANDARD_RETAINED_ALIGNED_POST_MERGE_OWNER_UNSETTLED');
    const before = capture(entry);
    await before.human.verifyCaptured(before.consent.record, signal, { historical: true, acknowledged: true });
    const { git, fetch } = before.fetch;
    const measured = await before.reviewPort.postMergeFetch.observeAlignment(git, { expectPlan: git.plan_sha256, signal });
    require(['source_ref', 'merge_oid', 'fetched_head', 'proof_ref'].every(key => measured[key] === fetch[key])
      && measured.ahead === 0 && measured.behind === 0 && measured.local_head === measured.remote_head
      && measured.remote_head === fetch.fetched_head,
      'STANDARD_RETAINED_ALIGNED_POST_MERGE_ALIGNMENT_CHANGED');
    require(!signal?.aborted && !artifacts.ownerPending() && H(capture(entry).proof) === H(before.proof));
    return before;
  }
  return Object.freeze({ inspect, readRecorded: capture });
}
