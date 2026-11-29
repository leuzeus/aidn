import fs from 'node:fs';
import path from 'node:path';
import { createAgenticProcessStore } from '../../adapters/runtime/agentic-process-store.mjs';
import { createProcessOperationJournalStore } from '../../adapters/runtime/process-operation-journal-store.mjs';
import { createProcessDispatchRecordStore } from '../../adapters/runtime/process-dispatch-record-store.mjs';
import { createNativeAllocationJournalStore } from '../../adapters/runtime/native-allocation-journal-store.mjs';
import { createStandardHostAuthority } from '../../adapters/runtime/standard-host-authority.mjs';
import { createOperationJournalSigner } from '../../core/workflow/process-operation-journal.mjs';
import { nativeJournalId } from '../../core/workflow/native-allocation-journal.mjs';
import { standardHumanDecisionQuestion } from './standard-workflow-human-decisions.mjs';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { assertPendingSessionIntegrationBoundary } from '../../core/workflow/standard-pending-session-integration.mjs';
import { assertRetainedSessionDeliveryEntry, assertRetainedSessionDeliveryProof, retainedSessionDeliveryContinuation } from '../../core/workflow/standard-retained-session-delivery.mjs';
import { readAgentRunFile } from './agent-run-configuration-service.mjs';
import { createStandardWorkflowArtifacts } from './standard-workflow-artifacts.mjs';
import { readRetainedSessionCycleHistory } from './standard-retained-session-cycle-history.mjs';
import { createStandardSessionBranchIntegrationAuthority } from './standard-session-branch-integration-authority.mjs';
import { createLocalWorkflowBranchIntegration } from '../../adapters/runtime/local-workflow-branch-integration.mjs';
const require = (ok, code = 'STANDARD_PENDING_INTEGRATION_SOURCE_CHANGED') => { if (!ok) throw Object.assign(Error(code), { code }); };

// Recover an unanswered, never-dispatched local integration question. This
// records no answer and changes no origin history. The successor uses R07 as
// its routine delivery authority, with fresh canonical/Git checks of its own.
export function createPendingSessionIntegrationSource({ configuration, environment, createAuthority, readParent }) {
  const artifacts = createStandardWorkflowArtifacts({ targetRoot: configuration.target_root, env: environment });
  const options = { targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment };
  const instances = createAgenticProcessStore(options), journals = createProcessOperationJournalStore(options);
  const dispatches = createProcessDispatchRecordStore(options), natives = createNativeAllocationJournalStore(options);
  const inside = (root, file) => { const r = path.relative(root, file);return !r || !path.isAbsolute(r) && r !== '..' && !r.startsWith('..' + path.sep); };
  function noAnswer(instance, record, host, question) {
    require(dispatches.read(record.operation_id).record === null, 'STANDARD_PENDING_INTEGRATION_ALREADY_DISPATCHED');
    const inventory = artifacts.observeInventory({ instanceId: instance.instance_id });
    for (const row of inventory.rows) if (row.path.startsWith('workflows/decision-inbox/') && row.content !== null)
      require(JSON.parse(row.content).operation_id !== record.operation_id, 'STANDARD_PENDING_INTEGRATION_ANSWER_EXISTS');
    const inbox = path.join(host.home, 'inbox');
    if (!fs.existsSync(inbox)) return;
    const entries = fs.readdirSync(inbox), prefix = 'ui-' + H(question) + '-';require(entries.length <= 2048);
    let bytes = 0;
    for (const name of entries) {
      require(!name.startsWith(prefix) && !name.startsWith('.answer-'), 'STANDARD_PENDING_INTEGRATION_ANSWER_EXISTS');
      if (!name.endsWith('.json')) continue;
      const file = readAgentRunFile(path.join(inbox, name), { maxBytes: 262144 });bytes += Buffer.byteLength(JSON.stringify(file.value));require(bytes <= 4194304);
      require(file.value.subject_sha256 !== H(question) && file.value.payload?.question_sha256 !== H(question), 'STANDARD_PENDING_INTEGRATION_ANSWER_EXISTS');
    }
  }
  function capture(entry) {
    assertRetainedSessionDeliveryEntry(entry);require(entry.version === 3);
    const execution = readAgentRunFile(entry.original_configuration.path, { sha256: entry.original_configuration.sha256 }).value;
    require(execution.instance_id !== configuration.instance_id && execution.target_root === configuration.target_root
      && execution.product_root === configuration.product_root && H(execution.product_files) === H(configuration.product_files)
      && H(execution.criteria) === H(configuration.criteria) && H(execution.authorities) === H(configuration.authorities)
      && H(execution.controller) === H(configuration.controller)
      && ['executable', 'sha256', 'home', 'model', 'effort'].every(k => execution.native[k] === configuration.native[k]));
    const roots = [configuration.control_root, configuration.review_root, configuration.native.home, ...configuration.native.protected_roots];
    require([entry.original_configuration.path, execution.control_root, execution.review_root].every(p => roots.some(r => inside(r, p))), 'STANDARD_PENDING_INTEGRATION_EVIDENCE_UNPROTECTED');
    const instance = instances.read(execution.instance_id).record;
    require(instance && Array.isArray(instance.events));
    const host = createStandardHostAuthority({ configuration: execution, environment }, { useProvider: false }), signer = createOperationJournalSigner(host.readKey);
    const records = instance.events.filter(e => e.kind === 'operation_intent').map(e => journals.read(e.intent.operation_id).record);
    for (const record of records) { signer.verify(record);signer.verify(record.preview);
      require(record.intent.model_sha256 === instance.model_sha256 && record.preview.snapshot.native.configuration_sha256 === H(execution)); }
    const boundary = assertPendingSessionIntegrationBoundary(entry, instance, records), record = records.at(-1), question = standardHumanDecisionQuestion(record);
    require(natives.read(nativeJournalId(instance)).record === null, 'STANDARD_PENDING_INTEGRATION_NATIVE_UNSETTLED');
    noAnswer(instance, record, host, question);
    return { execution, instance, records, record, question, boundary, pins: H({ execution, instance, records, question }) };
  }
  async function read(entry, { signal, readValidation } = {}, fresh = false) {
    require(!signal?.aborted);if (fresh) require(!artifacts.ownerPending(), 'STANDARD_PENDING_INTEGRATION_OWNER_UNSETTLED');
    const before = capture(entry), parentEntry = before.instance.initial_parameters.entry_point;
    require(parentEntry.version === 2 && parentEntry.kind === 'retained_session_delivery');
    const parent = await readParent(parentEntry, { signal });
    require(entry.finalization_operation_id === parent.proof.finalization_operation_id
      && H(before.records[0].results[0].output.observations.continuation) === H(retainedSessionDeliveryContinuation(parent.proof)));
    const history = await readRetainedSessionCycleHistory({ configuration: before.execution, environment, createAuthority, source: parent, readValidation });
    const accepted = (instance, id, binding) => { require(instance.instance_sha256 === before.instance.instance_sha256);
      const r = before.records.find(r => r.operation_id === id);require(r && r !== before.record && r.intent.binding_ref === binding);return { record: r, output: r.results[0].output }; };
    const plan = parent.finalizer.record.preview.prepared.plan;
    const final = { finalization_operation_id: parent.proof.finalization_operation_id, session_id: plan.session_id, session_path: plan.session_path,
      branch: plan.branch, parent_head: plan.head, material_sha256: H({ finalization: parent.finalizer.output,
        checkpoint: parent.checkpoint.checkpoint.output, metadata_admission: parent.proof }), postimages: parent.postimages };
    const reader = createStandardSessionBranchIntegrationAuthority({ targetRoot: artifacts.root, readAcceptedOperation: accepted,
      readDeliverySource: async () => final, readRetainedCycle: async () => history });
    const pending = before.record.preview.prepared.plan, canonical = await reader.readSource(before.instance, pending.input), { git, ...prior } = pending.review;
    require(pending.input.delivery_operation_id === before.records[1].operation_id && H(canonical) === H(prior));
    if (fresh) require(H(createLocalWorkflowBranchIntegration({ targetRoot: artifacts.root }).inspect(canonical)) === H(git), 'STANDARD_PENDING_INTEGRATION_GIT_CHANGED');
    const proof = assertRetainedSessionDeliveryProof({ ...before.boundary, original_instance_id: before.instance.instance_id, original_instance_sha256: before.instance.instance_sha256,
      original_configuration_sha256: H(before.execution), journals_sha256: H(before.records), native_journal_sha256: H(null), session_id: canonical.session_id,
      finalizer_sha256: H(parent.finalizer.record), parent_delivery_proof_sha256: H(parent.proof), pending_question_sha256: H(before.question),
      pending_journal_sha256: H(before.record), postimages_sha256: H(parent.postimages), finalization_operation_id: entry.finalization_operation_id,
      metadata_basis: parent.proof.metadata_basis, question_unanswered: true, authorization_basis: 'accepted-session-closure' });
    require(!signal?.aborted && capture(entry).pins === before.pins && H((await readParent(parentEntry, { signal })).proof) === H(parent.proof));
    return { proof, postimages: parent.postimages, checkpoint: parent.checkpoint, finalizer: parent.finalizer, instance: before.instance, records: before.records };
  }
  return Object.freeze({ inspect: (e, o) => read(e, o, true), readRecorded: (e, o) => read(e, o) });
}
