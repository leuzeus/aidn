import { readSessionDeliveryPostimages } from './session-delivery-postimages.mjs';
import { createAutomaticSessionBranchIntegration } from './standard-session-branch-integration-automatic.mjs';
import { createOperationProviderRegistry } from "../workflow/operation-provider-registry.mjs";
import { assertRetainedClosureTerminalMaterial } from "../../core/workflow/standard-retained-closure.mjs";
import { assertOperationReliability, assertRetryBudget, assertWaitDeadline } from "../../core/workflow/operation-reliability.mjs";
import { createStandardOperationProvider } from "./standard-operation-provider.mjs";
import { createStandardOwnedEntryContinuation } from "./standard-owned-entry-continuation.mjs";
import { createStandardDriftRoute } from "./standard-drift-route.mjs";
import { assertObjectiveReview } from "../../core/workflow/standard-drift-objective-review.mjs";
import { createStandardSpikeConversion } from "./standard-spike-conversion.mjs";
import { createStandardPrCorrectionCycle } from "./standard-pr-correction-cycle.mjs";
import { createStandardPrCorrectionReview } from "./standard-pr-correction-review.mjs";
import { createStandardPrCorrectionCheckpoint } from "./standard-pr-correction-checkpoint.mjs";
import { createStandardPrMergeExecute } from "./standard-session-pr-merge-execute.mjs";
import { createStandardSessionPrPostMergeFetch } from "./standard-session-pr-post-merge-fetch.mjs";
import { createStandardPostMergeCompletion, postMergeProjectScope } from "./standard-session-pr-post-merge-completion.mjs";
import { createStandardPrIncidentEvidence } from "./standard-pr-incident-evidence.mjs";
import { createStandardPrIncidentTracking } from "./standard-pr-incident-tracking.mjs";
import { prIncidentRecordOperation, prIncidentResolveOperation } from "../../core/workflow/standard-pr-incident-tracking.mjs";

import { createStandardPrIncidentClose } from "./standard-pr-incident-close.mjs";
import { createStandardHandoffOperation } from "./standard-handoff-operation.mjs";
import { createStandardHandoffContinuation, createStandardHandoffBeforeEffectContinuation } from "./standard-handoff-continuation.mjs";
import { createStandardHandoffPreparation } from "./standard-handoff-preparation.mjs";
import { assertHandoffPreparation, assertHandoffGitPlan } from "../../core/workflow/standard-handoff-preparation.mjs";
import { createStandardHandoffResourceOperation } from "./standard-handoff-resource-operation.mjs";
import { handoffResourceOperation, assertHandoffResourceOperationPreparation } from "../../core/workflow/standard-handoff-resource-operation.mjs";
import { handoffPublicationOperation, assertHandoffOperationPreparation, handoffOperationResult } from "../../core/workflow/standard-handoff-operation.mjs";
import { postMergeFastForwardOperation } from "../../core/workflow/standard-pr-post-merge-fast-forward.mjs";
import { createStandardPostMergeFastForward } from "./standard-session-pr-post-merge-fast-forward.mjs";
import { postMergeCompleteOperation } from "../../core/workflow/standard-pr-post-merge-complete.mjs";
import { createStandardPostMergeDecision } from "./standard-session-pr-post-merge-decision.mjs";
import { alignedPostMergeSubject, assertPostMergeRecoveryPlan, postMergeDecisionMaxAgeMs, postMergeDecisionOperation,
  postMergeRecoveryOutput, postMergeRecoveryPlanVersion, postMergeRecoveryResult } from "../../core/workflow/standard-pr-post-merge-decision.mjs";
import { postMergeFetchOperation } from "../../core/workflow/standard-pr-post-merge-fetch.mjs";
import { postMergeCheckoutOperation } from "../../core/workflow/standard-pr-post-merge-checkout.mjs";
import { createStandardSessionPrPostMergeCheckout } from "./standard-session-pr-post-merge-checkout.mjs";
import { mergeExecuteOperation } from "../../core/workflow/standard-pr-merge-execute.mjs";
import { createStandardPrMergeConsent } from "./standard-session-pr-merge-consent.mjs";
import { mergeConsentOperation, mergeConsentOutputVersion } from "../../core/workflow/standard-pr-merge-consent.mjs";
import { createStandardPrReviewResolution } from "./standard-session-pr-review-resolution.mjs";
import { resolutionExceptionOperation } from "../../core/workflow/standard-pr-resolution-exception.mjs";
import { createStandardPrReviewReply } from "./standard-session-pr-review-reply.mjs";
import { createStandardPrReviewEffectsVerification } from "./standard-session-pr-review-effects.mjs";
import { createStandardExternalMergeDisposition } from "./standard-session-pr-external-merge.mjs";
import { createPretriageMergeControl, createPretriageMergeSource } from "./standard-session-pr-pretriage-merge.mjs";
import { externalMergeControlRef, externalMergeEventKey, externalMergeDisposition } from "../../core/workflow/standard-pr-external-merge.mjs";
import { recoveryCycleSelection, assertRecoveryCycleSubject } from "../../core/workflow/standard-drift-recovery-cycle-selection.mjs";
import { cycleEntryChoiceOperation } from "../../core/workflow/standard-cycle-entry-choice.mjs";
import { createStandardCycleEntryChoiceRecord } from "./standard-cycle-entry-choice-record.mjs";
import { cycleEntryChoiceRecordOperation } from "../../core/workflow/standard-cycle-entry-choice-record.mjs";
import { createStandardCycleEntryChoiceCheckpoint } from "./standard-cycle-entry-choice-checkpoint.mjs";
import { cycleEntryChoiceCheckpointOperation } from "../../core/workflow/standard-cycle-entry-choice-checkpoint.mjs";
import { createStandardCycleEntryChoiceActivation } from "./standard-cycle-entry-choice-activation.mjs";
import { cycleEntryChoiceActivationOperation } from "../../core/workflow/standard-cycle-entry-choice-activation.mjs";
import { createStandardCycleEntrySelectedCheckpoint } from "./standard-cycle-entry-selected-checkpoint.mjs";
import { cycleEntrySelectedCheckpointOperation } from "../../core/workflow/standard-cycle-entry-selected-checkpoint.mjs";
import { createStandardCycleEntrySelectedFocus } from "./standard-cycle-entry-selected-focus.mjs";
import { cycleEntrySelectedFocusOperation } from "../../core/workflow/standard-cycle-entry-selected-focus.mjs";
import { createStandardCycleEntryFocusCheckpoint } from "./standard-cycle-entry-focus-checkpoint.mjs";
import { cycleEntryFocusCheckpointOperation } from "../../core/workflow/standard-cycle-entry-focus-checkpoint.mjs";
import { createStandardCycleEntryChoiceContext } from "./standard-cycle-entry-choice-context.mjs";
import { createStandardSessionPrMergeObservation } from "./standard-session-pr-merge-observe.mjs";
import { createStandardSessionPrReviewAuthority } from "./standard-session-pr-review-authority.mjs";
import { createStandardPrTriageSource } from "./standard-pr-triage-source.mjs";
import { createStandardPrCorrectionAuthority } from "./standard-pr-correction-authority.mjs";
import { createStandardPrCorrectionReopen } from "./standard-pr-correction-reopen.mjs";
import { assertStandardPrCorrectionPlan } from "../../core/workflow/standard-operation-contracts.mjs";
import { createStandardSessionPrReviewObservation, createStandardSessionPrReviewContentObservation } from "./standard-session-pr-review-observe.mjs";
import { createStandardSessionPrRedeliveryAuthority } from "./standard-session-pr-redelivery-authority.mjs";
import { createLocalWorkflowBranchIntegration } from "../../adapters/runtime/local-workflow-branch-integration.mjs";
import { createLocalWorkflowGitCheckpoint } from "../../adapters/runtime/local-workflow-git-checkpoint.mjs";
import { createStandardSessionPrSuccessorAuthority } from "./standard-session-pr-successor-authority.mjs";
import { createStandardSessionPrCheckpoint } from "./standard-session-pr-checkpoint.mjs";
import { createStandardSessionPrUpdatePush } from "./standard-session-pr-update-push.mjs";
import { createStandardSessionBranchIntegration } from "./standard-session-branch-integration.mjs";
import { createStandardSessionBranchIntegrationAuthority } from "./standard-session-branch-integration-authority.mjs";
import { readSessionCloseObjectiveCompletion } from './session-close-objective-completion.mjs';
import { createStandardSessionPrRecord } from "./standard-session-pr-record.mjs";
import { createStandardSessionPrRecordAuthority } from "./standard-session-pr-record-authority.mjs";
import { createStandardSessionPrOpen } from "./standard-session-pr-open.mjs";
import { createStandardSessionPush } from "./standard-session-push.mjs";
import { createStandardSessionPrAdmission } from "./standard-session-pr-admission.mjs";
import { readSessionPrRecordHistory } from "./standard-session-pr-record-history.mjs";
import { readRetainedPrOpeningHistory } from './standard-retained-pr-opening-history.mjs';
import { createStandardSessionClosureAuthority } from "./standard-session-closure-authority.mjs";
import { createStandardSessionClosureReview } from "./standard-session-closure-review.mjs";
import { createStandardSessionCloseRecord } from "./standard-session-close-record.mjs";
import { createStandardSessionCloseCheckpoint } from "./standard-session-close-checkpoint.mjs";
import { createStandardSessionPrecloseCheckpoint, collectStandardSessionCheckpointPostimages } from "./standard-session-preclose-checkpoint.mjs";
import { createStandardSessionDeliveryCheckpoint } from "./standard-session-delivery-checkpoint.mjs";
import { sessionClosePaths } from "../../core/workflow/standard-session-close-render.mjs";
import { createStandardSessionCloseHook } from "./standard-session-close-hook.mjs";
import { analyzeStructuredArtifact } from "../../lib/workflow/structured-artifact-parser-lib.mjs";
import { classifyAidnBranch } from "../../lib/workflow/branch-kind-lib.mjs";
import { createStandardBaselinePromotionCheckpoint } from "./standard-baseline-promotion-checkpoint.mjs";
import { baselinePromotionPaths } from "../../core/workflow/standard-baseline-promotion.mjs";
import { createStandardCycleTerminalCheckpoint } from "./standard-cycle-terminal-checkpoint.mjs";
import { createStandardWorkflowGitCheckpoint } from "./standard-workflow-git-checkpoint.mjs";
import { createStandardBaselinePromotionHook } from "./standard-baseline-promotion-hook.mjs";
import { createStandardBaselinePromotionAuthority } from "./standard-baseline-promotion-authority.mjs";
import { createStandardBaselinePromotion, baselinePromotionSourceMaterialSha256 } from "./standard-baseline-promotion.mjs";
import { createStandardBaselinePromotionReview } from "./standard-baseline-promotion-review.mjs";
import { createStandardCycleCloseHook } from "./standard-cycle-close-hook.mjs";
import { createStandardCycleCloseRecord } from "./standard-cycle-close-record.mjs";
import { createStandardCycleClosureReview } from "./standard-cycle-closure-review.mjs";
import { observeStandardCycleAudit } from "../../core/workflow/standard-cycle-audit.mjs";
import { randomUUID } from "node:crypto";
import { AsyncLocalStorage } from "node:async_hooks";
import { createStandardNativeAllocationReconciliation } from "./standard-native-allocation-reconciliation.mjs";
import { createStandardNativeOwnerDisposition } from "./standard-native-owner-disposition.mjs";
import path from "node:path";
import { agentRunPhysicalPath, readAgentRunFile } from "./agent-run-configuration-service.mjs";
import { createStandardWorkflowOperations } from "./standard-workflow-operations.mjs";
import { createStandardWorkflowArtifacts } from "./standard-workflow-artifacts.mjs";
import { createStandardDriftFinalization } from "./standard-drift-finalization.mjs";
import { createStandardDriftRecovery } from "./standard-drift-recovery.mjs";
import { createStandardDriftChangeRequest } from "./standard-drift-change-request.mjs";
import { createStandardDriftRollback } from "./standard-drift-rollback.mjs";
import { createStandardDriftCycle } from "./standard-drift-cycle.mjs";
import { createStandardCyclePlanRecord } from "./standard-cycle-plan-record.mjs";
import { createStandardCanonicalPlanAdoption } from "./standard-canonical-plan-adoption.mjs";
import { createStandardCanonicalCycleResume, createStandardOwnedCanonicalCycleResume } from "./standard-canonical-cycle-resume.mjs";
import { canonicalCycleResumeAdmissionOperations, ownedCanonicalCycleResumeAdmitOperation } from "../../core/workflow/standard-canonical-cycle-resume.mjs";
import { cyclePlanSourceSelection } from "../../core/workflow/standard-cycle-source-selection.mjs";
import { ownedCanonicalResumeEntry } from "../../core/workflow/standard-owned-cycle-resume.mjs";
import { createStandardCycleImplementation } from "./standard-cycle-implementation.mjs";
import { createStandardCycleValidation } from "./standard-cycle-validation.mjs";
import { createStandardCycleTaskAdvance } from "./standard-cycle-task-advance.mjs";
import { createStandardCycleVerification } from "./standard-cycle-verification.mjs";
import { evaluateWorkflow } from "../workflow/workflow-evaluations.mjs";
import { readWorkflowProjectExecutionAuthority } from "./workflow-instance-composition.mjs";
import { createAgenticProcessService } from "./agentic-process-service.mjs";
import { createAgenticProcessStore } from "../../adapters/runtime/agentic-process-store.mjs";
import { createProcessOperationJournalStore } from "../../adapters/runtime/process-operation-journal-store.mjs";
import { createProcessDecisionInboxStore } from "../../adapters/runtime/process-decision-inbox-store.mjs";
import { createProcessControlInboxStore } from "../../adapters/runtime/process-control-inbox-store.mjs";
import { createStandardHumanDecisions } from "./standard-workflow-human-decisions.mjs";
import { createStandardObjectiveDisposition } from "./standard-drift-objective-disposition.mjs";
import { createStandardObjectiveCompletion } from "./standard-drift-objective-completion.mjs";
import { createStandardControlInbox } from "./standard-workflow-control-inbox.mjs";
import { createStandardPrReviewControlSource } from "./standard-session-pr-review-control-source.mjs";
import { createStandardPrReviewReceiver } from "./standard-session-pr-review-receive.mjs";
import { inspectAgenticProcess } from "../../core/workflow/agentic-process.mjs";
import { assertControlRequest } from "../../core/workflow/process-control-inbox.mjs";
import { createAgenticProcess, advanceAgenticProcess } from "../../core/workflow/agentic-process.mjs";
import { processModels, processFrameNode, processFrameModel } from "../../core/workflow/process-call-model.mjs";
import { assertAgenticProcessModel, agenticPolicyPins, processId } from "../../core/workflow/agentic-process-model.mjs";
import { shadowHash, freezeShadow } from "../../core/workflow/shadow-json.mjs";
import { createOperationJournalSigner, operationJournalId, operationOutputRef } from "../../core/workflow/process-operation-journal.mjs";
import { assertStandardOperationInput, assertStandardOperationOutput, assertStandardPrCorrectionCheckpointPlan } from "../../core/workflow/standard-operation-contracts.mjs";
import { assertProcessOperationBinding } from "../../core/workflow/process-operation-contracts.mjs";
import { assertStandardWorkflowModelSource } from "../../core/workflow/standard-workflow-model-catalog.mjs";
import { validateJsonSchema } from "../../core/contracts/json-schema-validator.mjs";
import previewSchema from "../../core/contracts/workflow-definition/standard-operation-preview.v1.schema.json" with { type: "json" };
import { processParameterOptions } from "../../core/workflow/process-data-contracts.mjs";
import { resolveStandardProcessInput, assertStandardResolvedPreview } from "./standard-process-inputs.mjs";
import { createStandardReconciliationInventory } from "./standard-reconciliation-inventory.mjs";
import { createStandardOperationDisposition } from "./standard-operation-disposition.mjs";

const fail = code => { throw Object.assign(new Error(code), { code }); };
const prReviewWaitNodes = new Set(["session_pr_review_wait", "correction_pr_review_wait"]);
const receiptId = (id, index) => "receipt_" + id.slice(3) + (index ? "_" + index : "");
function controlCheckpoint(instance, eventId) {
  let replay = createAgenticProcess({ instanceId: instance.instance_id, model: instance.model, policyPins: instance.policy_pins,
    scopeId: instance.scope_id, facts: instance.initial_facts, ...processParameterOptions(instance) });
  for (const event of instance.events) {
    replay = advanceAgenticProcess(replay, event);
    if (event.event_id === eventId) return replay.instance_sha256;
  }
  fail("PROCESS_CONTROL_EVENT_UNAVAILABLE");
}
// Both mixed-host stepping and ordinary action application use this port.
export function standardWorkflowCallPort(operations, instanceId) {
  function dispatch({ transition, occurrence_id, event_id }, { expectedSha256, write, expectedResultSha256 }) {
    const method = transition === "call_entry" ? "enterCall" : transition === "call_return" ? "returnCall" : null;
    if (!method) fail("STANDARD_HOST_CALL_TRANSITION_INVALID");
    return operations[method]({ instanceId, expectedSha256, occurrenceId: occurrence_id, eventId: event_id, write, expectedResultSha256 });
  }
  return Object.freeze({
    async step(state, frame, write) {
      const transition = { transition: frame.wait_reason, occurrence_id: frame.occurrence_id, event_id: `call_${state.record.revision}` };
      const changed = await dispatch(transition, { expectedSha256: state.record.instance_sha256, write });
      return { kind: "call", status: changed.cursor.status, ...changed,
        transition: { ...transition, result_sha256: changed.record.instance_sha256 } };
    },
    apply(transition, { expectedSha256, write }) {
      if (write !== true || !/^[a-f0-9]{64}$/.test(transition.result_sha256)) fail("STANDARD_HOST_CALL_EXACT_WRITE_REQUIRED");
      return dispatch(transition, { expectedSha256, write, expectedResultSha256: transition.result_sha256 });
    },
  });
}

// Fixed local business adapters plus the common reducer/store. This host owns
// neither model routing nor human decisions. Signing/authorization capabilities
// must come from a trusted outer host, never authored JSON or a model tool.
export function createStandardWorkflowOperationHost({ targetRoot, environment = process.env, model: suppliedModel, modelSource = null, readSigningKey, authorize, humanSource, controlSource, now = Date.now, processAuthority, validationProfile = null, sessionPushPort = null, sessionPullRequestPort = null, sessionReviewPort = null, sessionReviewEventPort = null, reconciliationConfiguration = null, dispositionSource = null, nativeOwnerDispositionSource = null, nativeReconciliationSource = null, nativeAuthorizationSource = null, handoffResourceSource = null, handoffNativeHistory = null }, { validationBoundaryFactory, dispatchCheckpoint, nativeOwnerDispositionBoundary, nativeReconciliationBoundary, handoffPublicationBoundary } = {}) {
  if (processAuthority != null && (processAuthority.profile !== "standard-mixed.v1" || typeof processAuthority.authenticate !== "function"
    || typeof processAuthority.authenticateOperationHost !== "function")) fail("STANDARD_HOST_CONFIGURATION_INVALID");
  const model = freezeShadow(structuredClone(suppliedModel)); assertAgenticProcessModel(model);
  async function readObjectiveAlignment(instance, input, verified) {
    const ownDecision = instance.events.some(event => event.kind === 'operation_intent'
      && ['drift_recovery_decision', 'drift_completion_decision'].includes(event.intent.binding_ref));
    if (!ownDecision && ['retained_completion', 'retained_promotion'].includes(instance.initial_parameters?.entry_point?.kind))
      return processAuthority.readRetainedObjectiveAlignment(instance, input, verified, retainedClosureOptions());
    return objectiveDisposition.read(instance, input, verified);
  }
  const driftFinalization = processAuthority ? createStandardDriftFinalization({ targetRoot, now,
    readEvaluation: (instance, input) => processAuthority.readDriftEvaluation(instance, input, retainedClosureOptions()),
    readObjectiveAlignment,
    readCurrent: id => current(id).record }) : null;
  const driftRoute = processAuthority ? createStandardDriftRoute({ targetRoot,
    authenticate: instance => processAuthority.authenticate(instance),
    readEvaluation: (instance, input) => processAuthority.readDriftEvaluation(instance, input, retainedClosureOptions()),
    readOperation: id => retained(id).record, readCompletion: instance => objectiveCompletion.review(instance),
    readCurrentCompletion: instance => objectiveCompletion.read(instance) }) : null;
  const recovery = processAuthority ? createStandardDriftRecovery({ targetRoot, now,
    readEvaluation: (instance, input) => processAuthority.readDriftEvaluation(instance, input, retainedClosureOptions()),
    observeContext: () => processAuthority.observeDriftContext(), readCurrent: id => current(id).record,
    readPreviousCompletion: instance => objectiveCompletion.renewalSubject(instance) }) : null;
  const changeRequest = processAuthority ? createStandardDriftChangeRequest({ targetRoot, now,
    readRecovery: (instance, input) => recordedRecovery(instance, input),
    observeContext: () => processAuthority.observeDriftContext(), readCurrent: id => current(id).record }) : null;
  const rollback = processAuthority ? createStandardDriftRollback({ targetRoot, now, readSource: readRollbackSource,
    observeContext: () => processAuthority.observeDriftContext(), readCurrent: id => current(id).record }) : null;
  const source = modelSource === null ? null : freezeShadow(structuredClone(assertStandardWorkflowModelSource(modelSource, model)));
  if (model.contract_version !== "agentic-process-model.v2" || typeof authorize !== "function") fail("STANDARD_HOST_CONFIGURATION_INVALID");
  if (controlSource != null && ![["read", "verify"], ["readReview", "verifyReview"]].some(pair => pair.every(key => typeof controlSource[key] === "function")))
    fail("STANDARD_HOST_CONTROL_CONFIGURATION_INVALID");
  const operations = createStandardWorkflowOperations({ targetRoot, now }), artifacts = createStandardWorkflowArtifacts({ targetRoot });
  const canonicalPlanAdoption = processAuthority ? createStandardCanonicalPlanAdoption({ artifacts, scope: operations.observeScope,
    observeContext: () => processAuthority.observeCycleReadinessContext(), admitEntry: input => operations.admitCycleEntry(input),
    readCurrent: id => current(id).record }) : null;
  const spike = processAuthority ? createStandardSpikeConversion({ targetRoot, operations, now, readAcceptedOperation: acceptedForPromotion,
    observeModeWork: (instance, input) => processAuthority.observeModeWork(instance, input), verifyDecision: record => verifyHumanRecord(record),
    readCurrent: id => current(id).record, observeProduct: () => processAuthority.observeProduct() }) : null;
  const cyclePlanRecord = processAuthority ? createStandardCyclePlanRecord({ targetRoot, now,
    readEvaluation: (instance, input, options) => processAuthority.readCyclePlanEvaluation(instance, input, options),
    observeContext: () => processAuthority.observeCyclePlanContext(), readCurrent: id => current(id).record }) : null;
  const cycleImplementation = processAuthority ? createStandardCycleImplementation({ targetRoot, now,
    readEvaluation: (instance, input, options) => processAuthority.readCycleReadinessEvaluation(instance, input, options),
    observeContext: () => processAuthority.observeCycleReadinessContext(), readCurrent: id => current(id).record }) : null;
  const cycleValidation = processAuthority ? createStandardCycleValidation({ targetRoot, now, profileRef: validationProfile,
    readWork: (instance, input, options) => processAuthority.readCycleWorkEvaluation(instance, input, options), readCurrent: id => current(id).record }, { boundaryFactory: validationBoundaryFactory }) : null;
  async function evaluateValidation(instance, input, options = {}) {
    const source = await processAuthority.readCycleValidationExecution(instance, input, options), evidence = await cycleValidation.readResult(source);
    const result = evaluateWorkflow("cycle_validation@1", { source, evidence, validationOperationId: input.validation_operation_id });
    return { output: result.details, source, evidence };
  }
  async function auditSource(instance, input, { assertCurrentOwner } = {}) {
    const bridge = await processAuthority.readCycleVerificationExecution(instance, input, { assertCurrentOwner }), source = bridge.source;
    const evidence = await cycleValidation.readResult(source);
    // Recompute machine coverage against the same signed original subject hash.
    // Its owned VERIFYING metadata transition is authenticated separately above;
    // this historical hash is never presented as the current context authority.
    const original = evaluateWorkflow("cycle_validation@1", { source: { ...source,
      progress_operation_id: bridge.evaluation.record.preview.input.progress_operation_id ?? null,
      context: { cycle_path: bridge.context.cycle_path }, context_sha256: bridge.evaluation.output.observations.context_sha256 },
      evidence, validationOperationId: source.record.operation_id }).details;
    if (shadowHash(original) !== shadowHash(bridge.evaluation.output) || original.facts.cycle_work_complete !== true) fail("STANDARD_AUDIT_MACHINE_EVIDENCE_STALE");
    const validation = { contract_version: "standard-cycle-audit-machine-evidence.v1", validation_operation_id: source.record.operation_id,
      evaluation_operation_id: bridge.evaluation.record.operation_id, work_complete: original.facts.cycle_work_complete,
      checks_passed: original.facts.cycle_checks_passed, product_sha256: evidence.plan.product_sha256, profile_sha256: evidence.plan.profile_sha256,
      proof_class: evidence.plan.proof_class, status: evidence.manifest.status, checks: evidence.checks, evidence_refs: evidence.evidence_refs };
    const material = processAuthority.observeCycleAuditContext(bridge, validation);
    return { bridge, validation, material };
  }
  async function evaluateAuditSelection(instance, input) {
    assertStandardOperationInput("cycle_audit_select", input);
    const verified = await auditSource(instance, input), { bridge, material, validation } = verified;
    return { contract_version: "standard-cycle-audit-selection-output.v1", operation_ref: "cycle_audit_select", outcome: "completed", effect_status: "no_effect",
      facts: { cycle_audit_source_selected: true }, observations: { implementation_operation_id: input.implementation_operation_id,
        verification_operation_id: bridge.verification.record.operation_id, context_sha256: bridge.context_sha256,
        audit_context_sha256: material.context_sha256, validation }, evidence_refs: material.context.evidence_refs };
  }
  async function inspectAudit(instance, input, options) {
    const native = await processAuthority.readCycleAuditActivity(instance, input), current = await auditSource(instance, native.selection.record.preview.input, options);
    const { audit_operation_id: selectionId, input_resolution: resolution, ...baseContext } = native.context;
    if (shadowHash(baseContext) !== current.material.context_sha256 || current.material.context_sha256 !== native.selection.output.observations.audit_context_sha256
      || current.bridge.verification.record.operation_id !== native.selection.output.observations.verification_operation_id) fail("STANDARD_AUDIT_CONTEXT_STALE");
    const output = observeStandardCycleAudit({ report: native.authenticated.report, context: native.context, contextSha256: shadowHash(native.context),
      producer: native.authenticated.producer, evidenceRefs: [...native.evidence_refs, ...current.validation.evidence_refs] });
    return { output, native, current };
  }
  const evaluateAudit = async (instance, input) => (await inspectAudit(instance, input)).output;
  async function readAcceptedAudit(instance, input, options) {
    const record = retained(input.audit_operation_id).record, receipt = record.results.at(-1)?.receipt;
    const latest = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "cycle_audit_evaluate").at(-1);
    if (latest?.intent.operation_id !== record.operation_id || record.intent.binding_ref !== "cycle_audit_evaluate"
      || record.intent.instance_id !== instance.instance_id || record.intent.scope_id !== instance.scope_id || record.phase !== "receipted"
      || receipt?.outcome !== "completed" || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(receipt))) fail("STANDARD_CLOSURE_ACCEPTED_AUDIT_REQUIRED");
    const verified = await inspectAudit(instance, record.preview.input, options);
    if (shadowHash(verified.output) !== shadowHash(record.results.at(-1).output)) fail("STANDARD_CLOSURE_AUDIT_CHANGED");
    return { ...verified, record };
  }
  const closureReview = processAuthority ? createStandardCycleClosureReview({ readAudit: readAcceptedAudit }) : null;
  const retainedClosureOptions = options => ({ ...options, readValidation: source => cycleValidation.readResult(source) });
  const retainedDeliverySource = instance => processAuthority.readRetainedSessionDelivery(instance, retainedClosureOptions());
  const retainedClosureEntry = (instance, parameters, admission) => processAuthority.retainedClosureEntry(instance, parameters, admission, retainedClosureOptions());
  const retainedCompletionEntry = (instance, parameters) => parameters.entry_point.kind === 'retained_promotion'
    ? processAuthority.retainedPromotionEntry(instance, parameters, retainedClosureOptions())
    : processAuthority.retainedCompletionEntry(instance, parameters, retainedClosureOptions());
  const retainedPromotion = instance => processAuthority.readRetainedPromotion(instance, retainedClosureOptions());
  const retainedCompletion = async instance => instance.initial_parameters?.entry_point?.kind === 'retained_promotion'
    ? (await retainedPromotion(instance)).completed : processAuthority.readRetainedCompletion(instance, retainedClosureOptions());
  async function readAcceptedClosureDecision(instance, input, options = {}) {
    if (instance.initial_parameters?.entry_point?.kind === 'retained_closure'
      && !instance.events.some(row => row.kind === 'operation_intent' && row.intent.operation_id === input.decision_operation_id))
      return processAuthority.readRetainedClosureDecision(instance, input, retainedClosureOptions(options));
    const record = retained(input.decision_operation_id).record, result = record.results.at(-1);
    const latest = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "cycle_closure_decision").at(-1);
    if (latest?.intent.operation_id !== record.operation_id || record.intent.binding_ref !== "cycle_closure_decision"
      || record.intent.instance_id !== instance.instance_id || record.intent.scope_id !== instance.scope_id || record.phase !== "receipted"
      || result?.receipt.outcome !== "completed" || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(result.receipt))) fail("STANDARD_CYCLE_CLOSE_ACCEPTED_DECISION_REQUIRED");
    // The accepted, signed inbox proof survives provider disappearance. It is
    // neither a fresh effect grant nor a substitute for current audit evidence.
    const decision = human.captured(record).source, question = human.question(record);
    // The writer rechecks the exact plan's owner during the live evidence read.
    // This capability never comes from (or becomes part of) the review plan.
    const verified = await closureReview.readFresh(instance, record.preview.prepared.plan, options);
    return { question, decision, report: verified.native.authenticated.report };
  }
  const cycleCloseRecord = processAuthority ? createStandardCycleCloseRecord({ targetRoot, now,
    readDecision: readAcceptedClosureDecision, observeContext: () => processAuthority.observeCycleCloseContext(), readCurrent: id => current(id).record }) : null;
  async function prepareCycleCloseRecord(instance) {
    const selected = instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'cycle_closure_decision');
    const id = selected?.intent.operation_id ?? (instance.initial_parameters?.entry_point?.kind === 'retained_closure'
      ? instance.initial_parameters.entry_point.decision_operation_id : null);
    if (!id) fail('STANDARD_CYCLE_CLOSE_ACCEPTED_DECISION_REQUIRED');
    return cycleCloseRecord.prepare(instance, { decision_operation_id: id });
  }
  async function readAcceptedTerminalRecord(instance, input) {
    if (['retained_completion', 'retained_promotion'].includes(instance.initial_parameters?.entry_point?.kind)) {
      const source = await retainedCompletion(instance);
      if (input.closure_operation_id !== source.terminal.record_operation_id) fail('STANDARD_RETAINED_COMPLETION_SOURCE_CHANGED');
      return source.terminal;
    }
    function accepted(id, binding) {
      const record = retained(id).record, result = record.results.at(-1);
      const latest = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === binding).at(-1);
      if (latest?.intent.operation_id !== id || record.intent.binding_ref !== binding || record.intent.instance_id !== instance.instance_id
        || record.intent.scope_id !== instance.scope_id || record.phase !== "receipted" || result?.receipt.outcome !== "completed"
        || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(result.receipt))) fail("STANDARD_CYCLE_CLOSE_RECORDED_SOURCE_REQUIRED");
      return { record, output: result.output };
    }
    const closed = accepted(input.closure_operation_id, "cycle_close_record"), plan = closed.record.preview.prepared.plan;
    if (instance.initial_parameters?.entry_point?.kind === 'retained_closure'
      && !instance.events.some(row => row.kind === 'operation_intent' && row.intent.operation_id === plan.input.decision_operation_id)) {
      const verified = await processAuthority.readRecordedClosureDecision(instance, plan.input, retainedClosureOptions());
      assertRetainedClosureTerminalMaterial(plan, closed.output, verified);
      return { record_operation_id: closed.record.operation_id, plan, output: closed.output, closure_question: verified.question };
    }
    const selected = accepted(plan.input.decision_operation_id, "cycle_closure_decision");
    const question = human.question(selected.record), decision = human.captured(selected.record).source;
    const audit = accepted(selected.record.preview.prepared.plan.audit_operation_id, "cycle_audit_evaluate");
    const physical = await processAuthority.readCycleCloseValidation(instance, audit.record.preview.input), evidence = await cycleValidation.readResult(physical);
    const report = physical.native.authenticated.report, machine = physical.machine;
    if (shadowHash({ question, decision, report }) !== plan.decision_material_sha256 || question.review.audit_output_sha256 !== shadowHash(audit.output)
      || question.review.report_sha256 !== shadowHash(report) || closed.output.effect_status !== "confirmed" || closed.output.facts.cycle_terminal_recorded !== true
      || closed.output.facts.cycle_close_completed !== false || evidence.plan.product_sha256 !== machine.product_sha256 || evidence.plan.profile_sha256 !== machine.profile_sha256
      || evidence.manifest.status !== machine.status || shadowHash(evidence.checks) !== shadowHash(machine.checks)
      || shadowHash(evidence.evidence_refs) !== shadowHash(machine.evidence_refs)) fail("STANDARD_CYCLE_CLOSE_RECORDED_PROVENANCE_CHANGED");
    return { record_operation_id: closed.record.operation_id, plan, output: closed.output, closure_question: question };
  }
  const terminalCheckpoint = processAuthority && processModels(model).some(component => component.nodes.some(node => node.binding_ref === "cycle_terminal_checkpoint"))
    ? createStandardCycleTerminalCheckpoint({ targetRoot, now, readRecorded: readAcceptedTerminalRecord,
      observeContext: () => processAuthority.observeCycleCloseContext(), readCurrent: id => current(id).record }) : null;
  const cycleCloseHook = processAuthority ? createStandardCycleCloseHook({ targetRoot, now,
    readObjectiveCompletion: instance => objectiveCompletion.read(instance),
    readHistoricalCompletion: instance => objectiveCompletion.review(instance),
    readRecorded: readAcceptedTerminalRecord, observeContext: () => processAuthority.observeCycleCloseContext(), readCurrent: id => current(id).record }) : null;
  async function selectCompletedClose(instance) {
    if (instance.initial_parameters?.entry_point?.kind === 'retained_session_delivery') {
      const history = (await retainedDeliverySource(instance)).checkpoint.historical;
      return history.completedClose ?? history.records[1].results[0].output;
    }
    if (['retained_session_closure', 'retained_session_checkpoint'].includes(instance.initial_parameters?.entry_point?.kind)) {
      const source = instance.initial_parameters.entry_point.kind === 'retained_session_checkpoint'
        ? (await processAuthority.readRetainedSessionCheckpoint(instance)).historical : await processAuthority.readRetainedSessionClosure(instance);
      return source.completedClose ?? source.records[1].results[0].output;
    }
    if (['retained_completion', 'retained_promotion'].includes(instance.initial_parameters?.entry_point?.kind)) {
      const source = await retainedCompletion(instance), record = source.closed.record;
      return assertStandardOperationOutput({ contract_version: 'standard-cycle-close-selection-output.v2', operation_ref: 'cycle_close_completed_select',
        outcome: 'completed', effect_status: 'no_effect', facts: {}, evidence_refs: [], observations: { closure_operation_id: record.operation_id,
          receipt_sha256: shadowHash(record.results[0].receipt), output_sha256: shadowHash(source.closed.output), terminal_checkpoint_operation_id: source.checkpoint.record.operation_id } });
    }
    const intent = instance.events.findLast(event => event.kind === "operation_intent" && event.intent.binding_ref === "cycle_close_finalize")?.intent;
    if (!intent) fail("STANDARD_CYCLE_CLOSE_ACCEPTED_COMPLETION_REQUIRED");
    const record = retained(intent.operation_id).record, result = record.results.at(-1), output = assertStandardOperationOutput(result?.output);
    if (record.phase !== "receipted" || shadowHash(record.intent) !== shadowHash(intent)
      || result.receipt.outcome !== "completed" || output.outcome !== "completed" || output.effect_status !== "confirmed"
      || output.operation_ref !== "cycle_close_finalize" || output.facts.cycle_close_completed !== true
      || result.receipt.output_sha256 !== shadowHash(output)
      || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(result.receipt))
      || current(instance.instance_id).record.instance_sha256 !== instance.instance_sha256) fail("STANDARD_CYCLE_CLOSE_ACCEPTED_COMPLETION_REQUIRED");
    const checkpointId = instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'cycle_terminal_checkpoint')?.intent.operation_id;
    const checkpoint = acceptedForPromotion(instance, checkpointId, 'cycle_terminal_checkpoint');
    if (checkpoint.record.preview.input.closure_operation_id !== record.preview.prepared.plan.input.closure_operation_id) fail('STANDARD_CYCLE_CLOSE_ACCEPTED_COMPLETION_REQUIRED');
    return assertStandardOperationOutput({ contract_version: "standard-cycle-close-selection-output.v2", operation_ref: "cycle_close_completed_select",
      outcome: "completed", effect_status: "no_effect", facts: {}, evidence_refs: [],
      observations: { closure_operation_id: intent.operation_id, receipt_sha256: shadowHash(result.receipt), output_sha256: shadowHash(output), terminal_checkpoint_operation_id: checkpointId } });
  }
  function acceptedForPromotion(instance, id, binding, reason = "STANDARD_PROMOTION_ACCEPTED_SOURCE_REQUIRED") {
    const record = retained(id).record, result = record.results.at(-1);
    const latest = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === binding).at(-1);
    if (latest?.intent.operation_id !== id || record.intent.binding_ref !== binding || record.intent.instance_id !== instance.instance_id
      || record.intent.scope_id !== instance.scope_id || record.phase !== "receipted" || result?.receipt.outcome !== "completed"
      || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(result.receipt))) fail(reason);
    return { record, output: result.output };
  }
  async function selectCyclePlan(instance) {
    const kinds = ["cycle_plan_record", "cycle_plan_adopt", ...canonicalCycleResumeAdmissionOperations];
    const latest = instance.events.filter(event => event.kind === "operation_intent" && kinds.includes(event.intent.binding_ref)).at(-1);
    if (!latest) fail("STANDARD_CYCLE_PLAN_RECORD_REQUIRED");
    const selected = acceptedForPromotion(instance, latest.intent.operation_id, latest.intent.binding_ref, "STANDARD_CYCLE_PLAN_RECORD_REQUIRED");
    const emit = (context, proposal, sourceKind, phase, completedTaskIds, evidenceRefs) => {
      if (context.mode !== "COMMITTING") fail("STANDARD_CYCLE_PLAN_EXECUTION_MODE_REQUIRED");
      return cyclePlanSourceSelection({ recordOperationId: selected.record.operation_id, recordSha256: shadowHash(selected),
        proposal, sourceKind, phase, completedTaskIds, context, evidenceRefs });
    };
    if (canonicalCycleResumeAdmissionOperations.includes(latest.intent.binding_ref)) {
      const output = assertStandardOperationOutput(selected.output), source = output.observations,
        admission = latest.intent.binding_ref === ownedCanonicalCycleResumeAdmitOperation ? ownedResumeAdmission : canonicalResumeAdmission;
      const fresh = await admission?.(instance, selected.record.preview.input, selected.record.operation_id)
        ?? fail("STANDARD_CANONICAL_RESUME_AUTHORITY_REQUIRED");
      const observed = await processAuthority.observeCycleVerificationContext();
      if (output.outcome !== "completed" || output.facts.canonical_cycle_resume_available !== true
        || shadowHash(output) !== shadowHash(fresh) || source.context_sha256 !== observed.context_sha256)
        fail("STANDARD_CYCLE_PLAN_RECORD_CHANGED");
      return emit(observed.context, source.proposal, "canonical_progress", source.canonical_phase, source.imported_completed_task_ids, output.evidence_refs);
    }
    const context = (await processAuthority.observeCyclePlanContext()).context;
    if (latest.intent.binding_ref === "cycle_plan_adopt") {
      const output = assertStandardOperationOutput(selected.output);
      const fresh = await canonicalPlanAdoption?.(instance, {}) ?? fail("STANDARD_CANONICAL_PLAN_AUTHORITY_UNAVAILABLE");
      if (fresh.outcome !== "completed" || output.effect_status !== "no_effect" || output.facts.canonical_cycle_plan_available !== true
        || output.observations.source_kind !== "canonical_plan" || output.observations.cycle_path !== context.cycle_path
        || shadowHash(output) !== shadowHash(fresh)) fail("STANDARD_CYCLE_PLAN_RECORD_CHANGED");
      return emit(context, output.observations.proposal, "canonical_plan", "OPEN", [], output.evidence_refs);
    }
    const plan = selected.record.preview.prepared.plan;
    if (selected.output.effect_status !== "confirmed" || selected.output.facts.cycle_plan_recorded !== true || plan.cycle_path !== context.cycle_path
      || plan.changes.some(row => artifacts.read(row.path, { required: true }).sha256 !== row.after_sha256)) fail("STANDARD_CYCLE_PLAN_RECORD_CHANGED");
    const evaluationId = selected.record.preview.input.evaluation_operation_id;
    const evaluationBinding = instance.events.find(row => row.kind === "operation_intent" && row.intent.operation_id === evaluationId)?.intent.binding_ref;
    if (!["cycle_plan_evaluate", "cycle_prework_evaluate"].includes(evaluationBinding)) fail("STANDARD_CYCLE_PLAN_RECORD_REQUIRED");
    const evaluated = acceptedForPromotion(instance, evaluationId, evaluationBinding, "STANDARD_CYCLE_PLAN_RECORD_REQUIRED");
    return emit(context, evaluated.output.observations.proposal, "native_record", "OPEN", [], selected.output.evidence_refs);
  }
  const sessionClosureAuthority = processAuthority ? createStandardSessionClosureAuthority({ targetRoot,
    readAcceptedOperation: acceptedForPromotion, readEvaluation: (instance, input) => processAuthority.readDriftEvaluation(instance, input, retainedClosureOptions()) }) : null;
  const sessionClosureReview = sessionClosureAuthority ? createStandardSessionClosureReview({ readSource: (instance, input) => sessionClosureAuthority.readSource(instance, input) }) : null;
  async function readAcceptedSessionClosureDecision(instance, input) {
    if (instance.initial_parameters?.entry_point?.kind === 'retained_session_closure'
      && input.decision_operation_id === instance.initial_parameters.entry_point.decision_operation_id) {
      const { question, decision } = await processAuthority.readRetainedSessionClosure(instance, { fresh: true });
      return { question, decision };
    }
    const selected = acceptedForPromotion(instance, input.decision_operation_id, "session_closure_decision", "STANDARD_SESSION_CLOSE_DECISION_REQUIRED");
    await sessionClosureReview.assertFresh(instance, selected.record.preview.prepared.plan);
    return { question: human.question(selected.record), decision: human.captured(selected.record).source };
  }
  const sessionCloseRecord = processAuthority ? createStandardSessionCloseRecord({ targetRoot, now,
    readDecision: readAcceptedSessionClosureDecision, readCurrent: id => current(id).record }) : null;
  async function prepareSessionCloseRecord(instance) {
    const selected = instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'session_closure_decision');
    const id = selected?.intent.operation_id ?? (instance.initial_parameters?.entry_point?.kind === 'retained_session_closure' ? instance.initial_parameters.entry_point.decision_operation_id : null);
    if (!id) fail('STANDARD_SESSION_CLOSE_DECISION_REQUIRED');
    return sessionCloseRecord.prepare(instance, { decision_operation_id: id });
  }
  async function readAcceptedSessionCloseRecord(instance, input) {
    const recorded = acceptedForPromotion(instance, input.record_operation_id, "session_close_record", "STANDARD_SESSION_CLOSE_RECORDED_SOURCE_REQUIRED");
    const plan = recorded.record.preview.prepared.plan;
    const historical = instance.initial_parameters?.entry_point?.kind === 'retained_session_closure' && plan.input.decision_operation_id === instance.initial_parameters.entry_point.decision_operation_id
      ? await processAuthority.readRetainedSessionClosure(instance) : null;
    const selected = historical ? { record: historical.record, output: historical.record.results[0].output }
      : acceptedForPromotion(instance, plan.input.decision_operation_id, "session_closure_decision");
    const question = historical?.question ?? human.question(selected.record), decision = historical?.decision ?? human.captured(selected.record).source;
    if (shadowHash({ question, decision }) !== plan.decision_material_sha256 || recorded.output.effect_status !== "confirmed"
      || recorded.output.facts.session_close_report_recorded !== true || recorded.output.facts.session_close_completed !== false
      || selected.output.facts.session_closure_requested !== true || decision.choice !== "close") fail("STANDARD_SESSION_CLOSE_RECORDED_SOURCE_REQUIRED");
    const postimages = recorded.output.observations.postimages;
    if (postimages?.length !== 3 || plan.changes.some(change => !postimages.some(row => row.path === change.path && row.sha256 === change.after_sha256)))
      fail("STANDARD_SESSION_CLOSE_POSTIMAGE_CHANGED");
    for (const row of postimages) if (artifacts.read(row.path, { required: true }).sha256 !== row.sha256 || artifacts.metadataHash(row.path) !== row.metadata_sha256)
      fail("STANDARD_SESSION_CLOSE_POSTIMAGE_CHANGED");
    return { recorded, plan, question, decision, historical };
  }
  async function readSessionCheckpointSource(instance, input) {
    const source = await readAcceptedSessionCloseRecord(instance, input), review = source.question.review;
    const owner = analyzeStructuredArtifact(artifacts.read(review.session_path, { required: true }).content).key_values;
    const currentState = analyzeStructuredArtifact(artifacts.read("CURRENT-STATE.md", { required: true }).content).key_values;
    if (owner.state !== "OPEN" || currentState.active_session !== review.session_id || currentState.active_cycle !== "none"
      || owner.session_closure_status !== "checkpoint_pending") fail("STANDARD_SESSION_CHECKPOINT_OWNER_CHANGED");
    const ownedPaths = artifacts.cycles().filter(row => analyzeStructuredArtifact(row.content).key_values.session_owner === review.session_id).map(row => row.path.slice(0, -10));
    const fixed = [review.session_path, "CURRENT-STATE.md", "RUNTIME-STATE.md", "snapshots/context-snapshot.md", "baseline/current.md", "baseline/history.md", "index.md"];
    const { approved, journals } = collectStandardSessionCheckpointPostimages({ instance, readRetained: retained, fixed, ownedPaths, closing: true });
    const admission = (source.historical?.admission ?? acceptedForPromotion(instance, review.admission_operation_id, "session_close_admit")).output.observations.admission;
    const completionCycle = ["cycle", "intermediate"].includes(classifyAidnBranch(review.branch)) ? admission.mapped_cycle : null;
    if (completionCycle && (!["DONE", "NO_GO", "DROPPED"].includes(completionCycle.state) || completionCycle.session_owner !== review.session_id))
      fail("STANDARD_SESSION_CHECKPOINT_TERMINAL_OWNER_REQUIRED");
    return { record_operation_id: input.record_operation_id, session_id: review.session_id, branch: review.branch, parent_head: review.head,
      completion_cycle_id: completionCycle?.cycle_id ?? null, material_sha256: shadowHash({ plan: source.plan, journals }),
      postimages: [...approved.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([path, sha256]) => ({ path, sha256, metadata_sha256: artifacts.metadataHash(path) })) };
  }
  const sessionCloseCheckpoint = processAuthority ? createStandardSessionCloseCheckpoint({ targetRoot, now, readSource: readSessionCheckpointSource,
    readCurrent: id => current(id).record }) : null;
  // The final closure/promotion CAS happens after its earlier Git checkpoint.
  // Commit only their authenticated latest business postimages before asking
  // R05 to assess the session. Do not suppress its scope/integrity signals.
  async function readSessionPrecloseSource(instance, input) {
    const recordedPromotion = instance.initial_parameters?.entry_point?.kind === 'retained_promotion' ? await retainedPromotion(instance) : null;
    const historical = recordedPromotion?.completed ?? (instance.initial_parameters?.entry_point?.kind === 'retained_completion' ? await retainedCompletion(instance) : null);
    const closed = historical?.closed ?? acceptedForPromotion(instance, input.closure_operation_id, "cycle_close_finalize", "STANDARD_SESSION_PRECLOSE_CLOSURE_REQUIRED");
    if (closed.record.operation_id !== input.closure_operation_id) fail('STANDARD_SESSION_PRECLOSE_CLOSURE_REQUIRED');
    const closePlan = closed.record.preview.prepared.plan, terminal = await readAcceptedTerminalRecord(instance, closePlan.input);
    const sessionId = closePlan.scope.session_id, cycleId = closePlan.scope.cycle_id;
    const selected = artifacts.sessions().filter(row => row.session_id === sessionId);
    if (selected.length !== 1 || closed.output.effect_status !== "confirmed" || closed.output.facts.cycle_close_completed !== true
      || !["DONE", "NO_GO", "DROPPED"].includes(closed.output.observations.target_state)
      || terminal.record_operation_id !== closePlan.input.closure_operation_id) fail("STANDARD_SESSION_PRECLOSE_CLOSURE_REQUIRED");
    const observed = closed.output.observations, eventFile = ".aidn/runtime/perf/workflow-events.ndjson";
    if (observed.event_file !== eventFile) fail("STANDARD_SESSION_PRECLOSE_CLOSURE_EVIDENCE_CHANGED");
    const bytes = readAgentRunFile(agentRunPhysicalPath(path.join(artifacts.root, eventFile)), { json: false, maxBytes: 4194304 }).value;
    const offset = observed.event_offset, end = Number.isSafeInteger(offset) ? bytes.indexOf(10, offset) : -1;
    if (!Number.isSafeInteger(offset) || offset < 0 || end < offset || offset && bytes[offset - 1] !== 10)
      fail("STANDARD_SESSION_PRECLOSE_CLOSURE_EVIDENCE_CHANGED");
    const event = JSON.parse(bytes.subarray(offset, end).toString("utf8"));
    if (shadowHash(event) !== shadowHash(observed.event) || event.event !== "checkpoint_summary"
      || event.run_id !== "process_close_" + closed.record.operation_id.slice(3)) fail("STANDARD_SESSION_PRECLOSE_CLOSURE_EVIDENCE_CHANGED");
    const session = analyzeStructuredArtifact(selected[0].content).key_values;
    const currentState = analyzeStructuredArtifact(artifacts.read("CURRENT-STATE.md", { required: true }).content).key_values;
    if (session.state !== "OPEN" || currentState.active_session !== sessionId || currentState.active_cycle !== "none")
      fail("STANDARD_SESSION_PRECLOSE_OWNER_CHANGED");
    const owned = artifacts.cycles().filter(row => analyzeStructuredArtifact(row.content).key_values.session_owner === sessionId);
    if (owned.length > 48 || owned.some(row => !["DONE", "NO_GO", "DROPPED"].includes(analyzeStructuredArtifact(row.content).key_values.state)))
      fail("STANDARD_SESSION_PRECLOSE_UNRESOLVED_CYCLES");
    const terminalCycle = owned.filter(row => row.cycle_id === cycleId);
    if (terminalCycle.length !== 1 || analyzeStructuredArtifact(terminalCycle[0].content).key_values.state !== observed.target_state)
      fail("STANDARD_SESSION_PRECLOSE_CLOSURE_EVIDENCE_CHANGED");
    const fixed = [selected[0].path, "CURRENT-STATE.md", "RUNTIME-STATE.md", "snapshots/context-snapshot.md", "baseline/current.md", "baseline/history.md", "index.md"];
    const ownedPaths = owned.map(row => row.path.slice(0, -10));
    const { approved, journals } = collectStandardSessionCheckpointPostimages({ instance, readRetained: retained, fixed, ownedPaths });
    if (recordedPromotion) {
      const previous = collectStandardSessionCheckpointPostimages({ instance: recordedPromotion.instance, fixed, ownedPaths,
        readRetained: id => { const record = recordedPromotion.records.find(row => row.operation_id === id); if (!record) fail('STANDARD_RETAINED_PROMOTION_SOURCE_CHANGED'); return { record }; } });
      for (const [name, hash] of previous.approved) if (!approved.has(name)) approved.set(name, hash);
      journals.unshift(...previous.journals);
    }
    if (historical) {
      const previous = collectStandardSessionCheckpointPostimages({ instance: historical.instance, fixed, ownedPaths,
        readRetained: id => { const record = historical.records.find(row => row.operation_id === id); if (!record) fail('STANDARD_RETAINED_COMPLETION_SOURCE_CHANGED'); return { record }; } });
      for (const [name, hash] of previous.approved) if (!approved.has(name)) approved.set(name, hash);
      journals.unshift(...previous.journals);
    }
    const prior = instance.events.filter(row => row.kind === "operation_result" && row.receipt.outcome === "completed")
      .map(row => retained(row.receipt.operation_id).record).filter(row => ["cycle_terminal_checkpoint", "baseline_promotion_checkpoint"].includes(row.intent.binding_ref)).at(-1);
    if (!prior && !historical) fail("STANDARD_SESSION_PRECLOSE_CHECKPOINT_REQUIRED");
    const checkpoint = prior ? acceptedForPromotion(instance, prior.operation_id, prior.intent.binding_ref) : recordedPromotion?.checkpoint ?? historical.checkpoint;
    const git = checkpoint.output.observations.git, head = git?.commit_sha ?? git?.head;
    if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(head ?? "") || checkpoint.output.effect_status !== "confirmed")
      fail("STANDARD_SESSION_PRECLOSE_CHECKPOINT_REQUIRED");
    return { closure_operation_id: input.closure_operation_id, session_id: sessionId, branch: closePlan.scope.branch, parent_head: head,
      completion_cycle_id: cycleId, material_sha256: shadowHash({ closure: closed.output, terminal, checkpoint: checkpoint.output, journals }),
      postimages: [...approved.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([path, sha256]) => ({ path, sha256, metadata_sha256: artifacts.metadataHash(path) })) };
  }
  const sessionPrecloseCheckpoint = processAuthority ? createStandardSessionPrecloseCheckpoint({ targetRoot, now, readSource: readSessionPrecloseSource,
    readCurrent: id => current(id).record }) : null;
  async function readSessionCloseHookSource(instance, input) {
    if (instance.initial_parameters?.entry_point?.kind === 'retained_session_checkpoint') {
      const h = await processAuthority.readRetainedSessionCheckpoint(instance);
      if (input.record_operation_id !== h.proof.record_operation_id || input.checkpoint_operation_id !== h.proof.checkpoint_operation_id)
        fail('STANDARD_RETAINED_SESSION_CHECKPOINT_SOURCE_CHANGED');
      return { ...h.source, objective_completion: readSessionCloseObjectiveCompletion({ artifacts, recorded: h.recorded, finalization: h.finalization }) };
    }

    const recorded = await readAcceptedSessionCloseRecord(instance, input), review = recorded.question.review;
    const checkpoint = acceptedForPromotion(instance, input.checkpoint_operation_id, "session_close_checkpoint", "STANDARD_SESSION_CLOSE_CHECKPOINT_REQUIRED");
    const cp = checkpoint.record.preview.prepared.plan, source = await readSessionCheckpointSource(instance, input);
    const startId = instance.events.filter(row => row.kind === "operation_intent" && row.intent.binding_ref === "session_start_finalize").at(-1)?.intent.operation_id;
    if (cp.input.record_operation_id !== input.record_operation_id || cp.source_sha256 !== shadowHash(source)) fail("STANDARD_SESSION_CLOSE_CHECKPOINT_REQUIRED");
    const origin = instance.initial_parameters?.entry_point;
    const closureStart = origin?.kind === 'retained_closure' && !startId
      ? (await processAuthority.readRecordedClosureDecision(instance, { decision_operation_id: origin.decision_operation_id }, retainedClosureOptions())).started
      : null;
    const start = recorded.historical?.started ?? closureStart ?? (['retained_validation', 'retained_verification'].includes(origin?.kind)
      ? processAuthority.readRetainedValidationSessionStart(instance)
      : acceptedForPromotion(instance, startId, "session_start_finalize", "STANDARD_SESSION_CLOSE_START_REQUIRED"));
    if (start.record.preview.input.session_id !== review.session_id) fail("STANDARD_SESSION_CLOSE_START_REQUIRED");
    const historicalFinal = recorded.historical?.records.find(row => row.operation_id === review.drift_finalization_operation_id);
    const finalization = historicalFinal ? { record: historicalFinal, output: historicalFinal.results[0].output }
      : acceptedForPromotion(instance, review.drift_finalization_operation_id, 'drift_check_finalize');
    const objectiveCompletion = readSessionCloseObjectiveCompletion({ artifacts, recorded, finalization });
    return { record_operation_id: input.record_operation_id, checkpoint_operation_id: input.checkpoint_operation_id,
      session_id: review.session_id, session_path: review.session_path, mode: review.mode, branch: review.branch,
      record_plan_sha256: shadowHash(recorded.plan), record_output_sha256: shadowHash(recorded.recorded.output),
      start_output: start.output, checkpoint_output: checkpoint.output, objective_completion: objectiveCompletion };
  }
  const sessionCloseHook = processAuthority ? createStandardSessionCloseHook({ targetRoot, now, readSource: readSessionCloseHookSource,
    readCurrent: id => current(id).record }) : null;
  async function prepareSessionCloseHook(instance, operationId) {
    const h = instance.initial_parameters?.entry_point?.kind === 'retained_session_checkpoint'
      ? await processAuthority.readRetainedSessionCheckpoint(instance) : null;
    const checkpointId = h?.proof.checkpoint_operation_id ?? instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'session_close_checkpoint')?.intent.operation_id;
    if (!checkpointId) fail('STANDARD_SESSION_CLOSE_CHECKPOINT_REQUIRED');
    const checkpoint = h?.checkpoint ?? acceptedForPromotion(instance, checkpointId, 'session_close_checkpoint');
    return sessionCloseHook.prepare(instance, { record_operation_id: checkpoint.record.preview.prepared.plan.input.record_operation_id,
      checkpoint_operation_id: checkpointId }, operationId);
  }
  async function readSessionDeliverySource(instance, input) {
    const delivery = instance.initial_parameters?.entry_point?.kind === 'retained_session_delivery'
      ? await retainedDeliverySource(instance) : null;
    const closed = delivery?.finalizer ?? acceptedForPromotion(instance, input.finalization_operation_id, "session_close_finalize", "STANDARD_SESSION_DELIVERY_FINALIZATION_REQUIRED");
    const plan = closed.record.preview.prepared.plan, output = closed.output, observed = output.observations;
    if (output.effect_status !== "confirmed" || output.facts.session_close_completed !== true || plan.operation_id !== input.finalization_operation_id
      || observed.run_id !== plan.run_id || observed.event_file !== ".aidn/runtime/perf/workflow-events.ndjson") fail("STANDARD_SESSION_DELIVERY_FINALIZATION_REQUIRED");
    const h = delivery?.checkpoint ?? (instance.initial_parameters?.entry_point?.kind === 'retained_session_checkpoint'
      ? await processAuthority.readRetainedSessionCheckpoint(instance) : null);
    if (h && (h.proof.checkpoint_operation_id !== plan.input.checkpoint_operation_id || h.proof.record_operation_id !== plan.input.record_operation_id))
      fail('STANDARD_SESSION_DELIVERY_CHECKPOINT_REQUIRED');
    const checkpoint = h?.checkpoint ?? acceptedForPromotion(instance, plan.input.checkpoint_operation_id, "session_close_checkpoint");
    if (checkpoint.output.facts.session_close_checkpoint_completed !== true || checkpoint.output.observations.record_operation_id !== plan.input.record_operation_id
      || (checkpoint.output.observations.git?.commit_sha ?? checkpoint.output.observations.git?.head) !== plan.head) fail("STANDARD_SESSION_DELIVERY_CHECKPOINT_REQUIRED");
    const bytes = readAgentRunFile(agentRunPhysicalPath(path.join(artifacts.root, observed.event_file)), { json: false, maxBytes: 4194304 }).value;
    const offset = observed.event_offset, end = Number.isSafeInteger(offset) ? bytes.indexOf(10, offset) : -1;
    if (!Number.isSafeInteger(offset) || offset < 0 || end < offset || offset && bytes[offset - 1] !== 10) fail("STANDARD_SESSION_DELIVERY_EVENT_CHANGED");
    const event = JSON.parse(bytes.subarray(offset, end).toString("utf8"));
    if (shadowHash(event) !== shadowHash(observed.event) || event.event !== "hook_session_close" || event.run_id !== plan.run_id || event.result !== "ok"
      || event.mode !== plan.mode || event.branch !== plan.branch) fail("STANDARD_SESSION_DELIVERY_EVENT_CHANGED");
    const session = analyzeStructuredArtifact(artifacts.read(plan.session_path, { required: true }).content).key_values;
    const currentState = analyzeStructuredArtifact(artifacts.read("CURRENT-STATE.md", { required: true }).content).key_values;
    if (session.state !== "CLOSED" || session.session_closure_status !== "completed" || currentState.active_session !== plan.session_id
      || currentState.active_cycle !== "none" || currentState.session_closure_status !== "completed") fail("STANDARD_SESSION_DELIVERY_OWNER_CHANGED");
    const postimages = delivery?.postimages ?? readSessionDeliveryPostimages({ artifacts, plan, output });
    return { finalization_operation_id: input.finalization_operation_id, session_id: plan.session_id, session_path: plan.session_path,
      branch: plan.branch, parent_head: plan.head, material_sha256: shadowHash({ finalization: output, checkpoint: checkpoint.output, ...(delivery ? { metadata_admission: delivery.proof } : {}) }), postimages };
  }
  const sessionDeliveryCheckpoint = processAuthority ? createStandardSessionDeliveryCheckpoint({ targetRoot, now, readSource: readSessionDeliverySource,
    readCurrent: id => current(id).record }) : null;
  async function prepareSessionDeliveryCheckpoint(instance, operationId) {
    const historical = instance.initial_parameters?.entry_point?.kind === 'retained_session_delivery'
      ? await retainedDeliverySource(instance) : null;
    const finalizationId = historical?.proof.finalization_operation_id ?? instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'session_close_finalize')?.intent.operation_id;
    if (!finalizationId) fail('STANDARD_SESSION_DELIVERY_FINALIZATION_REQUIRED');
    return sessionDeliveryCheckpoint.prepare(instance, { finalization_operation_id: finalizationId }, operationId);
  }
  const ordinaryIntegrationAuthority = processAuthority ? createStandardSessionBranchIntegrationAuthority({ targetRoot,
    readAcceptedOperation: acceptedForPromotion, readDeliverySource: readSessionDeliverySource, readRecordedTerminal: readAcceptedTerminalRecord,
    readRetainedCycle: instance => ['retained_session_closure', 'retained_session_checkpoint', 'retained_session_delivery'].includes(instance.initial_parameters?.entry_point?.kind)
      ? processAuthority.readRetainedSessionCycleHistory(instance, retainedClosureOptions()) : null }) : null;
  const usesRetainedIntegration = instance => instance.initial_parameters?.entry_point?.kind === 'retained_session_integration'
    && !instance.events.some(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'session_branch_integration_decision');
  const retainedSessionIntegrationEntry = (instance, parameters) => processAuthority.retainedSessionIntegrationEntry(instance, parameters, retainedClosureOptions());
  const retainedSessionPrOpenEntry = (instance, parameters) => processAuthority.retainedSessionPrOpenEntry(instance, parameters, retainedClosureOptions());
  const integrationAuthority = ordinaryIntegrationAuthority && { async readSource(instance, input) {
    if (!usesRetainedIntegration(instance)) return ordinaryIntegrationAuthority.readSource(instance, input);
    const source = await processAuthority.readRetainedSessionIntegration(instance, retainedClosureOptions());
    if (input.delivery_operation_id !== source.canonical.delivery_operation_id || input.closure_operation_id !== source.canonical.closure_operation_id)
      fail('STANDARD_RETAINED_SESSION_INTEGRATION_SUBJECT_CHANGED');
    return source.canonical;
  } };
  const manualSessionBranchIntegration = integrationAuthority ? createStandardSessionBranchIntegration({ targetRoot, now,
    readSource: (instance, input) => integrationAuthority.readSource(instance, input), readCurrent: id => current(id).record,
    async readDecision(instance, input) {
      if (usesRetainedIntegration(instance)) {
        const source = await processAuthority.readRetainedSessionIntegration(instance, retainedClosureOptions());
        if (input.decision_operation_id !== source.record.operation_id) fail('STANDARD_RETAINED_SESSION_INTEGRATION_DECISION_REQUIRED');
        return { decision_operation_id: input.decision_operation_id, choice: source.decision.choice, source_sha256: shadowHash(source.decision), plan: source.plan };
      }
      const selected = acceptedForPromotion(instance, input.decision_operation_id, "session_branch_integration_decision", "STANDARD_SESSION_INTEGRATION_DECISION_REQUIRED");
      await verifyHumanRecord(selected.record);
      const capture = human.captured(selected.record), question = human.question(selected.record), output = selected.output;
      if (output.effect_status !== "no_effect" || output.facts.session_branch_integration_requested !== true || output.observations.choice !== "integrate-to-session"
        || output.observations.source_sha256 !== shadowHash(capture.source) || output.observations.question_sha256 !== shadowHash(question)
        || output.observations.review_sha256 !== shadowHash(question.review)) fail("STANDARD_SESSION_INTEGRATION_DECISION_REQUIRED");
      return { decision_operation_id: input.decision_operation_id, choice: capture.source.choice,
        source_sha256: shadowHash(capture.source), plan: selected.record.preview.prepared.plan };
    } }) : null;
  async function readAutomaticIntegrationSource(instance, input) {
    const canonical = await integrationAuthority.readSource(instance, { contract_version: 'standard-session-branch-integration-review-input.v1',
      delivery_operation_id: input.delivery_operation_id, closure_operation_id: input.closure_operation_id });
    const delivery = acceptedForPromotion(instance, input.delivery_operation_id, 'session_delivery_checkpoint');
    const id = delivery.record.preview.prepared.plan.input.finalization_operation_id;
    const retainedDelivery = instance.initial_parameters?.entry_point?.kind === 'retained_session_delivery'
      ? await retainedDeliverySource(instance) : null;
    const closed = retainedDelivery?.finalizer ?? acceptedForPromotion(instance, id, 'session_close_finalize');
    const plan = closed.record.preview.prepared.plan;
    if (closed.record.operation_id !== id || closed.output.effect_status !== 'confirmed' || closed.output.facts.session_close_completed !== true
      || plan.mode !== 'COMMITTING' || plan.session_id !== canonical.session_id || plan.branch !== canonical.source_branch)
      fail('STANDARD_SESSION_INTEGRATION_CLOSURE_AUTHORIZATION_REQUIRED');
    return { canonical, authorization: { kind: 'accepted-session-closure', source_operation_id: id, source_sha256: shadowHash(closed.output),
      material_sha256: shadowHash({ canonical, closure: closed.output, delivery: delivery.output }) } };
  }
  const automaticSessionBranchIntegration = integrationAuthority ? createAutomaticSessionBranchIntegration({ targetRoot, now,
    readSource: readAutomaticIntegrationSource, readCurrent: id => current(id).record }) : null;
  const sessionBranchIntegration = manualSessionBranchIntegration && { ...manualSessionBranchIntegration, async apply(instance, prepared, options) {
    if (prepared.plan?.contract_version === 'standard-session-branch-integrate-plan.v2') return automaticSessionBranchIntegration.apply(instance, prepared, options);
    const value = await manualSessionBranchIntegration.apply(instance, prepared, options), plan = prepared.plan;
    return { ...value, contract_version: 'standard-session-branch-integrate-output.v2', observations: { ...value.observations,
      ...(value.outcome === 'completed' ? { authorization: { kind: 'human-decision', source_operation_id: plan.input.decision_operation_id,
        source_sha256: plan.decision_source_sha256, scope_sha256: shadowHash(plan.review),
        material_sha256: shadowHash({ source_sha256: plan.decision_source_sha256, review: plan.review }) } } : {}) } };
  } };
  async function prepareSessionBranchIntegration(instance, operationId) {
    const selected = instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'session_branch_integration_decision');
    const id = selected?.intent.operation_id ?? (usesRetainedIntegration(instance)
      ? (await processAuthority.readRetainedSessionIntegration(instance, retainedClosureOptions())).record.operation_id : null);
    if (id) return sessionBranchIntegration.prepare(instance, { contract_version: 'standard-session-branch-integrate-input.v1', decision_operation_id: id }, operationId);
    const deliveryId = instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'session_delivery_checkpoint')?.intent.operation_id;
    const selectedCloseId = instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'cycle_close_completed_select')?.intent.operation_id;
    if (!deliveryId || !selectedCloseId) fail('STANDARD_SESSION_INTEGRATION_CLOSURE_AUTHORIZATION_REQUIRED');
    const selectedClose = acceptedForPromotion(instance, selectedCloseId, 'cycle_close_completed_select');
    return automaticSessionBranchIntegration.prepare(instance, { contract_version: 'standard-session-branch-integrate-input.v3',
      delivery_operation_id: deliveryId, closure_operation_id: selectedClose.output.observations.closure_operation_id }, operationId);
  }
  async function readSessionIntegration(instance, input) {
      const selected = acceptedForPromotion(instance, input.integration_operation_id, "session_branch_integrate", "STANDARD_SESSION_PR_INTEGRATION_REQUIRED");
      const plan = selected.record.preview.prepared.plan;
      const canonical = await integrationAuthority.readSource(instance, { contract_version: "standard-session-branch-integration-review-input.v1",
        delivery_operation_id: plan.review.delivery_operation_id, closure_operation_id: plan.review.closure_operation_id });
      const { git, ...prior } = plan.review;
      if (shadowHash(canonical) !== shadowHash(prior)) fail("STANDARD_SESSION_PR_CONTEXT_CHANGED");
      return { integration_operation_id: input.integration_operation_id, plan_sha256: shadowHash(plan), plan, output: selected.output, canonical };
  }
  const sessionPrAdmission = integrationAuthority ? createStandardSessionPrAdmission({ targetRoot, readIntegration: readSessionIntegration }) : null;
  async function readSessionPrAdmission(instance, input) {
    const selected = acceptedForPromotion(instance, input.admission_operation_id, "session_pr_admit", "STANDARD_SESSION_PUSH_ADMISSION_REQUIRED");
    const fresh = await sessionPrAdmission.prepare(instance, selected.record.preview.input);
    if (!fresh.can_apply || fresh.integration_source_sha256 !== selected.record.preview.prepared.integration_source_sha256)
      fail("STANDARD_SESSION_PUSH_ADMISSION_CHANGED");
    return { admission_operation_id: input.admission_operation_id, output: selected.output,
      integration_source_sha256: fresh.integration_source_sha256 };
  }
  const sessionPush = sessionPrAdmission && sessionPushPort ? createStandardSessionPush({ targetRoot, now, pushPort: sessionPushPort,
    readCurrent: id => current(id).record, readAdmission: readSessionPrAdmission }) : null;
  const sessionPrOpen = sessionPush && sessionPullRequestPort ? createStandardSessionPrOpen({ targetRoot, now, pullRequestPort: sessionPullRequestPort,
    readCurrent: id => current(id).record,
    async readPush(instance, input) {
      const selected = acceptedForPromotion(instance, input.push_operation_id, "session_push", "STANDARD_SESSION_PR_OPEN_PUSH_REQUIRED");
      const plan = selected.record.preview.prepared.plan, admission = await readSessionPrAdmission(instance, plan.input);
      if (shadowHash(admission) !== plan.admission_sha256 || selected.output.facts.session_remote_head_confirmed !== true)
        fail("STANDARD_SESSION_PR_OPEN_PUSH_CHANGED");
      const git = await sessionPushPort.inspect(plan.git.branch), result = selected.output.observations.git;
      if (git.head !== git.remote_head || git.head !== plan.git.head || git.local_sha256 !== plan.git.local_sha256
        || shadowHash({ ...git, changed: result.changed, effect_status: result.effect_status }) !== shadowHash(result)) fail("STANDARD_SESSION_PR_OPEN_REMOTE_CHANGED");
      return { push_operation_id: input.push_operation_id, output: selected.output, admission: admission.output,
        admission_source_sha256: shadowHash(admission) };
    } }) : null;
  function readPrHistoryOperations(instance) {
    const retained = instance.initial_parameters?.entry_point?.kind === 'retained_session_pr_open'
      ? processAuthority.readRetainedSessionPrOpen(instance) : null;
    const entry = instance.initial_parameters?.entry_point;
    if (!retained && ['retained_session_closure', 'retained_session_checkpoint', 'retained_session_delivery'].includes(entry?.kind)) {
      const selected = instance.events.find(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'workflow_entry_select');
      const lookup = readSessionPrRecordHistory({ configuration: reconciliationConfiguration, environment, instance,
        selected: acceptedForPromotion(instance, selected?.intent.operation_id, 'workflow_entry_select'),
        readCurrent: (id, binding, code) => acceptedForPromotion(instance, id, binding, code) });
      return (_instance, ...args) => lookup(...args);
    }
    return (_instance, id, binding, code) => {
      if (instance.events.some(row => row.kind === 'operation_intent' && row.intent.operation_id === id))
        return acceptedForPromotion(instance, id, binding, code);
      if (retained) return retained.lookup(id, binding);
      return acceptedForPromotion(instance, id, binding, code);
    };
  }
  const sessionPrRecordAuthority = sessionPrOpen ? createStandardSessionPrRecordAuthority({ targetRoot,
    readAcceptedOperation: acceptedForPromotion, readHistoryOperations: readPrHistoryOperations, pullRequestPort: sessionPullRequestPort }) : null;
  const sessionPrRecord = sessionPrRecordAuthority ? createStandardSessionPrRecord({ targetRoot, now,
    readSource: (instance, input) => sessionPrRecordAuthority.readSource(instance, input), readCurrent: id => current(id).record }) : null;
  async function prepareSessionPrRecord(instance) {
    const selected = instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'session_pr_open');
    const id = selected?.intent.operation_id ?? (instance.initial_parameters?.entry_point?.kind === 'retained_session_pr_open'
      ? processAuthority.readRetainedSessionPrOpen(instance).open.record.operation_id : null);
    if (!id) fail('STANDARD_PR_RECORD_OPEN_REQUIRED');
    return sessionPrRecord.prepare(instance, { contract_version: 'standard-session-pr-record-input.v1', open_operation_id: id });
  }
  const sessionPrSuccessor = sessionPrRecordAuthority ? createStandardSessionPrSuccessorAuthority({ targetRoot,
    readAcceptedOperation: acceptedForPromotion, historyAuthority: sessionPrRecordAuthority }) : null;
  const sessionPrCheckpoint = sessionPrSuccessor ? createStandardSessionPrCheckpoint({ targetRoot, now,
    readSource: (instance, input) => sessionPrSuccessor.readSource(instance, input), readCurrent: id => current(id).record }) : null;
  const sessionPrUpdatePush = sessionPrSuccessor ? createStandardSessionPrUpdatePush({ targetRoot, now,
    readCheckpoint: (instance, input) => sessionPrSuccessor.readCheckpoint(instance, input), readCurrent: id => current(id).record,
    pushPort: sessionPushPort, pullRequestPort: sessionPullRequestPort }) : null;
  let retainedConsentValue = null;
  function retainedConsent(instance) {
    if (instance.initial_parameters?.entry_point?.kind !== 'retained_merge_consent') return null;
    const entrySha = shadowHash(instance.initial_parameters.entry_point);
    if (retainedConsentValue && retainedConsentValue.entrySha !== entrySha) fail('STANDARD_RETAINED_MERGE_CONSENT_SOURCE_CHANGED');
    // Decode the immutable accepted prefix once per public invocation. This
    // caches no permission or provider observation; effect fences reread the
    // original instance, consent journal, capture and current enrollment.
    retainedConsentValue ??= { entrySha, source: processAuthority.readRetainedMergeConsent(instance) };
    return retainedConsentValue.source;
  }
  function readAcceptedPrUpdate(instance, id) {
    const consentSource = retainedConsent(instance);
    if (consentSource) {
      const source = consentSource;
      if (id !== source.proof.update_operation_id) fail('STANDARD_PR_REVIEW_UPDATE_REQUIRED');
      return source.update;
    }
    if (instance.initial_parameters?.entry_point?.kind === 'retained_external_merge_capture') {
      const retained = processAuthority.readRetainedMergeCapture(instance);
      if (id !== retained.update.record.operation_id) fail('STANDARD_PR_REVIEW_UPDATE_REQUIRED');
      return retained.update;
    }
    if (instance.initial_parameters?.entry_point?.kind === 'retained_external_merge') {
      const retained = processAuthority.readRetainedExternalMerge(instance);
      if (id !== retained.update.record.operation_id) fail('STANDARD_PR_REVIEW_UPDATE_REQUIRED');
      return retained.update;
    }
    const intent = instance.events.find(event => event.kind === "operation_intent" && event.intent.operation_id === id)?.intent;
    if (!["session_pr_update_push", "session_pr_redelivery_push"].includes(intent?.binding_ref)) fail("STANDARD_PR_REVIEW_UPDATE_REQUIRED");
    return acceptedForPromotion(instance, id, intent.binding_ref, "STANDARD_PR_REVIEW_UPDATE_REQUIRED");
  }
  const sessionPrRedeliveryAuthority = integrationAuthority ? createStandardSessionPrRedeliveryAuthority({
    readAcceptedOperation: acceptedForPromotion, readAcceptedUpdate: readAcceptedPrUpdate, readIntegration: readSessionIntegration,
    inspectIntegration: plan => createLocalWorkflowBranchIntegration({ targetRoot }).inspectIntegration({
      operation_id: plan.operation_id, plan_sha256: shadowHash(plan), observed: plan.review.git }) }) : null;
  const sessionPrRedeliveryPush = sessionPrRedeliveryAuthority && sessionPushPort && sessionPullRequestPort ? createStandardSessionPrUpdatePush({ targetRoot, now,
    redelivery: true, readCheckpoint: sessionPrRedeliveryAuthority.readSource, readCurrent: id => current(id).record,
    pushPort: sessionPushPort, pullRequestPort: sessionPullRequestPort }) : null;
  const sessionPrReviewAuthority = sessionPrSuccessor && sessionReviewPort ? createStandardSessionPrReviewAuthority({
    readAcceptedOperation: acceptedForPromotion, readAcceptedUpdate: readAcceptedPrUpdate, readRedelivery: sessionPrRedeliveryAuthority?.readSource,
    readCheckpoint: sessionPrSuccessor.readCheckpoint, inspectPush: (branch, options) => sessionPushPort.inspect(branch, options) }) : null;
  const sessionPrReview = sessionPrReviewAuthority ? createStandardSessionPrReviewObservation({ now, reviewPort: sessionReviewPort,
    readCurrent: id => current(id).record, readConfirmedHead: sessionPrReviewAuthority.readConfirmedHead }) : null;
  const reviewContentObserver = reviewPort => createStandardSessionPrReviewContentObservation({ now, reviewPort,
    readCurrent: id => current(id).record, readConfirmedHead: sessionPrReviewAuthority.readConfirmedHead });
  const sessionPrReviewContent = sessionPrReviewAuthority && processModels(model).some(component => component.nodes.some(node => node.binding_ref === "session_pr_review_content_observe"))
    ? reviewContentObserver(sessionReviewPort) : null;
  if (sessionReviewEventPort !== null && (!sessionPrReviewContent
    || ![sessionReviewEventPort.readEvent, sessionReviewEventPort.verifyEvent].every(fn => typeof fn === "function")))
    fail("STANDARD_HOST_REVIEW_EVENT_CONFIGURATION_INVALID");
  const reviewControlSource = sessionReviewEventPort && createStandardPrReviewControlSource({ now, observer: sessionPrReviewContent,
    readEvent: input => sessionReviewEventPort.readEvent(input), verifyEvent: input => sessionReviewEventPort.verifyEvent(input),
    withReviewReads: sessionReviewEventPort.withReviewReads, observerFor: reviewContentObserver,
    async readContext({ request, signal }) {
      if (signal?.aborted) fail("PROCESS_CONTROL_PR_ABORTED");
      const actual = controlRequest({ instanceId: request.instance_id, expectedSha256: request.instance_sha256, occurrenceId: request.occurrence_id });
      const state = current(request.instance_id), frame = state.cursor.occurrences.find(row => row.occurrence_id === request.occurrence_id);
      if (!prReviewWaitNodes.has(frame?.node_id) || shadowHash(actual) !== shadowHash(request)) fail("PROCESS_CONTROL_PR_CONTEXT_CHANGED");
      const latest = state.record.events.filter(row => row.kind === "operation_intent" && row.intent.binding_ref === "session_pr_review_content_observe").at(-1);
      const accepted = acceptedForPromotion(state.record, latest?.intent.operation_id, "session_pr_review_content_observe", "PROCESS_CONTROL_PR_OBSERVATION_REQUIRED");
      const input = accepted.record.preview.input;
      if (accepted.output.facts.session_pr_review_evidence_available !== true
        || accepted.output.observations.update_operation_id !== input.update_operation_id) fail("PROCESS_CONTROL_PR_OBSERVATION_REQUIRED");
      const update = readAcceptedPrUpdate(state.record, input.update_operation_id);
      const latestUpdate = state.record.events.findLast(row => row.kind === "operation_intent"
        && ["session_pr_update_push", "session_pr_redelivery_push"].includes(row.intent.binding_ref));
      const p = update.output.observations.pull_request, notBefore = update.record.preview.prepared.plan.prepared_at_ms;
      const { evidence } = accepted.output.observations, observed = evidence.pull_request;
      if (latestUpdate?.intent.operation_id !== input.update_operation_id || update.output.facts.session_pr_head_confirmed !== true
        || !Number.isSafeInteger(notBefore) || p.state !== "OPEN" || p.draft || p.head_oid !== request.head || p.head_branch !== request.branch
        || evidence.repository.node_id !== p.repository_id || observed.node_id !== p.node_id || observed.number !== p.number
        || observed.head_oid !== p.head_oid || observed.base_oid !== p.base_oid || observed.head_ref !== p.head_branch
        || observed.base_ref !== p.base_branch) fail("PROCESS_CONTROL_PR_OBSERVATION_REQUIRED");
      const reviewSubject = { repository_id: p.repository_id, pull_request_id: p.node_id, pull_request_number: p.number,
        head_oid: p.head_oid, base_oid: p.base_oid, head_ref: p.head_branch, base_ref: p.base_branch, not_before_ms: notBefore };
      return { instance: state.record, request_sha256: shadowHash(actual), input, reviewSubject };
    } });
  const { readPretriageDelivery, readPretriageEvent, readPretriage } = createPretriageMergeSource({
    readAcceptedUpdate: readAcceptedPrUpdate, readControl: id => controls.read(id),
    readRetainedDelivery: instance => processAuthority.readRetainedExternalMerge(instance).update,
    readRetainedCapture: instance => processAuthority.readRetainedMergeCapture(instance),
  });
  const pretriageMerge = sessionReviewPort?.observePrMerge ? createPretriageMergeControl({ now, reviewPort: sessionReviewPort,
    readContext(request) {
      const { request: actual, state, frame } = observeControlRequest({ instanceId: request.instance_id,
        expectedSha256: request.instance_sha256, occurrenceId: request.occurrence_id });
      if (!prReviewWaitNodes.has(frame.node_id) || !actual.event_keys.includes(externalMergeEventKey)
        || shadowHash(actual) !== shadowHash(request)) fail("PROCESS_CONTROL_PR_CONTEXT_CHANGED");
      if (artifacts.ownerPending()) fail("STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
      const subject = readPretriageDelivery(state, frame);
      if (subject.pullRequest.head_oid !== request.head || subject.pullRequest.head_branch !== request.branch)
        fail("STANDARD_PR_EXTERNAL_MERGE_DELIVERY_REQUIRED");
      return subject;
    } }) : null;
  const activeControlSource = controlSource || reviewControlSource || pretriageMerge
    ? { ...controlSource, ...reviewControlSource, ...pretriageMerge } : null;

  function pretriageRoute(state, occurrenceId) {
    const frame = state.cursor.occurrences.find(row => row.occurrence_id === occurrenceId);
    const { event, capture } = readPretriageEvent(state.record, frame?.parent_id, state.cursor);
    const external = event.delivery.event_key === externalMergeEventKey;
    if (capture.contract_version !== (external ? "process-control-inbox.v3" : "process-control-inbox.v2"))
      fail("STANDARD_HOST_CONTROL_HISTORY_NOT_AUTHENTICATED");
    return { can_apply: true, external, delivery_sha256: shadowHash(event.delivery) };
  }
  function verifyPrReviewEvent(capture, options) {
    const instance = current(reconciliationConfiguration?.instance_id ?? capture.request.instance_id).record;
    if (retainedConsent(instance) && capture.request.instance_id !== instance.instance_id)
      return retainedConsent(instance).verifyReviewEvent(capture, options);
    return reviewControlSource?.verifyCapturedEvent(capture, options) ?? fail("STANDARD_PR_RECEIVE_AUTHORITY_REQUIRED");
  }
  function readDeliveredPrReview(instance, input) {
      assertStandardOperationInput("session_pr_review_receive", input);
      const frames = inspectAgenticProcess(instance).occurrences;
      const candidates = instance.events.filter(row => row.kind === "control")
        .map(event => ({ event, frame: frames.find(row => row.occurrence_id === event.occurrence_id), capture: controls.read(event.delivery.delivery_id) }))
        .filter(row => prReviewWaitNodes.has(row.frame?.node_id) && row.capture.contract_version === "process-control-inbox.v2"
          && row.capture.payload.observation.observations.update_operation_id === input.update_operation_id);
      if (candidates.length !== 1 || candidates[0].frame.status !== "COMPLETED") fail("STANDARD_PR_RECEIVE_EVENT_REQUIRED");
      const { event, capture } = candidates[0];
      if (capture.contract_version !== "process-control-inbox.v2" || capture.phase !== "delivered"
        || shadowHash(capture.delivery) !== shadowHash(event.delivery) || capture.request.occurrence_id !== event.occurrence_id
        || capture.request.scope_id !== instance.scope_id || capture.request.model_sha256 !== instance.model_sha256
        || capture.request.instance_id !== instance.instance_id || capture.delivered_instance_sha256 !== controlCheckpoint(instance, event.event_id))
        fail("STANDARD_PR_RECEIVE_EVENT_REQUIRED");
      readAcceptedPrUpdate(instance, capture.payload.observation.observations.update_operation_id);
      return capture;
  }
  const sessionPrReviewReceiver = sessionPrReviewContent && createStandardPrReviewReceiver({ observer: sessionPrReviewContent,
    verifyEvent: verifyPrReviewEvent, readDelivered: readDeliveredPrReview });
  function acceptedReviewEffects(instance, triageId, binding, observation) {
    const receipts = new Map(instance.events.filter(event => event.kind === "operation_result" && event.receipt.outcome === "completed")
      .map(event => [event.receipt.operation_id, event.receipt]));
    return instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === binding
      && receipts.has(event.intent.operation_id)).flatMap(({ intent }) => {
      const record = retained(intent.operation_id).record, last = record.results.at(-1);
      if (record.phase !== "receipted" || shadowHash(record.intent) !== shadowHash(intent)
        || shadowHash(last.receipt) !== shadowHash(receipts.get(intent.operation_id))) fail("STANDARD_PR_REVIEW_EFFECT_HISTORY_CHANGED");
      if (record.preview.input.triage_operation_id !== triageId) return [];
      return [assertStandardOperationOutput(last.output).observations[observation]];
    });
  }
  const acceptedReviewPorts = { now, readPretriage, reviewPort: sessionReviewPort,
    readAccepted: (instance,id,binding,code) => retainedConsent(instance) && !instance.events.some(row => row.kind === 'operation_intent' && row.intent.operation_id === id)
      ? retainedConsent(instance).lookup(id,binding) : acceptedForPromotion(instance,id,binding,code),
    readRetainedReview: (instance,input) => {
      const source = retainedConsent(instance);
      if (!source) return null;
      if (input.triage_operation_id !== source.proof.triage_operation_id) fail('STANDARD_RETAINED_MERGE_CONSENT_REVIEW_CHANGED');
      return source.rawReview;
    },
    readRetainedLatest: (instance,binding) => {
      const source = retainedConsent(instance);
      if (!source) return null;
      const id = source.owner.instance.events.findLast(row => row.kind === 'operation_intent' && row.intent.binding_ref === binding)?.intent.operation_id;
      return id ? source.lookup(id,binding) : null;
    },
    readAcceptedUpdate: readAcceptedPrUpdate, readCurrent: id => current(id).record,
    readDelivered: readDeliveredPrReview, verifyEvent: verifyPrReviewEvent,
    readAcceptedReplies: (instance, triageId) => acceptedReviewEffects(instance, triageId, "session_pr_review_reply_publish", "reply") };
  const sessionPrMerge = createStandardSessionPrMergeObservation(acceptedReviewPorts);
  const sessionPrPremerge = createStandardSessionPrMergeObservation(acceptedReviewPorts, { preflight: true });
  const externalDisposition = createStandardExternalMergeDisposition({ ...acceptedReviewPorts, pretriageMerge, observeMerge: sessionPrPremerge });
  const assertExternalDispositionFresh = (instance, record, signal) => externalDisposition.assertFresh(instance, record, signal);
  const checksMayObserveMerge = input => input.contract_version === "standard-pr-checks-accept-input.v2";
  const mergeObservationInput = input => ({ contract_version: "standard-session-pr-merge-observe-input.v2",
    triage_operation_id: input.triage_operation_id });
  const sessionPrEffects = createStandardPrReviewEffectsVerification(acceptedReviewPorts);
  const sessionPrReply = createStandardPrReviewReply(acceptedReviewPorts);
  const sessionPrResolution = createStandardPrReviewResolution({ ...acceptedReviewPorts,
    readAcceptedResolutions: (instance, triageId) => acceptedReviewEffects(instance, triageId, "session_pr_review_thread_resolve", "resolution") });
  const assertResolutionExceptionFresh = (instance, record, signal) => sessionPrResolution.assertExceptionFresh(
    instance, record.preview.input, record.preview.prepared, signal);
  // A receipted v2 merge choice survives ingress-envelope expiry. Authentication,
  // its captured digest and current enrollment remain mandatory at each use.
  const verifyMergeDecision = (record, signal) => reconciliationConfiguration && record.intent.instance_id !== reconciliationConfiguration.instance_id
    ? (retainedConsent(current(reconciliationConfiguration.instance_id).record)?.verifyRecordedDecision(record, signal) ?? fail('STANDARD_RETAINED_MERGE_CONSENT_SOURCE_CHANGED'))
    : human.verifyCaptured(record, signal, {
    acknowledged: true, historical: record.intent.binding_ref === mergeConsentOperation
      && record.preview.binding.output_contract === mergeConsentOutputVersion,
  });
  const sessionPrConsent = createStandardPrMergeConsent({ ...acceptedReviewPorts, resolution: sessionPrResolution,
    verifyFreshDecision: verifyMergeDecision });
  const assertMergeConsentFresh = (instance, record, signal) => sessionPrConsent.assertFresh(
    instance, record.preview.input, record.preview.prepared, signal);
  const sessionPrMergeEffect = createStandardPrMergeExecute({ ...acceptedReviewPorts, readRetainedConsent: retainedConsent, assertConsentFresh: assertMergeConsentFresh,
    observeMergeQualification: sessionPrConsent.observeForMerge,
    verifyFreshDecision: verifyMergeDecision });
  const retainedPostMerge = instance => ['retained_post_merge','retained_post_merge_decision'].includes(instance.initial_parameters?.entry_point?.kind)
    ? processAuthority.readRetainedPostMerge(instance) : null;
  const retainedOpening = instance => {
    if (instance.initial_parameters?.entry_point?.kind !== 'retained_session_pr_open') return null;
    const selected = instance.events.find(row => row.kind === 'operation_intent' && row.intent.binding_ref === 'workflow_entry_select');
    return readRetainedPrOpeningHistory({ configuration: reconciliationConfiguration, environment, instance,
      selected: acceptedForPromotion(instance, selected?.intent.operation_id, 'workflow_entry_select'), readCurrent: acceptedForPromotion });
  };
  const postMergePorts = { ...acceptedReviewPorts,
    reviewPort: processAuthority?.postMergeReviewPort?.(sessionReviewPort) ?? sessionReviewPort,
    readRetainedOpening: instance => retainedConsent(instance)?.opening ?? retainedPostMerge(instance)?.opening ?? retainedOpening(instance)?.opening ?? null,
    readRetainedFetch: (instance, input) => retainedPostMerge(instance)?.alignmentSource(input) ?? null,
    assertRetainedOrder: (instance, ids) => retainedConsent(instance)?.assertOrder(instance, ids) ?? retainedPostMerge(instance)?.assertOrder(instance, ids)
      ?? retainedOpening(instance)?.assertOrder(instance, ids) ?? false };
  const postMerge = createStandardSessionPrPostMergeFetch(postMergePorts);
  const postMergeCheckout = createStandardSessionPrPostMergeCheckout({ ...postMergePorts, postMerge });
  const postMergeScope = () => postMergeProjectScope(targetRoot);
  const postMergeDecision = createStandardPostMergeDecision({ ...postMergePorts, artifacts, postMerge, scopeSha: postMergeScope, now });
  const assertPostMergeDecisionFresh = (instance, record, signal) => postMergeDecision.assertFresh(
    instance, record.preview.input, record.preview.prepared, signal);
  const postMergeCompletion = createStandardPostMergeCompletion({ ...postMergePorts, artifacts,
    readAlignmentSource: postMerge.alignmentSource, scopeSha: postMergeScope });
  const prIncidentEvidence = createStandardPrIncidentEvidence({ ...acceptedReviewPorts, artifacts,
    readAlignmentSource: postMerge.alignmentSource, scopeSha: postMergeScope, readHumanSource: record => human.captured(record).source });
  const prIncidentClose = createStandardPrIncidentClose({ targetRoot, now,
    readCurrent: acceptedReviewPorts.readCurrent, readClaimed: id => retained(id).record,
    createEvidenceReader: readCurrent => createStandardPrIncidentEvidence({ ...acceptedReviewPorts, artifacts, readCurrent,
      readAlignmentSource: postMerge.alignmentSource, scopeSha: postMergeScope, readHumanSource: record => human.captured(record).source }),
    observeBoundary: owned => {
      const observed = observeBoundary(), selected = new Set(owned);
      observed.context.documents = observed.context.documents.filter(row => !selected.has(row.path));
      const inventory = artifacts.inventory().paths.filter(name => !name.startsWith("workflows/") && !selected.has(name))
        .map(name => { const row = artifacts.read(name, { required: true }); return { path: name, sha256: row.sha256, metadata_sha256: artifacts.metadataHash(name) }; });
      return shadowHash({ observed, inventory });
    } });
  const postMergeFastForward = createStandardPostMergeFastForward({ readRetainedDecision(instance, input) {
      const source = retainedPostMerge(instance);
      if (!source?.recordedDecision || input.decision_operation_id !== source.recordedDecision.record.operation_id) return null;
      return { ...source.recordedDecision, verify: source.verifyRecordedDecision };
    }, ...postMergePorts, postMerge, decision: postMergeDecision,
    verifyDecision: (record, signal) => human.verifyCaptured(record, signal, { historical: true, acknowledged: true }) });
  const reviewEffects = new Map([
    [postMergeCheckoutOperation, postMergeCheckout],
    [postMergeFastForwardOperation, postMergeFastForward],
    [mergeExecuteOperation, sessionPrMergeEffect],
    [postMergeFetchOperation, postMerge],
    [postMergeCompleteOperation, postMergeCompletion],
    ["session_pr_review_reply_publish", sessionPrReply],
    ["session_pr_review_thread_resolve", sessionPrResolution],
  ]);
  for (const operation of [prIncidentRecordOperation, prIncidentResolveOperation]) {
    const port = createStandardPrIncidentTracking({ targetRoot, operation, now,
      readCurrent: acceptedReviewPorts.readCurrent, observeBoundary: () => shadowHash(observeBoundary()),
      readSource: (instance, input) => (operation === prIncidentRecordOperation ? prIncidentEvidence.origin : prIncidentEvidence.resolution)(instance, input.origin_operation_id) });
    reviewEffects.set(operation, Object.freeze({ prepare: port.prepare,
      apply: (instance, input, prepared, options) => port.apply(instance, input, prepared,
        { ...options, write: true, expectPlan: prepared.plan_sha256 }),
      recover: () => ({ reason_code: 'STANDARD_PR_INCIDENT_OWNED_RECOVERY_REQUIRED' }) }));
  }
  const prTriage = processAuthority && sessionPrReviewReceiver ? createStandardPrTriageSource({
    readReceived: (instance, id) => acceptedForPromotion(instance, id, "session_pr_review_receive", "STANDARD_PR_TRIAGE_RECEIVED_REQUIRED"),
    observeReceived: (instance, input, options) => sessionPrReviewReceiver.observe(instance, input, options),
    observeProduct: () => processAuthority.observeProduct(), readNative: (instance, input) => processAuthority.readPrTriageActivity(instance, input) }) : null;
  const prCorrectionAuthority = prTriage && reviewControlSource ? createStandardPrCorrectionAuthority({
    readAcceptedUpdate: readAcceptedPrUpdate,
    readAcceptedOperation: acceptedForPromotion,
    reevaluateTriage: (instance, input, options) => prTriage.evaluate(instance, input, options),
    readControl: id => controls.read(id),
    verifyEvent: (capture, options) => reviewControlSource.verifyCapturedEvent(capture, options),
    observeProduct: () => processAuthority.observeProduct(),
    inspectPush: (branch, options) => sessionPushPort.inspect(branch, options),
    observeRemote: (branch, options) => {
      if (typeof sessionPushPort?.observeRemote !== 'function') fail('STANDARD_PR_CORRECTION_REMOTE_OBSERVATION_REQUIRED');
      return sessionPushPort.observeRemote(branch, options);
    },
    observeOwnedPush: (branch, options) => {
      if (typeof sessionPushPort?.observeOwned !== 'function') fail('STANDARD_PR_CORRECTION_OWNED_OBSERVATION_REQUIRED');
      return sessionPushPort.observeOwned(branch, options);
    },
    readCurrent: id => current(id).record, reviewPort: sessionReviewPort, now }) : null;
  const prCorrectionReopen = prCorrectionAuthority ? createStandardPrCorrectionReopen({ targetRoot, now,
    authority: prCorrectionAuthority, readCurrent: id => current(id).record,
    readCurrentPrefix: id => service.inspect(id).record }) : null;
  const prCorrectionCheckpoint = prCorrectionAuthority ? createStandardPrCorrectionCheckpoint({ targetRoot, now,
    authority: prCorrectionAuthority, readAcceptedOperation: acceptedForPromotion, readDispatchedOperation: readDispatchedCheckpoint,
    readReservedDispatch: record => disposition.observeReservedDispatch(record),
    readCurrent: id => current(id).record }) : null;
  const prCorrectionCycle = prCorrectionCheckpoint ? createStandardPrCorrectionCycle({ targetRoot, now, operations,
    readAcceptedOperation: acceptedForPromotion, readCheckpoint: prCorrectionCheckpoint.readCompleted,
    verifyContinuationSource: prCorrectionAuthority.verifyContinuationSource, observeProduct: () => processAuthority.observeProduct(),
    readCurrent: id => current(id).record }) : null;
  const prCorrectionReview = prCorrectionCheckpoint ? createStandardPrCorrectionReview({ readCheckpoint: prCorrectionCheckpoint.readCompleted,
    readCycleInventory: () => artifacts.cycles().map(row => ({ cycle_id: row.cycle_id, path: row.path, sha256: row.sha256, metadata_sha256: artifacts.metadataHash(row.path) })) }) : null;
  // Bind the session and handoff to the same repository and filter policy.
  // Each inspection still reads the live binding, HEAD, index and worktree.
  const gitPort = createLocalWorkflowGitCheckpoint({ targetRoot: artifacts.root }, { profile: "session-metadata-snapshot" });
  const sessionGitCheckpoint = processModels(model).some(component => component.nodes.some(node => node.binding_ref === "session_git_checkpoint")) ? createStandardWorkflowGitCheckpoint({ targetRoot, now, readCurrent: id => current(id).record,
    readContext(instance, input) {
      const context = acceptedForPromotion(instance, input.context_operation_id, "cycle_context_refresh", "STANDARD_GIT_ACCEPTED_CONTEXT_REQUIRED");
      const startId = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "session_start_finalize").at(-1)?.intent.operation_id;
      if (!startId) fail("STANDARD_GIT_ACCEPTED_START_REQUIRED");
      const start = acceptedForPromotion(instance, startId, "session_start_finalize", "STANDARD_GIT_ACCEPTED_START_REQUIRED");
      if (start.record.preview.input.session_id !== context.record.preview.prepared.plan.input.session_id) fail("STANDARD_GIT_ACCEPTED_START_REQUIRED");
      const initializationId = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "session_initialize").at(-1)?.intent.operation_id;
      const initialized = initializationId ? acceptedForPromotion(instance, initializationId, "session_initialize", "STANDARD_GIT_ACCEPTED_START_REQUIRED") : null;
      if (initialized && initialized.record.preview.input.session_id !== context.record.preview.prepared.plan.input.session_id) fail("STANDARD_GIT_ACCEPTED_START_REQUIRED");
      return { context_plan: context.record.preview.prepared.plan, context_output: context.output, start_operation_id: startId, start_output: start.output,
        ...(initialized ? { initialization: { operation_id: initializationId, plan: initialized.record.preview.prepared.plan, output: initialized.output } } : {}) };
    } }, { gitPort }) : null;
  const handoffPreparation = createStandardHandoffPreparation({ targetRoot, now, observeScope: operations.observeScope, inspectGit: gitPort.inspect,
    readDecisionContext(instance, id) { const selected = acceptedForPromotion(instance, id, "mode_work_continue_decision", "STANDARD_HANDOFF_EXPLICIT_DECISION_REQUIRED");
      if (!processAuthority) fail("STANDARD_MODE_WORK_AUTHORITY_REQUIRED");
      return processAuthority.prepareModeWorkContinuation(instance, selected.record.preview.input, { version: 2 }).current_context; },
    readCurrent: id => current(id).record,
    readAccepted: (instance, id, binding) => acceptedForPromotion(instance, id, binding, "STANDARD_HANDOFF_ACCEPTED_SOURCE_REQUIRED") });
  const handoffGitCheckpoint = createStandardWorkflowGitCheckpoint({ targetRoot, now, readCurrent: id => current(id).record,
    readContext(instance, input) {
      const summary = acceptedForPromotion(instance, input.summary_operation_id, "handoff_summary_prepare", "STANDARD_HANDOFF_SUMMARY_REQUIRED");
      const startId = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "session_start_finalize").at(-1)?.intent.operation_id;
      const start = acceptedForPromotion(instance, startId, "session_start_finalize", "STANDARD_GIT_ACCEPTED_START_REQUIRED");
      const initializationId = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "session_initialize").at(-1)?.intent.operation_id;
      const initialized = acceptedForPromotion(instance, initializationId, "session_initialize", "STANDARD_GIT_ACCEPTED_START_REQUIRED");
      const id = summary.record.preview.input.session_id;
      if (start.record.preview.input.session_id !== id || initialized.record.preview.input.session_id !== id) fail("STANDARD_GIT_ACCEPTED_START_REQUIRED");
      return { context_plan: summary.record.preview.prepared.plan, context_output: summary.output, start_operation_id: startId, start_output: start.output,
        initialization: { operation_id: initializationId, plan: initialized.record.preview.prepared.plan, output: initialized.output } };
    } }, { gitPort, handoff: true });
  const promotionAuthority = processAuthority ? createStandardBaselinePromotionAuthority({ targetRoot,
    readAcceptedOperation: acceptedForPromotion, readTerminalRecord: readAcceptedTerminalRecord,
    readRetainedClosure: async (instance, input) => {
      if (!['retained_completion', 'retained_promotion'].includes(instance.initial_parameters?.entry_point?.kind)) return null;
      const source = await retainedCompletion(instance);
      if (input.closure_operation_id !== source.closure.operation_id) fail('STANDARD_RETAINED_COMPLETION_SOURCE_CHANGED');
      return { ...source.closure, instance_id: instance.instance_id, scope_id: instance.scope_id };
    },
    human: { question: record => human.question(record), captured: record => human.captured(record) } }) : null;
  const baselinePromotion = processAuthority ? createStandardBaselinePromotion({ targetRoot, now,
    readRequest: (instance, input) => promotionAuthority.readRequest(instance, input),
    observeProduct: () => processAuthority.observeProduct(), readCurrent: id => current(id).record }) : null;
  const promotionReview = processAuthority ? createStandardBaselinePromotionReview({
    readClosure: (instance, input) => promotionAuthority.readClosure(instance, input), promotion: baselinePromotion, now }) : null;

  async function readAcceptedBaselineRecord(instance, input) {
    const selected = acceptedForPromotion(instance, input.record_operation_id, "baseline_promotion_record"), plan = selected.record.preview.prepared.plan;
    const source = await promotionAuthority.readRequest(instance, plan.input);
    if (baselinePromotionSourceMaterialSha256(source) !== plan.source_material_sha256
      || selected.output.effect_status !== "confirmed" || selected.output.facts.baseline_recorded !== true || selected.output.facts.baseline_promotion_completed !== false)
      fail("STANDARD_PROMOTION_HOOK_RECORD_REQUIRED");
    return { record_operation_id: selected.record.operation_id, plan, output: selected.output };
  }
  async function readAcceptedPromotionCheckpointSource(instance, input) {
    const promoted = await readAcceptedBaselineRecord(instance, { record_operation_id: input.record_operation_id });
    const historical = ['retained_completion', 'retained_promotion'].includes(instance.initial_parameters?.entry_point?.kind) ? await retainedCompletion(instance) : null;
    const closure = historical?.closed ?? acceptedForPromotion(instance, input.closure_operation_id, "cycle_close_finalize"), closedPlan = closure.record.preview.prepared.plan;
    const checkpoint = historical?.checkpoint ?? acceptedForPromotion(instance, input.terminal_checkpoint_operation_id, "cycle_terminal_checkpoint"), checkpointPlan = checkpoint.record.preview.prepared.plan;
    if (promoted.plan.request.closure_operation_id !== input.closure_operation_id
      || closure.record.operation_id !== input.closure_operation_id || checkpoint.record.operation_id !== input.terminal_checkpoint_operation_id
      || closedPlan.input.closure_operation_id !== checkpointPlan.input.closure_operation_id
      || checkpointPlan.cycle_id !== promoted.plan.request.cycle_id || checkpointPlan.cycle_path !== promoted.plan.request.cycle_path
      || closure.output.effect_status !== "confirmed" || closure.output.facts.cycle_close_completed !== true || closure.output.facts.cycle_retained !== true
      || checkpoint.output.effect_status !== "confirmed" || checkpoint.output.facts.cycle_terminal_checkpoint_completed !== true
      || checkpointPlan.target_state !== "DONE") fail("STANDARD_PROMOTION_CHECKPOINT_PROVENANCE_REQUIRED");
    const approved = new Map();
    for (const ref of closure.output.evidence_refs) if (ref.ref.startsWith("docs/audit/")) approved.set(ref.ref.slice(11), ref.sha256);
    for (const row of promoted.plan.changes) approved.set(row.path, row.after_sha256);
    const expected = [...baselinePromotionPaths, promoted.plan.request.cycle_path + "/status.md"].sort();
    if (shadowHash([...approved.keys()].sort()) !== shadowHash(expected)) fail("STANDARD_PROMOTION_CHECKPOINT_POSTIMAGES_REQUIRED");
    const git = checkpoint.output.observations.git;
    return { request: promoted.plan.request, session_id: checkpointPlan.session_id,
      source_material_sha256: shadowHash({ promoted, closure: { plan: closedPlan, output: closure.output }, checkpoint: { plan: checkpointPlan, output: checkpoint.output } }),
      record_context_sha256: promoted.output.observations.causal_transition.after_context_sha256,
      completion_boundary_sha256: promoted.output.observations.causal_transition.completion_boundary_sha256,
      parent_head: git.commit_sha ?? git.head, approved_postimages: [...approved.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([path, sha256]) => ({ path, sha256 })) };
  }
  const baselinePromotionCheckpoint = processAuthority && processModels(model).some(component => component.nodes.some(node => node.binding_ref === "baseline_promotion_checkpoint"))
    ? createStandardBaselinePromotionCheckpoint({ targetRoot, now, readSource: readAcceptedPromotionCheckpointSource,
      promotion: baselinePromotion, readCurrent: id => current(id).record }) : null;
  const baselinePromotionHook = processAuthority ? createStandardBaselinePromotionHook({ targetRoot, now,
    readRetainedRecord: async (instance, input) => {
      if (instance.initial_parameters?.entry_point?.kind !== 'retained_promotion') return null;
      const source = await retainedPromotion(instance);
      if (source.promotion.record_operation_id !== input.record_operation_id) fail('STANDARD_RETAINED_PROMOTION_SOURCE_CHANGED');
      return { selected: source.promotion, anchor: { original_instance_id: source.proof.original_instance_id,
        original_instance_sha256: source.proof.original_instance_sha256, proof_sha256: shadowHash(source.proof) } };
    },
    readObjectiveCompletion: instance => objectiveCompletion.read(instance),
    readRecorded: readAcceptedBaselineRecord, promotion: baselinePromotion, readCurrent: id => current(id).record }) : null;

  async function readValidationEvaluation(instance, input, operation = "cycle_verification_enter", options = {}) {
      assertStandardOperationInput(operation, input);
      const record = retained(input.evaluation_operation_id).record, result = record.results.at(-1);
      if (record.intent.binding_ref !== "cycle_validation_evaluate" || record.intent.instance_id !== instance.instance_id || record.intent.scope_id !== instance.scope_id
        || record.phase !== "receipted" || result?.receipt.outcome !== "completed"
        || !instance.events.some(row => row.kind === "operation_result" && shadowHash(row.receipt) === shadowHash(result.receipt))) fail("STANDARD_VERIFICATION_EVALUATION_REQUIRED");
      const verified = await evaluateValidation(instance, record.preview.input, options);
      if (shadowHash(verified.output) !== shadowHash(result.output)) fail("STANDARD_VERIFICATION_EVALUATION_STALE");
      return { output: verified.output, evaluation_sha256: shadowHash(verified.output), context: verified.source.context, context_sha256: verified.source.context_sha256, source: verified.source, evidence: verified.evidence };
  }
  const cycleVerification = processAuthority ? createStandardCycleVerification({ targetRoot, now,
    readEvaluation: (instance, input, options) => readValidationEvaluation(instance, input, "cycle_verification_enter", options),
    observeContext: () => processAuthority.observeCycleVerificationContext(), readCurrent: id => current(id).record }) : null;
  const cycleTaskAdvance = processAuthority ? createStandardCycleTaskAdvance({ targetRoot, now,
    readEvaluation: (instance, input, options) => readValidationEvaluation(instance, input, "cycle_task_advance", options),
    observeContext: () => processAuthority.observeCycleReadinessContext(), readCurrent: id => current(id).record }) : null;
  const recoveryCycle = processAuthority ? createStandardDriftCycle({ targetRoot, operations, now,
    readSource: (instance, operation, input) => cycleRecoverySource(instance, operation, input),
    observeContext: () => processAuthority.observeDriftContext(), readCurrent: id => current(id).record }) : null;
  const cycleEntryChoiceContext = createStandardCycleEntryChoiceContext({ artifacts, operations,
    readCurrent: id => current(id).record,
    readEntry(instance, id) {
      const record = retained(id).record, result = record.results.at(-1);
      if (record.intent.binding_ref !== "cycle_entry_observe" || record.phase !== "receipted"
        || record.intent.instance_id !== instance.instance_id || record.intent.scope_id !== instance.scope_id
        || record.intent.model_sha256 !== instance.model_sha256 || !result
        || !instance.events.some(event => event.kind === "operation_result"
          && event.occurrence_id === record.intent.occurrence_id && shadowHash(event.receipt) === shadowHash(result.receipt)))
        fail("STANDARD_CYCLE_ENTRY_CHOICE_OBSERVATION_REQUIRED");
      return { operation_id: id, input: record.preview.input, output: result.output };
    } });
  const assertCycleEntryChoiceFresh = (instance, record, signal) => cycleEntryChoiceContext.assertFresh(instance, record, signal);
  const cycleEntryChoiceRecord = createStandardCycleEntryChoiceRecord({ targetRoot, now, scope: operations.observeScope,
    readCurrent: id => current(id).record,
    async readDecision(instance, input, { freshSubject = true } = {}) {
      const selected = acceptedForPromotion(instance, input.decision_operation_id, cycleEntryChoiceOperation, "STANDARD_CYCLE_CHOICE_RECORD_DECISION_REQUIRED");
      await verifyHumanRecord(selected.record);
      if (freshSubject) await assertCycleEntryChoiceFresh(instance, selected.record);
      const capture = human.captured(selected.record), question = human.question(selected.record), output = selected.output;
      if (output.effect_status !== "no_effect" || output.facts.cycle_entry_selection_requested !== true
        || output.observations.choice !== "select_cycle" || output.observations.implementation_authorized !== false
        || output.observations.source_sha256 !== shadowHash(capture.source)
        || output.observations.subject_sha256 !== shadowHash(question.subject)
        || shadowHash(output.observations.selection) !== shadowHash(capture.source.selection))
        fail("STANDARD_CYCLE_CHOICE_RECORD_DECISION_REQUIRED");
      return { question, decision: capture.source };
    } });
  async function readAcceptedCycleChoiceRecord(instance, input) {
      const selected = acceptedForPromotion(instance, input.record_operation_id, cycleEntryChoiceRecordOperation, "STANDARD_CHOICE_CHECKPOINT_RECORDED_SOURCE_REQUIRED"),
        plan = selected.record.preview.prepared.plan,
        decision = acceptedForPromotion(instance, plan.input.decision_operation_id, cycleEntryChoiceOperation, "STANDARD_CHOICE_CHECKPOINT_HUMAN_SOURCE_REQUIRED");
      await verifyHumanRecord(decision.record);
      const capture = human.captured(decision.record), question = human.question(decision.record);
      // The accepted record already changed the subject's canonical preimages.
      // Authenticate its original H source without renewing that old subject.
      if (shadowHash(question) !== shadowHash(plan.question) || shadowHash(capture.source) !== plan.decision_source_sha256
        || shadowHash(capture.source) !== shadowHash(plan.decision)) fail("STANDARD_CHOICE_CHECKPOINT_HUMAN_SOURCE_CHANGED");
      return { record_operation_id: input.record_operation_id, record_sha256: shadowHash(selected.record), plan, output: selected.output };
  }
  function readAcceptedChoiceContext(instance, source) {
    const decisionIndex = instance.events.findIndex(row => row.kind === "operation_intent"
      && row.intent.operation_id === source.plan.input.decision_operation_id);
    if (decisionIndex < 0) fail("STANDARD_CHOICE_CHECKPOINT_CONTEXT_REQUIRED");
    const contextIntent = instance.events.slice(0, decisionIndex).filter(row => row.kind === "operation_intent"
      && row.intent.binding_ref === "cycle_context_refresh").at(-1);
    if (!contextIntent) return null; // Historical choice-only component has no startup context operation.
    const context = acceptedForPromotion(instance, contextIntent.intent.operation_id, "cycle_context_refresh", "STANDARD_CHOICE_CHECKPOINT_CONTEXT_REQUIRED"),
      plan = context.record.preview.prepared.plan, output = context.output, subject = source.plan.question.subject,
      refs = output.evidence_refs.filter(row => row.ref === "docs/audit/RUNTIME-STATE.md");
    if (plan.contract_version !== "standard-cycle-context-plan.v2" || plan.input.session_id !== subject.session_id
      || shadowHash(plan.scope) !== subject.scope_sha256 || output.outcome !== "completed" || output.effect_status !== "confirmed"
      || output.facts.cycle_context_refreshed !== true || refs.length !== 1)
      fail("STANDARD_CHOICE_CHECKPOINT_CONTEXT_REQUIRED");
    return { operation_id: context.record.operation_id, record_sha256: shadowHash(context.record), runtime_sha256: refs[0].sha256 };
  }
  const cycleEntryChoiceCheckpoint = createStandardCycleEntryChoiceCheckpoint({ targetRoot, now, scope: operations.observeScope,
    readCurrent: id => current(id).record, readRecorded: readAcceptedCycleChoiceRecord, readContext: readAcceptedChoiceContext });
  async function readAcceptedCycleChoiceCheckpoint(instance, input) {
    const selected = acceptedForPromotion(instance, input.checkpoint_operation_id, cycleEntryChoiceCheckpointOperation, "STANDARD_CHOICE_ACTIVATION_CHECKPOINT_REQUIRED"),
      plan = selected.record.preview.prepared.plan, record = await readAcceptedCycleChoiceRecord(instance, plan.input);
    if (plan.contract_version === "standard-cycle-entry-choice-checkpoint-plan.v2") {
      const context = readAcceptedChoiceContext(instance, record);
      if (!context || context.operation_id !== plan.context.operation_id || context.record_sha256 !== plan.context.record_sha256
        || context.runtime_sha256 !== plan.context.runtime_document.sha256) fail("STANDARD_CHOICE_CHECKPOINT_CONTEXT_CHANGED");
    }
    return { checkpoint_operation_id: input.checkpoint_operation_id, checkpoint_sha256: shadowHash(selected.record),
      checkpoint_plan: plan, checkpoint_output: selected.output, record };
  }
  const cycleEntryChoiceActivation = createStandardCycleEntryChoiceActivation({ targetRoot, now, scope: operations.observeScope,
    readCurrent: id => current(id).record, readCheckpoint: readAcceptedCycleChoiceCheckpoint });
  async function readAcceptedCycleChoiceActivation(instance, input) {
    const selected = acceptedForPromotion(instance, input.activation_operation_id, cycleEntryChoiceActivationOperation, "STANDARD_SELECTED_CHECKPOINT_ACTIVATION_REQUIRED"),
      plan = selected.record.preview.prepared.plan, checkpoint = await readAcceptedCycleChoiceCheckpoint(instance, plan.input);
    return { activation_operation_id: input.activation_operation_id, activation_sha256: shadowHash(selected.record),
      plan, output: selected.output, checkpoint };
  }
  const cycleEntrySelectedCheckpoint = createStandardCycleEntrySelectedCheckpoint({ targetRoot, now, scope: operations.observeScope,
    readCurrent: id => current(id).record, readActivation: readAcceptedCycleChoiceActivation });
  async function readAcceptedSelectedCheckpoint(instance, input) {
    const selected = acceptedForPromotion(instance, input.checkpoint_operation_id, cycleEntrySelectedCheckpointOperation, "STANDARD_SELECTED_FOCUS_CHECKPOINT_REQUIRED"),
      plan = selected.record.preview.prepared.plan, activation = await readAcceptedCycleChoiceActivation(instance, plan.input);
    return { checkpoint_operation_id: input.checkpoint_operation_id, checkpoint_sha256: shadowHash(selected.record),
      plan, output: selected.output, activation };
  }
  const cycleEntrySelectedFocus = createStandardCycleEntrySelectedFocus({ targetRoot, now, scope: operations.observeScope,
    readCurrent: id => current(id).record, readCheckpoint: readAcceptedSelectedCheckpoint });
  async function readAcceptedSelectedFocus(instance, input) {
    const selected = acceptedForPromotion(instance, input.focus_operation_id, cycleEntrySelectedFocusOperation, "STANDARD_FOCUS_CHECKPOINT_FOCUS_REQUIRED"),
      plan = selected.record.preview.prepared.plan, checkpoint = await readAcceptedSelectedCheckpoint(instance, plan.input);
    return { focus_operation_id: input.focus_operation_id, focus_sha256: shadowHash(selected.record),
      plan, output: selected.output, checkpoint };
  }
  const cycleEntryFocusCheckpoint = createStandardCycleEntryFocusCheckpoint({ targetRoot, now, scope: operations.observeScope,
    readCurrent: id => current(id).record, readFocus: readAcceptedSelectedFocus });
  async function readAcceptedFocusCheckpoint(instance, input) {
    const selected = acceptedForPromotion(instance, input.focus_checkpoint_operation_id, cycleEntryFocusCheckpointOperation, "STANDARD_CANONICAL_RESUME_CHECKPOINT_REQUIRED"),
      plan = selected.record.preview.prepared.plan, focus = await readAcceptedSelectedFocus(instance, plan.input);
    return { checkpoint_operation_id: input.focus_checkpoint_operation_id, checkpoint_sha256: shadowHash(selected.record), plan, output: selected.output, focus };
  }
  const canonicalResumeAdmission = processAuthority ? createStandardCanonicalCycleResume({ targetRoot, scope: operations.observeScope,
    readCheckpoint: readAcceptedFocusCheckpoint, readContext: () => processAuthority.observeCycleVerificationContext(),
    readCurrent: id => current(id).record }) : null;
  async function readAcceptedOwnedEntry(instance, input) {
    const selected = acceptedForPromotion(instance, input.entry_operation_id, "cycle_entry_admit", "STANDARD_OWNED_RESUME_ENTRY_REQUIRED"),
      source = { entry_operation_id: input.entry_operation_id, entry_sha256: shadowHash(selected.record), input: selected.record.preview.input, output: selected.output };
    ownedCanonicalResumeEntry(source, input);
    return source;
  }
  const ownedResumeAdmission = processAuthority ? createStandardOwnedCanonicalCycleResume({ targetRoot, scope: operations.observeScope,
    readEntry: readAcceptedOwnedEntry, readContext: () => processAuthority.observeCycleVerificationContext(),
    readCurrent: id => current(id).record }) : null;
  function assertCurrentBindings() {
    for (const component of processModels(model)) for (const node of component.nodes.filter(node => node.kind === "operation")) {
      const digest = component.operation_pins[node.binding_ref];
      const operation = processAuthority?.reopenHistory
        ? processAuthority.reopenHistory.checkBinding(node.binding_ref, digest)
        : providers.resolve(node.binding_ref, digest);
      if (node.reliability) assertOperationReliability(node.reliability, operation.reliability);
    }
  }
  const signer = createOperationJournalSigner(readSigningKey), generation = randomUUID();
  const initialExecution = readWorkflowProjectExecutionAuthority({ targetRoot }), initial = initialExecution.project;
  const options = { targetRoot, stateMode: initial.stateMode }, store = createAgenticProcessStore(options), journal = createProcessOperationJournalStore(options);
  const projectionRequired = initial.stateMode === "dual";
  const human = createStandardHumanDecisions({ inbox: createProcessDecisionInboxStore(options), signer, source: humanSource,
    projectionRequired });
  const objectiveDisposition = createStandardObjectiveDisposition({ now, human,
    readOperation: id => retained(id).record,
    assertFresh: async (instance, review, witnessedCompletion, verified) => {
      processAuthority.authenticate(instance);
      // A renewal read comes from the completion reader that just witnessed
      // this anchor and rechecks it after current H authentication. Rebuild
      // the current canonical review without recursively reading that anchor.
      await recovery.assertFresh(instance, review, witnessedCompletion, verified);
    } });
  const objectiveCompletion = processAuthority ? createStandardObjectiveCompletion({ now,
    readOperation: id => retained(id).record,
    readEvaluation: (instance, input) => processAuthority.readDriftEvaluation(instance, input, retainedClosureOptions()),
    readDisposition: (instance, input, verified) => objectiveDisposition.read(instance, input, verified),
    readHistoricalDisposition: (instance, input, verified, id) => objectiveDisposition.readHistorical(instance, input, verified, id),
    readRenewedDisposition: (instance, input, verified, anchor) => objectiveDisposition.readRenewed(instance, input, verified, anchor),
    readRetainedDisposition: readObjectiveAlignment,
    readCurrent: id => current(id).record,
    readReport: name => artifacts.read(name, { required: true }),
    readEvent: ({ file, offset }) => {
      if (file !== ".aidn/runtime/perf/workflow-events.ndjson" || !Number.isSafeInteger(offset) || offset < 0)
        fail("STANDARD_OBJECTIVE_COMPLETION_EVENT_CHANGED");
      const bytes = readAgentRunFile(agentRunPhysicalPath(path.join(artifacts.root, file)), { json: false, maxBytes: 4194304 }).value;
      const end = bytes.indexOf(10, offset);
      if (offset > 0 && bytes[offset - 1] !== 10 || end < offset || end - offset >= 65536)
        fail("STANDARD_OBJECTIVE_COMPLETION_EVENT_CHANGED");
      return bytes.subarray(offset, end + 1);
    } }) : null;
  const checkpointCompletion = (instance, input) => input.evaluation_operation_id && objectiveCompletion
    ? () => objectiveCompletion.read(instance, { evaluationOperationId: input.evaluation_operation_id }) : null;
  function verifyHumanRecord(record, signal) {
    const accepted = current(record.intent.instance_id).record.events.some(event => event.kind === "operation_result"
      && event.receipt.operation_id === record.operation_id && record.results.some(result => shadowHash(result.receipt) === shadowHash(event.receipt)));
    return human.verifyCaptured(record, signal, { historical: accepted });
  }
  const controls = createStandardControlInbox({ store: createProcessControlInboxStore(options), signer, source: activeControlSource,
    projectionRequired });
  function readAuthority() {
    assertCurrentBindings();
    if (processAuthority) return processAuthority.read();
    // One complete fresh activation describes both authorities at this same
    // synchronous boundary. Never retain it for a later call or await.
    const { project, persistence } = readWorkflowProjectExecutionAuthority({ targetRoot });
    return executionAuthority({ project, persistence });
  }
  function executionAuthority({ project, persistence }) {
    if (project.stateMode !== initial.stateMode) fail("STANDARD_HOST_STATE_MODE_CHANGED");
    return { scope_id: shadowHash({ project: project.scope, persistence: persistence.binding_sha256,
      operation_host: { version: 1, state_mode: project.stateMode, key_id: signer.keyId, ...(source ? { model_source_sha256: shadowHash(source) } : {}),
        ...(activeControlSource ? { control_inbox_version: 1 } : {}) } }), model_sha256: shadowHash(model), policy_pins: agenticPolicyPins(model) };
  }
  function scope(instance) {
    const authority = readAuthority();
    if (instance.scope_id !== authority.scope_id || instance.model_sha256 !== authority.model_sha256
      || shadowHash(instance.policy_pins) !== shadowHash(authority.policy_pins)) fail("STANDARD_HOST_AUTHORITY_CHANGED");
  }
  function snapshot() {
    if (processAuthority) return processAuthority.snapshot();
    return snapshotWithScope(operations.observeScope());
  }
  function snapshotWithScope(context) {
    return { ...(source ? { model_source: source } : {}), context, documents: ["CURRENT-STATE.md", "SPEC.md", "WORKFLOW.md", "WORKFLOW-KERNEL.md", "baseline/current.md", "snapshots/context-snapshot.md"]
      .map(path => { const row = artifacts.read(path, { required: true }); return { path, sha256: row.sha256 }; }) };
  }
  function observeBoundary() {
    if (processAuthority && !processAuthority.observeBoundary) return { authority: readAuthority(), context: snapshot() };
    assertCurrentBindings();
    if (processAuthority) return processAuthority.observeBoundary();
    const observed = operations.observeExecutionScope();
    return { authority: executionAuthority(observed.authority), context: snapshotWithScope(observed.context) };
  }
  function validatePreview(preview) {
    if (validateJsonSchema(preview, previewSchema, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_HOST_PREVIEW_INVALID");
    signer.verify(preview); assertProcessOperationBinding(preview.binding); assertStandardOperationInput(preview.binding.id, preview.input);
    if (preview.binding.id === handoffPublicationOperation) assertHandoffOperationPreparation(preview.prepared);
    if (preview.binding.id === "handoff_git_checkpoint" && preview.prepared?.can_apply) { assertHandoffGitPlan(preview.prepared.plan); if (shadowHash(preview.prepared.plan) !== preview.prepared.plan_sha256) fail("STANDARD_GIT_PLAN_INVALID"); }
    if (["handoff_summary_prepare", "handoff_prepare"].includes(preview.binding.id)) assertHandoffPreparation(preview.prepared);
    if (preview.binding.id === handoffResourceOperation) assertHandoffResourceOperationPreparation(preview.prepared);
    if (preview.binding.id === "session_pr_correction_reopen" && preview.prepared?.can_apply) {
      assertStandardPrCorrectionPlan(preview.prepared.plan);
      if (shadowHash(preview.prepared.plan) !== preview.prepared.plan_sha256
        || shadowHash(preview.input) !== shadowHash(preview.prepared.plan.input)) fail("STANDARD_HOST_PREVIEW_INVALID");
    }
    if (preview.binding.id === "session_pr_correction_checkpoint" && preview.prepared?.can_apply) {
      assertStandardPrCorrectionCheckpointPlan(preview.prepared.plan);
      if (shadowHash(preview.prepared.plan) !== preview.prepared.plan_sha256
        || shadowHash(preview.input) !== shadowHash(preview.prepared.plan.input)) fail("STANDARD_HOST_PREVIEW_INVALID");
    }
    assertStandardResolvedPreview(preview, model);
    if (processAuthority?.reopenHistory) processAuthority.reopenHistory.checkBinding(preview.binding.id, shadowHash(preview.binding));
    else providers.resolve(preview.binding.id, shadowHash(preview.binding));
    return preview;
  }
  function retained(id) {
    const value = journal.read(id);
    if (!value.record) fail("PROCESS_JOURNAL_NOT_FOUND");
    signer.verify(value.record); validatePreview(value.record.preview);
    if (value.record.preview.binding.executor_kind === "human" && value.record.results.length) {
      const recovery = postMergeRecoveryResult(value.record);
      if (recovery) signer.verify(recovery.output.observations.plan);
      else human.captured(value.record);
    }
    return value;
  }
  function readDispatchedCheckpoint(instance, id) {
    return readDispatchedOperation(instance, id, 'session_pr_correction_checkpoint', 'STANDARD_PR_CORRECTION_CHECKPOINT_DISPATCH_REQUIRED');
  }
  function readDispatchedOperation(instance, id, binding, reason) {
    const record = retained(id).record, state = current(instance.instance_id);
    const frame = state.cursor.occurrences.find(row => row.occurrence_id === record.intent.occurrence_id);
    const receipt = record.results.at(-1)?.receipt;
    const unknown = record.phase === 'receipted' && receipt?.outcome === 'reconciliation_required' && receipt.effect_status === 'unknown';
    if (record.intent.binding_ref !== binding || !(record.phase === 'dispatching' && !record.results.length || unknown)
      || record.intent.instance_id !== instance.instance_id || record.intent.scope_id !== instance.scope_id
      || state.record.instance_sha256 !== instance.instance_sha256 || frame?.status !== 'WAITING'
      || !frame.operation || frame.operation.receipt && shadowHash(frame.operation.receipt) !== shadowHash(receipt)
      || shadowHash(frame.operation.intent) !== shadowHash(record.intent))
      fail(reason);
    return record;
  }
  function persist(body, expected) {
    const record = signer.seal(body), result = journal.compareAndSwap(record, expected);
    if (result.projection === "pending") {
      try { journal.materialize(record.operation_id, { write: true }); }
      catch { fail("PROCESS_JOURNAL_PROJECTION_RECONCILIATION_REQUIRED"); }
    }
    return record;
  }
  async function grantFor(preview, signal, exactSha = shadowHash(preview)) {
    if (["read-only", "preview"].includes(preview.binding.effect_class)) return null;
    const controller = new AbortController(); let timer;
    const pending = Promise.resolve().then(() => authorize({ binding: structuredClone(preview.binding), input: structuredClone(preview.input),
      preview_sha256: exactSha, prepared: structuredClone(preview.prepared), scope_id: preview.scope_id, signal: signal ?? controller.signal }));
    const timeout = new Promise((_, reject) => { timer = setTimeout(() => { controller.abort(); reject(Object.assign(new Error("STANDARD_HOST_AUTHORIZATION_TIMEOUT"), { code: "STANDARD_HOST_AUTHORIZATION_TIMEOUT" })); }, 5000); });
    let grant;
    try { grant = await Promise.race([pending, timeout]); } finally { clearTimeout(timer); controller.abort(); }
    if (!grant || Object.keys(grant).sort().join(",") !== "authority_id,authorized,grant_sha256,principal_sha256" || grant.authorized !== true
      || !processId(grant.authority_id) || ![grant.principal_sha256, grant.grant_sha256].every(value => /^[a-f0-9]{64}$/.test(value))) fail("STANDARD_HOST_AUTHORIZATION_REQUIRED");
    return grant;
  }
  async function verifyGrant(record, signal) {
    if (shadowHash(await grantFor(record.preview, signal)) !== shadowHash(record.grant)) fail("STANDARD_HOST_AUTHORIZATION_CHANGED");
  }
  // This binding needs a synchronous current check at the physical CAS. The
  // native entry's existing authority is synchronous. Async-only sources cannot
  // supply this capability; a previously successful await is never a grant cache.
  function verifyGrantCurrent(record, signal) {
    if (signal?.aborted) fail("STANDARD_HANDOFF_OPERATION_ABORTED");
    const preview = record.preview, grant = authorize({ binding: structuredClone(preview.binding), input: structuredClone(preview.input),
      preview_sha256: shadowHash(preview), prepared: structuredClone(preview.prepared), scope_id: preview.scope_id, signal });
    if (typeof grant?.then === "function") {
      if (typeof grant.catch === "function") grant.catch(() => {});
      fail("STANDARD_HANDOFF_OPERATION_SYNCHRONOUS_AUTHORIZATION_REQUIRED");
    }
    if (!grant || Object.keys(grant).sort().join(",") !== "authority_id,authorized,grant_sha256,principal_sha256" || grant.authorized !== true
      || !processId(grant.authority_id) || ![grant.principal_sha256, grant.grant_sha256].every(value => /^[a-f0-9]{64}$/.test(value)))
      fail("STANDARD_HOST_AUTHORIZATION_REQUIRED");
    if (shadowHash(grant) !== shadowHash(record.grant)) fail("STANDARD_HOST_AUTHORIZATION_CHANGED");
  }
  function recoveryGrant(record, plan, signal) {
    return grantFor({ ...record.preview, binding: { ...record.preview.binding, effect_class: "mutating" },
      prepared: { action: "question_recovery", plan } }, signal, shadowHash(plan));
  }
  async function verifyRecoveryGrant(record, result, signal) {
    const { plan, grant } = result.output.observations;
    if (shadowHash(await recoveryGrant(record, plan, signal)) !== shadowHash(grant)) fail("STANDARD_HOST_AUTHORIZATION_CHANGED");
  }
  let service, disposition;
  const authority = {
    readCallOperation({ instance, operation_id }) {
      scope(instance);
      return retained(operation_id).record;
    },
    prepare({ instance, occurrence }) {
      const record = retained(operationJournalId(instance, occurrence.occurrence_id)).record;
      if (record.phase !== "staged" || record.intent.instance_sha256 !== instance.instance_sha256) fail("PROCESS_OPERATION_INTENT_BINDING_CHANGED");
      const node = processFrameNode(model, occurrence);
      if (!node.reliability) return { binding: record.preview.binding, intent: record.intent };
      const first = instance.events.find(event => event.kind === "operation_intent" && event.occurrence_id === occurrence.occurrence_id);
      const original = first ? retained(first.intent.operation_id).record : record;
      return { binding: record.preview.binding, intent: record.intent,
        reliability: providers.resolve(node.binding_ref, record.intent.binding_sha256).reliability,
        wait_started_at_ms: original.preview.prepared_at_ms };
    },
    async verifyIntent({ intent, binding, instance, signal }) {
      scope(instance); const record = retained(intent.operation_id).record; await verifyGrant(record, signal);
      if (shadowHash(intent) !== shadowHash(record.intent) || shadowHash(binding) !== shadowHash(record.preview.binding)) fail("PROCESS_OPERATION_INTENT_NOT_AUTHENTICATED");
      return { outcome: "verified", authority_id: intent.authority_id, intent_sha256: shadowHash(intent), binding_sha256: shadowHash(binding) };
    },
    readReceipt({ receipt_id, intent }) {
      const record = retained(intent.operation_id).record, result = record.results.find(row => row.receipt.receipt_id === receipt_id);
      if (record.phase !== "receipted" || !result || shadowHash(record.intent) !== shadowHash(intent)) fail("PROCESS_OPERATION_RECEIPT_UNAVAILABLE");
      return result.receipt;
    },
    async verifyReceipt({ receipt, intent, instance, signal }) {
      scope(instance); const record = retained(intent.operation_id).record;
      if (await disposition.verifyReceipt(record, receipt, signal)) {
        if (!record.results.some(row => shadowHash(row.receipt) === shadowHash(receipt)) || shadowHash(record.intent) !== shadowHash(intent)) fail("PROCESS_OPERATION_RESULT_NOT_AUTHENTICATED");
        return { outcome: "verified", authority_id: receipt.authority_id, receipt_sha256: shadowHash(receipt), intent_sha256: shadowHash(intent) };
      }
      if (processAuthority?.reopenHistory) fail("STANDARD_RETAINED_REOPEN_DISPOSITION_REQUIRED");
      const recovery = postMergeRecoveryResult(record);
      if (recovery) {
        if (shadowHash(recovery.receipt) !== shadowHash(receipt) || shadowHash(record.intent) !== shadowHash(intent))
          fail("PROCESS_OPERATION_RESULT_NOT_AUTHENTICATED");
        await verifyRecoveryGrant(record, recovery, signal);
        return { outcome: "verified", authority_id: receipt.authority_id, receipt_sha256: shadowHash(receipt), intent_sha256: shadowHash(intent) };
      }
      await verifyGrant(record, signal);
      if (record.intent.binding_ref === "spike_conversion_decision") await spike.assertFresh(instance, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "mode_work_continue_decision") processAuthority.assertModeWorkContinuationFresh(instance, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "session_pr_correction_decision") await prCorrectionReview.assertFresh(instance, record.preview.prepared.plan, { signal });
      // Cycle-choice H authentication is followed below by a full fresh subject
      // reconstruction before acceptance; do not repeat it before that await.
      if (record.intent.binding_ref === recoveryCycleSelection) await assertRecoveryCycleSelectionFresh(instance, record, signal);
      if (record.preview.binding.executor_kind === "human") await verifyHumanRecord(record, signal);
      if (record.intent.binding_ref === resolutionExceptionOperation) await assertResolutionExceptionFresh(instance, record, signal);
      if (record.intent.binding_ref === postMergeDecisionOperation) {
        postMergeDecision.assertAge(record.preview.prepared);
        if (shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      }
      if (record.intent.binding_ref === mergeConsentOperation) {
        if (Object.hasOwn(record.preview.prepared, "expires_at_ms") && Object.hasOwn(record.preview.prepared, "expires_at_ms")
          && now() >= record.preview.prepared.expires_at_ms)
          fail("STANDARD_PR_MERGE_CONSENT_EXPIRED");
        if (shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      }
      // Closure reconstructs its complete current audit in the fixed local
      // commit guard, after this bounded Human/source authentication.
      if (record.intent.binding_ref === "spike_conversion_decision") await spike.assertFresh(instance, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "mode_work_continue_decision") processAuthority.assertModeWorkContinuationFresh(instance, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "session_pr_correction_decision") await prCorrectionReview.assertFresh(instance, record.preview.prepared.plan, { signal });
      if (record.intent.binding_ref === cycleEntryChoiceOperation) await assertCycleEntryChoiceFresh(instance, record, signal);
      if (record.intent.binding_ref === recoveryCycleSelection) await assertRecoveryCycleSelectionFresh(instance, record, signal);
      if (!record.results.some(row => shadowHash(row.receipt) === shadowHash(receipt)) || shadowHash(record.intent) !== shadowHash(intent)) fail("PROCESS_OPERATION_RESULT_NOT_AUTHENTICATED");
      return { outcome: "verified", authority_id: receipt.authority_id, receipt_sha256: shadowHash(receipt), intent_sha256: shadowHash(intent) };
    },
  };
  const controlVerification = new AsyncLocalStorage();
  const controlAuthority = activeControlSource ? {
    read({ delivery_id }) { return controls.read(delivery_id).delivery; },
    verify({ delivery, signal }) {
      const capture = controls.read(delivery.delivery_id);
      if (shadowHash(snapshot()) !== capture.request.context_sha256) fail("PROCESS_CONTROL_CONTEXT_CHANGED");
      const witness = controlVerification.getStore();
      if (signal?.aborted || !witness || witness.capture_sha256 !== shadowHash(capture)
        || witness.delivery_sha256 !== shadowHash(delivery)) fail("PROCESS_CONTROL_NOT_AUTHENTICATED");
      const verified = witness.delivery;
      if (shadowHash(snapshot()) !== capture.request.context_sha256 || shadowHash(verified) !== shadowHash(delivery)) fail("PROCESS_CONTROL_CONTEXT_CHANGED");
      return { outcome: "verified", authority_id: delivery.authority_id, delivery_sha256: shadowHash(delivery) };
    },
  } : undefined;
  service = createAgenticProcessService({ store, readAuthority, operationAuthority: authority, controlAuthority, now, authorityTimeoutMs: 5000,
    async operationCommitGuard({ instance, intent, receipt, signal }) {
      if (processAuthority?.reopenHistory) {
        processAuthority.reopenHistory.checkAcceptance(instance, intent, receipt);
        return;
      }
      if (!['cycle_closure_decision', 'baseline_promotion_decision', 'session_closure_decision', 'session_branch_integration_decision'].includes(intent.binding_ref)) return;
      const record = retained(intent.operation_id).record;
      if (shadowHash(record.intent) !== shadowHash(intent) || !record.results.some(row => shadowHash(row.receipt) === shadowHash(receipt)))
        fail("PROCESS_OPERATION_RESULT_NOT_AUTHENTICATED");
      const review = intent.binding_ref === 'cycle_closure_decision' ? closureReview
        : intent.binding_ref === 'baseline_promotion_decision' ? promotionReview
        : intent.binding_ref === 'session_branch_integration_decision' ? sessionBranchIntegration : sessionClosureReview;
      await review.assertFresh(instance, record.preview.prepared.plan);
      if (signal?.aborted) fail("PROCESS_OPERATION_COMMIT_ABORTED");
      if (shadowHash(retained(intent.operation_id).record) !== shadowHash(record)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      if (current(instance.instance_id).record.instance_sha256 !== instance.instance_sha256) fail("PROCESS_REVISION_CONFLICT");
    } });
  const current = id => {
    if (processAuthority) return processAuthority.authenticateOperationHost(store, id, assertCurrentBindings);
    const value = service.inspect(id);
    scope(value.record);
    return authenticateState(value);
  };
  function authenticateState(value) {
    if (Object.keys(value.record.initial_facts).length) fail("STANDARD_HOST_AUTHENTICATED_FACTS_REQUIRED");
    // Replay proves structure, not origin. Reopening a host must authenticate
    // every earlier operation result against its durable host journal as well.
    const seen = new Map();
    for (const event of value.record.events) {
      if (["facts", "message", "assign", "result"].includes(event.kind)) fail("STANDARD_HOST_HISTORY_AUTHORITY_REQUIRED");
      if (event.kind === "control") {
        const capture = controls.read(event.delivery.delivery_id);
        if (shadowHash(capture.delivery) !== shadowHash(event.delivery)
          || capture.phase === "delivered" && capture.delivered_instance_sha256 !== controlCheckpoint(value.record, event.event_id)) fail("STANDARD_HOST_CONTROL_HISTORY_NOT_AUTHENTICATED");
        continue;
      }
      const id = event.kind === "operation_intent" ? event.intent.operation_id : event.kind === "operation_result" ? event.receipt.operation_id : null;
      if (!id) continue;
      if (!seen.has(id)) seen.set(id, retained(id).record);
      const record = seen.get(id);
      if (event.kind === "operation_intent" && shadowHash(event.intent) !== shadowHash(record.intent)
        || event.kind === "operation_result" && !record.results.some(result => shadowHash(result.receipt) === shadowHash(event.receipt))) fail("STANDARD_HOST_RESULT_HISTORY_NOT_AUTHENTICATED");
    }
    return value;
  }
  function observeReconciliationSubject(id) {
    if (processAuthority) return { instance: current(id).record, authority: readAuthority(), context: snapshot() };
    // Inspect the canonical instance first, then derive its authority and context
    // from one fresh activation in this same synchronous observation. The second
    // inventory boundary repeats everything; no result crosses a call or await.
    const value = service.inspect(id), observed = observeBoundary(), record = value.record;
    if (record.scope_id !== observed.authority.scope_id || record.model_sha256 !== observed.authority.model_sha256
      || shadowHash(record.policy_pins) !== shadowHash(observed.authority.policy_pins)) fail("STANDARD_HOST_AUTHORITY_CHANGED");
    authenticateState(value);
    return { instance: record, ...observed };
  }
  function inspectDiagnostic(id) {
    if (!processAuthority) fail("STANDARD_HOST_DIAGNOSTIC_AUTHORITY_REQUIRED");
    const value = service.inspect(id);
    return { ...value, native: processAuthority.inspectDiagnostic(value.record) };
  }
  function observeNativeReconciliationSubject(id) {
    if (!processAuthority) fail("NATIVE_ALLOCATION_ASSESSMENT_AUTHORITY_REQUIRED");
    return processAuthority.observeNativeDiagnostic(service.inspect(id).record);
  }
  function observeReadOnlyReconciliationSubject(id) {
    try {
      return observeReconciliationSubject(id);
    } catch (error) {
      if (!processAuthority || error.code !== "STANDARD_PROCESS_NATIVE_ALLOCATION_ACTIVE") throw error;
    }
    // Only the read-only ports may use diagnostic authentication. Disposition
    // still uses observeReconciliationSubject with the execution exclusion.
    const { record, native } = inspectDiagnostic(id);
    const { authority, context } = observeBoundary();
    const entry = native.journal?.allocations.at(-1);
    if (!entry || entry.phase === "closed" || record.scope_id !== authority.scope_id || record.model_sha256 !== authority.model_sha256
      || shadowHash(record.policy_pins) !== shadowHash(authority.policy_pins)) fail("PROCESS_RECONCILIATION_OBSERVATION_CHANGED");
    const diagnosticJournalSha256 = shadowHash(native.journal);
    return { instance: record, authority, diagnosticJournalSha256,
      context: { ...context, diagnostic_native_journal_sha256: diagnosticJournalSha256 } };
  }
  function requireWrite(write, expected, actual) { if (write !== true || expected !== actual) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED"); }
  function observeControlRequest({ instanceId, expectedSha256, occurrenceId }) {
    if (!activeControlSource) fail("PROCESS_CONTROL_AUTHORITY_UNAVAILABLE");
    const state = current(instanceId);
    if (state.record.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
    const frame = state.cursor.occurrences.find(row => row.occurrence_id === occurrenceId), node = frame && processFrameNode(model, frame);
    if (node?.kind !== "event" || frame.status !== "WAITING") fail("PROCESS_CONTROL_ORDER_INVALID");
    const context = snapshot();
    const request = assertControlRequest({ contract_version: "process-control-request.v1", scope_id: state.record.scope_id,
      instance_id: state.record.instance_id, instance_sha256: state.record.instance_sha256, model_sha256: state.record.model_sha256,
      instance_revision: state.record.revision, occurrence_id: occurrenceId, correlation_id: frame.correlation_id,
      event_keys: node.branches.map(row => row.event_key), context_sha256: shadowHash(context), branch: context.context.branch, head: context.context.head });
    return { request, state, frame };
  }
  const controlRequest = input => observeControlRequest(input).request;
  function decisionInput(instance, input) {
    const latest = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "mode_decision").at(-1);
    if (!latest || latest.intent.operation_id !== input.decision_operation_id) fail("STANDARD_MODE_DECISION_REQUIRED");
    const record = retained(input.decision_operation_id).record, receipt = record.results.at(-1)?.receipt;
    if (receipt?.outcome !== "completed" || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(receipt))) fail("STANDARD_MODE_DECISION_NOT_ACCEPTED");
    const source = human.captured(record).source;
    if (!["THINKING", "EXPLORING", "COMMITTING"].includes(source.choice)) fail("STANDARD_MODE_DECISION_REQUIRED");
    if (shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_MODE_DECISION_STALE");
    return { session_id: record.preview.input.session_id, mode: source.choice };
  }
  function resultReceipt(record, output) {
    assertStandardOperationOutput(output);
    const index = record.results.length;
    if (index >= 32) fail("PROCESS_JOURNAL_RESULTS_LIMIT");
    return { contract_version: "process-operation-receipt.v1", receipt_id: receiptId(record.operation_id, index), operation_id: record.operation_id,
      intent_sha256: shadowHash(record.intent), authority_id: record.intent.authority_id, outcome: output.outcome, effect_status: output.effect_status,
      output_sha256: shadowHash(output), facts: output.facts,
      // Physical proof filenames belong to the authenticated output document.
      // The reducer receipt carries its bounded logical reference, not a second
      // copy constrained by the receipt URI grammar.
      evidence_refs: [{ ref: operationOutputRef(record.operation_id, index), sha256: shadowHash(output) }] };
  }
  async function recoveryDecision(instance, input) {
    const latest = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === "drift_recovery_decision").at(-1);
    if (!latest || latest.intent.operation_id !== input.decision_operation_id) fail("STANDARD_RECOVERY_DECISION_REQUIRED");
    const record = retained(input.decision_operation_id).record, receipt = record.results.at(-1)?.receipt;
    if (receipt?.outcome !== "completed" || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(receipt))) fail("STANDARD_RECOVERY_DECISION_NOT_ACCEPTED");
    const choice = human.captured(record).source.choice, review = record.preview.prepared.plan;
    if (review.contract_version !== "standard-drift-recovery-plan.v1") fail("STANDARD_RECOVERY_CONFIRMED_FINDINGS_REQUIRED");
    if (!review.options.some(row => row.choice === choice)) fail("STANDARD_RECOVERY_CHOICE_REQUIRED");
    await recovery.assertFresh(instance, review);
    return { review, choice, decision_operation_id: input.decision_operation_id };
  }
  function recordedRecovery(instance, input, allowedChoices = ["requirements_delta"]) {
    const latest = binding => instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === binding).at(-1)?.intent.operation_id;
    const accepted = (id, binding) => {
      const record = retained(id).record, receipt = record.results.at(-1)?.receipt;
      if (record.phase !== "receipted" || record.intent.binding_ref !== binding || record.intent.instance_id !== instance.instance_id || record.intent.scope_id !== instance.scope_id
        || receipt?.outcome !== "completed" || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(receipt))) fail("STANDARD_CHANGE_REQUEST_ACCEPTED_RECOVERY_REQUIRED");
      return record;
    };
    if (latest("drift_recovery_record") !== input.recovery_record_operation_id) fail("STANDARD_CHANGE_REQUEST_ACCEPTED_RECOVERY_REQUIRED");
    const record = accepted(input.recovery_record_operation_id, "drift_recovery_record"), output = record.results.at(-1).output;
    const decision = accepted(record.preview.input.decision_operation_id, "drift_recovery_decision"), review = decision.preview.prepared.plan;
    const choice = human.captured(decision).source.choice;
    if (latest("drift_recovery_decision") !== decision.operation_id || latest("drift_report_evaluate") !== review.evaluation_operation_id
      || output.effect_status !== "confirmed" || output.facts.drift_recovery_recorded !== true
      || !allowedChoices.includes(choice) || output.observations.choice !== choice
      || shadowHash(record.preview.prepared.review) !== shadowHash(review)) fail("STANDARD_CHANGE_REQUEST_ACCEPTED_RECOVERY_REQUIRED");
    const evaluation = accepted(review.evaluation_operation_id, "drift_report_evaluate").results.at(-1).output;
    if (shadowHash(evaluation) !== review.evaluation_sha256 || evaluation.facts.drift_context_complete !== true || evaluation.facts.drift_present !== true
      || output.observations.causal_transition?.before_context_sha256 !== review.context_sha256) fail("STANDARD_CHANGE_REQUEST_ACCEPTED_RECOVERY_REQUIRED");
    return { record_operation_id: record.operation_id, choice, review, report: evaluation.observations.report, transition: output.observations.causal_transition };
  }
  function readRollbackSource(instance, input) {
    processAuthority.authenticate(instance);
    const selected = recordedRecovery(instance, input, ["rollback"]);
    const boundary = instance.events.findIndex(event => event.intent?.operation_id === selected.review.evaluation_operation_id);
    const intent = instance.events.slice(0, boundary).findLast(event => event.intent?.binding_ref === "cycle_checkpoint_finalize")?.intent;
    if (boundary < 0 || !intent) fail("STANDARD_DRIFT_ROLLBACK_CHECKPOINT_REQUIRED");
    const record = retained(intent.operation_id).record, result = record.results.at(-1), plan = record.preview.prepared.plan;
    if (record.phase !== "receipted" || shadowHash(record.intent) !== shadowHash(intent)
      || result?.receipt.outcome !== "completed" || result?.receipt.effect_status !== "confirmed"
      || result.output.facts.cycle_checkpoint_completed !== true || plan.input.cycle_id !== selected.review.cycle_id
      || plan.input.session_id !== selected.review.session_id
      || !instance.events.slice(0, boundary).some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(result.receipt)))
      fail("STANDARD_DRIFT_ROLLBACK_CHECKPOINT_REQUIRED");
    return { ...selected, ...processAuthority.rollbackProductScope(), checkpoint: { operation_id: record.operation_id,
      receipt_sha256: shadowHash(result.receipt), branch: plan.scope.branch, head: plan.scope.head } };
  }
  function cycleRecoverySource(instance, operation, input) {
    function accepted(id, binding, effect = "confirmed") {
      const record = retained(id).record, output = record.results.at(-1)?.output, receipt = record.results.at(-1)?.receipt;
      const latest = instance.events.filter(event => event.kind === "operation_intent" && event.intent.binding_ref === binding).at(-1);
      if (latest?.intent.operation_id !== id || record.intent.binding_ref !== binding || record.intent.instance_id !== instance.instance_id || record.intent.scope_id !== instance.scope_id
        || record.phase !== "receipted" || receipt?.outcome !== "completed" || output?.effect_status !== effect
        || !instance.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(receipt))) fail("STANDARD_RECOVERY_CYCLE_SOURCE_REQUIRED");
      return { record, output };
    }
    function base(id) {
      const record = retained(id).record;
      if (record.intent.binding_ref === "drift_recovery_record") return recordedRecovery(instance, { recovery_record_operation_id: id }, ["new_cycle"]);
      const cr = accepted(id, "drift_change_request_record"), selected = recordedRecovery(instance, cr.record.preview.input);
      if (cr.output.facts.drift_change_request_recorded !== true || cr.output.observations.new_cycle_required !== true
        || cr.output.observations.recovery_record_operation_id !== selected.record_operation_id
        || cr.output.observations.causal_transition?.before_context_sha256 !== selected.transition.after_context_sha256) fail("STANDARD_RECOVERY_CYCLE_SOURCE_REQUIRED");
      return { ...selected, source_operation_id: id, transition: cr.output.observations.causal_transition };
    }
    if (operation === "drift_recovery_context_refresh") return base(input.recovery_operation_id);
    function contextSource(id) {
      const refreshed = accepted(id, "drift_recovery_context_refresh"), selected = base(refreshed.record.preview.input.recovery_operation_id);
      if (refreshed.output.facts.drift_recovery_context_refreshed !== true
        || refreshed.record.preview.prepared.plan.source_sha256 !== shadowHash(selected)
        || refreshed.output.observations.causal_transition?.before_context_sha256 !== selected.transition.after_context_sha256) fail("STANDARD_RECOVERY_CYCLE_SOURCE_REQUIRED");
      return { ...selected, source_operation_id: id, transition: refreshed.output.observations.causal_transition };
    }
    if (operation === "drift_recovery_checkpoint_observe") return contextSource(input.context_operation_id);
    const checked = accepted(input.checkpoint_operation_id, "drift_recovery_checkpoint_observe", "no_effect"), selected = contextSource(checked.record.preview.input.context_operation_id);
    if (checked.output.facts.drift_recovery_checkpoint_verified !== true || checked.record.preview.prepared.plan.source_sha256 !== shadowHash(selected)
      || checked.output.observations.causal_transition?.before_context_sha256 !== selected.transition.after_context_sha256) fail("STANDARD_RECOVERY_CYCLE_SOURCE_REQUIRED");
    return { ...selected, source_operation_id: input.checkpoint_operation_id, transition: checked.output.observations.causal_transition };
  }
  async function recoveryCycleSubject(instance, input, signal) {
    if (signal?.aborted || !processAuthority) fail("STANDARD_RECOVERY_CYCLE_SELECTION_UNAVAILABLE");
    const selected = cycleRecoverySource(instance, "drift_recovery_cycle_initialize", input);
    const observed = await processAuthority.observeDriftContext();
    const { context } = observed;
    if (signal?.aborted || observed.context_sha256 !== selected.transition.after_context_sha256
      || context.head !== selected.transition.after_head || context.session_id !== selected.review.session_id
      || current(instance.instance_id).record.instance_sha256 !== instance.instance_sha256)
      fail("STANDARD_RECOVERY_CYCLE_SELECTION_STALE");
    const rows = artifacts.cycles().map(row => ({ cycle_id: row.cycle_id, path: row.path, sha256: row.sha256,
      metadata_sha256: artifacts.metadataHash(row.path) })).sort((a, b) => a.path.localeCompare(b.path, "en"));
    const numbers = rows.map(row => Number(row.cycle_id.slice(1)));
    if (rows.length > 4096 || rows.some(row => !/^C[0-9]{3,6}$/.test(row.cycle_id))
      || new Set(numbers).size !== numbers.length) fail("STANDARD_RECOVERY_CYCLE_INVENTORY_INVALID");
    return assertRecoveryCycleSubject({ contract_version: "standard-drift-recovery-cycle-subject.v1",
      checkpoint_operation_id: input.checkpoint_operation_id, source_sha256: shadowHash(selected), context_sha256: observed.context_sha256,
      head: context.head, session_id: context.session_id, objective: selected.report.current_objective, inventory_sha256: shadowHash(rows),
      minimum_cycle_number: Math.max(0, ...numbers) + 1 });
  }
  async function assertRecoveryCycleSelectionFresh(instance, record, signal) {
    const { subject } = record.preview.prepared;
    if (shadowHash(await recoveryCycleSubject(instance, record.preview.input, signal)) !== shadowHash(subject)) fail("STANDARD_RECOVERY_CYCLE_SELECTION_STALE");
  }
  function checkOperationWindow(state, occurrenceId, starting, preparedAt) {
    const frame = state.cursor.occurrences.find(row => row.occurrence_id === occurrenceId);
    const policy = frame && processFrameNode(model, frame)?.reliability;
    if (!policy) return;
    if (frame.operation?.receipt?.effect_status === "unknown") fail("PROCESS_OPERATION_RECONCILIATION_REQUIRED");
    const attempts = state.record.events.filter(event => event.kind === "operation_intent" && event.occurrence_id === occurrenceId);
    if (starting) assertRetryBudget(policy, attempts.length);
    if (policy.wait_timeout_ms !== undefined && (attempts.length || preparedAt !== undefined)) {
      const origin = attempts.length ? retained(attempts[0].intent.operation_id).record.preview.prepared_at_ms : preparedAt;
      assertWaitDeadline(policy, origin, now());
    }
  }
  async function commitIntent(id, { write = false } = {}) {
    if (write !== true) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
    const record = retained(id).record, state = current(record.intent.instance_id);
    const existing = state.record.events.find(event => event.kind === "operation_intent" && event.intent.operation_id === id);
    if (existing) {
      if (shadowHash(existing.intent) !== shadowHash(record.intent)) fail("STANDARD_HOST_INTENT_CHANGED");
      return state;
    }
    if (record.phase !== "staged" || state.record.instance_sha256 !== record.intent.instance_sha256
      || shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
    checkOperationWindow(state, record.intent.occurrence_id, true, record.preview.prepared_at_ms);
    return service.prepareOperation({ instanceId: state.record.instance_id, expectedSha256: state.record.instance_sha256,
      occurrenceId: record.intent.occurrence_id, eventId: "intent_" + id.slice(3), write: true });
  }
  const reconciliationInventory = createStandardReconciliationInventory({ targetRoot, signer, now,
    configuration: reconciliationConfiguration, modelSource: source,
    readInstance: id => current(id).record, readAuthority, readContext: snapshot, readSubject: observeReconciliationSubject,
    readDiagnosticSubject: processAuthority ? observeReadOnlyReconciliationSubject : undefined,
    readNativeSubject: processAuthority ? observeNativeReconciliationSubject : undefined });
  const handoffResourceObservation = createStandardHandoffResourceOperation({ artifacts, configuration: reconciliationConfiguration, signer, now,
    readAcceptedPublication: (instance, id) => acceptedForPromotion(instance, id, handoffPublicationOperation, "STANDARD_HANDOFF_RESOURCE_PUBLICATION_REQUIRED"),
    readInventory: (id, options) => reconciliationInventory.prepare(id, options), readNativeHistory: handoffNativeHistory, source: handoffResourceSource });
  const handoffPublication = createStandardHandoffOperation({ targetRoot, configuration: reconciliationConfiguration, readSigningKey, now,
    readCurrent: id => current(id).record, readClaimed: id => retained(id).record,
    readInventory: (id, options) => reconciliationInventory.prepare(id, options), readNativeHistory: handoffNativeHistory,
    resourceSource: handoffResourceSource }, { boundary: handoffPublicationBoundary });
  const handoffContinuation = createStandardHandoffContinuation({ targetRoot, readSigningKey,
    readCurrent: id => current(id).record, readClaimed: id => retained(id).record },
    { ...(handoffPublicationBoundary ? { boundary: handoffPublicationBoundary } : {}) });
  const handoffBeforeEffect = createStandardHandoffBeforeEffectContinuation({ targetRoot, readSigningKey,
    readCurrent: id => current(id).record, readClaimed: id => retained(id).record },
    { ...(handoffPublicationBoundary ? { boundary: handoffPublicationBoundary } : {}) });
  const nativeOwnerDisposition = createStandardNativeOwnerDisposition({ targetRoot: artifacts.root, stateMode: initial.stateMode, artifacts, signer, now,
    source: nativeOwnerDispositionSource, onBoundary: nativeOwnerDispositionBoundary,
    assess: (id, input) => { if (!processAuthority) fail("NATIVE_OWNER_DISPOSITION_AUTHORITY_REQUIRED"); return reconciliationInventory.prepareNativeAllocationAssessment(id, input); },
    assessPostAssignment: (id, input) => { if (!processAuthority) fail("NATIVE_OWNER_DISPOSITION_AUTHORITY_REQUIRED"); return reconciliationInventory.prepareNativePostAssignmentAssessment(id, input); } });
  const nativeReconciliation = createStandardNativeAllocationReconciliation({ targetRoot: artifacts.root, stateMode: initial.stateMode,
    configuration: reconciliationConfiguration, artifacts, signer, now, operatorSource: nativeReconciliationSource, resourceSource: nativeAuthorizationSource,
    onBoundary: nativeReconciliationBoundary, readOwnerDisposition: id => nativeOwnerDisposition.read(id),
    assessPostAssignment: (id, input) => { if (!processAuthority) fail("NATIVE_RECONCILIATION_AUTHORITY_REQUIRED"); return reconciliationInventory.prepareNativePostAssignmentAssessment(id, input); },
    capture: (id, expected) => reconciliationInventory.captureNativeSubject(id, expected),
    assess: (id, input) => { if (!processAuthority) fail('NATIVE_RECONCILIATION_AUTHORITY_REQUIRED'); return reconciliationInventory.prepareNativeAllocationAssessment(id, input); } });
  disposition = createStandardOperationDisposition({ targetRoot, stateMode: initial.stateMode, signer, artifacts, now,
    readOperation: retained, readInstance: id => current(id).record, readAuthority, readContext: snapshot, observeBoundary,
    inventory: reconciliationInventory, dispositionSource, onBoundary: dispatchCheckpoint,
    confirmPrCheckpoint: (instance, record, output) => sessionPrCheckpoint?.confirmsOriginal(instance, record, output),
    confirmPrIncidentClose: (instance, record, output) => prIncidentClose.confirmsOriginal(instance, record, output),
    confirmHandoffPublication: (instance, record, output) => handoffPublication.confirmsOriginal(instance, record, output),
    prepareHandoffContinuation: (instance, record, options) => handoffContinuation.describe(instance, record, options),
    applyHandoffContinuation: (instance, record, plan, options) => handoffContinuation.apply(instance, record, plan, options),
    confirmHandoffContinuation: (instance, record, output, options) => handoffContinuation.confirms(instance, record, output, options),
    prepareHandoffBeforeEffect: (instance, record, options) => handoffBeforeEffect.describe(instance, record, options),
    applyHandoffBeforeEffect: (instance, record, plan, options) => handoffBeforeEffect.apply(instance, record, plan, options),
    confirmHandoffBeforeEffect: (instance, record, output, options) => handoffBeforeEffect.confirms(instance, record, output, options),
    preparePrIncidentContinuation: (instance, record) => prIncidentClose.prepareContinuation(instance, record),
    applyPrIncidentContinuation: (instance, record, plan, options) => prIncidentClose.applyContinuation(instance, record, plan, options),
    confirmPrIncidentContinuation: (instance, record, output) => prIncidentClose.confirmsContinuation(instance, record, output),
    async confirmInterruptedReopen(instance, record, original, options) {
      if (!prCorrectionReopen) fail("STANDARD_PR_CORRECTION_AUTHORITY_REQUIRED");
      const state = current(instance.instance_id);
      const frame = state.cursor.occurrences.find(row => row.occurrence_id === record.intent.occurrence_id);
      if (state.record.instance_sha256 !== instance.instance_sha256 || frame?.status !== "WAITING"
        || shadowHash(frame.operation?.intent ?? null) !== shadowHash(record.intent)
        || shadowHash(frame.operation?.receipt ?? null) !== shadowHash(original.receipt))
        fail("STANDARD_PR_CORRECTION_REOPEN_DISPATCH_REQUIRED");
      return (await prCorrectionReopen.observeInterrupted(instance, record.preview.prepared, original.output, options)).confirmation;
    },
    appendResult(record, output) {
      const before = retained(record.operation_id);
      if (shadowHash(before.record) !== shadowHash(record)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      const receipt = resultReceipt(record, output), { authentication, key_id, ...body } = record;
      persist({ ...body, phase: "receipted", revision: record.revision + 1, results: [...record.results, { output, receipt }] }, before.content_sha256);
      return receipt;
    }, makeReceipt: resultReceipt });
  function recoveryTarget(id, expectedSha256) {
    const before = retained(id), { record } = before, state = current(record.intent.instance_id);
    if (state.record.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
    const frame = state.cursor.occurrences.find(row => row.occurrence_id === record.intent.occurrence_id);
    if (record.intent.binding_ref !== postMergeDecisionOperation || frame?.status !== "WAITING" || !frame.operation
      || frame.operation.receipt || shadowHash(frame.operation.intent) !== shadowHash(record.intent))
      fail("STANDARD_PR_POST_MERGE_RECOVERY_WAIT_REQUIRED");
    const result = postMergeRecoveryResult(record);
    if (!result && (record.phase !== "staged" || record.owner !== null || record.results.length))
      fail("STANDARD_PR_POST_MERGE_CAPTURE_RECONCILIATION_REQUIRED");
    if (artifacts.ownerPending()) fail("STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
    return { before, record, state, result };
  }
  async function observeQuestionRecovery(target, signal) {
    const { before, state, record } = target;
    const observation = await postMergeDecision.observeRecovery(state.record, record.preview.input, record.preview.prepared, signal);
    const latest = recoveryTarget(record.operation_id, state.record.instance_sha256);
    if (latest.before.content_sha256 !== before.content_sha256) fail("PROCESS_JOURNAL_OWNER_CHANGED");
    return observation;
  }
  function predecessorFor(occurrence) {
    const previous = occurrence.operation;
    if (!previous?.receipt) return null;
    const { record } = retained(previous.intent.operation_id);
    const result = postMergeRecoveryResult(record);
    if (!result) return null;
    if (shadowHash(result.receipt) !== shadowHash(previous.receipt)) fail("STANDARD_PR_POST_MERGE_RECOVERY_RESULT_CHANGED");
    return { operation_id: record.operation_id, intent_sha256: shadowHash(record.intent),
      disposition_receipt_sha256: shadowHash(result.receipt) };
  }
  const entryContinuation = processAuthority ? createStandardOwnedEntryContinuation({ targetRoot, environment, humanSource,
    observeScope: () => operations.observeScope(), observeProduct: () => processAuthority.observeProduct(),
    readCurrent: id => current(id).record }) : null;
  const providers = createOperationProviderRegistry([createStandardOperationProvider({
    baselinePromotion, baselinePromotionCheckpoint, baselinePromotionHook, canonicalPlanAdoption,
    canonicalResumeAdmission, changeRequest, checkpointCompletion, checksMayObserveMerge,
    closureReview, current, cycleCloseHook, cycleCloseRecord, prepareCycleCloseRecord, prepareSessionCloseRecord, prepareSessionCloseHook, prepareSessionDeliveryCheckpoint, prepareSessionBranchIntegration, prepareSessionPrRecord, retainedSessionPrOpenEntry, retainedSessionIntegrationEntry, retainedClosureEntry, retainedCompletionEntry, cycleEntryChoiceActivation,
    cycleEntryChoiceCheckpoint, cycleEntryChoiceContext, cycleEntryChoiceRecord,
    cycleEntryFocusCheckpoint, cycleEntrySelectedCheckpoint, cycleEntrySelectedFocus,
    cycleImplementation, cyclePlanRecord, cycleTaskAdvance, cycleValidation, cycleVerification,
    decisionInput, driftFinalization, driftRoute, evaluateAudit, evaluateAuditSelection,
    evaluateValidation, externalDisposition, fail, handoffGitCheckpoint, handoffPreparation,
    handoffPublication, handoffResourceObservation, mergeObservationInput, now, objectiveCompletion,
    operations, ownedResumeAdmission, postMerge, postMergeDecision, prCorrectionCheckpoint, entryContinuation,
    prCorrectionCycle, prCorrectionReopen, prCorrectionReview, prIncidentClose, prTriage,
    predecessorFor, pretriageRoute, processAuthority, promotionReview, recovery, recoveryCycle,
    recoveryCycleSubject, recoveryDecision, retained, reviewEffects, rollback, selectCompletedClose,
    selectCyclePlan, sessionBranchIntegration, sessionCloseCheckpoint, sessionCloseHook,
    sessionCloseRecord, sessionClosureReview, sessionDeliveryCheckpoint, sessionGitCheckpoint,
    sessionPrAdmission, sessionPrCheckpoint, sessionPrConsent, sessionPrEffects, sessionPrMerge,
    sessionPrMergeEffect, sessionPrOpen, sessionPrPremerge, sessionPrRecord, sessionPrRedeliveryPush,
    sessionPrReply, sessionPrResolution, sessionPrReview, sessionPrReviewContent,
    sessionPrReviewReceiver, sessionPrUpdatePush, sessionPrecloseCheckpoint, sessionPush, snapshot,
    spike, terminalCheckpoint, verifyGrant, verifyGrantCurrent,
  })]);
  function decisionQuestion(record) {
    if (postMergeRecoveryResult(record)) fail("STANDARD_PR_POST_MERGE_QUESTION_DISPOSED");
    return structuredClone(human.question(record));
  }
  async function preparePreview(state, { instanceId, expectedSha256, occurrenceId, input = {}, signal }) {
    if (state.record.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
    const occurrence = state.cursor.occurrences.find(row => row.occurrence_id === occurrenceId);
    const node = occurrence && processFrameNode(model, occurrence);
    const operation = node?.kind === "operation" && providers.resolve(node.binding_ref, processFrameModel(model, occurrence).operation_pins[node.binding_ref]);
    const binding = operation?.binding;
    if (node?.reliability) checkOperationWindow(state, occurrenceId, true);
    if (!binding || !(occurrence.status === "READY" || occurrence.status === "WAITING" && ["blocked", "deferred"].includes(occurrence.operation?.receipt?.outcome))) fail("PROCESS_OPERATION_ORDER_INVALID");
    const resolved = resolveStandardProcessInput({ instance: state.record, occurrenceId, input, readOperation: id => retained(id).record });
    input = resolved.input;
    assertStandardOperationInput(binding.id, input);
    const prepared = await operation.prepare({ binding, state, occurrenceId, occurrence, input, signal });
    return signer.seal({ contract_version: "standard-operation-preview.v1", instance_id: instanceId, instance_sha256: expectedSha256,
      scope_id: state.record.scope_id, model_sha256: state.record.model_sha256, occurrence_id: occurrenceId, binding,
      input: ["session_initialize", "cycle_initialize"].includes(binding.id) ? prepared?.plan?.input ?? input : input,
      ...(resolved.input_resolution ? { input_resolution: resolved.input_resolution } : {}), prepared, snapshot: snapshot(), prepared_at_ms: now() });
  }

  const operationHost = {
    initialize(input) {
      if (input.facts && Object.keys(input.facts).length) fail("STANDARD_HOST_AUTHENTICATED_FACTS_REQUIRED");
      return service.initialize({ ...input, model, facts: {} });
    },
    async enterCall(input) { current(input.instanceId); return service.enterCall(input); },
    async returnCall(input) { current(input.instanceId); return service.returnCall(input); },
    inspect: id => current(id),
    prepareStep({ instanceId, expectedInstanceSha256 = null, input = {}, signal, previewCall = false }) {
      const state = current(instanceId), { cursor } = state;
      if (expectedInstanceSha256 !== null && state.record.instance_sha256 !== expectedInstanceSha256)
        fail("STANDARD_ENTRY_PRECONDITIONS_CHANGED");
      if (["COMPLETED", "FAILED", "CANCELLED"].includes(cursor.status)) return { state, terminal: true };
      const call = cursor.occurrences.find(frame => frame.status === "WAITING" && ["call_entry", "call_return"].includes(frame.wait_reason));
      // Only synchronous selection separates current() from this preview.
      // The service checks the revision and witnesses. Writes use the host.
      if (call && previewCall) return { callPreview: standardWorkflowCallPort(service, instanceId).step(state, call, false) };
      if (call) return { state, call };
      const ready = cursor.ready.map(id => cursor.occurrences.find(row => row.occurrence_id === id));
      const operation = ready.find(frame => processFrameNode(model, frame).kind === "operation")
        // current() validates the entire cursor first. Ineligible occurrences
        // cannot supply this pending operation and need no model lookup here.
        ?? cursor.occurrences.find(frame => frame.status === "WAITING"
          && ["blocked", "deferred"].includes(frame.operation?.receipt?.outcome) && processFrameNode(model, frame).kind === "operation");
      if (!operation) return { state, ready };
      const request = { instanceId, expectedSha256: state.record.instance_sha256, occurrenceId: operation.occurrence_id, input, signal };
      // Only a fresh READY leaf follows directly from this synchronous inspection.
      // A retry can consult another journal and always goes through preview() again.
      if (operation.status === "READY" && !operation.operation?.receipt)
        return { status: cursor.status, preview: preparePreview(state, request) };
      if (operation.operation?.receipt?.outcome === "blocked") {
        const id = operation.operation.intent.operation_id, record = operationHost.readJournal(id);
        if (record.results.at(-1)?.output.observations?.reason_code === "STANDARD_PLAN_EXPIRED")
          return { expired: id };
      }
      return { status: cursor.status, preview: operationHost.preview(request) };
    },
    async observeInterruptedCorrectionReopen(id, { expectedSha256, signal } = {}) {
      const record = retained(id).record, state = current(record.intent.instance_id);
      if (state.record.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
      if (!prCorrectionReopen) fail("STANDARD_PR_CORRECTION_AUTHORITY_REQUIRED");
      readDispatchedOperation(state.record, id, "session_pr_correction_reopen", "STANDARD_PR_CORRECTION_REOPEN_DISPATCH_REQUIRED");
      const original = record.results.at(-1);
      if (!original || !state.record.events.some(row => row.kind === "operation_result" && shadowHash(row.receipt) === shadowHash(original.receipt)))
        fail("STANDARD_PR_CORRECTION_REOPEN_DISPATCH_REQUIRED");
      const owner = disposition.observeInterruptedReopen(record);
      const observation = await prCorrectionReopen.observeInterrupted(state.record, record.preview.prepared, original.output, {
        signal,
        assertOwner() {
          if (shadowHash(retained(id).record) !== shadowHash(record) || shadowHash(disposition.observeInterruptedReopen(record)) !== shadowHash(owner))
            fail("PROCESS_INTERRUPTED_REOPEN_OWNER_CHANGED");
        },
      });
      return { operation_id: id, instance_sha256: state.record.instance_sha256, receipt_sha256: shadowHash(original.receipt),
        ...owner, observation, written: false };
    },
    prepareReconciliationInventory: (id, input) => reconciliationInventory.prepare(id, input),
    prepareProcessOwnerObservation: (id, input) => reconciliationInventory.prepareProcessOwnerObservation(id, input),
    prepareNativePostAssignmentAssessment: (id, input) => reconciliationInventory.prepareNativePostAssignmentAssessment(id, input),
    prepareNativeAllocationAssessment: (id, input) => reconciliationInventory.prepareNativeAllocationAssessment(id, input),
    prepareNativeAllocationReconciliation: (id, input) => nativeReconciliation.prepare(id, input),
    prepareNativePostAssignmentAllocationReconciliation: (id, input) => nativeReconciliation.preparePostAssignment(id, input),
    applyNativeAllocationReconciliation: (preparation, input) => nativeReconciliation.apply(preparation, input),
    readNativeAllocationReconciliation: id => nativeReconciliation.read(id),
    prepareNativePostAssignmentOwnerDisposition: (id, input) => nativeOwnerDisposition.preparePostAssignment(id, input),
    prepareNativeOwnerDisposition: (id, input) => nativeOwnerDisposition.prepare(id, input),
    applyNativeOwnerDisposition: (plan, input) => nativeOwnerDisposition.apply(plan, input),
    readNativeOwnerDisposition: id => nativeOwnerDisposition.read(id),
    prepareOperationDisposition: (id, input) => disposition.prepare(id, input),
    prepareAcceptedOperationControl: (id, input) => disposition.previewAcceptedControl(id, input),
    applyOperationDisposition: (plan, input) => disposition.apply(plan, input),
    inspectDiagnostic,
    prepareDecision: id => decisionQuestion(retained(id).record),
    prepareDecisionDispatch(id) {
      // Bind both fields of this read-only preview to one authenticated journal version.
      const { record } = retained(id);
      return { operation_id: id, journal_sha256: shadowHash(record), question: decisionQuestion(record) };
    },
    async prepareQuestionRecovery(id, { expectedSha256, signal } = {}) {
      const target = recoveryTarget(id, expectedSha256);
      if (target.result) return structuredClone(target.result.output.observations.plan);
      const { subject, observedAt, reason } = await observeQuestionRecovery(target, signal);
      if (!reason) return null;
      return assertPostMergeRecoveryPlan(signer.seal({ contract_version: postMergeRecoveryPlanVersion,
        operation_id: id, intent_sha256: shadowHash(target.record.intent), journal_sha256: shadowHash(target.record),
        instance_sha256: expectedSha256, reason, next_subject: subject, observed_at_ms: observedAt }));
    },
    async applyQuestionRecovery(plan, { write = false, expectedPlanSha256, signal } = {}) {
      plan = structuredClone(plan);
      assertPostMergeRecoveryPlan(plan);
      requireWrite(write, expectedPlanSha256, shadowHash(plan));
      signer.verify(plan);
      const target = recoveryTarget(plan.operation_id, plan.instance_sha256), { before, record, result } = target;
      if (result) {
        if (shadowHash(result.output.observations.plan) !== expectedPlanSha256) fail("STANDARD_PR_POST_MERGE_RECOVERY_PLAN_CHANGED");
        await verifyRecoveryGrant(record, result, signal);
        return { status: "retained_result", receipt: result.receipt };
      }
      if (shadowHash(record) !== plan.journal_sha256 || shadowHash(record.intent) !== plan.intent_sha256)
        fail("STANDARD_PR_POST_MERGE_RECOVERY_PLAN_CHANGED");
      const grant = await recoveryGrant(record, plan, signal);
      const { subject, observedAt, reason } = await observeQuestionRecovery(target, signal);
      if (observedAt < plan.observed_at_ms || observedAt - plan.observed_at_ms >= postMergeDecisionMaxAgeMs)
        fail("STANDARD_PR_POST_MERGE_RECOVERY_PLAN_EXPIRED");
      if (reason !== plan.reason || shadowHash(subject) !== shadowHash(plan.next_subject))
        fail("STANDARD_PR_POST_MERGE_RECOVERY_PLAN_CHANGED");
      if (shadowHash(await recoveryGrant(record, plan, signal)) !== shadowHash(grant))
        fail("STANDARD_HOST_AUTHORIZATION_CHANGED");
      if (signal?.aborted || recoveryTarget(plan.operation_id, plan.instance_sha256).before.content_sha256 !== before.content_sha256)
        fail("PROCESS_JOURNAL_OWNER_CHANGED");
      if (now() - plan.observed_at_ms >= postMergeDecisionMaxAgeMs) fail("STANDARD_PR_POST_MERGE_RECOVERY_PLAN_EXPIRED");
      const output = postMergeRecoveryOutput(plan, grant, record.preview.input.allow_fast_forward === true), receipt = resultReceipt(record, output);
      const { authentication, key_id, ...body } = record;
      persist({ ...body, phase: "receipted", revision: record.revision + 1, owner: { generation, pid: process.pid },
        results: [{ output, receipt }] }, before.content_sha256);
      return { status: "receipted", receipt };
    },
    prepareControl: input => structuredClone(controlRequest(input)),
    async previewExternalMerge({ instanceId, expectedSha256, occurrenceId, signal }) {
      if (!pretriageMerge) fail("STANDARD_PR_MERGE_PROVIDER_REQUIRED");
      const request = controlRequest({ instanceId, expectedSha256, occurrenceId });
      controls.assertAvailable(request, externalMergeControlRef);
      const capture = await pretriageMerge.readMerge({ request, sourceRef: externalMergeControlRef, signal });
      return { request, merge_subject_sha256: capture?.source.subject_sha256 ?? null };
    },
    async captureControl({ instanceId, expectedSha256, occurrenceId, sourceRef, expectedSubjectSha256, signal, captureKind = null, write = false }) {
      if (write !== true) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
      const request = controlRequest({ instanceId, expectedSha256, occurrenceId });
      const standardReview = current(instanceId).cursor.occurrences.some(row => row.occurrence_id === occurrenceId && prReviewWaitNodes.has(row.node_id));
      const merge = sourceRef === externalMergeControlRef;
      const kind = captureKind ?? (standardReview ? "pr-review-content" : "claim");
      if (!["claim", "pr-review-content"].includes(kind) || standardReview && kind !== "pr-review-content") fail("PROCESS_CONTROL_CAPTURE_KIND_INVALID");
      if (merge && (!standardReview || !pretriageMerge || !request.event_keys.includes(externalMergeEventKey)
        || !/^[a-f0-9]{64}$/.test(expectedSubjectSha256))) fail("PROCESS_CONTROL_EXTERNAL_MERGE_EXACT_PLAN_REQUIRED");
      if (standardReview && !merge && !reviewControlSource) fail("PROCESS_CONTROL_PR_EVENT_SOURCE_REQUIRED");
      const reserve = merge ? controls.reserveMerge : kind === "pr-review-content" ? controls.reserveReview : controls.reserve;
      const assertCurrent = () => {
        if (shadowHash(controlRequest({ instanceId, expectedSha256, occurrenceId })) !== shadowHash(request)) fail("PROCESS_CONTROL_CONTEXT_CHANGED");
        if (request.event_keys.includes(externalMergeEventKey) && artifacts.ownerPending()) fail("STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
      };
      const capture = await reserve(request, sourceRef, { signal, expectedSubjectSha256, assertCurrent });
      if (!capture && merge) fail("PROCESS_CONTROL_EXTERNAL_MERGE_PLAN_CHANGED");
      if (!capture) return { status: "waiting_for_control", request };
      if (request.event_keys.includes(externalMergeEventKey)) await dispatchCheckpoint?.("pr_review_control_reserved");
      // A retained capture survives races/crashes, but may not wake a changed
      // instance or business context. Such a capture needs explicit reconciliation.
      const currentRequest = controlRequest({ instanceId, expectedSha256, occurrenceId });
      if (shadowHash(currentRequest) !== shadowHash(request)) fail("PROCESS_CONTROL_CONTEXT_CHANGED");
      return { status: "reserved", inbox_id: capture.inbox_id, delivery_sha256: shadowHash(capture.delivery) };
    },
    async deliverControl(id, { write = false } = {}) {
      if (write !== true) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
      if (!activeControlSource) fail("PROCESS_CONTROL_AUTHORITY_UNAVAILABLE");
      const capture = controls.read(id), state = current(capture.request.instance_id), eventId = "control_" + id.slice(8);
      const retainedEvent = state.record.events.find(row => row.event_id === eventId);
      if (retainedEvent) {
        if (retainedEvent.kind !== "control" || shadowHash(retainedEvent.delivery) !== shadowHash(capture.delivery)) fail("STANDARD_HOST_CONTROL_HISTORY_NOT_AUTHENTICATED");
        controls.acknowledge(id, controlCheckpoint(state.record, eventId));
        let projection = "not_requested";
        if (projectionRequired) {
          try { store.materialize(state.record.instance_id, { write: true }); projection = "materialized"; }
          catch { projection = "reconciliation_required"; }
        }
        return { ...state, retained: true, projection };
      }
      if (capture.phase !== "reserved" || state.record.instance_sha256 !== capture.request.instance_sha256) fail("PROCESS_CONTROL_INSTANCE_CHANGED");
      if (state.cursor.occurrences.some(row => row.occurrence_id === capture.request.occurrence_id && prReviewWaitNodes.has(row.node_id))
        && !(capture.contract_version === "process-control-inbox.v2" && reviewControlSource
          || capture.contract_version === "process-control-inbox.v3" && pretriageMerge)) fail("PROCESS_CONTROL_PR_EVENT_SOURCE_REQUIRED");
      if (capture.contract_version === "process-control-inbox.v3") pretriageMerge.assertCaptureFresh(capture.payload);
      if (shadowHash(snapshot()) !== capture.request.context_sha256) fail("PROCESS_CONTROL_CONTEXT_CHANGED");
      // Provider I/O has its own bounded verification. The reducer receives a
      // private, single-invocation witness and keeps its five-second local gate.
      const delivery = await controls.verifyDelivery(id);
      if (shadowHash(controls.read(id)) !== shadowHash(capture)
        || shadowHash(snapshot()) !== capture.request.context_sha256
        || shadowHash(delivery) !== shadowHash(capture.delivery)) fail("PROCESS_CONTROL_CONTEXT_CHANGED");
      if (capture.contract_version === "process-control-inbox.v3") pretriageMerge.assertCaptureFresh(capture.payload);
      const result = await controlVerification.run({ capture_sha256: shadowHash(capture),
        delivery_sha256: shadowHash(delivery), delivery }, () => service.deliverControl({
        instanceId: state.record.instance_id, expectedSha256: state.record.instance_sha256,
        occurrenceId: capture.request.occurrence_id, deliveryId: capture.delivery.delivery_id, eventId, write: true }));
      controls.acknowledge(id, result.record.instance_sha256);
      return result;
    },
    readControl: id => structuredClone(controls.read(id)),
    async preview({ instanceId, expectedSha256, occurrenceId, input = {}, signal }) {
      return preparePreview(current(instanceId), { instanceId, expectedSha256, occurrenceId, input, signal });
    },
    async reprepareExpiredOperation(id, options = {}) {
      if (!options || Object.keys(options).some(key => !["expectedSha256", "signal"].includes(key)))
        fail("STANDARD_HOST_REPREPARE_INPUT_INVALID");
      const { expectedSha256, signal } = options;
      const active = () => { if (signal?.aborted) fail("STANDARD_HOST_REPREPARE_ABORTED"); };
      active();
      const record = retained(id).record, state = current(record.intent.instance_id), result = record.results.at(-1);
      if (state.record.instance_sha256 !== expectedSha256) fail("PROCESS_REVISION_CONFLICT");
      const frame = state.cursor.occurrences.find(row => row.occurrence_id === record.intent.occurrence_id);
      const age = now() - record.preview.prepared?.plan?.prepared_at_ms;
      // An accepted, authenticated refusal is the predecessor. Neither an
      // unreceipted dispatch nor an unknown/confirmed effect can use this path.
      if (record.phase !== "receipted" || record.preview.binding.executor_kind !== "deterministic"
        || result?.receipt.outcome !== "blocked" || result.receipt.effect_status !== "no_effect"
        || result.output.observations?.reason_code !== "STANDARD_PLAN_EXPIRED"
        || !Number.isSafeInteger(age) || age <= 300000
        || frame?.status !== "WAITING" || shadowHash(frame.operation?.intent ?? null) !== shadowHash(record.intent)
        || shadowHash(frame.operation?.receipt ?? null) !== shadowHash(result.receipt)
        || !state.record.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(result.receipt)))
        fail("STANDARD_HOST_ACCEPTED_EXPIRED_NO_EFFECT_REQUIRED");
      if (artifacts.ownerPending()) fail("STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
      const preview = await operationHost.preview({ instanceId: state.record.instance_id, expectedSha256,
        occurrenceId: record.intent.occurrence_id, ...(model.data_bindings ? {} : { input: record.preview.input }) });
      active();
      if (shadowHash(preview.input) !== shadowHash(record.preview.input)) fail("STANDARD_HOST_REPREPARE_SUBJECT_CHANGED");
      if (current(state.record.instance_id).record.instance_sha256 !== expectedSha256
        || shadowHash(retained(id).record) !== shadowHash(record)) fail("PROCESS_REVISION_CONFLICT");
      if (artifacts.ownerPending()) fail("STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
      // Existing v2 intent semantics bind the successor to this exact accepted
      // history. Preparation writes nothing; stage still needs a fresh grant
      // and explicit write. All original plans, grants and receipts survive.
      return preview;
    },
    async stage(preview, { write = false, expectedPreviewSha256 } = {}) {
      preview = structuredClone(preview);
      validatePreview(preview); requireWrite(write, expectedPreviewSha256, shadowHash(preview));
      const state = current(preview.instance_id);
      if (state.record.instance_sha256 !== preview.instance_sha256 || shadowHash(snapshot()) !== shadowHash(preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      if (model.data_bindings && shadowHash(resolveStandardProcessInput({ instance: state.record, occurrenceId: preview.occurrence_id,
        readOperation: id => retained(id).record }).input_resolution) !== shadowHash(preview.input_resolution)) fail("PROCESS_RESOLVED_INPUT_CHANGED");
      const grant = await grantFor(preview), id = operationJournalId(state.record, preview.occurrence_id);
      checkOperationWindow(state, preview.occurrence_id, true, preview.prepared_at_ms);
      const intent = { contract_version: "process-operation-intent.v1", operation_id: id, binding_ref: preview.binding.id, binding_sha256: shadowHash(preview.binding),
        input_sha256: shadowHash(preview.input), preconditions_sha256: shadowHash({ snapshot: preview.snapshot, prepared: preview.prepared }),
        authorization_sha256: grant === null ? null : shadowHash(grant), authority_id: "standard_operation_host", scope_id: preview.scope_id,
        instance_id: preview.instance_id, instance_sha256: preview.instance_sha256, model_sha256: preview.model_sha256,
        occurrence_id: preview.occurrence_id, instance_revision: state.record.revision };
      const previous = journal.read(id);
      if (previous.record) {
        signer.verify(previous.record);
        if (shadowHash(previous.record.preview) !== shadowHash(preview) || shadowHash(previous.record.intent) !== shadowHash(intent)) fail("PROCESS_JOURNAL_ALREADY_STAGED");
      } else persist({ contract_version: "process-operation-journal.v1", operation_id: id, revision: 1, phase: "staged", preview,
        intent, grant, owner: null, results: [] }, null);
      const result = await commitIntent(id, { write: true });
      return { ...result, operation_id: id };
    },
    commitIntent,
    async dispatch(id, { write = false, signal } = {}) {
      if (write !== true) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
      const before = retained(id), record = before.record, state = current(record.intent.instance_id);
      if (reviewEffects.has(record.intent.binding_ref)
        && (record.phase === "dispatching" || record.results.at(-1)?.receipt.outcome === "reconciliation_required"))
        return operationHost.reconcilePrReviewEffect(id, { write, signal });
      if (record.phase === "receipted") return { status: "retained_result", receipt: record.results.at(-1).receipt };
      if (record.phase !== "staged") return { status: "reconciliation_required", operation_id: id };
      const frame = state.cursor.occurrences.find(row => row.occurrence_id === record.intent.occurrence_id);
      if (frame?.status !== "WAITING" || !frame.operation || frame.operation.receipt || shadowHash(frame.operation.intent) !== shadowHash(record.intent)) fail("STANDARD_HOST_CANONICAL_INTENT_REQUIRED");
      if (record.preview.binding.executor_kind === "human") {
        if (record.intent.binding_ref === cycleEntryChoiceOperation) await assertCycleEntryChoiceFresh(state.record, record, signal);
        if (record.intent.binding_ref === recoveryCycleSelection) await assertRecoveryCycleSelectionFresh(state.record, record, signal);
        if (record.intent.binding_ref === postMergeDecisionOperation && alignedPostMergeSubject(record.preview.prepared.subject))
          return { status: "question_recovery_required" };
        if (["drift_recovery_decision", "drift_completion_decision"].includes(record.intent.binding_ref)) await recovery.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "cycle_closure_decision") await closureReview.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "spike_conversion_decision") await spike.assertFresh(state.record, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "mode_work_continue_decision") processAuthority.assertModeWorkContinuationFresh(state.record, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "session_closure_decision") await sessionClosureReview.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "session_branch_integration_decision") await sessionBranchIntegration.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "session_pr_correction_decision") await prCorrectionReview.assertFresh(state.record, record.preview.prepared.plan, { signal });
      if (record.intent.binding_ref === "baseline_promotion_decision") await promotionReview.assertFresh(state.record, record.preview.prepared.plan);
        return { status: "waiting_for_human", question: human.question(record) };
      }
      await verifyGrant(record);
      if (shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      let resourceCapture;
      if (record.intent.binding_ref === handoffResourceOperation) {
        resourceCapture = await handoffResourceObservation.observe(state.record, record.preview.input, record.preview.prepared, { signal });
        if (!resourceCapture) return { status: "waiting_for_resource_source", written: false, operation_id: id };
        await verifyGrant(record, signal);
        resourceCapture.assertCurrent();
        if (current(record.intent.instance_id).record.instance_sha256 !== state.record.instance_sha256
          || shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      }
      const { authentication, key_id, ...body } = record;
      checkOperationWindow(state, record.intent.occurrence_id, false, record.preview.prepared_at_ms);
      const claimed = persist({ ...body, phase: "dispatching", revision: record.revision + 1, owner: { generation, pid: process.pid } }, before.content_sha256);
      const output = await disposition.run(claimed, () => {
        // Entry selection performs this same check synchronously at dispatch,
        // before reading any continuation. Other providers need the host check.
        if (record.intent.binding_ref !== "workflow_entry_select"
          && current(record.intent.instance_id).record.instance_sha256 !== state.record.instance_sha256)
          throw Object.assign(new Error("STANDARD_HOST_PROCESS_CHANGED"), { code: "STANDARD_HOST_PROCESS_CHANGED", effect_status: "no_effect" });
        return providers.resolve(record.intent.binding_ref, record.intent.binding_sha256)
          .dispatch({ record, state, resourceCapture, claimed, id, signal });
      }, cause => {
        const noEffect = record.preview.binding.effect_class === "read-only" || cause.effect_status === "no_effect" || cause.code === "STANDARD_PLAN_EXPIRED";
        return record.intent.binding_ref === handoffPublicationOperation
          ? handoffOperationResult(record.preview.prepared, null, /^[A-Z][A-Z0-9_]{0,127}$/.test(cause.code ?? "") ? cause.code : "STANDARD_HOST_DISPATCH_UNCONFIRMED", noEffect ? "no_effect" : "unknown")
          : { contract_version: record.preview.binding.output_contract, operation_ref: record.intent.binding_ref,
          outcome: noEffect ? "blocked" : "reconciliation_required", effect_status: noEffect ? "no_effect" : "unknown", facts: {},
          observations: { reason_code: /^[A-Z][A-Z0-9_]+$/.test(cause.code ?? "") ? cause.code : "STANDARD_HOST_DISPATCH_UNCONFIRMED" }, evidence_refs: [] };
      });
      const receipt = resultReceipt(record, output);
      const retainedClaim = retained(id);
      if (shadowHash(retainedClaim.record) !== shadowHash(claimed)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      const { authentication: oldMac, key_id: oldKey, ...claimedBody } = claimed;
      persist({ ...claimedBody, phase: "receipted", revision: claimed.revision + 1, results: [{ output, receipt }] }, retainedClaim.content_sha256);
      return { status: "receipted", receipt };
    },
    async reconcilePrReviewEffect(id, { write = false, signal } = {}) {
      if (write !== true) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
      const before = retained(id), record = before.record, state = current(record.intent.instance_id);
      const binding = record.intent.binding_ref, effect = reviewEffects.get(binding);
      if (!effect) fail("STANDARD_PR_REVIEW_EFFECT_DISPATCH_REQUIRED");
      const reply = binding === "session_pr_review_reply_publish";
      const kind = reply ? "REPLY" : binding === mergeExecuteOperation ? "MERGE"
        : binding === postMergeFetchOperation ? "POST_MERGE_FETCH"
          : binding === postMergeCheckoutOperation ? "POST_MERGE_CHECKOUT"
            : binding === postMergeFastForwardOperation ? "POST_MERGE_FAST_FORWARD" : binding === postMergeCompleteOperation ? "POST_MERGE_COMPLETION" : "RESOLUTION";
      readDispatchedOperation(state.record, id, binding, "STANDARD_PR_" + kind + "_DISPATCH_REQUIRED");
      if (record.results.length >= 32) fail("PROCESS_JOURNAL_RESULTS_LIMIT");
      const fastForward = binding === postMergeFastForwardOperation;
      const checkout = binding === postMergeCheckoutOperation;
      const expectedSnapshot = fastForward || checkout ? snapshot() : record.preview.snapshot;
      if (checkout) {
        const prior = record.preview.snapshot, git = record.preview.prepared.plan.git.plan;
        // The recovered checkout must prove its clean Git postimage below.
        // Only its branch/HEAD and observed product can differ; canonical
        // documents, configuration and all other authority data stay pinned.
        const postimage = {...prior, context: {...prior.context, branch: git.source_branch, head: git.observed.target_head},
          ...(prior.native ? {native: {...prior.native, product_sha256: expectedSnapshot.native?.product_sha256}} : {})};
        if (shadowHash(expectedSnapshot) !== shadowHash(postimage))
          return {status: 'reconciliation_required', operation_id: id, effect_status: 'unknown',
            reason_code: 'STANDARD_PR_POST_MERGE_CHECKOUT_POSTIMAGE_UNAVAILABLE'};
      }
      if (fastForward && shadowHash(expectedSnapshot.context) !== shadowHash({
        ...record.preview.snapshot.context, head: record.preview.prepared.plan.git.remote_head,
      })) return { status: "reconciliation_required", operation_id: id, effect_status: "unknown",
        reason_code: "STANDARD_PR_POST_MERGE_FAST_FORWARD_POSTIMAGE_UNAVAILABLE" };
      const output = await effect.recover(state.record, record.preview.input, record.preview.prepared, { signal, operationId: id,
        ...(binding === postMergeCompleteOperation ? { assertAuthorized: () => verifyGrant(record, signal) } : {}) });
      if (!output?.contract_version) return { status: "reconciliation_required", operation_id: id, effect_status: "unknown",
        reason_code: output?.reason_code ?? ("STANDARD_PR_" + kind + "_POSTIMAGE_UNAVAILABLE") };
      await verifyGrant(record, signal);
      if (signal?.aborted || current(state.record.instance_id).record.instance_sha256 !== state.record.instance_sha256
        || shadowHash(retained(id).record) !== shadowHash(record)
        || shadowHash(snapshot()) !== shadowHash(expectedSnapshot)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      const receipt = resultReceipt(record, output), { authentication, key_id, ...body } = record;
      persist({ ...body, phase: "receipted", revision: record.revision + 1, results: [...record.results, { output, receipt }] }, before.content_sha256);
      return { status: "receipted", receipt };
    },
    async reconcileCorrectionCheckpoint(id, { write = false, signal } = {}) {
      if (write !== true) fail('STANDARD_HOST_EXPLICIT_WRITE_REQUIRED');
      const before = retained(id), record = before.record;
      if (record.intent.binding_ref !== 'session_pr_correction_checkpoint') fail('STANDARD_PR_CORRECTION_CHECKPOINT_DISPATCH_REQUIRED');
      // A verified observation may follow an unknown result under the same
      // intent. Earlier results and their accepted events remain immutable.
      if (record.phase === 'receipted' && record.results.at(-1).receipt.outcome !== 'reconciliation_required')
        return { status: 'retained_result', receipt: record.results.at(-1).receipt };
      if (record.results.length >= 32) fail('PROCESS_JOURNAL_RESULTS_LIMIT');
      const state = current(record.intent.instance_id);
      readDispatchedCheckpoint(state.record, id);
      if (!prCorrectionCheckpoint) fail('STANDARD_PR_CORRECTION_AUTHORITY_REQUIRED');
      const output = await prCorrectionCheckpoint.reconcile(state.record, id,
        { assertAuthorized: () => verifyGrant(record, signal), signal });
      if (current(state.record.instance_id).record.instance_sha256 !== state.record.instance_sha256
        || shadowHash(retained(id).record) !== shadowHash(record)) fail('PROCESS_JOURNAL_OWNER_CHANGED');
      const receipt = resultReceipt(record, output), { authentication, key_id, ...body } = record;
      // Preserve the original dispatch owner, preview, intent and grant. The
      // CAS gives competing observers one result without another Git dispatch.
      persist({ ...body, phase: 'receipted', revision: record.revision + 1, results: [...record.results, { output, receipt }] }, before.content_sha256);
      return { status: 'receipted', receipt };
    },
    async receiveDecision(id, { sourceRef, write = false, signal } = {}) {
      if (write !== true) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
      const before = retained(id), record = before.record, state = current(record.intent.instance_id);
      if (record.preview.binding.executor_kind !== "human" || ![cycleEntryChoiceOperation, recoveryCycleSelection, externalMergeDisposition, postMergeDecisionOperation, mergeConsentOperation, resolutionExceptionOperation, "spike_conversion_decision", "mode_work_continue_decision", "session_pr_correction_decision", "session_branch_integration_decision", "session_closure_decision", "mode_decision", "drift_recovery_decision", "drift_completion_decision", "cycle_closure_decision", "baseline_promotion_decision"].includes(record.intent.binding_ref)) fail("PROCESS_HUMAN_OPERATION_REQUIRED");
      if (postMergeRecoveryResult(record)) fail("STANDARD_PR_POST_MERGE_QUESTION_DISPOSED");
      const r09 = record.intent.binding_ref === postMergeDecisionOperation;
      const external = record.intent.binding_ref === externalMergeDisposition;
      if (r09 && alignedPostMergeSubject(record.preview.prepared.subject)) fail("STANDARD_PR_POST_MERGE_QUESTION_UNAVAILABLE");
      if (record.phase === "receipted") {
        const capture = human.captured(record);
        if (capture.source_ref !== sourceRef) fail("PROCESS_HUMAN_DECISION_ALREADY_CAPTURED");
        human.acknowledge(capture.inbox_id, record.results.at(-1).receipt);
        return { status: "retained_result", receipt: record.results.at(-1).receipt };
      }
      const frame = state.cursor.occurrences.find(row => row.occurrence_id === record.intent.occurrence_id);
      if (frame?.status !== "WAITING" || !frame.operation || frame.operation.receipt || shadowHash(frame.operation.intent) !== shadowHash(record.intent)) fail("STANDARD_HOST_CANONICAL_INTENT_REQUIRED");
      if (shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      if (["drift_recovery_decision", "drift_completion_decision"].includes(record.intent.binding_ref)) await recovery.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "cycle_closure_decision") await closureReview.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "spike_conversion_decision") await spike.assertFresh(state.record, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "mode_work_continue_decision") processAuthority.assertModeWorkContinuationFresh(state.record, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "session_closure_decision") await sessionClosureReview.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "session_branch_integration_decision") await sessionBranchIntegration.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "session_pr_correction_decision") await prCorrectionReview.assertFresh(state.record, record.preview.prepared.plan, { signal });
      if (record.intent.binding_ref === "baseline_promotion_decision") await promotionReview.assertFresh(state.record, record.preview.prepared.plan);
      const assertFreshDecision = external ? assertExternalDispositionFresh
        : record.intent.binding_ref === cycleEntryChoiceOperation ? assertCycleEntryChoiceFresh
        : record.intent.binding_ref === recoveryCycleSelection ? assertRecoveryCycleSelectionFresh
        : record.intent.binding_ref === mergeConsentOperation ? assertMergeConsentFresh
        : record.intent.binding_ref === resolutionExceptionOperation ? assertResolutionExceptionFresh
        : record.intent.binding_ref === postMergeDecisionOperation ? assertPostMergeDecisionFresh : null;
      let reservedOwner;
      const capture = await human.reserve(record, sourceRef, { signal,
        ...(assertFreshDecision ? { assertCurrent: () => assertFreshDecision(state.record, record, signal) } : {}),
        ...(r09 || external ? { claimDecision(claim) {
          if (current(record.intent.instance_id).record.instance_sha256 !== state.record.instance_sha256
            || shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
          if (signal?.aborted) fail("PROCESS_HUMAN_AUTHORITY_ABORTED");
          (external ? externalDisposition : postMergeDecision).assertAge(record.preview.prepared);
          if (artifacts.ownerPending()) fail("STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
          const latest = retained(id), claimSha = shadowHash({ source_ref: sourceRef, source: claim });
          if (latest.record.phase === "dispatching" && latest.record.decision_claim_sha256 === claimSha) {
            reservedOwner = latest.record;
          } else {
            if (latest.content_sha256 !== before.content_sha256 || record.phase !== "staged")
              fail(external ? "STANDARD_PR_EXTERNAL_MERGE_CAPTURE_RECONCILIATION_REQUIRED"
                : "STANDARD_PR_POST_MERGE_CAPTURE_RECONCILIATION_REQUIRED");
            const { authentication, key_id, ...body } = record;
            reservedOwner = persist({ ...body, phase: "dispatching", revision: record.revision + 1,
              owner: { generation, pid: process.pid }, decision_claim_sha256: claimSha }, before.content_sha256);
          }
        } } : {}) });
      if (!capture) return { status: "waiting_for_human", question: human.question(record) };
      if (r09 || external) await dispatchCheckpoint?.(external ? "external_merge_disposition_reserved" : "post_merge_decision_reserved");
      if (shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      if (["drift_recovery_decision", "drift_completion_decision"].includes(record.intent.binding_ref)) await recovery.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "cycle_closure_decision") await closureReview.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "spike_conversion_decision") await spike.assertFresh(state.record, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "mode_work_continue_decision") processAuthority.assertModeWorkContinuationFresh(state.record, record.preview.input, record.preview.prepared);
      if (record.intent.binding_ref === "session_closure_decision") await sessionClosureReview.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "session_branch_integration_decision") await sessionBranchIntegration.assertFresh(state.record, record.preview.prepared.plan);
      if (record.intent.binding_ref === "session_pr_correction_decision") await prCorrectionReview.assertFresh(state.record, record.preview.prepared.plan, { signal });
      if (record.intent.binding_ref === "baseline_promotion_decision") await promotionReview.assertFresh(state.record, record.preview.prepared.plan);
      if (assertFreshDecision) {
        await human.verifyReserved(record, capture, signal);
        if (record.intent.binding_ref === cycleEntryChoiceOperation) await assertCycleEntryChoiceFresh(state.record, record, signal);
        if (record.intent.binding_ref === recoveryCycleSelection) await assertRecoveryCycleSelectionFresh(state.record, record, signal);
        if (r09 || external) (external ? externalDisposition : postMergeDecision).assertAge(record.preview.prepared);
        if (record.intent.binding_ref === mergeConsentOperation && now() >= record.preview.prepared.expires_at_ms)
          fail("STANDARD_PR_MERGE_CONSENT_EXPIRED");
        if (current(record.intent.instance_id).record.instance_sha256 !== state.record.instance_sha256
          || shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      }
      if (record.intent.binding_ref === "drift_completion_decision") {
        await human.verifyReserved(record, capture, signal);
        assertObjectiveReview(record.preview.prepared.plan);
        if (current(record.intent.instance_id).record.instance_sha256 !== state.record.instance_sha256
          || shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      }
      const { authentication, key_id, ...body } = record;
      const claimed = reservedOwner ?? (record.phase === "staged" ? persist({ ...body, phase: "dispatching", revision: record.revision + 1,
        owner: { generation, pid: process.pid } }, before.content_sha256) : record);
      const output = human.output(claimed, capture), receipt = resultReceipt(claimed, output), latest = retained(id);
      if (shadowHash(latest.record) !== shadowHash(claimed)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      const { authentication: oldMac, key_id: oldKey, ...claimedBody } = claimed;
      persist({ ...claimedBody, phase: "receipted", revision: claimed.revision + 1, results: [{ output, receipt }] }, latest.content_sha256);
      human.acknowledge(capture.inbox_id, receipt);
      return { status: "receipted", receipt };
    },
    async accept(id, { write = false, receiptId: selectedReceiptId, signal } = {}) {
      if (write !== true) fail("STANDARD_HOST_EXPLICIT_WRITE_REQUIRED");
      const record = retained(id).record, state = current(record.intent.instance_id);
      const index = selectedReceiptId === undefined ? record.results.length - 1 : record.results.findIndex(row => row.receipt.receipt_id === selectedReceiptId);
      const receipt = record.results[index]?.receipt;
      if (!receipt) fail("PROCESS_OPERATION_RECEIPT_UNAVAILABLE");
      processAuthority?.reopenHistory?.checkAcceptance(state.record, record.intent, receipt);
      if (state.record.events.some(event => event.kind === "operation_result" && shadowHash(event.receipt) === shadowHash(receipt))) {
        const retired = await disposition.retireAcceptedControl(id, receipt, { signal });
        return { ...state, ...retired };
      }
      if (record.intent.binding_ref === mergeConsentOperation) {
        // Keep network observations outside the reducer's bounded authority
        // callback. Its acceptance still fences this exact instance and receipt.
        await assertMergeConsentFresh(state.record, record, signal);
        if (shadowHash(retained(id).record) !== shadowHash(record)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      }
      if (record.intent.binding_ref === externalMergeDisposition) {
        await assertExternalDispositionFresh(state.record, record, signal);
        await human.verifyCaptured(record, signal, { acknowledged: true });
        externalDisposition.assertAge(record.preview.prepared);
        if (shadowHash(retained(id).record) !== shadowHash(record)
          || shadowHash(snapshot()) !== shadowHash(record.preview.snapshot)) fail("STANDARD_HOST_PRECONDITIONS_CHANGED");
      }
      if (record.intent.binding_ref === postMergeDecisionOperation && !postMergeRecoveryResult(record)) {
        await human.verifyCaptured(record, signal, { acknowledged: true });
        await assertPostMergeDecisionFresh(state.record, record, signal);
        if (shadowHash(retained(id).record) !== shadowHash(record)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      }
      if (record.intent.binding_ref === postMergeCompleteOperation && receipt.outcome === "completed") {
        await postMergeCompletion.confirm(state.record, record.preview.input, record.preview.prepared,
          { signal, assertAuthorized: () => verifyGrant(record, signal) });
        if (shadowHash(retained(id).record) !== shadowHash(record)) fail("PROCESS_JOURNAL_OWNER_CHANGED");
      }
      return disposition.withReceiptAcceptance(id, () => service.acceptOperation({ instanceId: state.record.instance_id, expectedSha256: state.record.instance_sha256, occurrenceId: record.intent.occurrence_id,
        eventId: "result_" + id.slice(3) + (index ? "_" + index : ""), receiptId: receipt.receipt_id, write: true, signal }), { signal });
    },
    readPrIncidentClosureEvidence: request => prIncidentEvidence.read(request),
    readJournal: id => structuredClone(retained(id).record),
    readDecisionSource: ref => human.readSource(ref),
    readOutput(ref) {
      const match = /^aidn:operation-output\/(op_[a-f0-9]{40})\/(0|[1-9][0-9]?)$/.exec(ref);
      if (!match || Number(match[2]) >= 32) fail("PROCESS_JOURNAL_OUTPUT_REF_INVALID");
      const result = retained(match[1]).record.results[Number(match[2])];
      if (!result) fail("PROCESS_JOURNAL_OUTPUT_UNAVAILABLE");
      return structuredClone(result.output);
    },
  };
  const activeDispatches = new Map(), dispatchContext = new AsyncLocalStorage(), dispatchOperation = operationHost.dispatch;
  operationHost.dispatch = async (id, input) => {
    if (input?.write !== true) return dispatchOperation.call(operationHost, id, input);
    const record = retained(id).record, token = randomUUID();
    activeDispatches.set(token, { dispatch_id: token, operation_id: id, instance_id: record.intent.instance_id, scope_id: record.intent.scope_id,
      binding_ref: record.intent.binding_ref, executor_kind: record.preview.binding.executor_kind });
    try { return await dispatchContext.run(token, () => dispatchOperation.call(operationHost, id, input)); }
    finally { activeDispatches.delete(token); }
  };
  operationHost.observeResourceActivity = () => Object.freeze({ protocol: "standard-operation-resource-activity.v1",
    current_dispatch_id: activeDispatches.has(dispatchContext.getStore()) ? dispatchContext.getStore() : null,
    active_dispatches: Object.freeze([...activeDispatches.values()].map(row => Object.freeze({ ...row }))),
    snapshot_only: true, complete_resource_closure: false, permits_effects: false, permits_handoff: false, written: false });
  if (processAuthority?.reopenHistory) {
    const only = fn => (id, options) => {
      if (id !== processAuthority.reopenHistory.operationId) fail("STANDARD_RETAINED_REOPEN_CHANGED");
      return fn(id, options);
    };
    return Object.freeze({ inspect: operationHost.inspect, readJournal: only(operationHost.readJournal),
      prepareOperationDisposition: only(operationHost.prepareOperationDisposition), accept: only(operationHost.accept) });
  }
  return Object.freeze(operationHost);
}
