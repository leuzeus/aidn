import fs from 'node:fs';
import path from 'node:path';
import { inspectAgenticProcess } from '../../core/workflow/agentic-process.mjs';
import { processFrameNode, processFrameModel } from '../../core/workflow/process-call-model.mjs';
import { assertNativeAllocationJournal, nativeJournalId } from '../../core/workflow/native-allocation-journal.mjs';
import { assertNativeDispatchRecord } from '../../core/workflow/native-dispatch-record.mjs';
import { assertNativeOwnerDispositionRecord, nativeOwnerDispositionPath } from '../../core/workflow/native-owner-disposition.mjs';
import { createProcessOperationJournalStore } from '../../adapters/runtime/process-operation-journal-store.mjs';
import { interruptedAuditOwnerInactive } from '../../adapters/runtime/interrupted-audit-owner.mjs';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { nativeAllocationOutputId } from './native-allocation-evidence.mjs';
import { agentRunPhysicalPath, readAgentRunFile } from './agent-run-configuration-service.mjs';
import { readAgenticProductSnapshot } from './agentic-process-execution-composition.mjs';
import { nativeRetiredOwnerRelativePath } from './local-native-owner-retirement.mjs';

// The owner died between reservation and the first durable assignment. This
// does NOT establish that no process ran or that no response was consumed.
export function interruptedAuditPrefix(instance, journal, configuration) {
  const entry = journal?.allocations.at(-1);
  if (entry?.phase !== 'reserved' || entry.generation < 2 || entry.initial_instance_sha256 !== instance.instance_sha256
    || entry.tree_closed !== false || [entry.owned_status, entry.owned_result_sha256, entry.tree_proof_sha256,
      entry.first_failure, entry.checkpoint, entry.closure_ref, entry.consumption].some(value => value !== null)
    || journal.instance_id !== instance.instance_id || journal.scope_id !== instance.scope_id || journal.model_sha256 !== instance.model_sha256
    || configuration.instance_id !== instance.instance_id || journal.allocations.some(row => row.configuration_sha256 !== H(configuration))
    || journal.allocations.slice(0, -1).some(row => row.phase !== 'closed' || !row.tree_closed || !row.checkpoint || !row.closure_ref || !row.consumption))
    return false;
  const intent = instance.events.at(-2), last = instance.events.at(-1);
  return intent?.kind === 'operation_intent' && intent.intent.binding_ref === 'cycle_audit_select'
    && last?.kind === 'operation_result' && last.receipt.operation_id === intent.intent.operation_id
    && last.receipt.outcome === 'completed' && last.receipt.effect_status === 'no_effect';
}

export function interruptedAuditCopies(configuration, generation, productSha256) {
  const output = nativeAllocationOutputId(configuration.instance_id, generation);
  const control = agentRunPhysicalPath(path.join(configuration.control_root, output), { directory: true });
  const name = '00001-broker-product-republish.json';
  if (H(fs.readdirSync(control)) !== H([name])) return null;
  return auditPublication(configuration, generation, productSha256);
}

// A returned worker also leaves a checkpoint and transport evidence. Its
// signed failed return, rather than an empty directory, proves the stop.
export function auditPublication(configuration, generation, productSha256) {
  const output = nativeAllocationOutputId(configuration.instance_id, generation);
  const control = agentRunPhysicalPath(path.join(configuration.control_root, output), { directory: true });
  const { value, sha256 } = readAgentRunFile(path.join(control, '00001-broker-product-republish.json'), { maxBytes: 262144 });
  const review = agentRunPhysicalPath(path.join(configuration.review_root, output + '-2'), { directory: true });
  const snapshot = readAgenticProductSnapshot(review, configuration.product_files);
  const files = snapshot.filter(row => row.present).map(({ path, bytes, sha256 }) => ({ path, bytes, sha256 }));
  if (!files.length || H(snapshot) !== productSha256 || H(value) !== H({ files, artifact_sha256: productSha256,
    scope: 'Windows controlled product files only; byte-identical broker publication, not a content correction' })) return null;
  return sha256;
}

function auditSource({ instance, journal, configuration, signer, artifacts, productSha256, environment = process.env }) {
  if (!interruptedAuditPrefix(instance, journal, configuration)) return null;
  assertNativeAllocationJournal(journal); signer.verify(journal);
  if (nativeJournalId(instance) !== journal.journal_id) return null;
  const active = inspectAgenticProcess(instance).occurrences.filter(frame => ['READY', 'RUNNING'].includes(frame.status)
    && processFrameNode(instance.model, frame)?.kind === 'activity');
  if (active.length !== 1 || active[0].status !== 'READY' || active[0].node_id !== 'audit_review') return null;
  const frame = active[0], node = processFrameNode(instance.model, frame), model = processFrameModel(instance.model, frame);
  const role = model.roles.find(row => row.id === node.role_ref), policy = model.policies.find(row => row.id === node.policy_ref);
  if (role?.role !== 'auditor' || role.action !== 'audit' || policy?.mode !== 'COMMITTING'
    || policy.independent_review !== true || policy.context_isolation_required !== true || policy.assurance_profile !== 'independent-review.v1'
    || H(policy.allowed_permissions) !== H(['read:product']) || H(policy.required_permissions) !== H(['read:product'])
    || configuration.activity_outputs?.[frame.node_id] !== 'standard-cycle-audit-report.v1') return null;
  const intent = instance.events.at(-2).intent, entry = journal.allocations.at(-1);
  const origin = createProcessOperationJournalStore({ targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment })
    .read(intent.operation_id).record;
  if (!origin) return null;
  signer.verify(origin); signer.verify(origin.preview);
  if (H(origin.intent) !== H(intent) || origin.phase !== 'receipted' || H(origin.results.at(-1).receipt) !== H(instance.events.at(-1).receipt)
    || origin.preview.snapshot.native?.product_sha256 !== productSha256 || origin.preview.snapshot.native.configuration_sha256 !== H(configuration)) return null;
  const inventory = artifacts.inventory();
  if (!inventory.complete) return null;
  const paths = inventory.paths.filter(name => name.startsWith('workflows/native-dispatches/'));
  const pending = [];
  for (const row of artifacts.readMany(paths, { required: paths })) {
    const record = JSON.parse(row.content);
    if (record.instance_id !== instance.instance_id) continue;
    assertNativeDispatchRecord(record); signer.verify(record);
    if (record.phase !== 'returned') pending.push(record);
  }
  if (pending.length !== 1) return null;
  const [dispatch] = pending;
  if (dispatch.phase !== 'running' || dispatch.kind !== 'allocation' || dispatch.journal_id !== journal.journal_id
    || dispatch.instance_sha256 !== instance.instance_sha256 || dispatch.instance_revision !== instance.revision
    || dispatch.scope_id !== instance.scope_id || dispatch.model_sha256 !== instance.model_sha256
    || dispatch.configuration_sha256 !== H(configuration) || dispatch.physical_root_sha256 !== H(artifacts.root)
    || dispatch.intent.authorization_sha256 !== entry.authorization_sha256 || !dispatch.native_journal_before_sha256
    || dispatch.native_journal_after_sha256 !== null || dispatch.result_sha256 !== null || dispatch.error_code !== null
    || dispatch.local_owner_intentions.length !== 1 || dispatch.leases.length !== 1 || dispatch.leases[0].status !== 'held'
    || dispatch.leases[0].owner.pid !== dispatch.process_identity.pid
    || H(dispatch.leases[0].owner) !== H(dispatch.local_owner_intentions[0].owner)) return null;
  const copy = interruptedAuditCopies(configuration, entry.generation, productSha256);
  if (!copy) return null;
  return { dispatch, witness: { profile: 'interrupted_audit_reservation', instance_sha256: instance.instance_sha256, journal_sha256: H(journal),
    dispatch_id: dispatch.dispatch_id, dispatch_sha256: H(dispatch), product_sha256: productSha256,
    selection_sha256: H(origin), occurrence_id: frame.occurrence_id, publication_sha256: copy, accounting_known: false } };
}

export function observeInterruptedAuditReservation(input) {
  const source = auditSource(input);
  return source && interruptedAuditOwnerInactive(source.dispatch.process_identity, input.configuration) ? source.witness : null;
}

// A different technical instance may consume the verified product and its
// original contributor exclusions. A retired lock is never a closed allocation.
export function confirmedInterruptedAudit(input) {
  const { instance, journal, artifacts, signer } = input;
  if (instance.initial_parameters?.entry_point !== 'session') return false;
  const source = auditSource(input);
  if (!source) return false;
  const { dispatch, witness } = source, entry = journal.allocations.at(-1);
  const row = artifacts.read(nativeOwnerDispositionPath(dispatch.dispatch_id), { required: true });
  const record = assertNativeOwnerDispositionRecord(JSON.parse(row.content));
  const { plan, receipt } = record;
  signer.verify(record); signer.verify(plan);
  if (record.phase !== 'confirmed' || !receipt || plan.contract_version !== 'native-owner-disposition-plan.v1'
    || plan.instance_id !== instance.instance_id || plan.instance_sha256 !== witness.instance_sha256
    || plan.scope_id !== instance.scope_id || plan.model_sha256 !== instance.model_sha256
    || plan.configuration_sha256 !== entry.configuration_sha256 || plan.physical_root_sha256 !== H(artifacts.root)
    || plan.generation !== entry.generation || plan.allocation_sha256 !== H(entry)
    || plan.journal_id !== journal.journal_id || plan.journal_sha256 !== witness.journal_sha256
    || plan.dispatch_id !== witness.dispatch_id || plan.dispatch_sha256 !== witness.dispatch_sha256
    || plan.original_lease_sha256 !== H(dispatch.leases[0])) return false;
  signer.verify(receipt);
  const archive = readAgentRunFile(path.join(artifacts.root, nativeRetiredOwnerRelativePath(dispatch.dispatch_id)),
    { sha256: plan.lock_sha256, maxBytes: 4096 });
  return H(archive.value) === H(dispatch.leases[0].owner);
}
