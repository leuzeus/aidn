import { createAgenticProcessStore } from '../../adapters/runtime/agentic-process-store.mjs';
import { createProcessOperationJournalStore } from '../../adapters/runtime/process-operation-journal-store.mjs';
import path from 'node:path';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { createAgenticProcess, advanceAgenticProcess, inspectAgenticProcess } from '../../core/workflow/agentic-process.mjs';
import { processParameterOptions } from '../../core/workflow/process-data-contracts.mjs';
import { assertRetainedMergeConsentEntry, assertRetainedMergeConsentProof,
  assertAcceptedOrdinaryMergeConsentBoundary } from '../../core/workflow/standard-retained-merge-consent.mjs';
import { assertAcceptedOrdinaryNativeBoundary } from '../../core/workflow/standard-retained-post-merge-decision.mjs';
import { createStandardHostAuthority, readStandardHostInstance } from '../../adapters/runtime/standard-host-authority.mjs';
import { createProcessDecisionInboxStore } from '../../adapters/runtime/process-decision-inbox-store.mjs';
import { createProcessControlInboxStore } from '../../adapters/runtime/process-control-inbox-store.mjs';
import { createLocalWorkflowBranchIntegration } from '../../adapters/runtime/local-workflow-branch-integration.mjs';
import { readAgentRunFile } from './agent-run-configuration-service.mjs';
import { readRetainedPrHistory } from './standard-retained-pr-history.mjs';
import { createStandardWorkflowArtifacts } from './standard-workflow-artifacts.mjs';
import { createStandardHumanDecisions } from './standard-workflow-human-decisions.mjs';
import { createStandardPrAcceptedReviewSource } from './standard-session-pr-review-source.mjs';
import { createStandardPrReviewControlSource } from './standard-session-pr-review-control-source.mjs';
import { postMergeSessionSource } from './standard-session-pr-post-merge-completion.mjs';
import { parseSessionMetadata } from '../../lib/workflow/session-context-lib.mjs';
import { readNativeAllocationCheckpoint } from './native-allocation-evidence.mjs';

const require = (ok, code = 'STANDARD_RETAINED_MERGE_CONSENT_SOURCE_CHANGED') => {
  if (!ok) throw Object.assign(Error(code), { code, effect_status: 'no_effect' });
};
const denied = () => { require(false, 'STANDARD_RETAINED_MERGE_CONSENT_READ_ONLY'); };
function controlCheckpoint(instance, id) {
  let state = createAgenticProcess({ instanceId: instance.instance_id, model: instance.model, policyPins: instance.policy_pins,
    scopeId: instance.scope_id, facts: instance.initial_facts, ...processParameterOptions(instance) });
  for (const event of instance.events) { state = advanceAgenticProcess(state, event); if (event.event_id === id) return state.instance_sha256; }
  require(false);
}

// One ordinary settled prefix, before any merge intent. The old authority and
// its accepted Human material remain immutable; a successor owns new effects.
export function createRetainedMergeConsentSource({ configuration, environment }) {
  const artifacts = createStandardWorkflowArtifacts({ targetRoot: configuration.target_root, env: environment });
  const options = { targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment };
  const inbox = createProcessDecisionInboxStore(options), controls = createProcessControlInboxStore(options);
  const instances = createAgenticProcessStore(options), journals = createProcessOperationJournalStore(options);
  function provider(execution) {
    const host = readStandardHostInstance({ targetRoot: execution.target_root, instanceId: execution.instance_id, environment });
    const manifest = readAgentRunFile(path.join(host.home, host.identity + '.github.json'));
    require(manifest.value.instance_id === execution.instance_id && manifest.value.target_root === execution.target_root);
    return { manifest, profile: readAgentRunFile(path.join(host.home, host.identity + '.github', 'config.yml'),
      { json: false, optional: true })?.sha256 ?? null };
  }
  function capture(entry) {
    assertRetainedMergeConsentEntry(entry);
    const roots = [configuration.control_root, configuration.review_root, ...configuration.native.protected_roots];
    require(roots.some(root => { const rel = path.relative(root, entry.execution_configuration.path);
      return rel && !path.isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + path.sep); }));
    require(H(readAgentRunFile(entry.execution_configuration.path, { sha256: entry.execution_configuration.sha256 }).value) === H(configuration));
    const history = readRetainedPrHistory({ configuration, environment, originalConfiguration: entry.original_configuration });
    require(history.owners.size === 1);
    const owner = history.owners.values().next().value, { execution, instance, records } = owner;
    require(H(execution.criteria) === H(configuration.criteria) && H(execution.authorities) === H(configuration.authorities)
      && H(execution.controller) === H(configuration.controller)
      && ['executable','sha256','home','model','effort'].every(key => execution.native[key] === configuration.native[key]));
    const { consent, question } = assertAcceptedOrdinaryMergeConsentBoundary({ instance, records, entry });
    owner.signer.verify(owner.native);
    const checkpoints = owner.native.allocations.map(row => readNativeAllocationCheckpoint(row, execution,
      { scopeId: owner.native.scope_id, modelSha256: owner.native.model_sha256 }));
    assertAcceptedOrdinaryNativeBoundary({ instance, journal: owner.native, checkpoints });
    const lookup = (id, binding) => history.accepted(id, binding);
    const checks = lookup(question.checks_operation_id, 'session_pr_checks_accept');
    const triage = lookup(question.qualification.triage_operation_id, 'session_pr_triage_evaluate');
    const update = lookup(question.qualification.update_operation_id, 'session_pr_update_push');
    require(consent.preview.input.checks_operation_id === checks.record.operation_id
      && consent.preview.input.triage_operation_id === triage.record.operation_id
      && checks.output.facts.session_pr_required_checks_accepted === true
      && H(checks.output.observations.subject) === H(question.qualification));
    const human = createStandardHumanDecisions({ inbox, signer: owner.signer, source: owner.host.humanSource, projectionRequired: false });
    const material = human.captured(consent);
    require(material.phase === 'receipted' && H(human.output(consent, material)) === H(consent.results[0].output));
    const previous = provider(execution), current = provider(configuration);
    require(H({ ...previous.manifest.value, instance_id: configuration.instance_id }) === H(current.manifest.value)
      && previous.profile === current.profile);
    const host = createStandardHostAuthority({ configuration: execution, environment });
    require(host.githubProvider?.sessionReviewEventPort);
    function readDelivered(_state, input) {
      const received = lookup(triage.output.observations.received_operation_id, 'session_pr_review_receive');
      const value = controls.read(received.output.observations.inbox_id).record;
      owner.signer.verify(value);
      const events = instance.events.filter(row => row.kind === 'control' && row.delivery.delivery_id === value.inbox_id);
      require(events.length === 1);
      const event = events[0], frame = inspectAgenticProcess(instance).occurrences.find(row => row.occurrence_id === event.occurrence_id);
      require(value.contract_version === 'process-control-inbox.v2' && value.phase === 'delivered'
        && frame?.status === 'COMPLETED' && ['session_pr_review_wait','correction_pr_review_wait'].includes(frame.node_id)
        && value.payload.observation.observations.update_operation_id === input.update_operation_id
        && H(value.delivery) === H(event.delivery)
        && value.request.occurrence_id === event.occurrence_id && value.request.instance_id === instance.instance_id
        && value.request.scope_id === instance.scope_id && value.request.model_sha256 === instance.model_sha256
        && value.delivered_instance_sha256 === controlCheckpoint(instance, event.event_id));
      return value;
    }
    const rawReview = createStandardPrAcceptedReviewSource({ readAccepted: (_state,id,binding) => lookup(id,binding),
      readAcceptedUpdate: (_state,id) => lookup(id,'session_pr_update_push'), readDelivered,
      sourceChanged: 'STANDARD_RETAINED_MERGE_CONSENT_REVIEW_CHANGED' })(instance, { triage_operation_id: triage.record.operation_id });
    require(rawReview.updateId === update.record.operation_id && rawReview.correctionsRequired === false);
    const eventPort = host.githubProvider.sessionReviewEventPort;
    const eventSource = createStandardPrReviewControlSource({ readEvent: eventPort.readEvent, verifyEvent: eventPort.verifyEvent,
      withReviewReads: eventPort.withReviewReads, readContext: denied, observer: { observe: denied }, observerFor: () => ({ observe: denied }) });
    const openingRows = records.filter(row => row.intent.binding_ref === 'session_pr_open'); require(openingRows.length === 1);
    const opening = lookup(openingRows[0].operation_id, 'session_pr_open');
    const push = lookup(opening.record.preview.input.push_operation_id, 'session_push');
    const admit = lookup(push.record.preview.input.admission_operation_id, 'session_pr_admit');
    const integration = lookup(admit.record.preview.input.integration_operation_id, 'session_branch_integrate');
    const sessionId = instance.initial_parameters.session.session_id;
    require(opening.output.observations.session_id === sessionId);
    const proof = assertRetainedMergeConsentProof({ version: 1, boundary: entry.boundary,
      original_instance_id: instance.instance_id, original_instance_sha256: instance.instance_sha256,
      original_configuration_sha256: H(execution), successor_configuration_sha256: H(configuration), lineage_sha256: history.lineage_sha256,
      provider_sha256: H({ previous: previous.manifest.sha256, current: current.manifest.sha256, profile: current.profile }),
      session_id: sessionId, update_operation_id: update.record.operation_id, triage_operation_id: triage.record.operation_id,
      checks_operation_id: checks.record.operation_id, consent_operation_id: consent.operation_id,
      consent_receipt_sha256: H(consent.results[0].receipt), consent_question_sha256: H(question), consent_material_sha256: H(material),
      opening_operation_id: opening.record.operation_id, opening_receipt_sha256: H(opening.record.results[0].receipt), native_journal_sha256: H(owner.native) });
    const result = { proof, owner, history, consent: { record: consent, output: consent.results[0].output }, checks, triage, update,
      opening, integration, rawReview, lookup,
      reviewPort: createStandardHostAuthority({ configuration, environment }).githubProvider.sessionReviewPort,
      verifyReviewEvent: (value, opts) => {
        const currentCapture = controls.read(rawReview.capture.inbox_id).record; owner.signer.verify(currentCapture);
        require(H(currentCapture) === H(rawReview.capture));
        require(H(value) === H(rawReview.capture)); return eventSource.verifyCapturedEvent(value, opts);
      }, verifyRecordedDecision: (record, signal) => {
        require(H(record) === H(consent));
        const currentInstance = instances.read(instance.instance_id).record, currentConsent = journals.read(consent.operation_id).record;
        owner.signer.verify(currentConsent); owner.signer.verify(currentConsent.preview);
        require(currentInstance?.instance_sha256 === proof.original_instance_sha256 && H(currentInstance) === H(instance)
          && H(currentConsent) === H(consent));
        return human.verifyCaptured(consent, signal, { historical: true, acknowledged: true });
      }, assertOrder(state, ids) {
        const [open, ...suffix] = ids;
        const selected = state.events.find(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'workflow_entry_select');
        let before = state.events.findIndex(row => row.kind === 'operation_result' && row.receipt.operation_id === selected?.intent.operation_id);
        require(open === proof.opening_operation_id && before >= 0);
        for (const [i,id] of suffix.entries()) {
          const at = state.events.findIndex(row => row.kind === 'operation_intent' && row.intent.operation_id === id
            && (i < 2 ? row.intent.binding_ref === ['session_pr_merge_execute','session_pr_post_merge_fetch'][i]
              : ['session_pr_post_merge_measure','session_pr_post_merge_alignment'].includes(row.intent.binding_ref)));
          require(at > before); before = at;
        }
        return true;
      } };
    return result;
  }
  async function inspect(entry, { signal } = {}) {
    require(!signal?.aborted && !artifacts.ownerPending());
    const before = capture(entry), { owner, opening } = before;
    await before.verifyRecordedDecision(before.consent.record, signal);
    await before.verifyReviewEvent(before.rawReview.capture, { signal });
    const canonical = postMergeSessionSource({ instance: owner.instance, readAccepted: (_state,id,binding) => before.lookup(id,binding), artifacts });
    require(canonical.openId === opening.record.operation_id && canonical.sessionId === before.proof.session_id);
    const session = artifacts.read('sessions/' + before.proof.session_id + '.md', { required: true });
    const metadata = parseSessionMetadata(session.content);
    require(metadata.mode === 'COMMITTING' && metadata.close_gate_satisfied === true && metadata.post_merge_sync_status !== 'completed');
    const cycles = artifacts.observeTopology().cycles();
    require(metadata.attached_cycles.length > 0);
    for (const id of metadata.attached_cycles) {
      const cycle = cycles.find(row => row.cycle_id === id); require(cycle);
      const field = name => {
        const rows = cycle.content.split(/\r?\n/u).filter(line => line.startsWith(name + ':'));
        require(rows.length === 1); return rows[0].slice(name.length + 1).trim();
      };
      require(field('state') === 'DONE' && field('session_owner') === before.proof.session_id);
    }
    for (const row of before.consent.record.preview.snapshot.documents)
      require(artifacts.read(row.path, { required: true }).sha256 === row.sha256);
    const plan = before.integration.record.preview.prepared.plan;
    require(createLocalWorkflowBranchIntegration({ targetRoot: artifacts.root }).inspectIntegration({ operation_id: plan.operation_id,
      plan_sha256: H(plan), observed: plan.review.git }).status === 'confirmed');
    require(!signal?.aborted && !artifacts.ownerPending() && H(capture(entry).proof) === H(before.proof));
    return before;
  }
  return Object.freeze({ inspect, readRecorded: capture });
}
