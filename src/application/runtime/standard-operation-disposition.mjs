import { retireUncertainSessionWriter } from "./session-initialize-postgres-writer.mjs";
import { randomUUID } from "node:crypto";
import { AsyncLocalStorage } from "node:async_hooks";
import path from "node:path";
import { agentRunPhysicalPath, readAgentRunFile } from "./agent-run-configuration-service.mjs";
import { createWorkflowRecordStore } from "../../adapters/runtime/workflow-record-store.mjs";
import { createProcessDispatchRecordStore } from "../../adapters/runtime/process-dispatch-record-store.mjs";
import { observeLocalProcess, observeLocalProcessOwner } from "../../adapters/runtime/local-process-identity.mjs";
import { assertProcessDispatchRecord } from "../../core/workflow/process-dispatch-record.mjs";
import { assertStandardOperationOutput } from "../../core/workflow/standard-operation-contracts.mjs";
import { assertIncidentContinuationPlan, assertIncidentContinuationDisposition, assertHandoffBeforeEffectPlan, assertHandoffBeforeEffectDisposition, assertHandoffContinuationPlan, assertHandoffContinuationDisposition, assertUnreturnedHandoffContinuationPlan, assertUnreturnedHandoffContinuationDisposition, operationDispositionResultLimit, operationControlHistoryExtends } from "../../core/workflow/process-operation-disposition.mjs";
import { prIncidentCloseOperation } from "../../core/workflow/standard-pr-incident-close.mjs";
import { handoffPublicationOperation, handoffBeforeEffectProfile } from "../../core/workflow/standard-handoff-operation.mjs";
import { validateJsonSchema } from "../../core/contracts/json-schema-validator.mjs";
import { shadowHash, checkShadowJson } from "../../core/workflow/shadow-json.mjs";
import { withStandardDispatchContext } from "./standard-dispatch-context.mjs";
import { LOCAL_ARTIFACT_FENCE_PATH } from "./local-artifact-resource-fence.mjs";
import planSchema from "../../core/contracts/workflow-definition/process-operation-disposition-plan.v1.schema.json" with { type: "json" };
import recordSchema from "../../core/contracts/workflow-definition/process-operation-disposition.v1.schema.json" with { type: "json" };
import beforeEffectRequestSchema from "../../core/contracts/workflow-definition/process-disposition-authorization-request.v5.schema.json" with { type: "json" };
import unreturnedHandoffContinuationRequestSchema from "../../core/contracts/workflow-definition/process-disposition-authorization-request.v4.schema.json" with { type: "json" };
import handoffContinuationRequestSchema from "../../core/contracts/workflow-definition/process-disposition-authorization-request.v3.schema.json" with { type: "json" };
import continuationRequestSchema from "../../core/contracts/workflow-definition/process-disposition-authorization-request.v2.schema.json" with { type: "json" };
import requestSchema from "../../core/contracts/workflow-definition/process-disposition-authorization-request.v1.schema.json" with { type: "json" };
import grantSchema from "../../core/contracts/workflow-definition/process-disposition-authorization-grant.v1.schema.json" with { type: "json" };
import currentGrantSchema from "../../core/contracts/workflow-definition/process-disposition-authorization-grant.v2.schema.json" with { type: "json" };
import controlSchema from "../../core/contracts/workflow-definition/process-operation-control-intent.v1.schema.json" with { type: "json" };
import fenceSchema from "../../core/contracts/workflow-definition/local-artifact-resource-fence.v1.schema.json" with { type: "json" };
import { assertProcessReconciliationInventory } from "../../core/workflow/process-reconciliation-inventory.mjs";
import { inspectInterruptedReopenLock, retireInterruptedReopenLock } from "./local-artifact-owner-retirement.mjs";

const fail = code => { throw Object.assign(Error(code), { code }); };
const bodyOf = ({ authentication, key_id, ...body }) => body;
const valid = (value, schema) => !checkShadowJson(value) && !validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length;
const validGrant = value => valid(value, value?.contract_version === "process-disposition-authorization-grant.v2" ? currentGrantSchema : grantSchema);
const reopenAssessment = "confirmed_reopen";
const isReopenPlan = plan => plan?.assessment === reopenAssessment;
const isBeforeEffectPlan = plan => plan?.contract_version === "process-operation-disposition-plan.v5";
const isUnreturnedHandoffContinuationPlan = plan => plan?.contract_version === "process-operation-disposition-plan.v4" || isBeforeEffectPlan(plan);
const isHandoffContinuationPlan = plan => plan?.contract_version === "process-operation-disposition-plan.v3" || isUnreturnedHandoffContinuationPlan(plan);
const assertContinuationPlan = plan => (isBeforeEffectPlan(plan) ? assertHandoffBeforeEffectPlan : isUnreturnedHandoffContinuationPlan(plan) ? assertUnreturnedHandoffContinuationPlan : isHandoffContinuationPlan(plan) ? assertHandoffContinuationPlan : assertIncidentContinuationPlan)(plan);
const isContinuationPlan = plan => plan?.contract_version === "process-operation-disposition-plan.v2" || isHandoffContinuationPlan(plan);
const continuationRequestFor = plan => isBeforeEffectPlan(plan) ? beforeEffectRequestSchema : isUnreturnedHandoffContinuationPlan(plan) ? unreturnedHandoffContinuationRequestSchema : isHandoffContinuationPlan(plan) ? handoffContinuationRequestSchema : continuationRequestSchema;
const assertContinuationDisposition = value => value?.contract_version === "process-operation-disposition.v5"
  ? assertHandoffBeforeEffectDisposition(value) : value?.contract_version === "process-operation-disposition.v4"
  ? assertUnreturnedHandoffContinuationDisposition(value) : value?.contract_version === "process-operation-disposition.v3"
  ? assertHandoffContinuationDisposition(value) : assertIncidentContinuationDisposition(value);
function validPlan(plan) {
  if (isContinuationPlan(plan)) { try { assertContinuationPlan(plan); return true; } catch { return false; } }
  if (!valid(plan, planSchema) || isReopenPlan(plan) !== Object.hasOwn(plan, "reopen")) return false;
  if (!isReopenPlan(plan)) return true;
  const output = assertStandardOperationOutput(plan.reopen.output), causal = output.observations.causal;
  return output.operation_ref === "session_pr_correction_reopen" && output.outcome === "completed"
    && output.effect_status === "confirmed" && causal?.canonical_transition === "verified-separately-by-exact-plan-postimages"
    && [causal.origin_source_sha256, causal.event_sha256, causal.git_before_sha256, causal.git_after_sha256, causal.fresh_observation_sha256]
      .every(value => typeof value === "string" && /^[a-f0-9]{64}$/.test(value))
    && shadowHash(output) === plan.output_sha256;
}
function reopenConfirmationSubject(output) {
  const { causal, ...observations } = output.observations;
  // The provider signs a new collection on each observation. Its temporal
  // digest is evidence retained by the first plan, not the stable subject.
  const { fresh_observation_sha256, ...subject } = causal;
  return shadowHash({ ...output, observations: { ...observations, causal: subject } });
}
const assertRecord = value => {
  if (["process-operation-disposition.v2", "process-operation-disposition.v3", "process-operation-disposition.v4", "process-operation-disposition.v5"].includes(value?.contract_version)) return assertContinuationDisposition(value);
  if (!valid(value, recordSchema) || !validPlan(value.plan) || value.operation_id !== value.plan.operation_id
    || value.receipt.operation_id !== value.operation_id || value.plan.output_sha256 !== value.receipt.output_sha256)
    fail("PROCESS_DISPOSITION_RECORD_INVALID");
  return value;
};
// Storage only. Each signed observation is still taken and verified in full.
// References never chain: attempt zero is immutable and always self-contained.
const inventoryDelta = "process-control-inventory-delta.v1";
const inventoryLists = ["resources", "operations"];
function packInventory(base, current) {
  if (!base) return current;
  const value = { ...current };
  for (const field of inventoryLists) {
    const positions = new Map(base[field].map((row, i) => [shadowHash(row), i]));
    value[field] = current[field].map(row => positions.get(shadowHash(row)) ?? row);
  }
  const packed = { contract_version: inventoryDelta, base_sha256: shadowHash(base), value };
  return Buffer.byteLength(JSON.stringify(packed)) < Buffer.byteLength(JSON.stringify(current)) ? packed : current;
}
function unpackInventory(base, stored) {
  if (stored.contract_version !== inventoryDelta) return stored;
  if (!base || Object.keys(stored).length !== 3 || stored.base_sha256 !== shadowHash(base)
    || stored.value?.contract_version !== "process-reconciliation-inventory.v1") fail("PROCESS_CONTROL_INTENT_INVALID");
  const value = { ...stored.value };
  for (const field of inventoryLists) {
    if (!Array.isArray(value[field]) || value[field].length > 10000) fail("PROCESS_CONTROL_INTENT_INVALID");
    const used = new Set();
    value[field] = value[field].map(row => {
      if (typeof row !== "number") return row;
      if (!Number.isSafeInteger(row) || row < 0 || row >= base[field].length || used.has(row)) fail("PROCESS_CONTROL_INTENT_INVALID");
      used.add(row);
      return base[field][row];
    });
  }
  return value;
}
const dispositionPath = id => {
  if (!/^op_[a-f0-9]{40}$/.test(id)) fail("PROCESS_DISPOSITION_ID_INVALID");
  return `workflows/operation-dispositions/${id}.json`;
};
const controlPath = id => dispositionPath(id).replace("operation-dispositions/", "operation-control-intents/");
function inventoryMaterial(retained, id, reopening = false, continuation = null) {
  const { observed_at_ms, authentication, key_id, ...material } = retained;
  const controls = ["artifact:" + dispositionPath(id), "artifact:" + controlPath(id), "artifact:" + LOCAL_ARTIFACT_FENCE_PATH];
  // These two locations are one separately authenticated physical witness.
  if (reopening || ["standard-handoff-publication-known-partial.v1", "standard-handoff-publication-unreturned.v1", handoffBeforeEffectProfile].includes(continuation?.profile)) controls.push("local:effects.lock", "local:retired-" + id + ".lock");
  if (continuation) {
    controls.push(...continuation.owned_paths.map(name => "artifact:" + name));
    // The original private plan authenticates every unowned context document.
    // Only its three business paths may advance under the borrowed exact lease.
    material.context_sha256 = continuation.boundary_sha256;
  }
  material.resources = material.resources.filter(row => !controls.includes(row.ref));
  return material;
}

// These are implementation-owned resource profiles, not declarations accepted
// from JSON. Extend them only with a real adapter and its closure qualification.
const readOnlyProfiles = new Set(["context_reload", "session_admit", "session_close_admit", "handoff_resources_observe", "handoff_admit"]);
const artifactProfiles = new Set(["session_close_record"]);
const prCheckpoint = "session_pr_checkpoint";
const correctionReopen = "session_pr_correction_reopen";
const handoffPlanOwnerProfiles = new Set(["handoff_summary_prepare", "handoff_git_checkpoint", "handoff_prepare"]);
const planBoundOwner = id => handoffPlanOwnerProfiles.has(id) || artifactProfiles.has(id) || id === prCheckpoint || id === correctionReopen || id === prIncidentCloseOperation || id === handoffPublicationOperation;
const ownerPlanSha = record => record.intent.binding_ref === prIncidentCloseOperation
  ? record.preview.prepared?.plan?.closure_plan_sha256 : record.intent.binding_ref === handoffPublicationOperation
    ? record.preview.prepared?.plan?.packet_plan_sha256 : record.preview.prepared?.plan_sha256;

const noBoundary = async () => {};

function expectedReturnContext({ intent, preview }, output) {
  if (output.outcome !== "completed") return null;
  if (preview.binding?.effect_class === "read-only" && output.effect_status === "no_effect") return preview.snapshot;
  const plan = preview.prepared?.plan;
  if (intent.binding_ref !== "session_initialize" || output.operation_ref !== "session_initialize"
    || output.effect_status !== "confirmed" || plan?.contract_version !== "standard-session-initialize-plan.v2") return null;
  // The verified plan changes the branch and two documents in this snapshot.
  // HEAD, authority, product and all other documents must still match the preview.
  const expected = structuredClone(preview.snapshot);
  expected.context.branch = plan.input.session_branch;
  for (const document of expected.documents) {
    const change = plan.changes.find(row => row.path === document.path);
    if (change) document.sha256 = change.after_sha256;
  }
  return expected;
}

export function createStandardOperationDisposition({ targetRoot, stateMode, signer, artifacts, readOperation,
  readInstance, readAuthority, readContext, observeBoundary, inventory, dispositionSource, appendResult, makeReceipt, confirmPrCheckpoint, confirmPrIncidentClose, confirmHandoffPublication, prepareHandoffContinuation, applyHandoffContinuation, confirmHandoffContinuation, prepareHandoffBeforeEffect, applyHandoffBeforeEffect, confirmHandoffBeforeEffect, preparePrIncidentContinuation, applyPrIncidentContinuation, confirmPrIncidentContinuation, confirmInterruptedReopen,
  onBoundary = noBoundary, onLocalResource = () => {}, now = Date.now }) {
  const dispatches = createProcessDispatchRecordStore({ targetRoot, stateMode });
  const acceptance = new AsyncLocalStorage();
  const dispositions = createWorkflowRecordStore({ targetRoot, stateMode, descriptor: { pathForId: dispositionPath,
    validate: assertRecord, idOf: row => row.operation_id, hashOf: shadowHash, kind: "process_operation_journal" } });
  const controls = createWorkflowRecordStore({ targetRoot, stateMode, descriptor: { pathForId: controlPath,
    validate(row) { if (!valid(row, controlSchema)) fail("PROCESS_CONTROL_INTENT_INVALID"); return row; },
    idOf: row => row.operation_id, hashOf: shadowHash, kind: "process_operation_journal" } });
  let processIdentity;
  const runtime = () => shadowHash(artifacts.describe());
  function write(store, body, expected) {
    const row = signer.seal(body), committed = store.compareAndSwap(row, expected);
    if (committed.projection === "pending") store.materialize(row.operation_id, { write: true });
    return row;
  }
  function readDispatch(id, record) {
    const observed = dispatches.read(id), row = observed.record;
    if (!row) return observed;
    signer.verify(row); assertProcessDispatchRecord(row);
    if (row.operation_id !== record.operation_id || row.intent_sha256 !== shadowHash(record.intent)
      || row.preview_sha256 !== shadowHash(record.preview) || row.scope_id !== record.intent.scope_id
      || row.operation_owner_sha256 !== shadowHash(record.owner)
      || row.instance_id !== record.intent.instance_id || row.model_sha256 !== record.intent.model_sha256
      || row.physical_root_sha256 !== shadowHash(artifacts.root) || row.runtime_sha256 !== runtime())
      fail("PROCESS_DISPOSITION_SUBJECT_CHANGED");
    if (row.contract_version === "process-dispatch-record.v2" && row.local_owner_intentions.some(intention =>
      intention.owner.scope_sha256 !== shadowHash({ physical_root: artifacts.root })
      || planBoundOwner(record.intent.binding_ref) && intention.owner.plan_sha256 !== ownerPlanSha(record)))
      fail("PROCESS_DISPOSITION_SUBJECT_CHANGED");
    return observed;
  }
  function saveDispatch(before, update) {
    return write(dispatches, { ...bodyOf(before.record), ...update, revision: before.record.revision + 1 }, before.content_sha256);
  }
  function readControls(id) {
    const before = controls.read(id);
    if (!before.record) return before;
    signer.verify(before.record);
    const attempts = before.record.attempts;
    for (const [index, stored] of attempts.entries()) {
      const attempt = { ...stored, inventory: unpackInventory(index ? attempts[0].inventory : null, stored.inventory) };
      signer.verify(attempt.plan); signer.verify(attempt.inventory);
      assertProcessReconciliationInventory(attempt.inventory);
      if (!validPlan(attempt.plan) || attempt.plan.operation_id !== id
        || attempt.plan.physical_root_sha256 !== shadowHash(artifacts.root)
        || attempt.plan.runtime_sha256 !== runtime()
        || attempt.inventory.instance_id !== attempt.plan.instance_id
        || attempt.inventory.instance_sha256 !== attempt.instance_sha256
        || attempt.inventory.scope_id !== attempt.plan.scope_id || attempt.inventory.model_sha256 !== attempt.plan.model_sha256
        || attempt.inventory.physical_root_sha256 !== attempt.plan.physical_root_sha256
        || !valid(attempt.resource_fence.record, fenceSchema) || attempt.resource_fence.record.state !== "held"
        || attempt.resource_fence.record.physical_root_sha256 !== attempt.plan.physical_root_sha256)
        fail("PROCESS_CONTROL_INTENT_SUBJECT_CHANGED");
      if (attempt.action === "disposition" && (!attempt.grant || !valid(attempt.grant.request, isContinuationPlan(attempt.plan) ? continuationRequestFor(attempt.plan) : requestSchema)
        || !validGrant(attempt.grant.grant) || attempt.grant.request.plan_sha256 !== shadowHash(attempt.plan)
        || shadowHash(attempt.grant.request.plan) !== shadowHash(attempt.plan)
        || attempt.grant.request.action !== "operation_disposition"
        || attempt.grant.grant.request_sha256 !== shadowHash(attempt.grant.request)
        || attempt.grant.verification?.outcome !== "verified"
        || attempt.grant.verification.request_sha256 !== shadowHash(attempt.grant.request)
        || attempt.grant.verification.grant_sha256 !== shadowHash(attempt.grant.grant)
        || attempt.grant.verification.authority_id !== attempt.grant.grant.authority_id
        || attempt.instance_sha256 !== attempt.plan.instance_sha256
        || attempt.journal_sha256 !== attempt.plan.journal_sha256
        || shadowHash(inventoryMaterial(attempt.inventory, id, isReopenPlan(attempt.plan), attempt.plan.continuation ?? null)) !== attempt.plan.inventory_sha256
        || attempt.resource_fence.previous_sha256 !== attempt.plan.fence_sha256)) fail("PROCESS_CONTROL_INTENT_SUBJECT_CHANGED");
      if (attempt.action === "acceptance" && (attempt.grant !== null || !attempt.receipt_sha256 || !attempt.audit_sha256))
        fail("PROCESS_CONTROL_INTENT_SUBJECT_CHANGED");
    }
    return before;
  }
  function reserveControl(before, attempt) {
    if ((before.record?.attempts.length ?? 0) >= 32) fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
    const previous = before.record?.attempts ?? [];
    const base = previous[0]?.inventory;
    const stored = packInventory(base, attempt.inventory);
    const restored = unpackInventory(base, stored);
    signer.verify(restored);
    assertProcessReconciliationInventory(restored);
    if (shadowHash(restored) !== shadowHash(attempt.inventory)) fail("PROCESS_CONTROL_INTENT_SUBJECT_CHANGED");
    const row = { contract_version: "process-operation-control-intent.v1", operation_id: attempt.plan.operation_id,
      revision: (before.record?.revision ?? 0) + 1, attempts: [...previous, { ...attempt, inventory: stored }] };
    // Refuse before acquiring a resource if retained proof exceeds the existing
    // bounded record reader. Never discard an earlier attempt to make room.
    if (Buffer.byteLength(JSON.stringify(row)) > 900000) fail("PROCESS_CONTROL_INTENT_STORAGE_BOUND");
    return write(controls, row, before.content_sha256);
  }
  function assessment(instance, record, capsule) {
    if (!capsule || capsule.phase !== "returned" || capsule.leases.some(row => row.status !== "released")) return "unknown";
    if (capsule.contract_version === "process-dispatch-record.v2" && capsule.local_owner_intentions.some(intention =>
      !capsule.leases.some(lease => shadowHash(lease.owner) === shadowHash(intention.owner)
        && shadowHash(lease.resource_fence) === shadowHash(intention.resource_fence.record) && lease.status === "released"))) return "unknown";
    const observed = observeBoundary ? observeBoundary() : { authority: readAuthority(), context: readContext() };
    if (capsule.authority_sha256 !== shadowHash(observed.authority) || capsule.context_after_sha256 !== shadowHash(observed.context) || artifacts.localOwnerPending()) return "unknown";
    const output = capsule.output, id = record.intent.binding_ref;
    assertStandardOperationOutput(output);
    if (output.operation_ref !== id || output.contract_version !== record.preview.binding.output_contract) fail("PROCESS_DISPOSITION_SUBJECT_CHANGED");
    if (readOnlyProfiles.has(id) && record.preview.binding.effect_class === "read-only" && capsule.leases.length === 0
      && output.effect_status === "no_effect") return "no_effect_original";
    if (id === prCheckpoint) {
      if (capsule.contract_version !== "process-dispatch-record.v2" || capsule.local_owner_intentions.length !== 1
        || capsule.leases.length !== 1 || capsule.process_identity.pid !== record.owner?.pid
        || capsule.leases[0].owner.pid !== record.owner.pid
        || shadowHash(capsule.leases[0].resource_fence.process_identity) !== shadowHash(capsule.process_identity)
        || observeLocalProcessOwner(capsule.process_identity) !== "terminated") return "unknown";
      try {
        return confirmPrCheckpoint?.(instance, record, output) === true ? "confirmed_original" : "unknown";
      } catch {
        return "unknown";
      }
    }
    if (id === prIncidentCloseOperation) {
      const pendingReceipt = record.phase === 'dispatching' && record.results.length === 0;
      const receipted = record.phase === 'receipted' && record.results.length === 1
        && shadowHash(record.results[0].output) === capsule.output_sha256
        && record.results[0].receipt.output_sha256 === capsule.output_sha256
        && record.results[0].receipt.outcome === 'completed'
        && record.results[0].receipt.effect_status === output.effect_status;
      if (!(pendingReceipt || receipted)
        || record.preview.binding.effect_class !== 'mutating' || record.preview.binding.executor_kind !== 'deterministic'
        || capsule.contract_version !== 'process-dispatch-record.v2' || capsule.local_owner_intentions.length !== 1
        || capsule.leases.length !== 1 || capsule.process_identity.pid !== record.owner?.pid
        || capsule.leases[0].owner.pid !== record.owner.pid
        || shadowHash(capsule.leases[0].resource_fence.process_identity) !== shadowHash(capsule.process_identity)
        || observeLocalProcessOwner(capsule.process_identity) !== 'terminated'
        || output.outcome !== 'completed' || !['confirmed', 'no_effect'].includes(output.effect_status)) return 'unknown';
      try {
        return confirmPrIncidentClose?.(instance, record, output) === true ? 'confirmed_original' : 'unknown';
      } catch {
        return 'unknown';
      }
    }
    if (id === handoffPublicationOperation) {
      const pendingReceipt = record.phase === 'dispatching' && record.results.length === 0;
      const receipted = record.phase === 'receipted' && record.results.length === 1
        && shadowHash(record.results[0].output) === capsule.output_sha256
        && record.results[0].receipt.output_sha256 === capsule.output_sha256
        && record.results[0].receipt.outcome === 'completed' && record.results[0].receipt.effect_status === 'confirmed';
      if (!(pendingReceipt || receipted) || record.preview.binding.effect_class !== 'mutating'
        || record.preview.binding.executor_kind !== 'deterministic' || capsule.contract_version !== 'process-dispatch-record.v2'
        || capsule.local_owner_intentions.length !== 1 || capsule.leases.length !== 1
        || capsule.process_identity.pid !== record.owner?.pid || capsule.leases[0].owner.pid !== record.owner.pid
        || shadowHash(capsule.leases[0].resource_fence.process_identity) !== shadowHash(capsule.process_identity)
        || observeLocalProcessOwner(capsule.process_identity) !== 'terminated'
        || output.outcome !== 'completed' || output.effect_status !== 'confirmed') return 'unknown';
      try { return confirmHandoffPublication?.(instance, record, output) === true ? 'confirmed_original' : 'unknown'; }
      catch { return 'unknown'; }
    }
    if (!artifactProfiles.has(id)) return "unknown";
    if (output.effect_status === "no_effect" && capsule.leases.every(row => row.status === "released")) return "no_effect_original";
    if (output.effect_status !== "confirmed" || output.outcome !== "completed" || capsule.leases.length !== 1) return "unknown";
    const changes = record.preview.prepared?.plan?.changes, images = output.observations?.postimages;
    if (!Array.isArray(changes) || !changes.length || !Array.isArray(images) || images.length !== changes.length
      || shadowHash(changes.map(row => row.path)) !== shadowHash(images.map(row => row.path))) return "unknown";
    for (const [i, image] of images.entries()) {
      if (image.sha256 !== changes[i].after_sha256 || artifacts.read(image.path, { required: true }).sha256 !== image.sha256
        || artifacts.metadataHash(image.path) !== image.metadata_sha256) return "unknown";
      if (artifacts.describe().state_mode !== "db-only"
        && readAgentRunFile(agentRunPhysicalPath(path.join(artifacts.root, "docs/audit", image.path)), { json: false, maxBytes: 1048576 }).sha256 !== image.sha256)
        return "unknown";
    }
    // Projection gaps are retained. This observer never materializes a projection.
    // Its bytes are part of the inventory fence, but only the original port can
    // declare its successful required projection in the captured original output.
    return "confirmed_original";
  }
  function reopenOwner(record, capsule, allowTransfer = false) {
    const original = record.results[0];
    if (record.intent.binding_ref !== correctionReopen || record.phase !== "receipted" || record.results.length > 2
      || original?.receipt.effect_status !== "unknown" || original?.receipt.outcome !== "reconciliation_required"
      || capsule?.contract_version !== "process-dispatch-record.v2" || capsule.phase !== "returned"
      || capsule.output_sha256 !== original.receipt.output_sha256 || capsule.output_sha256 !== shadowHash(original.output)
      || capsule.local_owner_intentions.length !== 1 || capsule.leases.length !== 1)
      fail("PROCESS_INTERRUPTED_REOPEN_SUBJECT_REQUIRED");
    const [originalLease] = capsule.leases, [intention] = capsule.local_owner_intentions;
    const fence = artifacts.resourceFence().read(), processIdentity = capsule.process_identity, dispatchSha = shadowHash(capsule);
    const originalHeld = shadowHash(originalLease.resource_fence) === shadowHash(fence.record);
    const audit = allowTransfer ? dispositions.read(record.operation_id).record : null;
    if (audit) {
      signer.verify(audit); signer.verify(audit.plan);
      if (!isReopenPlan(audit.plan) || audit.plan.dispatch_sha256 !== dispatchSha) fail("PROCESS_INTERRUPTED_REOPEN_SUBJECT_REQUIRED");
    }
    const lock = inspectInterruptedReopenLock(artifacts.root, record.operation_id, intention, originalLease,
      { allowRetired: Boolean(audit) && !originalHeld });
    if (audit && audit.plan.reopen.lock_sha256 !== lock.sha256) fail("PROCESS_INTERRUPTED_REOPEN_OWNER_CHANGED");
    const transfers = allowTransfer && !originalHeld ? readControls(record.operation_id).record?.attempts : [];
    const known = transfers?.find(attempt => isReopenPlan(attempt.plan) && attempt.plan.dispatch_sha256 === dispatchSha
      && attempt.plan.reopen.lock_sha256 === lock.sha256
      && attempt.receipt_sha256 === shadowHash(attempt.action === "disposition" ? original.receipt : audit?.receipt ?? null)
      && [attempt.resource_fence.record, { ...attempt.resource_fence.record, state: "released", revision: attempt.resource_fence.record.revision + 1 }]
        .some(row => shadowHash(row) === shadowHash(fence.record)));
    if (originalLease.status !== "held" || originalLease.owner.pid !== record.owner?.pid || originalLease.owner.pid !== processIdentity.pid
      || shadowHash(originalLease.resource_fence) !== shadowHash(intention.resource_fence.record)
      || shadowHash(originalLease.resource_fence.process_identity) !== shadowHash(processIdentity)
      || !(originalHeld || known) || observeLocalProcessOwner(processIdentity) !== "terminated")
      fail("PROCESS_INTERRUPTED_REOPEN_OWNER_CHANGED");
    const observed = observeBoundary ? observeBoundary() : { authority: readAuthority(), context: readContext() };
    if (shadowHash(observed.authority) !== capsule.authority_sha256 || shadowHash(observed.context) !== capsule.context_after_sha256)
      fail("PROCESS_INTERRUPTED_REOPEN_CONTEXT_CHANGED");
    return { original, originalLease, intention, lock, fence, dispatch_sha256: dispatchSha };
  }
  async function reopenConfirmation(operation, instance, owner, signal) {
    if (typeof confirmInterruptedReopen !== "function") fail("STANDARD_PR_CORRECTION_AUTHORITY_REQUIRED");
    if (!instance.events.some(row => row.kind === "operation_result" && shadowHash(row.receipt) === shadowHash(owner.original.receipt)))
      fail("PROCESS_INTERRUPTED_REOPEN_SUBJECT_REQUIRED");
    const assertOwner = () => {
      const latest = reopenOwner(operation, readDispatch(operation.operation_id, operation).record, true);
      if (shadowHash(readOperation(operation.operation_id).record) !== shadowHash(operation)
        || latest.dispatch_sha256 !== owner.dispatch_sha256 || latest.lock.sha256 !== owner.lock.sha256
        || latest.lock.retired !== owner.lock.retired || latest.fence.content_sha256 !== owner.fence.content_sha256)
        fail("PROCESS_INTERRUPTED_REOPEN_OWNER_CHANGED");
    };
    const output = await confirmInterruptedReopen(instance, operation, owner.original, { assertOwner, signal });
    if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
    assertOwner();
    const valid = assertStandardOperationOutput(output);
    if (valid.operation_ref !== correctionReopen || valid.outcome !== "completed" || valid.effect_status !== "confirmed")
      fail("PROCESS_INTERRUPTED_REOPEN_SUBJECT_REQUIRED");
    return valid;
  }
  function observation(id, reopenOutput = null, operation = readOperation(id).record) {
    const capsule = readDispatch(id, operation).record;
    const owner = reopenOutput === null ? null : reopenOwner(operation, capsule, true);
    const { instance, inventory: retained } = inventory.observeSubject(operation.intent.instance_id);
    if (retained.operations.find(row => row.operation_id === id)?.record_sha256 !== shadowHash(operation))
      fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    // This operation's audit attempts are retained and authenticated separately.
    // Exclude only their own artifact from the pre-append business-resource fence,
    // so a crash before the journal CAS can resume without rewriting an old plan.
    const material = inventoryMaterial(retained, id, owner !== null);
    return { operation, instance, capsule, owner, reopenOutput, inventory_sha256: shadowHash(material),
      assessment: owner ? reopenAssessment : assessment(instance, operation, capsule),
      authority_sha256: shadowHash(readAuthority()), runtime_sha256: runtime(), physical_root_sha256: shadowHash(artifacts.root),
      fence_sha256: artifacts.resourceFence().read().content_sha256, inventory_record: retained };
  }
  function subject(observed) {
    const { operation, instance, capsule } = observed;
    return { operation_id: operation.operation_id, instance_id: instance.instance_id, instance_sha256: instance.instance_sha256,
      instance_revision: instance.revision, scope_id: instance.scope_id, model_sha256: instance.model_sha256,
      authority_sha256: observed.authority_sha256, runtime_sha256: observed.runtime_sha256, physical_root_sha256: observed.physical_root_sha256,
      journal_sha256: shadowHash(operation), dispatch_sha256: capsule ? shadowHash(capsule) : null,
      inventory_sha256: observed.inventory_sha256, assessment: observed.assessment,
      fence_sha256: observed.fence_sha256,
      output_sha256: observed.assessment === "unknown" ? null : observed.owner ? shadowHash(observed.reopenOutput) : capsule.output_sha256,
      ...(observed.owner ? { reopen: { lock_sha256: observed.owner.lock.sha256, output: observed.reopenOutput } } : {}) };
  }
  async function invokeSource(method, request, signal) {
    if (typeof dispositionSource?.[method] !== "function") fail("PROCESS_DISPOSITION_AUTHORITY_UNAVAILABLE");
    if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
    const stop = new AbortController(), combined = signal ? AbortSignal.any([stop.signal, signal]) : stop.signal;
    let timer, abort;
    const cancelled = new Promise((_, reject) => { abort = () => reject(Object.assign(Error("PROCESS_DISPOSITION_ABORTED"), { code: "PROCESS_DISPOSITION_ABORTED" })); combined.addEventListener("abort", abort, { once: true }); });
    const expired = new Promise((_, reject) => { timer = setTimeout(() => { reject(Object.assign(Error("PROCESS_DISPOSITION_AUTHORIZATION_TIMEOUT"), { code: "PROCESS_DISPOSITION_AUTHORIZATION_TIMEOUT" })); stop.abort(); }, 5000); });
    let result;
    try { result = await Promise.race([Promise.resolve().then(() => dispositionSource[method]({ ...structuredClone(request), signal: combined })), cancelled, expired]); }
    finally { clearTimeout(timer); combined.removeEventListener("abort", abort); stop.abort(); }
    return result;
  }
  function freshGrant(grant, request) {
    const legacy = grant?.contract_version === "process-disposition-authorization-grant.v1";
    if (!grant || !validGrant(grant)
      || grant.authorized !== true || !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(grant.authority_id ?? "")
      || ![grant.grant_sha256, grant.principal_sha256].every(value => /^[a-f0-9]{64}$/.test(value ?? ""))
      || grant.request_sha256 !== shadowHash(request) || !Number.isSafeInteger(grant.observed_at_ms) || grant.observed_at_ms < 0
      || legacy && (grant.observed_at_ms > now() || !Number.isSafeInteger(grant.expires_at_ms) || grant.expires_at_ms <= now())
      || !Array.isArray(grant.evidence_refs) || !grant.evidence_refs.length || grant.evidence_refs.length > 32
      || grant.evidence_refs.some(row => Object.keys(row).sort().join(",") !== "ref,sha256" || typeof row.ref !== "string" || !row.ref || row.ref.length > 256 || !/^[a-f0-9]{64}$/.test(row.sha256 ?? ""))) fail("PROCESS_DISPOSITION_AUTHORIZATION_REQUIRED");
  }
  function currentConsent(plan, captured, signal) {
    if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
    freshGrant(captured.grant, captured.request);
    if (isHandoffContinuationPlan(plan)) {
      if (typeof dispositionSource?.assertCurrent !== "function" || dispositionSource.assertCurrent(captured) !== undefined)
        fail("PROCESS_DISPOSITION_CURRENT_AUTHORITY_REQUIRED");
    }
    if (!Number.isSafeInteger(plan.prepared_at_ms) || plan.prepared_at_ms < 0) fail("PROCESS_DISPOSITION_PLAN_INVALID");
  }
  async function currentGrant(subject, signal) {
    const continuing = isContinuationPlan(subject.plan);
    const request = { contract_version: isBeforeEffectPlan(subject.plan) ? "process-disposition-authorization-request.v5" : isUnreturnedHandoffContinuationPlan(subject.plan) ? "process-disposition-authorization-request.v4" : isHandoffContinuationPlan(subject.plan) ? "process-disposition-authorization-request.v3" : continuing ? "process-disposition-authorization-request.v2" : "process-disposition-authorization-request.v1", ...subject, nonce: randomUUID(), requested_at_ms: now() };
    if (!valid(request, continuing ? continuationRequestFor(subject.plan) : requestSchema)) fail("PROCESS_DISPOSITION_AUTHORIZATION_REQUEST_INVALID");
    const grant = await invokeSource("authorize", { request }, signal);
    freshGrant(grant, request);
    const proof = await verifyGrant({ request, grant }, signal);
    return { request, grant, verification: proof };
  }
  async function verifyGrant({ request, grant }, signal) {
    freshGrant(grant, request);
    const proof = await invokeSource("verify", { request, grant }, signal);
    freshGrant(grant, request);
    if (proof?.outcome !== "verified" || proof.authority_id !== grant.authority_id || proof.grant_sha256 !== shadowHash(grant)
      || proof.request_sha256 !== shadowHash(request)) fail("PROCESS_DISPOSITION_AUTHORIZATION_NOT_AUTHENTICATED");
    return proof;
  }
  async function prepareReopen(operation, expectedSha256, signal) {
    const instance = readInstance(operation.intent.instance_id);
    if (instance.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
    const id = operation.operation_id, capsule = readDispatch(id, operation).record;
    const previous = dispositions.read(id).record;
    if (previous) {
      signer.verify(previous); signer.verify(previous.plan);
      if (operation.results.some(row => shadowHash(row.receipt) === shadowHash(previous.receipt))) return previous.plan;
    }
    const owner = reopenOwner(operation, capsule, true);
    const output = await reopenConfirmation(operation, instance, owner, signal);
    const retainedOutput = previous?.plan.reopen.output ?? output;
    if (reopenConfirmationSubject(output) !== reopenConfirmationSubject(retainedOutput)) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    const observed = observation(id, retainedOutput);
    if (observed.instance.instance_sha256 !== expectedSha256 || shadowHash(observed.operation) !== shadowHash(operation)
      || observed.owner.lock.sha256 !== owner.lock.sha256 || observed.owner.lock.retired !== owner.lock.retired
      || observed.fence_sha256 !== owner.fence.content_sha256) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    return signer.seal({ contract_version: "process-operation-disposition-plan.v1", ...subject(observed), prepared_at_ms: now(), nonce: randomUUID() });
  }
  function checkReopenReceipt(plan, record, capsule) {
    const owner = reopenOwner(record, capsule, true);
    if (!owner.lock.retired || owner.lock.sha256 !== plan.reopen.lock_sha256 || owner.dispatch_sha256 !== plan.dispatch_sha256)
      fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    return owner;
  }
  async function admitReopenReceipt(reserved, instance, lease, signal) {
    // Keep provider requests outside the reducer's bounded authority callback.
    // The receipt still needs a fresh local witness and exact instance CAS.
    const id = reserved.operation_id, record = readOperation(id).record, receipt = reserved.receipt;
    const capsule = readDispatch(id, record).record;
    if (!record.results.some(row => shadowHash(row.receipt) === shadowHash(receipt))
      || receipt.output_sha256 !== reserved.plan.output_sha256) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    const output = await reopenConfirmation(record, instance, checkReopenReceipt(reserved.plan, record, capsule), signal);
    if (reopenConfirmationSubject(output) !== reopenConfirmationSubject(reserved.plan.reopen.output))
      fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    const grant = await currentGrant({ action: "operation_disposition_accept", disposition_sha256: shadowHash(reserved),
      receipt_sha256: shadowHash(receipt), instance_sha256: instance.instance_sha256, scope_id: instance.scope_id }, signal);
    artifacts.resourceFence().assert(lease);
    const before = dispositions.read(id);
    if (readInstance(instance.instance_id).instance_sha256 !== instance.instance_sha256
      || shadowHash(readOperation(id).record) !== shadowHash(record)
      || shadowHash(readDispatch(id, record).record) !== shadowHash(capsule)
      || shadowHash(before.record) !== shadowHash(reserved)) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    checkReopenReceipt(reserved.plan, record, capsule);
    if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
    freshGrant(grant.grant, grant.request);
    if (reserved.admissions.length >= 32) fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
    const admission = { instance_sha256: instance.instance_sha256, receipt_sha256: shadowHash(receipt), grant };
    write(dispositions, { ...bodyOf(reserved), revision: reserved.revision + 1, admissions: [...reserved.admissions, admission] }, before.content_sha256);
    return admission;
  }

  function isUnreturnedHandoffCapsule(record, capsule) {
    return record.intent.binding_ref === handoffPublicationOperation && capsule?.phase === "running"
      && capsule.output === null && capsule.output_sha256 === null && capsule.context_after_sha256 === null;
  }
  function continuationOriginalResultCount(record) {
    return isUnreturnedHandoffCapsule(record, readDispatch(record.operation_id, record).record) ? 0 : 1;
  }
  const continuationOptions = record => ({ originalResultCount: continuationOriginalResultCount(record) });
  const continuationJournalLimit = record => operationDispositionResultLimit + continuationOriginalResultCount(record);
  function handoffContinuationOwner(record, capsule) {
    const unreturned = isUnreturnedHandoffCapsule(record, capsule), original = unreturned ? null : record.results[0];
    if (record.intent.binding_ref !== handoffPublicationOperation
      || (unreturned ? (record.phase !== (record.results.length ? "receipted" : "dispatching")
        || record.results.length > operationDispositionResultLimit)
        : (record.phase !== "receipted" || original?.receipt.outcome !== "reconciliation_required"
          || original.receipt.effect_status !== "unknown" || capsule?.phase !== "returned"
          || capsule.output_sha256 !== shadowHash(original.output) || capsule.output_sha256 !== original.receipt.output_sha256))
      || capsule?.contract_version !== "process-dispatch-record.v2"
      || capsule.local_owner_intentions.length !== 1 || capsule.leases.length !== 1
      || capsule.authority_sha256 !== shadowHash(readAuthority())) fail("PROCESS_HANDOFF_CONTINUATION_SUBJECT_REQUIRED");
    const [originalLease] = capsule.leases, [intention] = capsule.local_owner_intentions;
    const fence = artifacts.resourceFence().read(), dispatchSha = shadowHash(capsule);
    const originalHeld = shadowHash(originalLease.resource_fence) === shadowHash(fence.record);
    const transfers = originalHeld ? [] : readControls(record.operation_id).record?.attempts ?? [];
    const known = transfers.find(attempt => isHandoffContinuationPlan(attempt.plan)
      && isUnreturnedHandoffContinuationPlan(attempt.plan) === unreturned
      && attempt.plan.dispatch_sha256 === dispatchSha && attempt.plan.continuation.original_receipt_sha256 === (original ? shadowHash(original.receipt) : null)
      && [attempt.resource_fence.record, { ...attempt.resource_fence.record, state: "released", revision: attempt.resource_fence.record.revision + 1 }]
        .some(row => shadowHash(row) === shadowHash(fence.record)));
    const lock = inspectInterruptedReopenLock(artifacts.root, record.operation_id, intention, originalLease,
      { allowRetired: Boolean(known) && !originalHeld });
    if (originalLease.status !== "held" || originalLease.owner.pid !== record.owner?.pid
      || originalLease.owner.pid !== capsule.process_identity.pid
      || shadowHash(originalLease.resource_fence) !== shadowHash(intention.resource_fence.record)
      || shadowHash(originalLease.resource_fence.process_identity) !== shadowHash(capsule.process_identity)
      || !(originalHeld || known) || known && known.plan.continuation.lock_sha256 !== lock.sha256
      || observeLocalProcessOwner(capsule.process_identity) !== "terminated") fail("PROCESS_HANDOFF_CONTINUATION_OWNER_REQUIRED");
    return { original, originalLease, intention, lock, fence, dispatch_sha256: dispatchSha, original_result_count: unreturned ? 0 : 1 };
  }
  function continuationOwner(record, capsule) {
    if (record.intent.binding_ref === handoffPublicationOperation) return handoffContinuationOwner(record, capsule).original;
    const original = record.results[0];
    if (record.intent.binding_ref !== prIncidentCloseOperation || record.phase !== "receipted"
      || original?.receipt.outcome !== "reconciliation_required" || original.receipt.effect_status !== "unknown"
      || capsule?.contract_version !== "process-dispatch-record.v2" || capsule.phase !== "returned"
      || capsule.output_sha256 !== shadowHash(original.output) || capsule.output_sha256 !== original.receipt.output_sha256
      || capsule.local_owner_intentions.length !== 1 || capsule.leases.length !== 1
      || capsule.authority_sha256 !== shadowHash(readAuthority()) || artifacts.localOwnerPending())
      fail("PROCESS_INCIDENT_CONTINUATION_SUBJECT_REQUIRED");
    const [lease] = capsule.leases, [intention] = capsule.local_owner_intentions;
    if (lease.status !== "released" || lease.owner.pid !== record.owner?.pid || lease.owner.pid !== capsule.process_identity.pid
      || shadowHash(lease.owner) !== shadowHash(intention.owner)
      || shadowHash(lease.resource_fence) !== shadowHash(intention.resource_fence.record)
      || shadowHash(lease.resource_fence.process_identity) !== shadowHash(capsule.process_identity)
      || observeLocalProcessOwner(capsule.process_identity) !== "terminated")
      fail("PROCESS_INCIDENT_CONTINUATION_OWNER_REQUIRED");
    return original;
  }
  function readContinuationAudit(record) {
    const before = dispositions.read(record.operation_id), audit = before.record, originalCount = continuationOriginalResultCount(record);
    const original = originalCount ? record.results[0] : null;
    if (!audit) { if (record.results.length !== originalCount) fail("PROCESS_INCIDENT_CONTINUATION_HISTORY_REQUIRED"); return before; }
    signer.verify(audit);
    if (!isContinuationPlan(audit.plan)) fail("PROCESS_INCIDENT_CONTINUATION_HISTORY_REQUIRED");
    assertContinuationDisposition(audit);
    const retainedControls = readControls(record.operation_id).record;
    for (const row of [...audit.results, ...audit.attempts]) {
      signer.verify(row.plan);
      if (row.plan.output_sha256 !== (original ? original.receipt.output_sha256 : null)
        || row.plan.continuation.original_receipt_sha256 !== (original ? shadowHash(original.receipt) : null)
        || isUnreturnedHandoffContinuationPlan(row.plan) !== (originalCount === 0)
        || row.plan.dispatch_sha256 !== shadowHash(readDispatch(record.operation_id, record).record)
        || !valid(row.grant.request, continuationRequestFor(row.plan)) || !validGrant(row.grant.grant)
        || row.grant.request.plan_sha256 !== shadowHash(row.plan) || shadowHash(row.grant.request.plan) !== shadowHash(row.plan)
        || row.grant.grant.request_sha256 !== shadowHash(row.grant.request)
        || row.grant.verification?.outcome !== "verified"
        || row.grant.verification.request_sha256 !== shadowHash(row.grant.request)
        || row.grant.verification.grant_sha256 !== shadowHash(row.grant.grant)
        || row.grant.verification.authority_id !== row.grant.grant.authority_id
        || !retainedControls?.attempts.some(attempt => attempt.action === "disposition"
          && shadowHash(attempt.plan) === shadowHash(row.plan)
          && shadowHash(attempt.grant.request) === shadowHash(row.grant.request)
          && shadowHash(attempt.resource_fence.record) === shadowHash(row.resource_fence)))
        fail("PROCESS_INCIDENT_CONTINUATION_HISTORY_REQUIRED");
    }
    if (audit.results.length < record.results.length - originalCount || audit.results.length > record.results.length - originalCount + 1)
      fail("PROCESS_INCIDENT_CONTINUATION_HISTORY_REQUIRED");
    for (const [index, row] of audit.results.entries()) {
      if (row.receipt.intent_sha256 !== shadowHash(record.intent)
        || row.receipt.authority_id !== record.intent.authority_id
        || index + originalCount < record.results.length && shadowHash(record.results[index + originalCount]) !== shadowHash({ receipt: row.receipt, output: row.output })
        || index + originalCount >= record.results.length && index !== audit.results.length - 1)
        fail("PROCESS_INCIDENT_CONTINUATION_HISTORY_REQUIRED");
    }
    return before;
  }
  function continuationObservation(id) {
    const observed = observation(id);
    const handoff = observed.operation.intent.binding_ref === handoffPublicationOperation;
    const interruptedOwner = handoff ? handoffContinuationOwner(observed.operation, observed.capsule) : null;
    if (!handoff) continuationOwner(observed.operation, observed.capsule);
    let beforeEffect = false, prepared;
    if (handoff) {
      const retained = dispositions.read(id).record;
      if (retained) { signer.verify(retained); assertRecord(retained); }
      const history = (readControls(id).record?.attempts ?? []).map(row => row.plan).filter(isHandoffContinuationPlan);
      const pinned = retained?.plan ?? history[0] ?? null;
      if (pinned && (pinned.dispatch_sha256 !== shadowHash(observed.capsule)
        || history.some(plan => isBeforeEffectPlan(plan) !== isBeforeEffectPlan(pinned))))
        fail("PROCESS_INCIDENT_CONTINUATION_HISTORY_REQUIRED");
      const before = () => {
        if (typeof prepareHandoffBeforeEffect !== "function") fail("PROCESS_CONTINUATION_CAPABILITY_REQUIRED");
        beforeEffect = true;
        return prepareHandoffBeforeEffect(observed.instance, observed.operation, continuationOptions(observed.operation));
      };
      if (isBeforeEffectPlan(pinned)) prepared = before();
      else {
        if (typeof prepareHandoffContinuation !== "function") fail("PROCESS_CONTINUATION_CAPABILITY_REQUIRED");
        try { prepared = prepareHandoffContinuation(observed.instance, observed.operation, continuationOptions(observed.operation)); }
        catch (error) {
          // Profile selection is locked by the first authenticated reservation.
          // A later beforeimage cannot erase an already observed postimage.
          if (pinned || !isUnreturnedHandoffCapsule(observed.operation, observed.capsule)
            || error.code !== "STANDARD_HANDOFF_PUBLICATION_PACKET_CHANGED") throw error;
          prepared = before();
        }
      }
    } else {
      if (typeof preparePrIncidentContinuation !== "function") fail("PROCESS_CONTINUATION_CAPABILITY_REQUIRED");
      prepared = preparePrIncidentContinuation(observed.instance, observed.operation);
    }
    const continuation = handoff ? { ...prepared, lock_sha256: interruptedOwner.lock.sha256 } : prepared;
    return { ...observed, continuation, interruptedOwner,
      assessment: beforeEffect ? "known_before_effect_handoff_publication" : handoff ? "known_partial_handoff_publication" : "known_partial_incident_close",
      inventory_sha256: shadowHash(inventoryMaterial(observed.inventory_record, id, false, continuation)) };
  }
  function continuationSubject(observed) { return { ...subject(observed), continuation: observed.continuation }; }
  function capturedContinuationSubject(plan) {
    // A new adoption grant binds the current fence and owned postimages. Every
    // other original subject field, including unowned inventory, stays exact.
    const { prepared_at_ms, nonce, key_id, authentication, fence_sha256, continuation, ...original } = plan;
    const { state_sha256, ...businessSubject } = continuation;
    return { ...original, continuation: businessSubject };
  }
  function prepareContinuation(record, expectedSha256) {
    const observed = continuationObservation(record.operation_id), before = readContinuationAudit(record);
    if (observed.instance.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
    const previous = before.record;
    if (previous) {
      if (record.intent.binding_ref === handoffPublicationOperation && (previous.output.outcome === "completed" || isBeforeEffectPlan(previous.plan))
        && record.results.some(row => shadowHash(row.receipt) === shadowHash(previous.receipt))) return previous.plan;
      const latest = record.results.at(-1)?.receipt;
      const accepted = latest ? observed.instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(latest)) : false;
      // A captured unjournaled result and a journaled unaccepted result must be
      // adopted/accepted before another business continuation can be prepared.
      if (previous.results.length !== record.results.length - continuationOriginalResultCount(record) + 1 && !accepted) return previous.plan;
      // A capture's original plan predates its held fence and its own writes.
      // Keep that plan in the audit; prepare a current plan for no-replay adoption.
    }
    if (record.results.length >= continuationJournalLimit(record)) fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
    return signer.seal({ contract_version: observed.assessment === "known_before_effect_handoff_publication" ? "process-operation-disposition-plan.v5" : continuationOriginalResultCount(record) === 0 ? "process-operation-disposition-plan.v4" : record.intent.binding_ref === handoffPublicationOperation ? "process-operation-disposition-plan.v3" : "process-operation-disposition-plan.v2", ...continuationSubject(observed),
      prepared_at_ms: now(), nonce: randomUUID() });
  }
  async function applyContinuation(plan, { signal }) {
    const id = plan.operation_id, initialRecord = readOperation(id).record, handoff = isHandoffContinuationPlan(plan);
    const applyBusiness = isBeforeEffectPlan(plan) ? applyHandoffBeforeEffect : handoff ? applyHandoffContinuation : applyPrIncidentContinuation;
    const confirmBusiness = isBeforeEffectPlan(plan) ? confirmHandoffBeforeEffect : handoff ? confirmHandoffContinuation : confirmPrIncidentContinuation;
    const previous = readContinuationAudit(initialRecord), pending = previous.record?.results.length === initialRecord.results.length - continuationOriginalResultCount(initialRecord) + 1;
    if (previous.record && !pending && initialRecord.results.some(row => shadowHash(row.receipt) === shadowHash(previous.record.receipt))
      && (shadowHash(previous.record.plan) === shadowHash(plan) || previous.record.attempts.some(row => shadowHash(row.plan) === shadowHash(plan))))
      return { status: "retained_result", receipt: previous.record.receipt, written: false };
    if (initialRecord.results.length >= (isBeforeEffectPlan(plan) ? 1 : continuationJournalLimit(initialRecord)) || previous.record?.attempts.length >= 32)
      fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
    if (pending && shadowHash(capturedContinuationSubject(previous.record.plan)) !== shadowHash(capturedContinuationSubject(plan)))
      fail("PROCESS_DISPOSITION_ALREADY_RECORDED");
    const planBody = Object.fromEntries(Object.entries(plan).filter(([key]) => !["contract_version", "prepared_at_ms", "nonce", "key_id", "authentication"].includes(key)));
    const fresh = (lease = null, advancing = false) => {
      if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
      const observed = continuationObservation(id), current = continuationSubject(observed);
      if (lease) { artifacts.resourceFence().assert(lease); current.fence_sha256 = lease.previous_sha256; }
      if (advancing) current.continuation = { ...current.continuation, state_sha256: plan.continuation.state_sha256 };
      if (shadowHash(current) !== shadowHash(planBody)) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
      if (shadowHash(readContinuationAudit(observed.operation).record) !== shadowHash(previous.record))
        fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
      return observed;
    };
    let observed = fresh();
    const grant = await currentGrant({ action: "operation_disposition", plan_sha256: shadowHash(plan), plan }, signal);
    observed = fresh();
    const fence = artifacts.resourceFence(), control = readControls(id), currentFence = fence.read();
    const known = [...(observed.interruptedOwner ? [observed.interruptedOwner.originalLease.resource_fence] : []), ...(control.record?.attempts.map(row => row.resource_fence.record) ?? []),
      ...(previous.record ? [previous.record.resource_fence, ...previous.record.acceptance_reservations.map(row => row.resource_fence)] : [])]
      .find(row => shadowHash(row) === shadowHash(currentFence.record));
    const proposed = fence.prepareAcquire({ expectedSha256: plan.fence_sha256 });
    currentConsent(plan, grant, signal);
    const heldControl = reserveControl(control, { action: "disposition", plan, grant, inventory: observed.inventory_record,
      instance_sha256: observed.instance.instance_sha256, journal_sha256: shadowHash(observed.operation),
      receipt_sha256: pending ? shadowHash(previous.record.receipt) : null,
      audit_sha256: previous.record ? shadowHash(previous.record) : null, resource_fence: proposed });
    await onBoundary("disposition_control_reserved", id);
    await verifyGrant(grant, signal); observed = fresh(); currentConsent(plan, grant, signal);
    const lease = fence.acquire({ prepared: proposed, expectedSha256: plan.fence_sha256, ...(known ? { dispositionLease: known } : {}) });
    let release = false, businessEntered = false, businessSettled = false;
    try {
      await onBoundary("disposition_fence_acquired", id);
      const auditGrant = { ...grant, verification: await verifyGrant(grant, signal) };
      observed = fresh(lease);
      let observedControl = heldControl;
      const assertCurrent = () => {
        currentConsent(plan, grant, signal); fence.assert(lease);
        const currentControl = readControls(id).record;
        if (!operationControlHistoryExtends(observedControl, currentControl)
          || readInstance(plan.instance_id).instance_sha256 !== plan.instance_sha256
          || shadowHash(readOperation(id).record) !== plan.journal_sha256
          || shadowHash(readDispatch(id, initialRecord).record) !== plan.dispatch_sha256
          || shadowHash(readAuthority()) !== plan.authority_sha256
          || artifacts.localOwnerPending() && !(handoff && !handoffContinuationOwner(initialRecord, readDispatch(id, initialRecord).record).lock.retired))
          fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
        // Preserve every authenticated attempt already observed. A later proposal
        // is data; it cannot revoke this exact held lease or supply permission.
        observedControl = currentControl;
      };
      if (handoff) {
        const owner = handoffContinuationOwner(initialRecord, readDispatch(id, initialRecord).record);
        retireInterruptedReopenLock({ targetRoot: artifacts.root, operationId: id, intention: owner.intention,
          originalLease: owner.originalLease, fence, dispositionLease: lease, expectedLockSha256: plan.continuation.lock_sha256,
          assertPermit: assertCurrent, write: true });
        await onBoundary("handoff_continuation_owner_retired", id); assertCurrent();
      }
      let result;
      if (pending) {
        assertCurrent();
        // Preserve the captured result bytes. A success may be adopted only
        // after reobserving its actual complete original private postconditions.
        if ((previous.record.output.outcome === "completed" || isBeforeEffectPlan(plan))
          && confirmBusiness?.(observed.instance, observed.operation, previous.record.output, handoff ? continuationOptions(observed.operation) : undefined) !== true)
          fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
        result = { output: previous.record.output, effect_knowledge: previous.record.effect_knowledge };
      } else {
        if (typeof applyBusiness !== "function") fail("PROCESS_INCIDENT_CONTINUATION_CAPABILITY_REQUIRED");
        // Refuse a record that cannot retain either bounded output before the
        // first business callback. Earlier results/control attempts stay intact.
        const probe = { ...(previous.record ?? {}), plan, grant: auditGrant, output: plan.continuation.expected_output,
          receipt: makeReceipt(initialRecord, plan.continuation.expected_output), resource_fence: lease.record,
          results: [...(previous.record?.results ?? []), { plan, grant: auditGrant, output: plan.continuation.expected_output,
            receipt: makeReceipt(initialRecord, plan.continuation.expected_output), effect_knowledge: "known_prefix", resource_fence: lease.record }] };
        if (Buffer.byteLength(JSON.stringify(probe)) > 900000) fail("PROCESS_CONTROL_INTENT_STORAGE_BOUND");
        const capability = Object.freeze({ artifactContinuation: Object.freeze({ operation_id: id,
          plan_sha256: handoff ? plan.continuation.packet_plan_sha256 : plan.continuation.closure_plan_sha256, lease, assertCurrent }) });
        businessEntered = true;
        result = await withStandardDispatchContext(capability, () => applyBusiness(observed.instance, observed.operation,
          plan.continuation, { write: true, expectedContinuationSha256: shadowHash(plan.continuation),
            assertAuthorized: async () => { await verifyGrant(grant, signal); assertCurrent(); },
            assertAuthorizedCurrent: assertCurrent, signal,
            onBoundary: async (point, operationId) => { assertCurrent(); await onBoundary("incident_continuation_" + point, operationId); assertCurrent(); } }));
      }
      businessSettled = true;
      if (handoff) { await onBoundary(isBeforeEffectPlan(plan) ? "handoff_no_effect_confirmed" : "handoff_continuation_projected", id); assertCurrent(); }
      assertStandardOperationOutput(result.output); assertCurrent();
      const receipt = pending ? previous.record.receipt : makeReceipt(initialRecord, result.output);
      const row = { plan, grant: auditGrant, receipt, output: result.output, effect_knowledge: result.effect_knowledge, resource_fence: lease.record };
      const audit = pending ? { ...bodyOf(previous.record), revision: previous.record.revision + 1,
        attempts: [...previous.record.attempts, { plan, grant: auditGrant, resource_fence: lease.record }] }
        : { ...(previous.record ? bodyOf(previous.record) : { contract_version: isBeforeEffectPlan(plan) ? "process-operation-disposition.v5" : isUnreturnedHandoffContinuationPlan(plan) ? "process-operation-disposition.v4" : handoff ? "process-operation-disposition.v3" : "process-operation-disposition.v2", operation_id: id,
          attempts: [], admissions: [], acceptance_reservations: [] }), ...row,
          revision: (previous.record?.revision ?? 0) + 1, results: [...(previous.record?.results ?? []), row] };
      assertContinuationDisposition(signer.seal(audit));
      write(dispositions, audit, previous.content_sha256);
      await onBoundary("disposition_recorded", id);
      // From this point a cold caller adopts this captured output; it never
      // re-executes business writes to repair a journal/acceptance interruption.
      assertCurrent();
      if (shadowHash(appendResult(initialRecord, result.output)) !== shadowHash(receipt)) fail("PROCESS_DISPOSITION_RECEIPT_CHANGED");
      await onBoundary("disposition_receipted", id);
      release = result.effect_knowledge === "known_prefix";
      return { status: "receipted", receipt, written: true };
    } catch (cause) {
      // Retire only this invocation's control after a proved no-effect refusal.
      // Original UNKNOWN/capsule/witness and every captured result stay intact.
      const knownBeforeEffect = !pending || previous.record.effect_knowledge === "known_prefix";
      if (handoff && !businessSettled && knownBeforeEffect
        && (!businessEntered || cause.effect_status === "no_effect")) {
        try {
          fence.assert(lease);
          const current = readInstance(plan.instance_id), operation = readOperation(id).record;
          const control = readControls(id).record;
          const owner = handoffContinuationOwner(operation, readDispatch(id, operation).record);
          const state = (isBeforeEffectPlan(plan) ? prepareHandoffBeforeEffect : prepareHandoffContinuation)(current, operation, continuationOptions(operation));
          if (current.instance_sha256 === plan.instance_sha256 && shadowHash(operation) === plan.journal_sha256
            && operationControlHistoryExtends(heldControl, control) && owner.lock.sha256 === plan.continuation.lock_sha256
            && shadowHash({ ...state, lock_sha256: owner.lock.sha256 }) === shadowHash(plan.continuation)) release = true;
        } catch { /* Unverifiable business ownership stays held for explicit reconciliation. */ }
      }
      throw cause;
    } finally { if (release) fence.release(lease); }
  }
  async function verifyContinuationReceipt(before, record, receipt, signal) {
    const retained = readContinuationAudit(record).record;
    if (shadowHash(retained) !== shadowHash(before.record) || shadowHash(retained.receipt) !== shadowHash(receipt)) return false;
    const lease = acceptance.getStore();
    if (!lease) fail("PROCESS_DISPOSITION_ACCEPTANCE_FENCE_REQUIRED");
    artifacts.resourceFence().assert(lease);
    const instance = readInstance(record.intent.instance_id), capsule = readDispatch(record.operation_id, record).record;
    const handoff = isHandoffContinuationPlan(retained.plan), beforeEffect = isBeforeEffectPlan(retained.plan);
    const confirmBusiness = beforeEffect ? confirmHandoffBeforeEffect : handoff ? confirmHandoffContinuation : confirmPrIncidentContinuation;
    const prepareBusiness = beforeEffect ? prepareHandoffBeforeEffect : handoff ? prepareHandoffContinuation : preparePrIncidentContinuation;
    continuationOwner(record, capsule);
    if (retained.output.outcome === "completed" || beforeEffect) {
      if (confirmBusiness?.(instance, record, retained.output, handoff ? continuationOptions(record) : undefined) !== true) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    } else prepareBusiness(instance, record, handoff ? continuationOptions(record) : undefined);
    const grant = await currentGrant({ action: "operation_disposition_accept", disposition_sha256: shadowHash(retained),
      receipt_sha256: shadowHash(receipt), instance_sha256: instance.instance_sha256, scope_id: instance.scope_id }, signal);
    artifacts.resourceFence().assert(lease); freshGrant(grant.grant, grant.request);
    if (readInstance(instance.instance_id).instance_sha256 !== instance.instance_sha256
      || shadowHash(readOperation(record.operation_id).record) !== shadowHash(record)
      || shadowHash(dispositions.read(record.operation_id).record) !== shadowHash(retained)) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    continuationOwner(record, readDispatch(record.operation_id, record).record);
    if (retained.output.outcome === "completed" || beforeEffect) {
      if (confirmBusiness?.(instance, record, retained.output, handoff ? continuationOptions(record) : undefined) !== true) fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
    } else prepareBusiness(instance, record, handoff ? continuationOptions(record) : undefined);
    if (handoff) currentConsent(retained.plan, grant, signal);
    if (retained.admissions.length >= 32) fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
    write(dispositions, { ...bodyOf(retained), revision: retained.revision + 1,
      admissions: [...retained.admissions, { instance_sha256: instance.instance_sha256, receipt_sha256: shadowHash(receipt), grant }] }, before.content_sha256);
    return true;
  }

  function acceptedControl(id, receipt, instance) {
    const before = dispositions.read(id), audit = before.record;
    if (!audit) return null;
    signer.verify(audit); signer.verify(audit.plan); assertRecord(audit);
    if (shadowHash(audit.receipt) !== shadowHash(receipt)
      || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(receipt))) return null;
    // Known prefix concerns ownership, not an upgrade of the accepted outcome.
    // In particular an accepted UNKNOWN with unknown business ownership stays held.
    if (isContinuationPlan(audit.plan) ? audit.effect_knowledge !== "known_prefix"
      : !["confirmed", "no_effect"].includes(receipt.effect_status)) return null;
    const record = readOperation(id).record;
    if (isContinuationPlan(audit.plan)) readContinuationAudit(record);
    if (audit.plan.operation_id !== id || audit.plan.instance_id !== instance.instance_id
      || audit.plan.scope_id !== instance.scope_id || audit.plan.model_sha256 !== instance.model_sha256
      || audit.plan.physical_root_sha256 !== shadowHash(artifacts.root) || audit.plan.runtime_sha256 !== runtime()
      || receipt.intent_sha256 !== shadowHash(record.intent) || receipt.authority_id !== record.intent.authority_id
      || !record.results.some(row => shadowHash(row.receipt) === shadowHash(receipt))) fail("PROCESS_DISPOSITION_SUBJECT_CHANGED");
    const fence = artifacts.resourceFence().read();
    if (fence.record?.state !== "held" || artifacts.localOwnerPending()) return null;
    const control = readControls(id);
    if (!audit.acceptance_reservations.some(row => shadowHash(row.resource_fence) === shadowHash(fence.record))
      || !control.record?.attempts.some(row => row.action === "acceptance"
        && row.receipt_sha256 === shadowHash(receipt) && shadowHash(row.plan) === shadowHash(audit.plan)
        && shadowHash(row.resource_fence.record) === shadowHash(fence.record))) return null;
    const admitted = audit.admissions.some(row => {
      const captured = row.grant;
      return row.receipt_sha256 === shadowHash(receipt) && valid(captured?.request, requestSchema) && validGrant(captured?.grant)
        && captured.request.action === "operation_disposition_accept" && captured.request.receipt_sha256 === shadowHash(receipt)
        && captured.request.instance_sha256 === row.instance_sha256 && captured.request.scope_id === instance.scope_id
        && captured.grant.request_sha256 === shadowHash(captured.request) && captured.verification?.outcome === "verified"
        && captured.verification.request_sha256 === shadowHash(captured.request)
        && captured.verification.grant_sha256 === shadowHash(captured.grant)
        && captured.verification.authority_id === captured.grant.authority_id;
    });
    if (!admitted) fail("PROCESS_DISPOSITION_ACCEPTANCE_FENCE_REQUIRED");
    if (observeLocalProcessOwner(fence.record.process_identity) !== "terminated") return null;
    return { before, record, control, fence };
  }
  function previewAcceptedControl(instanceId, { expectedSha256 } = {}) {
    // No held fence means there is no accepted owner to retire. This null
    // probe grants nothing; ordinary entry inspection still authenticates
    // history. A candidate keeps its full authentication and fresh fence read.
    if (artifacts.resourceFence().read().record?.state !== "held") return null;
    const instance = readInstance(instanceId), fence = artifacts.resourceFence().read();
    if (instance.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
    if (fence.record?.state !== "held" || observeLocalProcessOwner(fence.record.process_identity) !== "terminated") return null;
    for (const event of [...instance.events].reverse()) {
      if (event.kind !== "operation_result") continue;
      const id = event.receipt.operation_id, found = acceptedControl(id, event.receipt, instance);
      if (found) return { operation_id: id, journal_sha256: shadowHash(found.record), receipt_sha256: shadowHash(event.receipt) };
    }
    return null;
  }
  async function retireAcceptedControl(id, receipt, { signal } = {}) {
    const instance = readInstance(readOperation(id).record.intent.instance_id), initial = acceptedControl(id, receipt, instance);
    if (!initial) return { written: false };
    const retained = inventory.observeSubject(instance.instance_id).inventory;
    const materialSha = shadowHash(inventoryMaterial(retained, id));
    const fresh = (audit, control) => {
      if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
      const current = readInstance(instance.instance_id), latest = acceptedControl(id, receipt, current);
      if (!latest || current.instance_sha256 !== instance.instance_sha256
        || shadowHash(latest.record) !== shadowHash(initial.record)
        || shadowHash(latest.before.record) !== shadowHash(audit)
        || shadowHash(latest.control.record) !== shadowHash(control)
        || latest.fence.content_sha256 !== initial.fence.content_sha256
        || shadowHash(inventoryMaterial(inventory.observeSubject(instance.instance_id).inventory, id)) !== materialSha)
        fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
      return latest;
    };
    const grant = await currentGrant({ action: "operation_disposition_accept", disposition_sha256: shadowHash(initial.before.record),
      receipt_sha256: shadowHash(receipt), instance_sha256: instance.instance_sha256, scope_id: instance.scope_id }, signal);
    fresh(initial.before.record, initial.control.record);
    if (initial.before.record.admissions.length >= 32) fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
    // Reuse the exact abandoned lease. There is no replacement acquisition whose
    // own crash window would require another owner or another recovery store.
    const reserved = reserveControl(initial.control, { action: "acceptance", plan: initial.before.record.plan, grant: null, inventory: retained,
      instance_sha256: instance.instance_sha256, journal_sha256: shadowHash(initial.record), receipt_sha256: shadowHash(receipt),
      audit_sha256: shadowHash(initial.before.record), resource_fence: { record: initial.fence.record, previous_sha256: initial.fence.content_sha256 } });
    await onBoundary("disposition_acceptance_retirement_reserved", id);
    const proof = await verifyGrant(grant, signal);
    fresh(initial.before.record, reserved); freshGrant(grant.grant, grant.request);
    const admitted = write(dispositions, { ...bodyOf(initial.before.record), revision: initial.before.record.revision + 1,
      admissions: [...initial.before.record.admissions, { instance_sha256: instance.instance_sha256,
        receipt_sha256: shadowHash(receipt), grant: { ...grant, verification: proof } }] }, initial.before.content_sha256);
    await onBoundary("disposition_acceptance_retirement_admitted", id);
    await verifyGrant(grant, signal);
    fresh(admitted, reserved); freshGrant(grant.grant, grant.request);
    artifacts.resourceFence().release(initial.fence);
    await onBoundary("disposition_acceptance_retired", id);
    return { written: true, control_retired: true };
  }


  return Object.freeze({
    previewAcceptedControl, retireAcceptedControl,
    observeReservedDispatch(record) {
      signer.verify(record); signer.verify(record.preview);
      const capsule = readDispatch(record.operation_id, record).record;
      if (!capsule || capsule.phase !== "reserved") return null;
      const observed = observeBoundary ? observeBoundary() : { authority: readAuthority(), context: readContext() };
      // The durable transition to running precedes every invocation of the
      // effect callback. A dead producer's untouched reservation therefore
      // proves non-dispatch; an unchanged Git HEAD alone does not.
      if (capsule.contract_version !== "process-dispatch-record.v2" || capsule.revision !== 1
        || record.phase !== "dispatching" || record.results.length !== 0
        || capsule.process_identity.pid !== record.owner?.pid
        || capsule.local_owner_intentions.length !== 0 || capsule.leases.length !== 0
        || capsule.output !== null || capsule.output_sha256 !== null || capsule.context_after_sha256 !== null
        || capsule.authority_sha256 !== shadowHash(observed.authority)
        || capsule.context_before_sha256 !== shadowHash(observed.context)
        || shadowHash(readOperation(record.operation_id).record) !== shadowHash(record)
        || artifacts.localOwnerPending() || artifacts.resourceFence().read().record?.state === "held"
        || observeLocalProcessOwner(capsule.process_identity) !== "terminated")
        fail("PROCESS_RESERVED_DISPATCH_UNCONFIRMED");
      return { dispatch_sha256: shadowHash(capsule), operation_owner_sha256: capsule.operation_owner_sha256,
        process_identity: capsule.process_identity, authority_sha256: capsule.authority_sha256,
        context_sha256: capsule.context_before_sha256 };
    },
    observeInterruptedReopen(record) {
      signer.verify(record); signer.verify(record.preview);
      const owner = reopenOwner(record, readDispatch(record.operation_id, record).record);
      return { dispatch_sha256: owner.dispatch_sha256, lock_sha256: owner.lock.sha256, fence_sha256: owner.fence.content_sha256 };
    },
    async run(record, effect, onDispatchFailure) {
      if (dispatches.read(record.operation_id).record) fail("PROCESS_DISPATCH_ALREADY_DECLARED");
      processIdentity ??= observeLocalProcess(process.pid);
      if (!processIdentity) fail("PROCESS_IDENTITY_UNAVAILABLE");
      const boundary = observeBoundary ? observeBoundary() : { authority: readAuthority(), context: readContext() };
      write(dispatches, { contract_version: "process-dispatch-record.v2", operation_id: record.operation_id, revision: 1, phase: "reserved",
        instance_id: record.intent.instance_id, scope_id: record.intent.scope_id, model_sha256: record.intent.model_sha256,
        intent_sha256: shadowHash(record.intent), preview_sha256: shadowHash(record.preview), authority_sha256: shadowHash(boundary.authority),
        operation_owner_sha256: shadowHash(record.owner),
        runtime_sha256: runtime(), physical_root_sha256: shadowHash(artifacts.root), process_identity: processIdentity,
        context_before_sha256: shadowHash(boundary.context), context_after_sha256: null, local_owner_intentions: [], leases: [], output: null, output_sha256: null }, null);
      await onBoundary("dispatch_reserved", record.operation_id);
      saveDispatch(readDispatch(record.operation_id, record), { phase: "running" });
      const capability = Object.freeze({
        reserveLocalOwner(owner, resource_fence) {
          const before = readDispatch(record.operation_id, record);
          const observed = observeBoundary ? observeBoundary() : { authority: readAuthority(), context: readContext() };
          if (before.record.contract_version !== "process-dispatch-record.v2" || before.record.phase !== "running"
            || owner.pid !== processIdentity.pid || owner.scope_sha256 !== shadowHash({ physical_root: artifacts.root })
            || planBoundOwner(record.intent.binding_ref) && owner.plan_sha256 !== ownerPlanSha(record)
            || shadowHash(readOperation(record.operation_id).record) !== shadowHash(record)
            || shadowHash(observed.authority) !== before.record.authority_sha256
            || before.record.local_owner_intentions.length >= 32
            || before.record.local_owner_intentions.some(row => row.owner.token === owner.token)) fail("PROCESS_DISPATCH_OWNER_CHANGED");
          saveDispatch(before, { local_owner_intentions: [...before.record.local_owner_intentions,
            { owner, lock_path: ".aidn/runtime/standard-workflow/effects.lock", resource_fence, context_sha256: shadowHash(observed.context) }] });
          // Trusted synchronous observation only: no await or JSON callback,
          // cached authority, acquisition or effect is introduced by this hook.
          if (onLocalResource("local_owner_reserved", record.operation_id) !== undefined) fail("PROCESS_DISPATCH_RESOURCE_CALLBACK_INVALID");
        },
        localFenceAcquired(owner, lease) {
          const before = readDispatch(record.operation_id, record);
          const intention = before.record.local_owner_intentions.find(row => shadowHash(row.owner) === shadowHash(owner));
          if (!intention || shadowHash(intention.resource_fence.record) !== shadowHash(lease.record)) fail("PROCESS_DISPATCH_OWNER_CHANGED");
          artifacts.resourceFence().assert(lease);
          if (onLocalResource("local_owner_fence_acquired", record.operation_id) !== undefined) fail("PROCESS_DISPATCH_RESOURCE_CALLBACK_INVALID");
        },
        declareLocalOwner(owner, physical_identity, resource_fence) {
          const before = readDispatch(record.operation_id, record);
          if (before.record.phase !== "running" || owner.pid !== processIdentity.pid || planBoundOwner(record.intent.binding_ref) && owner.plan_sha256 !== ownerPlanSha(record)
            || owner.scope_sha256 !== shadowHash({ physical_root: artifacts.root }) || before.record.leases.some(row => row.owner.token === owner.token))
            fail("PROCESS_DISPATCH_OWNER_CHANGED");
          saveDispatch(before, { leases: [...before.record.leases, { owner, physical_identity, resource_fence, status: "held" }] });
          if (onLocalResource("local_owner_declared", record.operation_id) !== undefined) fail("PROCESS_DISPATCH_RESOURCE_CALLBACK_INVALID");
        },
        releaseLocalOwner(owner) {
          const before = readDispatch(record.operation_id, record), index = before.record.leases.findIndex(row => shadowHash(row.owner) === shadowHash(owner));
          if (index < 0 || before.record.leases[index].status !== "held") fail("PROCESS_DISPATCH_OWNER_CHANGED");
          const leases = structuredClone(before.record.leases); leases[index].status = "released";
          saveDispatch(before, { leases });
        },
      });
      let output, checkedRead = false;
      try {
        output = await withStandardDispatchContext(capability, effect);
        if (onDispatchFailure && record.preview.binding?.effect_class === "read-only") {
          if (shadowHash(readContext()) !== shadowHash(record.preview.snapshot))
            throw Object.assign(new Error("STANDARD_HOST_PRECONDITIONS_CHANGED"), { effect_status: "no_effect" });
          checkedRead = true;
        }
      } catch (cause) {
        if (!onDispatchFailure) throw cause;
        output = onDispatchFailure(cause);
      }
      assertStandardOperationOutput(output);
      if (record.intent.binding_ref === "session_initialize") {
        const closingWriter = retireUncertainSessionWriter();
        if (closingWriter) await closingWriter;
      }
      // A completed read with no observer proceeds straight from the live check
      // to the return record. No await, grant, or other effect intervenes.
      const expected = onBoundary === noBoundary ? expectedReturnContext(record, output) : null;
      const contextAfter = shadowHash(expected ?? readContext());
      if (!checkedRead || !expected) {
        await onBoundary("effect_returned", record.operation_id);
        if (shadowHash(readContext()) !== contextAfter) fail("PROCESS_DISPATCH_CONTEXT_CHANGED");
      }
      saveDispatch(readDispatch(record.operation_id, record), { phase: "returned", output, output_sha256: shadowHash(output), context_after_sha256: contextAfter });
      await onBoundary("dispatch_returned", record.operation_id);
      if (shadowHash(readContext()) !== contextAfter) fail("PROCESS_DISPATCH_CONTEXT_CHANGED");
      return output;
    },
    prepare(id, { expectedSha256, signal } = {}) {
      const operation = readOperation(id).record;
      if (operation.intent.binding_ref === handoffPublicationOperation
        && (operation.results[0]?.receipt.effect_status === "unknown" || isUnreturnedHandoffCapsule(operation, readDispatch(id, operation).record))
        && typeof prepareHandoffContinuation === "function") {
        if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
        let eligible = false;
        try { handoffContinuationOwner(operation, readDispatch(id, operation).record); eligible = true; } catch (error) {
          if (!["PROCESS_HANDOFF_CONTINUATION_OWNER_REQUIRED", "PROCESS_HANDOFF_CONTINUATION_SUBJECT_REQUIRED"].includes(error.code)) throw error;
        }
        if (eligible) return prepareContinuation(operation, expectedSha256);
      }
      if (operation.intent.binding_ref === prIncidentCloseOperation && operation.results[0]?.receipt.effect_status === "unknown"
        && typeof preparePrIncidentContinuation === "function") {
        let eligible = false;
        try { continuationOwner(operation, readDispatch(id, operation).record); eligible = true; } catch (error) {
          if (!["PROCESS_INCIDENT_CONTINUATION_OWNER_REQUIRED", "PROCESS_INCIDENT_CONTINUATION_SUBJECT_REQUIRED"].includes(error.code)) throw error;
        }
        if (eligible) return prepareContinuation(operation, expectedSha256);
      }
      if (operation.intent.binding_ref === correctionReopen && typeof confirmInterruptedReopen === "function"
        && operation.results[0]?.receipt?.outcome === "reconciliation_required"
        && operation.results[0]?.receipt?.effect_status === "unknown") {
        return prepareReopen(operation, expectedSha256, signal);
      }
      const observed = observation(id, null, operation);
      if (observed.instance.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
      return signer.seal({ contract_version: "process-operation-disposition-plan.v1", ...subject(observed), prepared_at_ms: now(), nonce: randomUUID() });
    },
    async apply(plan, { write: explicit = false, expectedPlanSha256, signal } = {}) {
      plan = structuredClone(plan);
      if (!validPlan(plan)) fail("PROCESS_DISPOSITION_PLAN_INVALID");
      signer.verify(plan);
      if (explicit !== true || expectedPlanSha256 !== shadowHash(plan)) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
      if (isContinuationPlan(plan)) return applyContinuation(plan, { signal });
      const previous = dispositions.read(plan.operation_id);
      if (previous.record) {
        signer.verify(previous.record); signer.verify(previous.record.plan);
        const record = readOperation(plan.operation_id).record;
        if (record.results.some(row => shadowHash(row.receipt) === shadowHash(previous.record.receipt))) {
          if (shadowHash(previous.record.plan) !== shadowHash(plan) && !previous.record.attempts.some(row => shadowHash(row.plan) === shadowHash(plan))) fail("PROCESS_DISPOSITION_ALREADY_RECORDED");
          return { status: "retained_result", receipt: previous.record.receipt, written: false };
        }
      }
      const fresh = lease => {
        if (signal?.aborted) fail("PROCESS_DISPOSITION_ABORTED");
        if (!Number.isSafeInteger(plan.prepared_at_ms) || plan.prepared_at_ms < 0) fail("PROCESS_DISPOSITION_PLAN_INVALID");
        const observed = observation(plan.operation_id, plan.reopen?.output ?? null);
        if (lease) { artifacts.resourceFence().assert(lease); observed.fence_sha256 = lease.previous_sha256; }
        if (shadowHash(subject(observed)) !== shadowHash(Object.fromEntries(Object.entries(plan).filter(([key]) => !["contract_version", "prepared_at_ms", "nonce", "key_id", "authentication"].includes(key)))))
          fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
        return observed;
      };
      let observed = fresh();
      if (observed.assessment === "unknown") return { status: "reconciliation_required", effect_status: "unknown", written: false };
      const record = observed.operation, reopening = isReopenPlan(plan);
      const original = reopening ? null : record.results.find(row => row.receipt.output_sha256 === observed.capsule.output_sha256);
      const confirmReopening = async current => {
        const output = await reopenConfirmation(current.operation, current.instance, current.owner, signal);
        if (reopenConfirmationSubject(output) !== reopenConfirmationSubject(plan.reopen.output))
          fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
      };
      if (!(record.phase === "dispatching" || record.phase === "receipted" && (record.results.at(-1).receipt.effect_status === "unknown" || original)))
        fail("PROCESS_DISPOSITION_UNCERTAIN_OPERATION_REQUIRED");
      const grant = await currentGrant({ action: "operation_disposition", plan_sha256: shadowHash(plan), plan }, signal);
      if (reopening) {
        await confirmReopening(fresh());
        observed = fresh();
      }
      const control = readControls(plan.operation_id), fence = artifacts.resourceFence();
      const ownedLease = [...(previous.record ? [previous.record.resource_fence, ...previous.record.attempts.map(row => row.resource_fence)] : []),
        ...(control.record?.attempts.map(row => row.resource_fence.record) ?? []),
        ...(reopening ? [observed.owner.originalLease.resource_fence] : [])]
        .find(row => shadowHash(row) === shadowHash(artifacts.resourceFence().read().record));
      const prepared = fence.prepareAcquire({ expectedSha256: plan.fence_sha256 });
      currentConsent(plan, grant, signal);
      reserveControl(control, { action: "disposition", plan, grant, inventory: observed.inventory_record,
        instance_sha256: observed.instance.instance_sha256, journal_sha256: shadowHash(record),
        receipt_sha256: reopening ? shadowHash(observed.owner.original.receipt) : original ? shadowHash(original.receipt) : null, audit_sha256: previous.record ? shadowHash(previous.record) : null,
        resource_fence: prepared });
      await onBoundary("disposition_control_reserved", record.operation_id);
      // A reservation authenticates ownership, never continuing permission.
      // No expired/cancelled/revoked consent may acquire its proposed lease.
      await verifyGrant(grant, signal);
      if (reopening) fresh();
      currentConsent(plan, grant, signal);
      const lease = fence.acquire({ prepared, expectedSha256: plan.fence_sha256, ...(ownedLease ? { dispositionLease: ownedLease } : {}) });
      try {
      await onBoundary("disposition_fence_acquired", record.operation_id);
      // No retained source verdict survives the awaited critical checkpoint.
      // Verify the same consent again, then reobserve the subject synchronously.
      const auditGrant = { ...grant, verification: await verifyGrant(grant, signal) };
      // All asynchronous authority calls finish before this exact fence CAS.
      // Reobserve the entire subject under the acquired fence before audit or
      // result writes. A second full scan immediately before this synchronous
      // acquisition adds no protected observation; retain no cross-call cache.
      observed = fresh(lease);
      freshGrant(grant.grant, grant.request);
      const output = reopening ? plan.reopen.output : observed.capsule.output;
      const receipt = original?.receipt ?? makeReceipt(observed.operation, output);
      if (previous.record && (shadowHash(previous.record.receipt) !== shadowHash(receipt) || previous.record.attempts.length >= 32)) fail("PROCESS_DISPOSITION_SUBJECT_CHANGED");
      const audit = previous.record
        ? { ...bodyOf(previous.record), revision: previous.record.revision + 1, attempts: [...previous.record.attempts, { plan, grant: auditGrant, resource_fence: lease.record }] }
        : { contract_version: "process-operation-disposition.v1", operation_id: plan.operation_id, revision: 1, plan, grant: auditGrant, receipt, resource_fence: lease.record, attempts: [], admissions: [], acceptance_reservations: [] };
      const recordedAudit = write(dispositions, audit, previous.content_sha256);
      await onBoundary("disposition_recorded", record.operation_id);
      if (reopening) await confirmReopening(fresh(lease));
      await verifyGrant(grant, signal);
      observed = fresh(lease);
      freshGrant(grant.grant, grant.request);
      if (reopening) {
        const { intention, originalLease } = observed.owner;
        retireInterruptedReopenLock({ targetRoot: artifacts.root, operationId: record.operation_id, intention, originalLease, fence,
          dispositionLease: lease, expectedLockSha256: plan.reopen.lock_sha256, write: true,
          assertPermit() {
            currentConsent(plan, grant, signal);
            if (shadowHash(dispositions.read(record.operation_id).record) !== shadowHash(recordedAudit)
              || shadowHash(readOperation(record.operation_id).record) !== shadowHash(observed.operation))
              fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
          } });
        if (onLocalResource("disposition_owner_retired", record.operation_id) !== undefined) fail("PROCESS_DISPATCH_RESOURCE_CALLBACK_INVALID");
        currentConsent(plan, grant, signal);
      }
      if (!original && shadowHash(appendResult(observed.operation, output)) !== shadowHash(receipt)) fail("PROCESS_DISPOSITION_RECEIPT_CHANGED");
      await onBoundary("disposition_receipted", record.operation_id);
      return { status: "receipted", receipt, written: true };
      } finally { artifacts.resourceFence().release(lease); }
    },
    async withReceiptAcceptance(id, action, { signal } = {}) {
      const before = dispositions.read(id);
      if (!before.record) return action();
      signer.verify(before.record); signer.verify(before.record.plan);
      const currentFence = artifacts.resourceFence().read();
      const control = readControls(id);
      const known = [before.record.resource_fence, ...before.record.attempts.map(row => row.resource_fence),
        ...before.record.acceptance_reservations.map(row => row.resource_fence),
        ...(control.record?.attempts.map(row => row.resource_fence.record) ?? [])].find(row => shadowHash(row) === shadowHash(currentFence.record));
      const { instance, inventory: retained } = inventory.observeSubject(before.record.plan.instance_id);
      const prepared = artifacts.resourceFence().prepareAcquire({ expectedSha256: currentFence.content_sha256 });
      reserveControl(control, { action: "acceptance", plan: before.record.plan, grant: null, inventory: retained,
        instance_sha256: instance.instance_sha256, journal_sha256: shadowHash(readOperation(id).record),
        receipt_sha256: shadowHash(before.record.receipt), audit_sha256: shadowHash(before.record), resource_fence: prepared });
      const lease = artifacts.resourceFence().acquire({ prepared, expectedSha256: currentFence.content_sha256, ...(known ? { dispositionLease: known } : {}) });
      try {
        if (before.record.acceptance_reservations.length >= 32) fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
        const reserved = write(dispositions, { ...bodyOf(before.record), revision: before.record.revision + 1,
          acceptance_reservations: [...before.record.acceptance_reservations, { instance_sha256: readInstance(before.record.plan.instance_id).instance_sha256,
            resource_fence: lease.record }] }, before.content_sha256);
        let result;
        if (!isReopenPlan(reserved.plan)) result = await acceptance.run(lease, action);
        else {
          const admission = await admitReopenReceipt(reserved, instance, lease, signal);
          result = await acceptance.run({ lease, admission }, action);
        }
        await onBoundary("disposition_acceptance_committed", id);
        return result;
      } finally { if (!isContinuationPlan(before.record.plan) || before.record.effect_knowledge === "known_prefix") artifacts.resourceFence().release(lease); }
    },
    async verifyReceipt(record, receipt, signal) {
      const before = dispositions.read(record.operation_id);
      if (!before.record) return false;
      signer.verify(before.record); signer.verify(before.record.plan);
      if (shadowHash(before.record.receipt) !== shadowHash(receipt)) return false;
      if (isContinuationPlan(before.record.plan)) return verifyContinuationReceipt(before, record, receipt, signal);
      const instance = readInstance(record.intent.instance_id), capsule = readDispatch(record.operation_id, record).record;
      if (isReopenPlan(before.record.plan)) {
        const authorized = acceptance.getStore();
        if (!authorized?.admission || authorized.admission.instance_sha256 !== instance.instance_sha256
          || authorized.admission.receipt_sha256 !== shadowHash(receipt)
          || !before.record.admissions.some(row => shadowHash(row) === shadowHash(authorized.admission)))
          fail("PROCESS_DISPOSITION_ACCEPTANCE_FENCE_REQUIRED");
        artifacts.resourceFence().assert(authorized.lease);
        checkReopenReceipt(before.record.plan, record, capsule);
        freshGrant(authorized.admission.grant.grant, authorized.admission.grant.request);
        return true;
      }
      if (assessment(instance, record, capsule) === "unknown" || before.record.plan.output_sha256 !== receipt.output_sha256)
        fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
      const grant = await currentGrant({ action: "operation_disposition_accept", disposition_sha256: shadowHash(before.record),
        receipt_sha256: shadowHash(receipt), instance_sha256: instance.instance_sha256, scope_id: instance.scope_id }, signal);
      const lease = acceptance.getStore();
      if (!lease) fail("PROCESS_DISPOSITION_ACCEPTANCE_FENCE_REQUIRED");
      artifacts.resourceFence().assert(lease);
      freshGrant(grant.grant, grant.request);
      if (readInstance(instance.instance_id).instance_sha256 !== instance.instance_sha256
        || shadowHash(readOperation(record.operation_id).record) !== shadowHash(record)
        || shadowHash(readDispatch(record.operation_id, record).record) !== shadowHash(capsule)
        || assessment(instance, record, capsule) === "unknown") fail("PROCESS_DISPOSITION_OBSERVATION_CHANGED");
      if (before.record.admissions.length >= 32) fail("PROCESS_DISPOSITION_ADMISSION_LIMIT");
      write(dispositions, { ...bodyOf(before.record), revision: before.record.revision + 1, admissions: [...before.record.admissions,
        { instance_sha256: instance.instance_sha256, receipt_sha256: shadowHash(receipt), grant }] }, before.content_sha256);
      return true;
    },
  });
}
