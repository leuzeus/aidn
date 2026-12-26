#!/usr/bin/env node
import { verifyCanonicalResumeExecution } from "./standard-canonical-resume-execution-fixture-lib.mjs";
import { verifyModeWorkContinuationExecution } from "./standard-mode-work-continuation-execution-fixture-lib.mjs";
import { observeFixtureNativePreparation } from "./native-preparation-observation-fixture-lib.mjs";
import { retainStandardGitCheckpointPrefix } from "./standard-git-checkpoint-prefix-fixture-lib.mjs";
import { verifyStandardSpikeExecution } from "./standard-spike-execution-fixture-lib.mjs";
import { createStandardReviewEventFixture } from "./standard-pr-review-event-fixture-lib.mjs";
import { verifyModeAnalysisExecution } from "./standard-mode-analysis-execution-fixture-lib.mjs";
import { arrangeStandardReviewScenario, assertCapturedStandardReviewScenario, standardReviewScenarioAnswer } from "./standard-pr-review-scenario-fixture-lib.mjs";
import { preflightStandardComposedFixture } from "./standard-composed-preflight-fixture-lib.mjs";
import { attachFreshDiagnosisFixture, verifyFreshDiagnosisFixture } from "./standard-fresh-diagnosis-fixture-lib.mjs";
import { composedCyclePlan, composedCycleValidationProfile, composedCorrectionChoice, prepareComposedNativeAnswer, composedTriageAnswer } from "./standard-composed-cycle-fixture-lib.mjs";
import { observeComposedHost, loseCheckpointReceipt, loseCheckpointOwnerReleaseAck, verifyCorrectiveDriftCall } from "./standard-composed-observation-fixture-lib.mjs";
import { preWriteAdmit } from "../runtime/pre-write-admit.mjs";
import { attachCycleCloseHookModel } from "./cycle-close-hook-fixture-lib.mjs";
import { attachCycleCloseRecordModel } from "./cycle-close-record-fixture-lib.mjs";
import { attachCycleClosureModel, closureHumanSource } from "./cycle-closure-fixture-lib.mjs";
import { attachCycleAuditModel, cycleAuditProposal } from "./cycle-audit-fixture-lib.mjs";
import { CYCLE_AUDIT_CONTRACT } from "../../src/core/workflow/standard-cycle-audit.mjs";
import { verifyCycleVerificationContracts } from "./cycle-verification-fixture-lib.mjs";
import { verifyDriftPreparedPlanValidity } from "./drift-plan-validity-fixture-lib.mjs";
import { cyclePlanProposal } from "./cycle-planning-fixture-lib.mjs";
import { preworkPlanningContext, preworkPlanningReport } from "./standard-cycle-prework-native-fixture-lib.mjs";
import { verifyCanonicalPlanAdoption } from "./standard-canonical-plan-adoption-fixture-lib.mjs";
import { verifyPublishedExistingOpen } from "./standard-existing-open-route-fixture-lib.mjs";
import { verifyPublishedSelectedRoot } from "./standard-published-selected-root-fixture-lib.mjs";
import { verifyPublishedExistingOpenWork } from "./standard-existing-open-work-fixture-lib.mjs";
import { verifyCanonicalPlanWork } from "./standard-canonical-plan-work-fixture-lib.mjs";
import { cycleVerificationBoundary } from "../../src/application/runtime/standard-drift-recovery.mjs";
import assert from "node:assert/strict";
import { standardDataCallTargets, verifyStandardDataCallFixture } from "./standard-composed-call-fixture-lib.mjs";
import { attachComposedR09Provider } from "./standard-composed-r09-provider-fixture-lib.mjs";
import { resolveStandardWorkflowConfiguration, runStandardWorkflowEntry } from "../../src/application/runtime/standard-workflow-entry.mjs";
import { readStandardPostMergeContinuity } from "../../src/application/runtime/standard-post-merge-continuity.mjs";
import { runStartSessionAdmitUseCase } from "../../src/application/runtime/start-session-admit-use-case.mjs";
import { runCycleCreateAdmitUseCase } from "../../src/application/runtime/cycle-create-admit-use-case.mjs";
import { createComposedGithubReviewFixture } from "./github-review-evidence-fixture-lib.mjs";
import { CYCLE_PLAN_CONTRACT } from "../../src/core/workflow/standard-cycle-planning.mjs";
import { taskProgressModel } from "./cycle-task-progress-fixture-lib.mjs";
import { CYCLE_WORK_CONTRACT, CYCLE_TASK_WORK_CONTRACT } from "../../src/core/workflow/standard-cycle-work.mjs";
import { verifyCycleWorkContracts } from "./cycle-work-contract-fixture-lib.mjs";
import { fixtureValidationBoundary, createValidationProfileFixture } from "./standard-cycle-validation-fixture-lib.mjs";
import { verifyCyclePlanningContracts, verifyCyclePlanExecution, verifyCycleReadinessContracts } from "./cycle-planning-fixture-lib.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { createProjectAgenticProcessExecution } from "../../src/application/runtime/agentic-process-execution-composition.mjs";
import { runOwnedAgenticProcess } from "../../src/application/runtime/agentic-process-owned-run.mjs";
import { createJournaledNativeAllocation } from "../../src/application/runtime/journaled-native-allocation.mjs";
import { createStandardHostAuthority as createResourceProofAuthority, readStandardHostInstance as readResourceProofInstance } from "../../src/adapters/runtime/standard-host-authority.mjs";
import { createStandardHandoffResources as createResourceProofReader } from "../../src/application/runtime/standard-handoff-resources.mjs";
import { createOperationJournalSigner as createResourceProofSigner } from "../../src/core/workflow/process-operation-journal.mjs";
import { verifyNativeAuthorizationEpochs, verifyInitialNativeAuthorizationEpochs } from "./native-authorization-epoch-fixture-lib.mjs";
import { loadStandardWorkflowAssets, createStandardWorkflowExecution } from "../../src/application/runtime/standard-workflow-composition.mjs";
import { createGithubPrOpenTransportFixture } from "./github-pr-open-fixture-lib.mjs";
import { createLocalWorkflowSessionPush } from "../../src/adapters/runtime/local-workflow-session-push.mjs";
import { createStandardWorkflowMixedHost } from "../../src/application/runtime/standard-workflow-mixed-composition.mjs";
import { processModelIdentity } from "../../src/core/workflow/process-call-model.mjs";
import { createStandardProcessAuthority } from "../../src/application/runtime/standard-process-authority.mjs";
import { assertNativeActivityAnswer, nativeActivityAnswerSchema, nativeActivityAnswerInstructions, nativeActivityOutputInstructions, nativeActivityOutputBindings, nativeActivityTransportSchema, assertStandardDriftReport } from "../../src/core/workflow/native-activity-output.mjs";
import { validateJsonSchema } from "../../src/core/contracts/json-schema-validator.mjs";
import { evaluateStandardDriftReport, readStandardDriftContext } from "../../src/application/runtime/standard-drift-report.mjs";
import { runReloadCheckUseCase } from "../../src/application/runtime/reload-check-use-case.mjs";
import { createStandardDriftFinalization } from "../../src/application/runtime/standard-drift-finalization.mjs";
import { readControlledDriftGit, assertDiagnosticPathScope } from "../../src/application/runtime/standard-drift-git.mjs";
import { runSkillHookUseCase } from "../../src/application/runtime/skill-hook-use-case.mjs";
import { assertStandardOperationInput } from "../../src/core/workflow/standard-operation-contracts.mjs";
import { standardWorkflowOperationBindings, createStandardWorkflowOperations } from "../../src/application/runtime/standard-workflow-operations.mjs";
import { createStandardWorkflowArtifacts } from "../../src/application/runtime/standard-workflow-artifacts.mjs";
import { createFreshStandardWorkflowFixture } from "./standard-workflow-fixture-lib.mjs";
import { completeDriftCheckFixture } from "./test-activation-fixture-lib.mjs";
import { createNativeAllocationWorkerAuthority } from "../../src/application/runtime/native-allocation-worker-authority.mjs";
import { readFixtureActivityDiagnostic, transport } from "./agentic-native-rpc-fixture-lib.mjs";
import { verifyNativePostAssignmentHostFixture, createNativePostAssignmentHostFixture } from "./native-post-assignment-assessment-fixture-lib.mjs";
import { runIndependentDriftWorker } from "./independent-drift-worker-fixture-lib.mjs";
import { diagnosticFixtureWitness, verifyTerminalDiagnosticRefusals } from "./standard-terminal-diagnostic-fixture-lib.mjs";
import { verifyStandardHistoricalDiagnosticFixtures } from "./verify-standard-historical-diagnostic-fixtures.mjs";
import { verifyNativeHumanVerificationPort } from "./native-human-verification-fixture-lib.mjs";
import { assertNativeAllocationJournal, nativeJournalPath } from "../../src/core/workflow/native-allocation-journal.mjs";
import { controlDelivery } from "../../src/core/workflow/process-control-inbox.mjs";
import { agenticProcessImplementationPins } from "../../src/application/runtime/agentic-process-implementation-pins.mjs";
import { agenticProcessPersistence, createAgenticProcessWorkerEnvironment } from "../../src/application/runtime/agentic-process-persistence.mjs";
import { createProjectArtifactStore } from "../../src/application/runtime/project-artifact-store-service.mjs";
import { resolveRuntimeProjectContext } from "../../src/application/runtime/runtime-project-context-service.mjs";
import { createArtifactStore } from "../../src/adapters/runtime/artifact-store.mjs";
import { createPostgresRuntimeArtifactStore } from "../../src/adapters/runtime/postgres-runtime-artifact-store.mjs";
import { createRuntimePersistenceFakePgClientFactory } from "./runtime-persistence-fake-pg-lib.mjs";
import { createAgenticProcessStore } from "../../src/adapters/runtime/agentic-process-store.mjs";
import { createAgenticCodexRpc } from "../../src/adapters/agents/agentic-codex-rpc.mjs";
import { normalizePermissionProfile, buildAgenticNativePermissionProfile, createAgenticCodexSessions, summarizeAgenticNativeToolItem } from "../../src/adapters/agents/agentic-codex-session.mjs";
import { applyAuthorization, planAuthorization, resolveActivationTarget, readActivation } from "../../src/application/install/project-activation-service.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";
import { artifactContentHash, assertWorkflowRecordProjection } from "../../src/core/workflow/artifact-compare-swap.mjs";
import { CODEX_STARTUP_ENVIRONMENT_PROFILES, createCodexHostEnvironment } from "../../src/core/agents/codex-startup-arguments.mjs";
import { EventEmitter } from "node:events";
import { PassThrough } from "node:stream";
import { performance } from "node:perf_hooks";
import { spawnSync, execFileSync } from "node:child_process";
import { compileBpmnProcess } from "../../src/application/workflow/bpmn-process-service.mjs";
import { createAgenticProcess, inspectAgenticProcess, advanceAgenticProcess, agenticProcessPrefixSha256 } from "../../src/core/workflow/agentic-process.mjs";
import { simulateAgenticProcess, iterateAgenticProcessSimulation } from "../../src/core/workflow/agentic-process-simulation.mjs";
import { assertNativeHostState } from "../../src/core/workflow/native-host-state.mjs";
import { agenticPolicyPins } from "../../src/core/workflow/agentic-process-model.mjs";
import { assertAgenticControlScenario } from "../../src/core/workflow/agentic-process-control-scenario.mjs";
import { republishBrokerProductFile } from "../../src/adapters/runtime/broker-product-file.mjs";
import { createProjectWorkflowInstanceService } from "../../src/application/runtime/workflow-instance-composition.mjs";

const selectedCanonicalResumeNativeMode = process.argv.find(value => value.startsWith("--canonical-resume-native-mode="))?.slice("--canonical-resume-native-mode=".length);
const selectedCanonicalResumeNativePhase = process.argv.find(value => value.startsWith("--canonical-resume-native-phase="))?.split("=")[1] ?? "IMPLEMENTING";
const selectedCanonicalResumeNativeIntent = process.argv.find(value => value.startsWith("--canonical-resume-native-intent="))?.split("=")[1] ?? "import_now";
if (selectedCanonicalResumeNativeMode && !["dual", "db-only"].includes(selectedCanonicalResumeNativeMode)) throw Error("CANONICAL_RESUME_NATIVE_MODE_INVALID");

const selectedRecoveryMode = process.argv.find(value => value.startsWith("--drift-recovery-mode="))?.slice("--drift-recovery-mode=".length);
const publishedRollbackRediagnosis = process.argv.includes("--drift-published-rollback-rediagnosis");
const publishedRollbackCase = publishedRollbackRediagnosis || process.argv.includes("--drift-published-rollback");
if (selectedRecoveryMode !== undefined && !["dual", "db-only"].includes(selectedRecoveryMode)) throw Error("RECOVERY_FIXTURE_MODE_INVALID");
const selectedChangeRequestMode = process.argv.find(value => value.startsWith("--drift-cr-mode="))?.slice("--drift-cr-mode=".length);
if (selectedChangeRequestMode !== undefined && !["dual", "db-only"].includes(selectedChangeRequestMode)) throw Error("CHANGE_REQUEST_FIXTURE_MODE_INVALID");
const selectedRecoveryCycleMode = process.argv.find(value => value.startsWith("--drift-cycle-mode="))?.slice("--drift-cycle-mode=".length);
const publishedRecoverySelection = process.argv.includes("--drift-cycle-published-selection");
if (publishedRecoverySelection && selectedRecoveryCycleMode !== "files") throw Error("PUBLISHED_RECOVERY_SELECTION_FIXTURE_MODE_INVALID");
const selectedCyclePlanMode = process.argv.find(value => value.startsWith("--cycle-plan-mode="))?.slice("--cycle-plan-mode=".length);
const selectedCycleReadinessMode = process.argv.find(value => value.startsWith("--cycle-readiness-mode="))?.slice("--cycle-readiness-mode=".length);
const selectedCycleWorkMode = process.argv.find(value => value.startsWith("--cycle-work-mode="))?.slice("--cycle-work-mode=".length);
const selectedCycleCloseFinalizeMode = process.argv.find(value => value.startsWith("--cycle-close-finalize-mode="))?.slice("--cycle-close-finalize-mode=".length);
const driftWorkerMode = process.argv.find(value => value.startsWith("--drift-worker-mode="))?.split("=")[1];
const independentDriftWorker = process.argv.includes("--drift-worker-process");
const driftWorkerPhase = process.argv.find(value => value.startsWith("--drift-worker-phase="))?.split("=")[1];
const driftWorkerState = process.argv.find(value => value.startsWith("--drift-worker-state="))?.slice("--drift-worker-state=".length);
if (driftWorkerPhase && (!independentDriftWorker || !["setup", "race"].includes(driftWorkerPhase) || !process.argv.includes("--retain-always")
  || driftWorkerPhase === "race" && !path.isAbsolute(driftWorkerState ?? ""))) throw Error("DRIFT_WORKER_PHASE_INVALID");
if (independentDriftWorker && !driftWorkerMode) throw Error("DRIFT_WORKER_FIXTURE_MODE_REQUIRED");
if (driftWorkerMode && !["nominal", "revoked", "expired", "wrong-authority", "wrong-subject", "revoked-after-observe", "expired-after-observe", "head-last-human-await", "context-last-human-await"].includes(driftWorkerMode)) throw Error("DRIFT_WORKER_FIXTURE_MODE_INVALID");
if ((driftWorkerMode?.endsWith("-after-observe") || driftWorkerMode?.endsWith("-last-human-await")) && !independentDriftWorker) throw Error("DRIFT_WORKER_INDEPENDENT_PROCESS_REQUIRED");
if (selectedCycleCloseFinalizeMode !== undefined && !["contract", "files", "dual", "db-only"].includes(selectedCycleCloseFinalizeMode)) throw Error("CYCLE_CLOSE_FINALIZE_FIXTURE_MODE_INVALID");
const selectedCycleCloseRecordMode = process.argv.find(value => value.startsWith("--cycle-close-record-mode="))?.slice("--cycle-close-record-mode=".length);
if (selectedCycleCloseRecordMode !== undefined && !["contract", "files", "db-only"].includes(selectedCycleCloseRecordMode)) throw Error("CYCLE_CLOSE_RECORD_FIXTURE_MODE_INVALID");
const standardComposedStop = process.argv.find(value => value.startsWith("--standard-composed-stop="))?.slice("--standard-composed-stop=".length) ?? "plan";
if (!["plan", "cycle_admit", "closure_decide", "promotion_decide", "component_complete", "pr_effects_pending", "session_pr_correction_decide", "nominal_post_merge_complete"].includes(standardComposedStop)) throw Error("STANDARD_COMPOSED_STOP_INVALID");
const nominalPostMerge = standardComposedStop === "nominal_post_merge_complete";
const standardComposedResume = process.argv.find(value => value.startsWith("--standard-composed-resume="))?.slice("--standard-composed-resume=".length);
const selectedStandardComposedMode = process.argv.find(value => value.startsWith("--standard-composed-mode="))?.slice("--standard-composed-mode=".length);
const selectedCanonicalPlanAdoptionMode = process.argv.find(value => value.startsWith("--canonical-plan-adoption-mode="))?.slice("--canonical-plan-adoption-mode=".length);
const selectedStandardExistingOpenWorkMode = process.argv.find(value => value.startsWith("--standard-existing-open-work-mode="))?.slice("--standard-existing-open-work-mode=".length);
if (selectedStandardExistingOpenWorkMode !== undefined && !["dual", "db-only"].includes(selectedStandardExistingOpenWorkMode)) throw Error("STANDARD_EXISTING_OPEN_WORK_FIXTURE_MODE_INVALID");
const selectedPublishedChoiceMode = process.argv.find(value => value.startsWith("--standard-selected-root-mode="))?.slice("--standard-selected-root-mode=".length);
if (selectedPublishedChoiceMode !== undefined && !["dual", "db-only"].includes(selectedPublishedChoiceMode)) throw Error("STANDARD_SELECTED_ROOT_FIXTURE_MODE_INVALID");
const selectedStandardExistingCompleteMode = process.argv.find(value => value.startsWith("--standard-existing-complete-mode="))?.slice("--standard-existing-complete-mode=".length);
if (selectedStandardExistingCompleteMode !== undefined && !["dual", "db-only"].includes(selectedStandardExistingCompleteMode)) throw Error("STANDARD_EXISTING_COMPLETE_FIXTURE_MODE_INVALID");
const selectedStandardExistingOpenMode = process.argv.find(value => value.startsWith("--standard-existing-open-mode="))?.slice("--standard-existing-open-mode=".length);
if (selectedStandardExistingOpenMode !== undefined && !["dual", "db-only"].includes(selectedStandardExistingOpenMode)) throw Error("STANDARD_EXISTING_OPEN_FIXTURE_MODE_INVALID");
if (selectedCanonicalPlanAdoptionMode && !["dual", "db-only"].includes(selectedCanonicalPlanAdoptionMode)) throw Error("CANONICAL_PLAN_ADOPTION_FIXTURE_MODE_INVALID");
const selectedCanonicalPlanSelectionMode = process.argv.find(value => value.startsWith("--canonical-plan-selection-mode="))?.slice("--canonical-plan-selection-mode=".length);
if (selectedCanonicalPlanSelectionMode && !["dual", "db-only"].includes(selectedCanonicalPlanSelectionMode)) throw Error("CANONICAL_PLAN_SELECTION_FIXTURE_MODE_INVALID");
const selectedCanonicalPlanReadinessMode = process.argv.find(value => value.startsWith("--canonical-plan-readiness-mode="))?.slice("--canonical-plan-readiness-mode=".length);
if (selectedCanonicalPlanReadinessMode && !["dual", "db-only"].includes(selectedCanonicalPlanReadinessMode)) throw Error("CANONICAL_PLAN_READINESS_FIXTURE_MODE_INVALID");
const selectedModeWorkResumeMode = process.argv.find(value => value.startsWith("--standard-mode-work-resume-mode="))?.split("=")[1];
const selectedSpikeMode = process.argv.find(value => value.startsWith("--standard-spike-mode="))?.split("=")[1];
const selectedSpikeChoice = process.argv.find(value => value.startsWith("--standard-spike-choice="))?.split("=")[1] ?? "convert-to-spike";
const selectedSpikeExperiment = process.argv.find(value => value.startsWith("--standard-spike-experiment="))?.split("=")[1] ?? null;
const selectedSpikeSessionClose = process.argv.includes("--standard-spike-session-close");
if (selectedSpikeSessionClose && !selectedSpikeExperiment) throw Error("STANDARD_SPIKE_SESSION_CLOSE_EXPERIMENT_REQUIRED");
if (selectedSpikeExperiment && (!selectedSpikeMode || selectedSpikeChoice !== "convert-to-spike" || !["retain", "no_go", "drop"].includes(selectedSpikeExperiment))) throw Error("STANDARD_SPIKE_EXPERIMENT_FIXTURE_ARGUMENTS_INVALID");
if (selectedSpikeMode && (!["dual", "db-only"].includes(selectedSpikeMode)
  || !["convert-to-spike", "refused", "deferred", "cancelled"].includes(selectedSpikeChoice))) throw Error("STANDARD_SPIKE_FIXTURE_ARGUMENTS_INVALID");
if (selectedModeWorkResumeMode && !["dual", "db-only"].includes(selectedModeWorkResumeMode)) throw Error("STANDARD_MODE_RESUME_FIXTURE_ARGUMENTS_INVALID");
const selectedModeWorkMode = process.argv.find(value => value.startsWith("--standard-mode-work-mode="))?.split("=")[1];
const selectedModeWorkClose = process.argv.includes("--standard-mode-work-close");
const selectedModeClosureChoice = process.argv.find(value => value.startsWith("--standard-mode-closure-choice="))?.split("=")[1] ?? "close";
if (selectedModeWorkClose && (!selectedModeWorkMode || !["close", "refused", "deferred", "cancelled"].includes(selectedModeClosureChoice))) throw Error("STANDARD_MODE_CLOSURE_FIXTURE_ARGUMENTS_INVALID");
const selectedModeWorkSession = process.argv.find(value => value.startsWith("--standard-mode-work-session="))?.split("=")[1] ?? "THINKING";
const selectedModeWorkResumeChoice = process.argv.find(value => value.startsWith("--standard-mode-work-resume-choice="))?.split("=")[1] ?? "continue_analysis";
const selectedModeWorkResumeDisposition = process.argv.find(value => value.startsWith("--standard-mode-work-resume-disposition="))?.split("=")[1] ?? "waiting";
if (selectedModeWorkResumeMode && (!["THINKING", "EXPLORING"].includes(selectedModeWorkSession)
  || !["continue_analysis", "refused", "deferred", "cancelled"].includes(selectedModeWorkResumeChoice)
  || !(selectedModeWorkSession === "EXPLORING" ? ["waiting", "retain_requested"] : ["waiting"]).includes(selectedModeWorkResumeDisposition))) throw Error("STANDARD_MODE_RESUME_FIXTURE_ARGUMENTS_INVALID");
const selectedModeWorkDisposition = process.argv.find(value => value.startsWith("--standard-mode-work-disposition="))?.split("=")[1] ?? (selectedModeWorkSession === "THINKING" ? "thinking_complete" : "nonretained");
if (selectedModeWorkMode !== undefined && (selectedStandardComposedMode || !["dual", "db-only"].includes(selectedModeWorkMode)
  || !["THINKING", "EXPLORING"].includes(selectedModeWorkSession)
  || !(selectedModeWorkSession === "THINKING" ? ["thinking_complete", "waiting"] : ["nonretained", "waiting", "retain_requested"]).includes(selectedModeWorkDisposition))) throw Error("STANDARD_MODE_WORK_FIXTURE_ARGUMENTS_INVALID");
const standardHostTrace = process.argv.includes('--standard-composed-host-trace');
const standardCheckpointAckLoss = process.argv.includes('--standard-composed-checkpoint-ack-loss');
const standardCheckpointOwnerAckLoss = process.argv.includes('--standard-composed-checkpoint-owner-ack-loss');
const standardCheckpointRecoveryPrefix = process.argv.includes('--standard-composed-checkpoint-recovery-prefix');
const standardPublicCheckpointPrefix = process.argv.includes('--standard-composed-public-checkpoint-prefix');
const retainAlways = process.argv.includes('--retain-always');
if ((standardHostTrace || standardCheckpointAckLoss || standardCheckpointOwnerAckLoss) && !selectedStandardComposedMode) throw Error('STANDARD_FIXTURE_EXPERIMENT_MODE_REQUIRED');
if (selectedStandardComposedMode !== undefined && !["dual", "db-only"].includes(selectedStandardComposedMode)) throw Error("STANDARD_COMPOSED_FIXTURE_MODE_INVALID");
const standardComposedBudgetText = process.argv.find(value => value.startsWith("--standard-composed-budget-ms="))?.slice("--standard-composed-budget-ms=".length);
const standardComposedBudgetMs = standardComposedBudgetText === undefined ? 7200000 : Number(standardComposedBudgetText);
if (standardComposedBudgetText !== undefined && (!selectedStandardComposedMode || !['promotion_decide', 'component_complete', 'pr_effects_pending', 'session_pr_correction_decide', 'nominal_post_merge_complete'].includes(standardComposedStop) || !/^[0-9]+$/.test(standardComposedBudgetText)
  || !Number.isSafeInteger(standardComposedBudgetMs) || standardComposedBudgetMs < 3600000 || standardComposedBudgetMs > 10800000)) throw Error("STANDARD_COMPOSED_FIXTURE_BUDGET_INVALID");
const selectedCycleClosureMode = process.argv.find(value => value.startsWith("--cycle-closure-mode="))?.slice("--cycle-closure-mode=".length);
if (selectedCycleClosureMode !== undefined && !["contract", "files", "db-only"].includes(selectedCycleClosureMode)) throw Error("CYCLE_CLOSURE_FIXTURE_MODE_INVALID");
const selectedCycleAuditMode = process.argv.find(value => value.startsWith("--cycle-audit-mode="))?.slice("--cycle-audit-mode=".length);
if (selectedCycleAuditMode !== undefined && !["contract", "files", "db-only"].includes(selectedCycleAuditMode)) throw Error("CYCLE_AUDIT_FIXTURE_MODE_INVALID");
const selectedCycleTaskMode = process.argv.find(value => value.startsWith("--cycle-task-mode="))?.slice("--cycle-task-mode=".length);
if (selectedCycleTaskMode !== undefined && !["contract", "files", "db-only", "unchanged", "partial", "projection"].includes(selectedCycleTaskMode)) throw Error("CYCLE_TASK_FIXTURE_MODE_INVALID");
const selectedCycleVerificationMode = process.argv.find(value => value.startsWith("--cycle-verification-mode="))?.slice("--cycle-verification-mode=".length);
if (selectedCycleVerificationMode !== undefined && !["contract", "files", "dual", "db-only", "partial", "projection"].includes(selectedCycleVerificationMode)) throw Error("CYCLE_VERIFICATION_FIXTURE_MODE_INVALID");
const selectedCycleValidationMode = process.argv.find(value => value.startsWith("--cycle-validation-mode="))?.slice("--cycle-validation-mode=".length);
if (selectedCycleValidationMode !== undefined && !["contract", "files", "dual", "db-only"].includes(selectedCycleValidationMode)) throw Error("CYCLE_VALIDATION_FIXTURE_MODE_INVALID");
if (selectedCycleWorkMode !== undefined && !["contract", "files", "dual", "db-only", "report", "source"].includes(selectedCycleWorkMode)) throw Error("CYCLE_WORK_FIXTURE_MODE_INVALID");
if (selectedCycleReadinessMode !== undefined && !["contract", "files", "dual", "db-only", "partial", "projection", "refusal", "stale"].includes(selectedCycleReadinessMode)) throw Error("CYCLE_READINESS_FIXTURE_MODE_INVALID");
if (selectedCyclePlanMode !== undefined && !["contract", "files", "dual", "db-only", "partial", "projection"].includes(selectedCyclePlanMode)) throw Error("CYCLE_PLAN_FIXTURE_MODE_INVALID");
if (selectedRecoveryCycleMode !== undefined && !["dual", "db-only"].includes(selectedRecoveryCycleMode)) throw Error("RECOVERY_CYCLE_FIXTURE_MODE_INVALID");
const sha = value => createHash("sha256").update(value).digest("hex");
const standardResponseText = process.argv.find(value => value.startsWith("--standard-composed-max-responses="))?.slice("--standard-composed-max-responses=".length);
if (standardResponseText !== undefined && (!selectedStandardComposedMode || !/^[1-9][0-9]*$/.test(standardResponseText)
  || !Number.isSafeInteger(Number(standardResponseText)))) throw Error("STANDARD_FIXTURE_RESPONSE_LIMIT_INVALID");
const standardScenarioName = process.argv.find(value => value.startsWith("--standard-composed-scenario="))?.slice("--standard-composed-scenario=".length) ?? "positive";
if (!["positive", "correction", "correction-full"].includes(standardScenarioName) || standardScenarioName !== "positive" && !selectedStandardComposedMode) throw Error("STANDARD_FIXTURE_SCENARIO_INVALID");
const fullCorrection = standardScenarioName === 'correction-full';
if (nominalPostMerge && (!["dual", "db-only"].includes(selectedStandardComposedMode) || standardScenarioName !== 'positive'))
  throw Error('STANDARD_COMPOSED_NOMINAL_POST_MERGE_SCOPE_INVALID');
if (standardCheckpointAckLoss && (selectedStandardComposedMode !== 'files' || standardScenarioName !== 'correction' || !['component_complete', 'session_pr_correction_decide'].includes(standardComposedStop)))
  throw Error('STANDARD_FIXTURE_CHECKPOINT_ACK_LOSS_SCOPE_INVALID');
if (standardCheckpointOwnerAckLoss && (standardCheckpointAckLoss || !["dual"].includes(selectedStandardComposedMode)
  || standardScenarioName !== 'correction' || !['component_complete', 'session_pr_correction_decide'].includes(standardComposedStop))) throw Error('STANDARD_FIXTURE_CHECKPOINT_OWNER_ACK_LOSS_SCOPE_INVALID');
if (standardCheckpointRecoveryPrefix && (standardCheckpointAckLoss || standardCheckpointOwnerAckLoss || !retainAlways
  || !["dual"].includes(selectedStandardComposedMode) || standardScenarioName !== 'correction'
  || standardComposedStop !== 'session_pr_correction_decide')) throw Error('STANDARD_FIXTURE_CHECKPOINT_PREFIX_SCOPE_INVALID');
// The recovery prefix above already requires dual and the correction scenario.
if (standardPublicCheckpointPrefix && !standardCheckpointRecoveryPrefix)
  throw Error('STANDARD_FIXTURE_PUBLIC_CHECKPOINT_PREFIX_SCOPE_INVALID');
const standardScenario = selectedStandardComposedMode ? JSON.parse(fs.readFileSync(new URL("../../tests/fixtures/standard-workflow/composed-" +
  (fullCorrection ? "correction.v3" : standardScenarioName === "correction" ? "correction.v2" : "positive.v1") + ".json", import.meta.url), "utf8")) : null;
if (standardResponseText !== undefined) standardScenario.max_responses = Number(standardResponseText);
if (standardScenario && (standardScenario.mode !== "COMMITTING" || standardScenario.closure !== "retain" || standardScenario.promotion !== "promote"
  || standardScenario.task_iterations !== 1 || standardScenario.cold_resume !== true || standardScenario.interruption !== null))
  throw Error("STANDARD_FIXTURE_DRIVER_SCENARIO_UNSUPPORTED");
const standardResumeInput = standardComposedResume ? JSON.parse(fs.readFileSync(standardComposedResume, "utf8")) : null;
if (standardResumeInput) {
  if (Boolean(standardResumeInput.experiment?.host_trace) !== standardHostTrace
    || Boolean(standardResumeInput.experiment?.checkpoint_ack_loss) !== standardCheckpointAckLoss
    || Boolean(standardResumeInput.experiment?.checkpoint_owner_ack_loss) !== standardCheckpointOwnerAckLoss
    || Boolean(standardResumeInput.experiment?.checkpoint_recovery_prefix) !== standardCheckpointRecoveryPrefix
    || Boolean(standardResumeInput.experiment?.public_checkpoint_prefix) !== standardPublicCheckpointPrefix) throw Error('STANDARD_FIXTURE_ORIGINAL_EXPERIMENT_CHANGED');
  assert.deepEqual(standardResumeInput.scenario, standardScenario, "Cold resume must preserve the initial fixture scenario");
  assert.equal(standardResumeInput.authorization.max_responses, standardScenario.max_responses, "Cold resume must preserve the original cumulative ceiling");
}
// This check precedes temporary roots, fixture installation, process creation
// and authorization time. No production ceiling or previous trial is modified.
const standardPreflight = selectedStandardComposedMode ? preflightStandardComposedFixture({
  model: loadStandardWorkflowAssets().model, scenario: standardScenario, stop: standardComposedStop }) : null;
if (standardResumeInput) {
  assert.equal(standardResumeInput.preflight.model_sha256, standardPreflight.model_sha256);
  assert.equal(standardResumeInput.preflight.scenario_sha256, standardPreflight.scenario_sha256);
  assert.equal(standardResumeInput.preflight.stop, standardComposedStop);
}
if (process.argv.includes("--standard-composed-preflight-only")) {
  if (!standardPreflight) throw Error("STANDARD_FIXTURE_PREFLIGHT_MODE_REQUIRED");
  console.log(JSON.stringify(standardPreflight)); process.exit(0);
}
const checkFlags = new Set([
  "--worker-persistence-only",
  "--native-answer-only",
  "--host-resource-activity-only", "--drift-git-readonly-only", "--cycle-plan-select-native-only",
  "--canonical-plan-work-only", "--drift-objective-mismatch-only", "--v2-only",
  "--native-human-port-only", "--historical-diagnostic-only", "--native-human-turn-only",
  "--checkpoint-only", "--large-checkpoint-only", "--journal-only",
  "--journal-preview-only", "--owned-only", "--native-ceiling-only", "--resume-only",
  "--worker-only", "--bpmn-control-only", "--native-permission-profile-only",
  "--drift-git-only", "--drift-contract-only",
  "--drift-finalize-contract-only", "--drift-published-rollback", "--drift-published-rollback-rediagnosis",
]);
const checkPrefixes = [
  "--native-epoch-mode=", "--native-initial-epoch-mode=", "--dataflow-mode=",
  "--native-post-assignment-mode=",
  "--drift-recovery-mode=", "--drift-finalize-mode=", "--drift-finalize-case=",
  "--drift-completion-mode=", "--drift-mode=", "--canonical-resume-native-mode=",
  "--standard-existing-open-work-mode=", "--standard-selected-root-mode=", "--standard-existing-complete-mode=",
  "--standard-existing-open-mode=", "--canonical-plan-selection-mode=", "--canonical-plan-readiness-mode=",
  "--canonical-plan-adoption-mode=", "--standard-spike-mode=", "--standard-mode-work-resume-mode=",
  "--standard-mode-work-mode=", "--standard-composed-mode=", "--drift-worker-mode=",
  "--cycle-plan-mode=", "--cycle-readiness-mode=", "--cycle-work-mode=",
  "--cycle-close-finalize-mode=", "--cycle-close-record-mode=", "--cycle-closure-mode=",
  "--cycle-audit-mode=", "--cycle-task-mode=", "--cycle-verification-mode=",
  "--cycle-validation-mode=", "--drift-cr-mode=", "--drift-cycle-mode=",
];
const allocationResumeChild = process.argv[2] === "--resume-allocation" && process.argv.length === 4;
const readOnlyStorageChild = process.argv[2]?.startsWith("--native-readonly-storage-create=") && process.argv.length >= 4;
const readOnlyRejectedChild = process.argv[2] === '--native-readonly-rejected-create=db-only' && process.argv.length === 4;
const startupScopeChild = process.argv[2] === '--native-startup-scope-create=db-only' && process.argv.length === 4;
if (!allocationResumeChild && !readOnlyStorageChild && !readOnlyRejectedChild && !startupScopeChild && !process.argv.slice(2).some(argument => checkFlags.has(argument)
  || checkPrefixes.some(prefix => argument.startsWith(prefix) && argument.length > prefix.length))) {
  throw Error("Select a focused execution fixture, for example --checkpoint-only or --standard-composed-mode=files");
}

const root = fs.mkdtempSync(path.join(os.tmpdir(), "aidn-agentic-execution-")), checks = [];
const businessRoots = [];
function retainComposedChild(controlRoot, label, child) {
  fs.writeFileSync(path.join(controlRoot, label + '.stdout.log'), child.stdout ?? '');
  fs.writeFileSync(path.join(controlRoot, label + '.stderr.log'), child.stderr ?? '');
  fs.writeFileSync(path.join(controlRoot, label + '.exit.json'), JSON.stringify({
    observed_at_utc: new Date().toISOString(), pid: child.pid ?? null, status: child.status, signal: child.signal,
    error_code: child.error?.code ?? null, stdout_bytes: Buffer.byteLength(child.stdout ?? ''),
    stderr_bytes: Buffer.byteLength(child.stderr ?? ''), resource_tree_closure: 'NOT_ESTABLISHED'
  }));
}
let serial = 0, completed = false;
const put = (base, name, text) => { const file = path.join(base, name); fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); return file; };
async function check(name, callback) { if (process.argv.includes("--host-resource-activity-only") && !name.startsWith("host resource activity:") && name !== "worker mixed private v2 authority stops at an operation boundary without native startup") return; if (process.argv.includes("--drift-git-readonly-only") && !name.startsWith("drift controlled Git ")) return; if (selectedCanonicalResumeNativeMode && !name.startsWith(`canonical resume native ${selectedCanonicalResumeNativeMode}:`)) return; if (selectedStandardExistingOpenWorkMode && !name.startsWith(`standard existing open work ${selectedStandardExistingOpenWorkMode}:`)) return; if (selectedPublishedChoiceMode && !name.startsWith(`standard selected root ${selectedPublishedChoiceMode}:`)) return; if (selectedStandardExistingCompleteMode && !name.startsWith(`standard existing complete ${selectedStandardExistingCompleteMode}:`)) return; if (selectedStandardExistingOpenMode && !name.startsWith(`standard existing open ${selectedStandardExistingOpenMode}:`)) return; if (process.argv.includes("--cycle-plan-select-native-only") && !name.startsWith("cycle plan selection native files:")) return; if (selectedCanonicalPlanSelectionMode && !name.startsWith(`cycle plan selection ${selectedCanonicalPlanSelectionMode}:`)) return; if (process.argv.includes("--canonical-plan-work-only") && !name.startsWith("canonical plan work files:")) return; if (selectedCanonicalPlanReadinessMode && !name.startsWith(`cycle plan readiness ${selectedCanonicalPlanReadinessMode}:`)) return; if (selectedCanonicalPlanAdoptionMode && !name.startsWith(`cycle plan adoption ${selectedCanonicalPlanAdoptionMode}:`)) return; if (process.argv.includes("--drift-objective-mismatch-only") && !name.startsWith("drift objective mismatch:")) return; if (selectedSpikeMode && !name.startsWith("standard spike:")) return; if (selectedModeWorkResumeMode && !name.startsWith("standard mode resume:")) return; if (selectedModeWorkMode && !name.startsWith("standard mode analysis:")) return; if (selectedStandardComposedMode && !name.startsWith(`standard composed ${selectedStandardComposedMode}:`)) return; if (process.argv.includes("--v2-only") && !name.startsWith("v2 ")) return;
  if (process.argv.includes("--native-human-port-only") && !name.startsWith("native human port:")) return;
  if (process.argv.includes("--native-answer-only") && !name.startsWith("native answer:")) return;
  if (process.argv.includes("--bpmn-control-only") && !name.startsWith("explicit pinned host scenario drives XML")) return;
  if (process.argv.includes("--native-permission-profile-only") && !name.startsWith("explicit pinned host scenario drives XML")
    && !name.startsWith("typed native permission null defaults")
    && name !== "stop without retry and retain partial: changed default permission profile") return;
  if (process.argv.includes("--historical-diagnostic-only") && !name.startsWith("historical diagnostic:")) return;
  if (process.argv.includes("--native-human-turn-only") && !name.startsWith("worker private before-turn")) return;
  if (publishedRollbackCase && !name.startsWith("drift published rollback:")) return;
  if (driftWorkerMode && !name.startsWith("drift worker current human:")) return;
  const epochMode = process.argv.find(value => value.startsWith("--native-epoch-mode="))?.slice("--native-epoch-mode=".length);
  if (epochMode && !["dual", "db-only"].includes(epochMode)) throw Error("NATIVE_EPOCH_FIXTURE_MODE_INVALID");
  if (epochMode && !name.startsWith(`native epoch ${epochMode}:`)) return;
  const initialEpochMode = process.argv.find(value => value.startsWith("--native-initial-epoch-mode="))?.slice("--native-initial-epoch-mode=".length);
  if (initialEpochMode && !["dual", "db-only"].includes(initialEpochMode)) throw Error("NATIVE_EPOCH_FIXTURE_MODE_INVALID");
  if (initialEpochMode && !name.startsWith(`native initial epoch ${initialEpochMode}:`)) return;
  if (selectedCyclePlanMode && !name.startsWith(`cycle plan ${selectedCyclePlanMode}`)) return;
  if (selectedCycleReadinessMode && !name.startsWith(`cycle readiness ${selectedCycleReadinessMode}:`)) return;
  if (selectedCycleWorkMode && !name.startsWith(`cycle work ${selectedCycleWorkMode}:`)) return;
  if (selectedCycleCloseFinalizeMode && !name.startsWith(`cycle close finalize ${selectedCycleCloseFinalizeMode}:`)) return;
  if (selectedCycleCloseRecordMode && !name.startsWith(`cycle close record ${selectedCycleCloseRecordMode}:`)) return;
  if (selectedCycleClosureMode && !name.startsWith(`cycle closure ${selectedCycleClosureMode}:`)) return;
  if (selectedCycleAuditMode && !name.startsWith(`cycle audit ${selectedCycleAuditMode}:`)) return;
  if (selectedCycleTaskMode && !name.startsWith(`cycle tasks ${selectedCycleTaskMode}:`)) return;
  if (selectedCycleVerificationMode && !name.startsWith(`cycle verification ${selectedCycleVerificationMode}:`)) return;
  if (selectedCycleValidationMode && !name.startsWith(`cycle validation ${selectedCycleValidationMode}:`)) return;
  if (selectedChangeRequestMode && !name.startsWith(`drift CR ${selectedChangeRequestMode}:`)) return;
  if (selectedRecoveryCycleMode && !name.startsWith(`drift cycle ${selectedRecoveryCycleMode}:`)) return;
  if (process.argv.includes("--checkpoint-only") && !name.startsWith("checkpoint ")) return;
  if (process.argv.includes("--large-checkpoint-only") && !name.startsWith("journal large checkpoint")) return;
  if (process.argv.includes("--journal-only") && !name.startsWith("journal ")) return;
  if (process.argv.includes("--journal-preview-only") && !name.startsWith("journal preview ")) return;
  if (process.argv.includes("--owned-only") && !/^(journal |owned )/.test(name)) return;
  if (process.argv.includes("--native-ceiling-only") && !name.startsWith("owned Native response ceiling:")) return;
  if (process.argv.includes("--resume-only") && !name.startsWith("resume ")) return;
  if (process.argv.includes("--worker-persistence-only") && !name.startsWith("worker persistence:")) return;
  if (process.argv.includes("--worker-only") && !name.startsWith("worker ")) return;
  if (process.argv.includes("--mixed-only") && !name.startsWith("mixed ")) return;
  if (process.argv.includes("--nonmixed-only") && /^(mixed |drift |dataflow |cycle plan |cycle readiness |cycle work |cycle validation |cycle verification |cycle tasks |cycle audit |cycle closure |cycle close record |cycle close finalize )/.test(name)) return;
  const dataflowMode = process.argv.find(value => value.startsWith("--dataflow-mode="))?.slice("--dataflow-mode=".length);
  if (dataflowMode && !name.startsWith(`dataflow ${dataflowMode}:`)) return;
  const recoveryMode = process.argv.find(value => value.startsWith("--drift-recovery-mode="))?.slice("--drift-recovery-mode=".length);
  if (recoveryMode && !name.startsWith(`drift recovery ${recoveryMode}:`)) return;
  if (process.argv.includes("--drift-only") && !name.startsWith("drift ")) return;
  if (process.argv.includes("--drift-git-only") && !name.startsWith("drift controlled Git")) return;
  if (process.argv.includes("--drift-contract-only") && !name.startsWith("drift contract ")) return;
  if (process.argv.includes("--drift-finalize-contract-only") && !name.startsWith("drift finalization contract ")) return;
  const finalizeMode = process.argv.find(value => value.startsWith("--drift-finalize-mode="))?.slice(22);
  if (finalizeMode && !name.startsWith(`drift finalize ${finalizeMode}:`)) return;
  const finalizeCase = process.argv.find(value => value.startsWith("--drift-finalize-case="))?.slice(22);
  if (finalizeCase && !name.startsWith(`drift finalization ${finalizeCase}:`)) return;
  const completionMode = process.argv.find(value => value.startsWith("--drift-completion-mode="))?.slice("--drift-completion-mode=".length);
  if (completionMode && !name.startsWith(`drift completion ${completionMode}:`)) return;
  const driftMode = process.argv.find(value => value.startsWith("--drift-mode="))?.slice(13);
  if (driftMode && !name.startsWith(`drift ${driftMode}:`)) return;
  await callback(); checks.push(name); console.log("PASS " + name); }
function fixture(options = {}) {
  const base = path.join(root, "case-" + ++serial), targetRoot = options.projectRoot ?? path.join(base, "project"), packageRoot = path.join(base, "package");
  fs.mkdirSync(base, { recursive: true });
  fs.mkdirSync(targetRoot, { recursive: true });
  if (options.git) {
    const emptyHooks = path.join(base, "empty-hooks"); fs.mkdirSync(emptyHooks);
    for (const args of [["init", "-b", "main"], ["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "--allow-empty", "-m", "fixture"]]) {
      const result = spawnSync("git", ["-c", "core.hooksPath=" + emptyHooks, ...args], { cwd: targetRoot, encoding: "utf8", shell: false }); assert.equal(result.status, 0, result.stderr);
    }
  }
  let block;
  if (options.projectRoot) block = fs.readFileSync(path.join(targetRoot, "AGENTS.md"), "utf8");
  else {
  const version = fs.readFileSync(new URL("../../VERSION", import.meta.url), "utf8").trim();
  put(packageRoot, "VERSION", version + "\n"); put(packageRoot, "bin/aidn.mjs", "// fixture, never executed\n");
  applyAuthorization(planAuthorization({ targetRoot, action: "authorize" }));
  const identity = resolveActivationTarget({ targetRoot }), assets = {};
  for (const name of [".codex/hooks/aidn-hook-runtime.mjs", ".codex/hooks/aidn-session-start.mjs", ".codex/hooks/aidn-pre-tool-use.mjs", ".agents/skills/context-reload/SKILL.md", ".agents/skills/start-session/SKILL.md"]) {
    const text = "Neutral fixture\n"; put(targetRoot, name, text); assets[name] = { kind: "file", current: Buffer.from(text).toString("base64") };
  }
  block = options.agentsText ?? "<!-- CODEX-AUDIT-WORKFLOW START -->\nNeutral fixture\n<!-- CODEX-AUDIT-WORKFLOW END -->";
  put(targetRoot, "AGENTS.md", block); assets["AGENTS.md"] = { kind: "agents-block", current: block };
  const hooks = ["SessionStart", "PreToolUse"].map(event => ({ event, group: { matcher: "fixture" }, hook: { type: "command", command: "echo fixture" } }));
  put(targetRoot, ".codex/hooks.json", JSON.stringify({ hooks: Object.fromEntries(hooks.map(h => [h.event, [{ ...h.group, hooks: [h.hook] }]])) }));
  assets[".codex/hooks.json"] = { kind: "hooks", current: hooks };
  const receipt = { schema_version: 1, scope: "codex-integration", root_id: identity.root_id,
    package: { root: packageRoot, version, entry: "bin/aidn.mjs", entry_sha256: artifactContentHash(fs.readFileSync(path.join(packageRoot, "bin/aidn.mjs"), "utf8")), version_sha256: artifactContentHash(version + "\n") },
    assets, last_transaction: "a".repeat(32), last_action: "install", activation: { mode: identity.scope, authority_id: identity.authority_id } };
  const tx = { schema_version: 1, id: receipt.last_transaction, scope: "codex-integration", root_id: identity.root_id, status: "complete", operations: [], receipt_after: receipt };
  const seal = value => JSON.stringify({ ...value, integrity_sha256: shadowHash(value) });
  put(targetRoot, `.aidn/install/transactions/${tx.id}.json`, seal(tx)); put(targetRoot, ".aidn/install/receipt.json", seal(receipt));
  }
  assert.equal(readActivation({ targetRoot }).state, "active");
  const dirs = Object.fromEntries(["product", "control", "review", "home"].map(name => [name, name === "product" ? path.join(targetRoot, name) : path.join(base, name)]));
  // Canonical fixture preconditions may already contain the selected branch product.
  // Other owned control directories retain their fresh-directory precondition.
  for (const [name, directory] of Object.entries(dirs)) fs.mkdirSync(directory, { recursive: name === "product" });
  put(dirs.product, "app.mjs", "export const value = 1;\n");
  const model = JSON.parse(fs.readFileSync(new URL("../../tests/fixtures/agentic-process/compatible-work-and-review.json", import.meta.url)));
  model.policies[0].allowed_permissions.push("write:product");
  const pin = (name, text) => { const file = put(base, name, text); return { path: file, sha256: sha(text) }; };
  const configuration = { contract_version: "agentic-process-execution.v1", instance_id: "case", target_root: targetRoot,
    implementation_sha256: agenticProcessImplementationPins().sha256,
    product_root: dirs.product, control_root: dirs.control, review_root: dirs.review, product_files: ["app.mjs"],
    model: pin("model.json", JSON.stringify(model)), criteria: pin("criteria.md", "Value must be 2 after implementation."),
    authorities: { project: { path: path.join(targetRoot, "AGENTS.md"), sha256: sha(block) } },
    skills: { architecture: pin("architecture.md", "Inspect and preserve architecture."), tests: pin("tests.md", "Check the explicit criteria.") },
    instructions: { analyze: "Analyze the change.", implement: "Change value to 2.", review: "Review without correcting the work." },
    native: { executable: process.execPath, sha256: sha(fs.readFileSync(process.execPath)), home: dirs.home, tool_roots: [],
      hook_hashes: { work: ["sha256:" + "a".repeat(64), "sha256:" + "b".repeat(64)], review: [] }, model: "fixture-model", effort: "medium",
      startup: { mcp_server_ids: [], plugin_ids: [], app_ids: [], environment_override_names: [], environment_names: [...CODEX_STARTUP_ENVIRONMENT_PROFILES.worker],
        log_dir: dirs.control, sqlite_home: dirs.control } },
  };
  const authorize = () => { const at = Date.now(); return { approved: true, model_allowed: true, authorized_at_ms: at, global_deadline_ms: at + 60000,
    workflow_deadline_ms: at + 60000, max_turn_ms: 10000,
    max_responses: 6, max_bytes: 10 * 1024 * 1024, configuration_sha256: shadowHash(configuration) }; };
  return { configuration, authorize, base, dirs };
}
function persistenceFixture(f, backend, stateMode) {
  const targetRoot = f.configuration.target_root;
  put(targetRoot, ".aidn/config.json", JSON.stringify({ runtime: { stateMode, persistence: { backend,
    ...(backend === "postgres" ? { connectionRef: "env:AIDN_TEST_DB" } : {}) } } }));
  f.environment = { ...createCodexHostEnvironment(), AIDN_TEST_DB: "postgresql://fixture:fixture@127.0.0.1/never-connected" };
  if (backend === "sqlite") {
    if (stateMode !== "files") createArtifactStore({ sqliteFile: path.join(targetRoot, ".aidn/runtime/index/workflow-index.sqlite") }).close();
    return;
  }
  f.pgState = put(f.base, "postgres-state.json", JSON.stringify({ scope: resolveRuntimeProjectContext({ targetRoot }).runtime_scope_id,
    commits: 0, tables: { artifacts: [], artifact_blobs: [], runtime_heads: [] }, queries: [] }));
  f.artifactStoreFactory = options => createProjectArtifactStore({ ...options, workerRunner(executable, args, settings) {
    assert.match(args[0], /project-artifact-store-worker\.mjs$/);
    assert.equal(settings.env.AIDN_TEST_DB, f.environment.AIDN_TEST_DB);
    return spawnSync(executable, [fileURLToPath(new URL("agentic-postgres-worker-fixture.mjs", import.meta.url))],
      { ...settings, env: { ...settings.env, AIDN_TEST_PG_STATE: f.pgState } });
  } });
}
function mutatePg(f, changes) { const state = JSON.parse(fs.readFileSync(f.pgState)); Object.assign(state, changes); fs.writeFileSync(f.pgState, JSON.stringify(state)); }
async function run(f, options = {}) {
  const t = transport(f, options), auth = f.authorize();
  if (options.maxResponses) auth.max_responses = options.maxResponses;
  if (options.silence) auth.max_turn_ms = 25;
  const result = await createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory,
    ...(f.artifactStoreFactory ? { artifactStoreFactory: f.artifactStoreFactory } : {}), ...(f.environment ? { environment: f.environment } : {}) }).run({ execute: true, authorization: auth, signal: options.signal });
  assert.equal(t.sessions.every(session => session.closed), true);
  for (const session of t.sessions.filter(row => Object.hasOwn(row, "threadStartTimeoutMs"))) {
    assert.equal(session.threadStartTimeoutMs, auth.max_turn_ms);
  }
  assert.equal(fs.existsSync(path.join(f.dirs.control, "case/RESULT.json")), !result.seal?.startsWith("STDOUT_ONLY"));
  return { result, ...t };
}

function journalFixture(options = {}) {
  const f = fixture({ git: options.git }), model = JSON.parse(fs.readFileSync(f.configuration.model.path));
  if (options.stateMode) persistenceFixture(f, "sqlite", options.stateMode);
  model.contract_version = "agentic-process-model.v2"; model.operation_pins = {};
  if (options.largeCheckpoint) {
    // Keep the authored model below 256 KiB. Three actual results and their
    // assignments grow the canonical instance past that boundary.
    const permissions = Array.from({ length: 123 }, (_, i) => `read:${i}:`.padEnd(256, "x"));
    for (let i = 0; i < 8; i++) model.policies.push({ ...model.policies[0], id: `unused_${i}`, allowed_permissions: ["read:product", ...permissions] });
  }
  if (options.waitAtEntry) {
    const activity = model.nodes.find(node => node.kind === "activity");
    model.nodes.push({ id: "external_wait", kind: "event", participant_ref: activity.participant_ref, branches: [
      { flow_id: "continue", node_id: model.entry, event_key: "continue_snapshot" }, { flow_id: "check", node_id: "late_check", event_key: "check_snapshot" }] },
      { ...activity, id: "late_check" }); model.entry = "external_wait";
  } else if (options.wait) {
    const activity = model.nodes.find(node => node.kind === "activity");
    const review = model.nodes.find(node => node.kind === "activity" && model.policies.find(policy => policy.id === node.policy_ref)?.independent_review);
    model.nodes.push({ id: "journal_wait", kind: "sequence", participant_ref: activity.participant_ref, children: [model.entry, "external_wait"] },
      { id: "external_wait", kind: "event", participant_ref: activity.participant_ref, branches: [
        { flow_id: "review", node_id: "late_review", event_key: "review_snapshot" }, { flow_id: "cancel", node_id: "late_cancel", event_key: "cancel_snapshot" }] },
      { ...(options.resumeReview ? review : activity), id: "late_review" }, { ...activity, id: "late_cancel" });
    model.entry = "journal_wait";
  }
  fs.writeFileSync(f.configuration.model.path, JSON.stringify(model)); f.configuration.model.sha256 = sha(JSON.stringify(model));
  const worker = fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url));
  f.configuration.controller = { node_sha256: sha(fs.readFileSync(process.execPath)), worker_sha256: sha(fs.readFileSync(worker)),
    helper_path: "fixture", helper_sha256: "a".repeat(64), helper_source_sha256: "b".repeat(64) };
  const key = Buffer.alloc(32, 73), t = transport(f, options), controllerFactory = journalController(f, t, options);
  const open = (readSigningKey = () => key, nativeAuthorizationSource = options.nativeAuthorizationSource) => createJournaledNativeAllocation({ configuration: f.configuration, readSigningKey, nativeAuthorizationSource,
    ...(f.environment ? { environment: f.environment } : {}), ...(options.controlSource ? { controlSource: options.controlSource } : {}) }, { controllerFactory });
  Object.assign(f, { key, t, open, actor: open() }); return f;
}
function journalController(f, t, options = {}) {
  return () => ({ async checkAvailability() { return { available: true }; },
    async run(request, { onEvent }) {
      f.launches = (f.launches ?? 0) + 1; await options.beforeWorker?.(f);
      if (options.controllerFailure) throw Object.assign(new Error("FIXTURE_CONTROLLER_INTERRUPTED"), { code: "FIXTURE_CONTROLLER_INTERRUPTED" });
      const sent = JSON.parse(request.stdin);
      options.mutateAdmission?.(sent.allocation, f);
      if (options.startupScopeFailure) {
        // Controlled pre-assignment worker failure; no Native RPC is opened.
        await onEvent({ type: "stdout", bytes: Buffer.from(JSON.stringify({ contract_version: "agentic-process-execution-result.v1",
          status: "FAILED", first_failure: "ARTIFACT_CANONICAL_SCOPE_MISSING_OR_AMBIGUOUS", global_deadline_ms: sent.authorization.global_deadline_ms,
          responses_observed: null, consumption: "UNKNOWN_AFTER_UNHANDLED_WORKER_ERROR", native_parent_closure: null,
          process_tree_closure: "OUTER_CONTROLLER_REQUIRED", retry: false })) });
        return { outcome: "failed", reason_code: "FIXTURE_STARTUP_SCOPE_FAILURE", termination_state: "confirmed", termination_proof: { active_processes: 0 } };
      }
      if (options.independentDriftWorker && f.launches >= 2) {
        return runIndependentDriftWorker({ request, sent, f, options, onEvent });
      }
      if (options.realWorker) {
        const child = spawnSync(process.execPath, [fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url))], {
          input: JSON.stringify(sent), env: request.env, cwd: request.cwd, encoding: "utf8", shell: false, timeout: 30000,
        });
        f.worker = { status: child.status, stderr: child.stderr, stdout: child.stdout };
        await onEvent({ type: "stdout", bytes: Buffer.from(child.stdout) });
        return { outcome: "completed", termination_state: "confirmed", termination_proof: { active_processes: 0 } };
      }
      let native;
      const allocationAuthority = createNativeAllocationWorkerAuthority({ configuration: f.configuration, authorization: sent.authorization, admission: sent.allocation,
        readProductSha256: () => native.preview().product_sha256, ...(f.environment ? { environment: f.environment } : {}) });
      const observedAuthority = options.observePreparationFailure ? observeFixtureNativePreparation(allocationAuthority.processAuthority,
        { controlRoot: request.cwd, generation: sent.allocation.generation }) : allocationAuthority.processAuthority;
      const generation = sent.allocation.generation;
      const cancellation = options.cancelWorkerGeneration === generation ? new AbortController() : null;
      const processAuthority = cancellation === null ? observedAuthority : Object.freeze({
        ...observedAuthority,
        readExecutionAuthority() {
          // The worker opens this directory before reading the retained instance.
          // Its next authority read is in activity preparation, before assignment.
          const workerOutput = path.join(f.configuration.control_root, f.configuration.instance_id + '.g' + generation);
          if (!cancellation.signal.aborted && fs.existsSync(workerOutput)) {
            cancellation.abort();
            cancellation.signal.throwIfAborted();
          }
          return observedAuthority.readExecutionAuthority();
        },
      });
      native = createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory, allocationAuthority, processAuthority, ...(f.environment ? { environment: f.environment } : {}) });
      const result = await native.run({ execute: true, authorization: sent.authorization, signal: cancellation?.signal });
      await options.afterWorker?.(f, result);
      await onEvent({ type: "stdout", bytes: Buffer.from(JSON.stringify(result)) });
      return { outcome: options.postAssignmentReturnFailure ? "failed" : "completed",
        ...(options.postAssignmentReturnFailure ? { reason_code: "FIXTURE_POST_NATIVE_RETURN_FAILURE" } : {}),
        termination_state: options.treeUnknown ? "unknown" : "confirmed", termination_proof: options.treeUnknown ? null : { active_processes: 0 } };
    } });
}
async function readyResumeFixture(options = {}) {
  let claim = null;
  const controlSource = { async read() { return claim; }, async verify({ source }) {
    assert.deepEqual(source, claim); return { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) };
  } };
  const f = journalFixture({ ...options, wait: true, resumeReview: true, git: true, controlSource });
  f.auth = f.authorize(); f.auth.global_deadline_ms += 180000; f.auth.workflow_deadline_ms += 180000;
  const first = await f.actor.run({ execute: true, authorization: f.auth });
  assert.equal(first.status, "WAITING", first.first_failure ?? first.owned_result?.first_failure);
  const state = f.actor.readCheckpoint(1).state.instance, frame = inspectAgenticProcess(state).occurrences.find(row => row.node_id === "external_wait");
  f.request = f.actor.prepareControl(frame.occurrence_id);
  claim = { contract_version: "process-control-source.v1", source_kind: "external", authority_id: "fixture_review", source_event_id: "review-1",
    subject_sha256: "a".repeat(64), request_sha256: shadowHash(f.request), event_key: "review_snapshot", payload_sha256: "b".repeat(64), evidence_refs: [{ ref: "provider:review-1", sha256: "c".repeat(64) }] };
  f.claim = claim;
  if (options.uncaptured) return f;
  f.capture = await f.actor.captureControl({ occurrenceId: frame.occurrence_id, sourceRef: "review", write: true });
  if (!options.undelivered) await f.actor.deliverControl(f.capture.inbox_id, { write: true });
  return f;
}
function mixedFixture(stateMode = "dual", options = {}) {
  const projectRoot = options.projectRoot ?? createFreshStandardWorkflowFixture(stateMode, businessRoots), f = fixture({ projectRoot }), original = JSON.parse(fs.readFileSync(f.configuration.model.path));
  if (options.projectRoot) businessRoots.push(projectRoot);
  const op = (id, binding_ref) => ({ id, kind: "operation", participant_ref: "delivery", binding_ref });
  const native = id => original.nodes.find(node => node.id === id);
  original.policies[0].allowed_permissions = ["read:product"];
  const model = { ...original, contract_version: "agentic-process-model.v2", model_id: "actual-mixed-bootstrap-fixture", revision: 1,
    roles: original.roles.filter(role => role.id !== "implementation"), entry: "mixed",
    operation_pins: Object.fromEntries(standardWorkflowOperationBindings().filter(binding => ["context_reload", "session_admit", "session_initialize"].includes(binding.id)).map(binding => [binding.id, shadowHash(binding)])),
    nodes: [{ id: "mixed", kind: "sequence", participant_ref: "delivery", children: ["reload", "admit", "initialize", "analyze", "after_native", "external_wait"] },
      op("reload", "context_reload"), op("admit", "session_admit"), op("initialize", "session_initialize"), native("analyze"), op("after_native", "context_reload"),
      { id: "external_wait", kind: "event", participant_ref: "delivery", branches: [
        { flow_id: "review", node_id: "review_path", event_key: "review_snapshot" }, { flow_id: "finish", node_id: "finish_without_review", event_key: "finish_snapshot" }] },
      { id: "review_path", kind: "sequence", participant_ref: "delivery", children: ["review", "after_review"] }, native("review"),
      op("after_review", "context_reload"), op("finish_without_review", "context_reload")] };
  if (options.cancelWorkerGeneration) {
    // A deterministic operation separates the two allocations without making
    // this checkpoint test depend on the external control port.
    const sequence = model.nodes[0];
    sequence.children = ["reload", "admit", "initialize", "analyze", "after_native", "review", "after_review"];
    model.nodes = model.nodes.filter(node => node === sequence || sequence.children.includes(node.id));
  }
  fs.writeFileSync(f.configuration.model.path, JSON.stringify(model)); f.configuration.model.sha256 = sha(JSON.stringify(model));
  if (options.drift) {
    model.roles.find(row => row.id === "analysis").skills = ["drift-check"];
    model.operation_pins.drift_report_evaluate = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "drift_report_evaluate"));
    model.nodes = [
      { id: "mixed", kind: "sequence", participant_ref: "delivery", children: ["reload", "admit", "initialize", "analyze", "evaluate", "route_drift"] },
      op("reload", "context_reload"), op("admit", "session_admit"), op("initialize", "session_initialize"), native("analyze"), op("evaluate", "drift_report_evaluate"),
      { id: "route_drift", kind: "xor", participant_ref: "delivery", branches: [
        { flow_id: "recovery", node_id: "recovery_pending", condition: "drift_recovery_required" }, { flow_id: "finalize", node_id: "finalization_pending", condition: null }] },
      ...["recovery_pending", "finalization_pending"].map((id, index) => ({ id, kind: "event", participant_ref: "delivery", branches: [
        { flow_id: "continue", node_id: `end_${index}_continue`, event_key: "continue_snapshot" }, { flow_id: "stop", node_id: `end_${index}_stop`, event_key: "stop_snapshot" }] })),
      ...[0, 1].flatMap(index => [op(`end_${index}_continue`, "context_reload"), op(`end_${index}_stop`, "context_reload")]) ];
    const content = fs.readFileSync(new URL("../../scaffold/codex/aidn-drift-check/SKILL.md", import.meta.url));
    f.configuration.skills["drift-check"] = { path: put(f.base, "package/drift-check.md", content), sha256: sha(content) };
    f.configuration.activity_outputs = { analyze: "standard-drift-report.v1" };
    if (options.finalize) {
      model.operation_pins.drift_check_finalize = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "drift_check_finalize"));
      model.nodes = [{ id: "mixed", kind: "sequence", participant_ref: "delivery", children: ["reload", "admit", "initialize", "analyze", "evaluate", "finalize"] },
        ...model.nodes.filter(row => ["reload", "admit", "initialize", "analyze", "evaluate"].includes(row.id)), op("finalize", "drift_check_finalize")];
    }
    if (options.dataBindings) {
      model.operation_pins.mode_decision = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "mode_decision"));
      model.operation_pins.session_mode_apply = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "session_mode_apply"));
      // R05 observes an admitted mode. The dataflow fixture must make its real
      // human choice and application before asking for that observation.
      model.nodes[0].children.splice(3, 0, "choose_mode", "apply_mode");
      model.nodes.push(op("choose_mode", "mode_decision"), op("apply_mode", "session_mode_apply"));
      model.data_bindings = { contract_version: "process-data-bindings.v1", parameter_keys: ["session"], inputs: [
        { node_id: "reload", fields: {} }, { node_id: "admit", fields: {} },
        { node_id: "initialize", fields: Object.fromEntries(["session_id", "session_branch", "objective"].map(name => [name, { source: "parameter", key: "session", path: [name] }])) },
        { node_id: "evaluate", fields: { report_occurrence_id: { source: "occurrence_id", node_id: "analyze" } } },
        { node_id: "finalize", fields: { evaluation_operation_id: { source: "operation_id", node_id: "evaluate" } } },
        { node_id: "choose_mode", fields: { session_id: options.inputSource === "operation_input"
          ? { source: "operation_input", node_id: "initialize", path: ["session_id"] }
          : { source: "operation_output", node_id: "initialize", path: ["observations", "postconditions", "admission", "active_session"] } } },
        { node_id: "apply_mode", fields: { decision_operation_id: { source: "operation_id", node_id: "choose_mode" } } },
      ] };
    }
    if (options.recovery) {
      for (const id of ["drift_recovery_decision", options.objectiveFinalize ? "drift_check_finalize" : "drift_recovery_record"]) model.operation_pins[id] = shadowHash(standardWorkflowOperationBindings().find(row => row.id === id));
      model.nodes = [{ id: "mixed", kind: "sequence", participant_ref: "delivery", children: ["reload", "admit", "initialize", "analyze", "evaluate", "decide", "record", "recovery_action_pending"] },
        ...model.nodes.filter(row => ["reload", "admit", "initialize", "analyze", "evaluate"].includes(row.id)),
        op("decide", "drift_recovery_decision"), op("record", options.objectiveFinalize ? "drift_check_finalize" : "drift_recovery_record"),
        { id: "recovery_action_pending", kind: "event", participant_ref: "delivery", branches: [
          { flow_id: "executed", node_id: "action_executed", event_key: "executed" }, { flow_id: "cancel", node_id: "action_cancelled", event_key: "cancelled" }] },
        op("action_executed", "context_reload"), op("action_cancelled", "context_reload")];
      model.data_bindings = { contract_version: "process-data-bindings.v1", parameter_keys: ["session"], inputs: [
        { node_id: "reload", fields: {} }, { node_id: "admit", fields: {} },
        { node_id: "initialize", fields: Object.fromEntries(["session_id", "session_branch", "objective"].map(name => [name, { source: "parameter", key: "session", path: [name] }])) },
        { node_id: "evaluate", fields: { report_occurrence_id: { source: "occurrence_id", node_id: "analyze" } } },
        { node_id: "decide", fields: { evaluation_operation_id: { source: "operation_id", node_id: "evaluate" } } },
        { node_id: "record", fields: options.objectiveFinalize ? { evaluation_operation_id: { source: "operation_id", node_id: "evaluate" } }
          : { decision_operation_id: { source: "operation_id", node_id: "decide" } } },
        { node_id: "action_executed", fields: {} }, { node_id: "action_cancelled", fields: {} },
      ] };
      if (options.publishedFreshDiagnosis) {
        attachFreshDiagnosisFixture({ model, published: loadStandardWorkflowAssets().model, configuration: f.configuration });
      } else if (options.publishedCorrectiveDrift) {
        const target = loadStandardWorkflowAssets().model.call_targets.find(row => row.model_id === "aidn-standard-corrective-drift");
        const { model: child, ...identity } = target;
        model.participants = child.participants;
        model.nodes = model.nodes.filter(row => row.id !== "decide");
        for (const node of model.nodes) node.participant_ref = child.participants[0].id;
        model.nodes[0].children = model.nodes[0].children.filter(id => id !== "decide");
        const record = model.nodes.find(row => row.id === "record");
        delete record.binding_ref;
        Object.assign(record, { kind: "call", target: identity });
        delete model.operation_pins.drift_recovery_decision;
        delete model.operation_pins.drift_check_finalize;
        model.call_targets = [target];
        model.data_bindings.contract_version = "process-data-bindings.v4";
        model.data_bindings.inputs = model.data_bindings.inputs.filter(row => row.node_id !== "decide");
        if (options.publishedCheckpoint) {
          const checkpoint = op("checkpoint", "cycle_checkpoint_finalize");
          checkpoint.participant_ref = child.participants[0].id;
          model.nodes.push(checkpoint);
          model.nodes[0].children.splice(-1, 0, checkpoint.id);
          model.operation_pins.cycle_checkpoint_finalize = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "cycle_checkpoint_finalize"));
          model.data_bindings.inputs.push({ node_id: checkpoint.id, fields: {
            session_id: { source: "operation_input", node_id: "initialize", path: ["session_id"] },
            cycle_id: { source: "literal", value: "C001" },
            evaluation_operation_id: { source: "operation_id", node_id: "evaluate" },
          } });
        }
      } else if (options.publishedRecoveryCall) {
        const target = loadStandardWorkflowAssets().model.call_targets.find(row => row.model_id === "aidn-standard-drift-recovery");
        const { model: recoveryModel, ...identity } = target;
        model.participants = recoveryModel.participants;
        for (const node of model.nodes) node.participant_ref = recoveryModel.participants[0].id;
        const record = model.nodes.find(row => row.id === "record");
        delete record.binding_ref;
        Object.assign(record, { kind: "call", target: identity });
        delete model.operation_pins.drift_recovery_record;
        model.call_targets = [target];
        model.data_bindings.contract_version = "process-data-bindings.v4";
        if (options.publishedRollback) {
          const checkpoint = op("checkpoint", "cycle_checkpoint_finalize");
          checkpoint.participant_ref = recoveryModel.participants[0].id;
          model.nodes.push(checkpoint);
          model.nodes[0].children.splice(3, 0, checkpoint.id);
          model.operation_pins.cycle_checkpoint_finalize = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "cycle_checkpoint_finalize"));
          model.data_bindings.inputs.push({ node_id: checkpoint.id, fields: {
            session_id: { source: "operation_input", node_id: "initialize", path: ["session_id"] },
            cycle_id: { source: "literal", value: "C001" },
          } });
          if (options.rollbackRediagnosis) {
            const participant_ref = checkpoint.participant_ref;
            model.nodes.find(row => row.id === "analyze").id = "closure_drift_report";
            model.nodes[0].children = ["reload", "admit", "initialize", "checkpoint", "closure_drift_loop", "recovery_action_pending"];
            model.nodes.push(
              { id: "closure_drift_loop", kind: "loop", participant_ref, child: "closure_drift_iteration", until: "drift_check_completed", max_iterations: 2 },
              { id: "closure_drift_iteration", kind: "sequence", participant_ref, children: ["closure_drift_report", "evaluate", "rollback_result_route"] },
              { id: "rollback_result_route", kind: "xor", participant_ref, branches: [
                { flow_id: "recover", node_id: "rollback_recovery", condition: "drift_present" },
                { flow_id: "finish", node_id: "rediagnosis_finalize", condition: null },
              ] },
              { id: "rollback_recovery", kind: "sequence", participant_ref, children: ["decide", "record"] },
              { ...op("rediagnosis_finalize", "drift_check_finalize"), participant_ref },
            );
            model.operation_pins.drift_check_finalize = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "drift_check_finalize"));
            model.data_bindings.inputs.find(row => row.node_id === "evaluate").fields.report_occurrence_id.node_id = "closure_drift_report";
            model.data_bindings.inputs.push({ node_id: "rediagnosis_finalize", fields: { evaluation_operation_id: { source: "operation_id", node_id: "evaluate" } } });
            f.configuration.activity_outputs = { closure_drift_report: "standard-drift-report.v1" };
          }
        }
      } else if (options.changeRequest) {
        model.operation_pins.drift_change_request_record = shadowHash(standardWorkflowOperationBindings().find(row => row.id === "drift_change_request_record"));
        model.nodes[0].children.splice(-1, 0, "change_request"); model.nodes.push(op("change_request", "drift_change_request_record"));
        model.data_bindings.inputs.push({ node_id: "change_request", fields: { recovery_record_operation_id: { source: "operation_id", node_id: "record" } } });
      }
      if (options.recoveryCycle) {
        for (const [node, binding] of [["recovery_context", "drift_recovery_context_refresh"], ["checkpoint", "drift_recovery_checkpoint_observe"], ["recovery_cycle", "drift_recovery_cycle_initialize"]]) {
          model.operation_pins[binding] = shadowHash(standardWorkflowOperationBindings().find(row => row.id === binding)); model.nodes.push(op(node, binding));
        }
        model.nodes[0].children.splice(-1, 0, "recovery_context", "checkpoint", "recovery_cycle");
        model.data_bindings.parameter_keys.push("cycle");
        model.data_bindings.inputs.push(
          { node_id: "recovery_context", fields: { recovery_operation_id: { source: "operation_id", node_id: options.changeRequest ? "change_request" : "record" } } },
          { node_id: "checkpoint", fields: { context_operation_id: { source: "operation_id", node_id: "recovery_context" } } },
          { node_id: "recovery_cycle", fields: { checkpoint_operation_id: { source: "operation_id", node_id: "checkpoint" }, ...Object.fromEntries(["cycle_id", "cycle_type", "title"].map(key => [key, { source: "parameter", key: "cycle", path: [key] }])) } });
      }
    }
    fs.writeFileSync(f.configuration.model.path, JSON.stringify(model)); f.configuration.model.sha256 = sha(JSON.stringify(model));
  }
  if (options.planning) {
    model.roles = model.roles.filter(row => row.id === "analysis"); model.roles[0].skills = ["cycle-create"];
    model.nodes = [{ id: "mixed", kind: "sequence", participant_ref: "delivery", children: ["reload", "admit", "initialize", "analyze", "plan_evaluate", "plan_record", "plan_wait"] },
      op("reload", "context_reload"), op("admit", "session_admit"), op("initialize", "session_initialize"), native("analyze"), op("plan_evaluate", "cycle_plan_evaluate"), op("plan_record", "cycle_plan_record"),
      { id: "plan_wait", kind: "event", participant_ref: "delivery", branches: [{ flow_id: "continue", node_id: "end_continue", event_key: "continue_snapshot" }, { flow_id: "stop", node_id: "end_stop", event_key: "stop_snapshot" }] },
      op("end_continue", "context_reload"), op("end_stop", "context_reload")];
    model.operation_pins = Object.fromEntries(standardWorkflowOperationBindings().filter(row => model.nodes.some(node => node.binding_ref === row.id)).map(row => [row.id, shadowHash(row)]));
    model.data_bindings = { contract_version: "process-data-bindings.v1", parameter_keys: ["session"], inputs: [
      { node_id: "reload", fields: {} }, { node_id: "admit", fields: {} },
      { node_id: "initialize", fields: Object.fromEntries(["session_id", "session_branch", "objective"].map(name => [name, { source: "parameter", key: "session", path: [name] }])) },
      { node_id: "plan_evaluate", fields: { report_occurrence_id: { source: "occurrence_id", node_id: "analyze" } } },
      { node_id: "plan_record", fields: { evaluation_operation_id: { source: "operation_id", node_id: "plan_evaluate" } } },
      { node_id: "end_continue", fields: {} }, { node_id: "end_stop", fields: {} }] };
    if (options.readiness) {
      model.nodes[0].children.splice(-1, 0, "readiness_evaluate", "implementation_enter");
      model.nodes.push(op("readiness_evaluate", "cycle_readiness_evaluate"), op("implementation_enter", "cycle_implementation_enter"));
      for (const [node_id, key, source] of [["readiness_evaluate", "record_operation_id", "plan_record"], ["implementation_enter", "evaluation_operation_id", "readiness_evaluate"]])
        model.data_bindings.inputs.push({ node_id, fields: { [key]: { source: "operation_id", node_id: source } } });
      model.operation_pins = Object.fromEntries(standardWorkflowOperationBindings().filter(row => model.nodes.some(node => node.binding_ref === row.id)).map(row => [row.id, shadowHash(row)]));
    }
    if (options.work) {
      model.roles.push({ ...original.roles.find(row => row.id === "implementation"), skills: [] });
      model.policies.push({ ...structuredClone(model.policies[0]), id: "work_policy", allowed_permissions: ["read:product", "write:product"] });
      model.nodes[0].children.splice(-1, 0, "implement", "work_evaluate");
      model.nodes.push({ ...native("implement"), policy_ref: "work_policy" }, op("work_evaluate", "cycle_work_evaluate"));
      model.data_bindings.contract_version = "process-data-bindings.v2";
      model.data_bindings.inputs.push({ node_id: "implement", fields: { implementation_operation_id: { source: "operation_id", node_id: "implementation_enter" } } },
        { node_id: "work_evaluate", fields: { report_occurrence_id: { source: "occurrence_id", node_id: "implement" } } });
      if (options.validation) {
        model.nodes[0].children.splice(-1, 0, "validate"); model.nodes.push(op("validate", "cycle_validation_execute"));
        model.data_bindings.inputs.push({ node_id: "validate", fields: { work_operation_id: { source: "operation_id", node_id: "work_evaluate" } } });
      }
      if (options.verification) {
        model.nodes[0].children.splice(-1, 0, "validation_evaluate", "verification_enter");
        model.nodes.push(op("validation_evaluate", "cycle_validation_evaluate"), op("verification_enter", "cycle_verification_enter"));
        model.data_bindings.inputs.push({ node_id: "validation_evaluate", fields: { validation_operation_id: { source: "operation_id", node_id: "validate" } } },
          { node_id: "verification_enter", fields: { evaluation_operation_id: { source: "operation_id", node_id: "validation_evaluate" } } });
      }
      model.operation_pins = Object.fromEntries(standardWorkflowOperationBindings().filter(row => model.nodes.some(node => node.binding_ref === row.id)).map(row => [row.id, shadowHash(row)]));
    }
    if (options.taskProgress) taskProgressModel(model);
    if (options.audit) attachCycleAuditModel(model, original);
    if (options.closure) attachCycleClosureModel(model);
    if (options.closeRecord) attachCycleCloseRecordModel(model);
    if (options.closeFinalize) attachCycleCloseHookModel(model);
    if (options.objectiveCompletion) {
      f.objectiveCompletion = true;
      model.roles.push({ id: "objective_auditor", role: "auditor", action: "analyze", skills: ["drift-check"] });
      const policy = model.policies.find(row => row.id === model.nodes.find(row => row.id === "analyze").policy_ref);
      model.policies.push({ ...structuredClone(policy), id: "objective_drift_policy", allowed_permissions: ["read:product"] });
      model.nodes[0].children.splice(model.nodes[0].children.indexOf("close_finalize"), 0, "objective_drift", "objective_evaluate", "objective_decide", "objective_finalize");
      model.nodes.push({ id: "objective_drift", kind: "activity", participant_ref: "delivery", role_ref: "objective_auditor", policy_ref: "objective_drift_policy" });
      for (const [id, binding, field, source] of [["objective_evaluate", "drift_report_evaluate", "report_occurrence_id", "objective_drift"],
        ["objective_decide", "drift_recovery_decision", "evaluation_operation_id", "objective_evaluate"],
        ["objective_finalize", "drift_check_finalize", "evaluation_operation_id", "objective_evaluate"]]) {
        model.nodes.push(op(id, binding)); model.operation_pins[binding] = shadowHash(standardWorkflowOperationBindings().find(row => row.id === binding));
        model.data_bindings.inputs.push({ node_id: id, fields: { [field]: { source: field === "report_occurrence_id" ? "occurrence_id" : "operation_id", node_id: source } } });
      }
    }
    const content = fs.readFileSync(new URL("../../scaffold/codex/aidn-cycle-create/SKILL.md", import.meta.url));
    f.configuration.skills["cycle-create"] = { path: put(f.base, "package/cycle-create.md", content), sha256: sha(content) };
    f.configuration.activity_outputs = { analyze: CYCLE_PLAN_CONTRACT };
    if (options.objectiveCompletion) {
      f.configuration.activity_outputs.objective_drift = "standard-drift-report.v1";
      const content = fs.readFileSync(new URL("../../scaffold/codex/aidn-drift-check/SKILL.md", import.meta.url));
      f.configuration.skills["drift-check"] = { path: put(f.base, "package/drift-check.md", content), sha256: sha(content) };
    }
    if (options.work) f.configuration.activity_outputs.implement = options.taskProgress ? CYCLE_TASK_WORK_CONTRACT : CYCLE_WORK_CONTRACT;
    if (options.audit) {
      f.configuration.activity_outputs.audit_review = CYCLE_AUDIT_CONTRACT;
      const close = fs.readFileSync(new URL("../../scaffold/codex/aidn-cycle-close/SKILL.md", import.meta.url));
      f.configuration.skills["cycle-close"] = { path: put(f.base, "package/cycle-close.md", close), sha256: sha(close) };
    }
    fs.writeFileSync(f.configuration.model.path, JSON.stringify(model)); f.configuration.model.sha256 = sha(JSON.stringify(model));
  }
  f.configuration.instructions = options.planning ? { analyze: "Propose only the typed plan; never write files or declare DoR ready." }
    : options.drift ? { analyze: "Diagnose drift without writing recovery artifacts or acknowledging completion." }
    : { analyze: "Analyze without writing.", review: "Review without correcting." };
  if (options.audit) f.configuration.instructions.audit_review = "Audit the final product and supplied checklist read-only; report uncertainty and leave all decisions and writes to the host.";
  if (options.rollbackRediagnosis) f.configuration.instructions = { closure_drift_report: f.configuration.instructions.analyze };
  if (options.publishedFreshDiagnosis) f.configuration.instructions = { cycle_drift_report: f.configuration.instructions.analyze };
  if (options.objectiveCompletion) f.configuration.instructions.objective_drift = "Diagnose the exact terminal context read-only; the host retains decisions and completion effects.";
  if (options.rediagnosis) {
    const report = { ...model.nodes.find(row => row.id === "analyze"), id: "closure_drift_report" };
    model.nodes = [model.nodes.find(row => row.id === "mixed"), ...model.nodes.filter(row => ["reload", "admit", "initialize"].includes(row.id)),
      { id: "closure_drift_loop", kind: "loop", participant_ref: "delivery", child: "closure_drift_iteration", until: "drift_check_completed", max_iterations: 2 },
      { id: "closure_drift_iteration", kind: "sequence", participant_ref: "delivery", children: ["closure_drift_report", "evaluate", "decide"] },
      report, op("evaluate", "drift_report_evaluate"), op("decide", "drift_recovery_decision")];
    model.nodes[0].children = ["reload", "admit", "initialize", "closure_drift_loop"];
    model.operation_pins = Object.fromEntries(standardWorkflowOperationBindings().filter(row => model.nodes.some(node => node.binding_ref === row.id)).map(row => [row.id, shadowHash(row)]));
    model.data_bindings.inputs = model.data_bindings.inputs.filter(row => ["reload", "admit", "initialize", "evaluate", "decide"].includes(row.node_id));
    model.data_bindings.inputs.find(row => row.node_id === "evaluate").fields.report_occurrence_id.node_id = "closure_drift_report";
    f.configuration.activity_outputs = { closure_drift_report: "standard-drift-report.v1" };
    f.configuration.instructions = { closure_drift_report: "Diagnose this exact context without writes. A diagnosis request is separate from Native permission." };
    fs.writeFileSync(f.configuration.model.path, JSON.stringify(model)); f.configuration.model.sha256 = sha(JSON.stringify(model));
  }
  if (options.work) f.configuration.instructions.implement = options.taskProgress ? "Implement only the host-selected task and its done criteria; host validation and progression remain separate." : "Implement the frozen first task only; leave deterministic validation to the host.";
  const criteriaText = options.taskProgress ? `Follow the selected task: intermediate value 2, final value ${options.taskFinalValue}, unchanged interface. Host checks remain separate.` : options.work ? "The admitted local value becomes 2; validation remains a separate host operation." : "Read the product without changing any bytes.";
  fs.writeFileSync(f.configuration.criteria.path, criteriaText); f.configuration.criteria.sha256 = sha(criteriaText);
  const worker = fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url));
  f.configuration.controller = { node_sha256: sha(fs.readFileSync(process.execPath)), worker_sha256: sha(fs.readFileSync(worker)), helper_path: "fixture", helper_sha256: "a".repeat(64), helper_source_sha256: "b".repeat(64) };
  if (options.standardModel) {
    const assets = loadStandardWorkflowAssets();
    for (const key of Object.keys(model)) delete model[key];
    Object.assign(model, structuredClone(assets.model));
    const bytes = JSON.stringify(model); fs.writeFileSync(f.configuration.model.path, bytes); f.configuration.model.sha256 = sha(bytes);
    f.configuration.activity_outputs = Object.fromEntries(assets.catalog.activities.map(row => [row.node_id, row.output_contract]));
    f.configuration.instructions = Object.fromEntries(assets.catalog.activities.map(row => [row.node_id,
      "Return only the scoped typed report. The host owns governance writes, admission and skill completion."]));
    const paths = [...new Set(assets.catalog.activities.flatMap(row => row.skill_sources.map(source => source.path)))];
    f.configuration.skills = Object.fromEntries(paths.map(name => {
      const id = name.match(/aidn-([^/]+)\/SKILL[.]md$/)[1], content = fs.readFileSync(new URL("../../" + name, import.meta.url));
      return [id, { path: put(f.base, `standard-skills/${id}.md`, content), sha256: sha(content) }];
    }));
  }
  const committed = spawnSync("git", ["add", "product/app.mjs"], { cwd: projectRoot, encoding: "utf8", shell: false }); assert.equal(committed.status, 0, committed.stderr);
  const commit = spawnSync("git", ["-c", "core.hooksPath=NUL", "commit", "-m", "fixture product"], { cwd: projectRoot, encoding: "utf8", shell: false }); assert.equal(commit.status, 0, commit.stderr);
  const key = options.signingKey ?? Buffer.alloc(32, 91), t = transport(f, options), controllerFactory = journalController(f, t, options);
  assert.ok(Buffer.isBuffer(key) && key.length === 32, "FIXTURE_SIGNING_KEY_INVALID");
  const grant = { authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) };
  if (options.closure) {
    f.closureSourceFile = path.join(f.base, "human-closure-sources.json"); fs.writeFileSync(f.closureSourceFile, "{}");
    options.humanSource = closureHumanSource(f.closureSourceFile);
  }
  if (options.standardModel) {
    f.sessionPushRemoteRoot = path.join(f.base, "session-push-remote.git"); fs.mkdirSync(f.sessionPushRemoteRoot);
    execFileSync("git", ["init", "--bare", f.sessionPushRemoteRoot], { stdio: "pipe", windowsHide: true, timeout: 30000 });
    // A source branch already exists on the offline remote before workflow
    // delivery. This is fixture arrangement, not a standard push receipt.
    execFileSync("git", ["-C", projectRoot, "-c", "core.hooksPath=NUL", "push", "--", f.sessionPushRemoteRoot, "HEAD:refs/heads/dev"],
      { stdio: "pipe", windowsHide: true, timeout: 30000 });
  }
  const observe = host => options.hostTrace ? observeComposedHost(host, path.join(options.hostTraceRoot ?? f.configuration.control_root, 'composed-host-' + process.pid + '.jsonl')) : host;
  if (options.r09) f.r09 = attachComposedR09Provider({ configuration: f.configuration, remoteRoot: f.sessionPushRemoteRoot, initialize: true });
  const compose = () => observe((options.standardModel ? createStandardWorkflowExecution : createStandardWorkflowMixedHost)({ configuration: f.configuration,
    readSigningKey: f.r09?.authority.readKey ?? (() => key), ...(f.r09 ? { environment: f.r09.environment } : {}),
    ...(options.now ? { now: options.now } : {}),
    authorize: f.r09 ? input => f.r09.authority.authorizeOperation(input, input.preview_sha256) : options.authorize ?? (options.synchronousAuthorization ? () => grant : async () => grant),
    handoffResourceSource: options.handoffResourceSource,
    controlSource: options.controlSource, humanSource: f.r09?.authority.humanSource ?? options.humanSource,
    validationProfile: f.validationProfile, nativeAuthorizationSource: options.nativeAuthorizationSource,
    sessionPushPort: f.sessionPushRemoteRoot ? createLocalWorkflowSessionPush({ targetRoot: projectRoot, remoteRoot: f.sessionPushRemoteRoot }) : null,
    sessionPullRequestPort: f.sessionPushRemoteRoot ? createGithubPrOpenTransportFixture({ remoteRoot: f.sessionPushRemoteRoot, controlRoot: f.configuration.control_root }).port : null,
    sessionReviewEventPort: f.r09?.provider.sessionReviewEventPort ?? (f.sessionPushRemoteRoot ? createStandardReviewEventFixture(f.configuration.control_root) : null),
    sessionReviewPort: f.r09?.provider.sessionReviewPort ?? (f.sessionPushRemoteRoot ? createComposedGithubReviewFixture({ remoteRoot: f.sessionPushRemoteRoot, controlRoot: f.configuration.control_root }) : null) }, { controllerFactory, ...(options.validation ? { validationBoundaryFactory: fixtureValidationBoundary } : {}) }));
  // The human path also qualifies a retained common host. Authority/evidence
  // reads remain inside its methods; acceptance still restarts in a cold Node.
  let sharedHost;
  const open = () => options.closure || options.standardModel || options.retainHost ? sharedHost ??= compose() : compose();
  Object.assign(f, { open, reopen: () => { sharedHost = undefined; return open(); }, key, t, model, ...(options.recoveryCycle ? { cycleParameters: { cycle_id: options.changeRequest ? "C002" : "C001", cycle_type: "spike", title: "admitted-recovery" } } : {}) }); return f;
}
function restoreComposedFixture(data, options) {
  if (data.proof_class !== "offline-fixture-only" || shadowHash(data.fixture.configuration) !== data.authorization.configuration_sha256)
    throw Error("STANDARD_FIXTURE_RESUME_CONFIGURATION_CHANGED");
  const f = { ...data.fixture }, key = Buffer.alloc(32, 91), t = transport(f, options), controllerFactory = journalController(f, t, options);
  const model = JSON.parse(fs.readFileSync(f.configuration.model.path));
  assert.equal(shadowHash(model), loadStandardWorkflowAssets().source.model_sha256);
  const grant = { authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) };
  let sharedHost;
  const observe = host => options.hostTrace ? observeComposedHost(host, path.join(options.hostTraceRoot ?? f.configuration.control_root, 'composed-host-' + process.pid + '.jsonl')) : host;
  if (options.r09) f.r09 = attachComposedR09Provider({ configuration: f.configuration, remoteRoot: f.sessionPushRemoteRoot, initialize: false });
  const open = () => sharedHost ??= observe(createStandardWorkflowExecution({ configuration: f.configuration,
    readSigningKey: f.r09?.authority.readKey ?? (() => key), ...(f.r09 ? { environment: f.r09.environment } : {}),
    authorize: f.r09 ? input => f.r09.authority.authorizeOperation(input, input.preview_sha256) : options.synchronousAuthorization ? () => grant : async () => grant,
    handoffResourceSource: options.handoffResourceSource,
    humanSource: f.r09?.authority.humanSource ?? options.humanSource, validationProfile: f.validationProfile,
    sessionPushPort: f.sessionPushRemoteRoot ? createLocalWorkflowSessionPush({ targetRoot: f.configuration.target_root, remoteRoot: f.sessionPushRemoteRoot }) : null,
    sessionPullRequestPort: f.sessionPushRemoteRoot ? createGithubPrOpenTransportFixture({ remoteRoot: f.sessionPushRemoteRoot, controlRoot: f.configuration.control_root }).port : null,
    sessionReviewEventPort: f.r09?.provider.sessionReviewEventPort ?? (f.sessionPushRemoteRoot ? createStandardReviewEventFixture(f.configuration.control_root) : null),
    sessionReviewPort: f.r09?.provider.sessionReviewPort ?? (f.sessionPushRemoteRoot ? createComposedGithubReviewFixture({ remoteRoot: f.sessionPushRemoteRoot, controlRoot: f.configuration.control_root }) : null) },
    { controllerFactory, ...(f.validationProfile ? { validationBoundaryFactory: fixtureValidationBoundary } : {}) }));
  return Object.assign(f, { open, reopen: () => { sharedHost = undefined; return open(); }, key, t, model });
}
async function bootstrapMixed(f) {
  const input = { session_id: "S001", session_branch: "S001-mixed", objective: f.sessionObjective ?? "Execute real mixed bootstrap" };
  const parameters = f.model.data_bindings ? { parameters: { session: input, ...(f.cycleParameters ? { cycle: f.cycleParameters } : {}) } } : {};
  const h = f.open(), initial = h.initialize({ write: false, ...parameters });
  h.initialize({ write: true, expectedResultSha256: initial.record.instance_sha256, ...parameters });
  for (let count = 0; count < 3; count++) {
    const result = await f.open().step({ write: true, input: count === 2 && !f.model.data_bindings ? input : {} });
    assert.equal(result.kind, "operation"); assert.notEqual(result.cursor.status, "FAILED");
  }
  if (f.sessionMode) {
    const operations = createStandardWorkflowOperations({ targetRoot: f.configuration.target_root });
    const prepared = await operations.prepareMode({ session_id: input.session_id, mode: f.sessionMode });
    assert.equal(prepared.can_apply, true, JSON.stringify(prepared));
    assert.equal((await operations.applyMode(prepared, { write: true, expectPlan: prepared.plan_sha256 })).outcome, "completed");
  }
  const auth = f.authorize(); auth.global_deadline_ms += 1800000; auth.workflow_deadline_ms += 1800000;
  return auth;
}
function finalizationFixture(mode = "dual", options = {}) {
  const f = mixedFixture(mode, { drift: true, finalize: true, ...options, answer({ params }) {
    const context = readFixtureActivityDiagnostic(params.input[0].text);
    return { outcome: "completed", summary: "Scoped diagnostic fixture.", report: { contract_version: "standard-drift-report.v1", context_sha256: context.context_sha256,
      original_objective: context.context.original_objective, current_objective: context.context.original_objective, drift_level: "none", objective_changed: false,
      changes: [], keep: ["Current scope"], discard: [], split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
      recommendation: "continue", rationale: "Fixture native wire only; application finalization is real.", evidence_refs: context.evidence_refs } };
  } });
  // R05 finalization and its cycle preconditions use the same admitted mode.
  // Choose it once at bootstrap; an already selected session is immutable.
  f.sessionMode = "COMMITTING";
  return f;
}
async function readyFinalization(f) {
  const auth = await bootstrapMixed(f), native = await f.open().step({ write: true, authorization: auth });
  assert.equal(native.journal_phase, "closed", JSON.stringify(native));
  const state = f.open().inspect(), occurrence = state.cursor.occurrences.find(row => row.node_id === "analyze").occurrence_id;
  const evaluated = await f.open().step({ write: true, input: { report_occurrence_id: occurrence } });
  return { evaluated, input: { evaluation_operation_id: evaluated.operation_id } };
}
async function prepareCompletionCycle(f, state, intermediate = false) {
  const targetRoot = f.configuration.target_root, operations = createStandardWorkflowOperations({ targetRoot }), artifacts = createStandardWorkflowArtifacts({ targetRoot });
  const git = (...args) => { const result = spawnSync("git", ["-c", "core.hooksPath=NUL", ...args], { cwd: targetRoot, encoding: "utf8", shell: false });
    assert.equal(result.status, 0, result.stderr.slice(-512) || result.stdout.slice(-512)); return result.stdout.trim(); };
  let prepared = await operations.prepareMode({ session_id: "S001", mode: "COMMITTING" });
  if (prepared.can_apply) assert.equal((await operations.applyMode(prepared, { write: true, expectPlan: prepared.plan_sha256 })).outcome, "completed");
  else assert.equal(prepared.reason_code, "STANDARD_MODE_ALREADY_SELECTED", JSON.stringify(prepared));
  for (const file of ["sessions/S001.md", "CURRENT-STATE.md"]) assert.match(artifacts.read(file).content, /^mode:\s*COMMITTING\s*$/m);
  git("add", "."); git("commit", "--allow-empty", "-m", "fixture selected mode");
  prepared = await operations.prepareCycleContext({ session_id: "S001" });
  assert.equal((await operations.refreshCycleContext(prepared, { write: true, expectPlan: prepared.plan_sha256 })).outcome, "completed");
  git("add", "."); git("commit", "--allow-empty", "-m", "fixture prepared cycle context");
  const objective = f.cycleObjective ?? "Execute real mixed bootstrap with an admitted terminal cycle";
  prepared = await operations.prepareCycle({ session_id: "S001", cycle_id: "C001", cycle_type: "feature", title: "completion-context", objective,
    continuity_rule: "R2_SESSION_BASE_WITH_IMPORT", base_branch: "S001-mixed" });
  assert.equal(prepared.can_apply, true, JSON.stringify({ reason: prepared.reason_code,
    blockers: prepared.admission?.prewrite?.blocking_reasons, action: prepared.admission?.lifecycle?.action }));
  assert.equal((await operations.initializeCycle(prepared, { write: true, expectPlan: prepared.plan_sha256 })).outcome, "completed");
  const context = () => readStandardDriftContext({ targetRoot, productRoot: f.configuration.product_root,
    productFiles: f.configuration.product_files, productSha256: f.open().previewNative().product_sha256 });
  const active = await context(); assert.equal(active.context.context_use, "active_cycle"); assert.equal(active.context.original_objective, objective);
  const statusPath = "cycles/C001-feature-completion-context/status.md", briefPath = statusPath.replace("status.md", "brief.md");
  if (state === "OPEN") {
    git("add", "."); git("commit", "--allow-empty", "-m", "fixture active cycle precondition");
    return { artifacts, statusPath, briefPath, objective, git, context };
  }
  async function change(changes) {
    return artifacts.withLocalEffectOwner(shadowHash({ fixture: "terminal-context-precondition", changes }), async () => {
      for (const [name, after] of changes) { const before = artifacts.read(name); artifacts.compareAndSwap({ path: name, before_sha256: before.sha256, after }); }
      artifacts.project(changes.map(([name]) => name)); return { effect_status: "confirmed" };
    });
  }
  // Terminal state is an explicit fixture precondition, not proof of the still
  // missing cycle validation/closure IR ports. All later reads/hooks are real.
  const status = artifacts.read(statusPath), current = artifacts.read("CURRENT-STATE.md"), snapshot = artifacts.read("snapshots/context-snapshot.md");
  await change([[statusPath, status.content.replace(/^state:.*$/m, "state: " + state).replace(/^outcome:.*$/m, "outcome: " + state)],
    [current.path, current.content.replace(/^active_cycle:.*$/m, "active_cycle: none")],
    [snapshot.path, snapshot.content.replace(/(^## Active cycles[^\r\n]*\r?\n)[\s\S]*?(?=^## |$(?![\s\S]))/m, "$1\n- none\n\n")
      .replace(/(^## Next entry point[^\r\n]*\r?\n)[\s\S]*?(?=^## |$(?![\s\S]))/m, "$1\n- Finish the admitted terminal cycle drift check.\n\n")]]);
  if (intermediate) git("switch", "-c", "feature/C001-I1-completion-context");
  prepared = await operations.prepareCycleContext({ session_id: "S001" });
  assert.equal((await operations.refreshCycleContext(prepared, { write: true, expectPlan: prepared.plan_sha256 })).outcome, "completed");
  git("add", "."); git("commit", "--allow-empty", "-m", "fixture terminal context precondition");
  return { artifacts, statusPath, briefPath, objective, git, change, context };
}

if (process.argv[2] === "--mixed-continue") {
  try {
    const data = JSON.parse(fs.readFileSync(process.argv[3])), f = { ...data.fixture, launches: 0 }, key = Buffer.from(data.key_hex, "hex"), t = transport(f);
    const host = createStandardWorkflowMixedHost({ configuration: f.configuration, readSigningKey: () => key,
      authorize: async () => ({ authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) }) }, { controllerFactory: journalController(f, t) });
    const native = await host.step({ write: true, authorization: data.authorization }), last = await host.step({ write: true });
    process.stdout.write(JSON.stringify({ native, status: last.cursor.status, instance_sha256: last.record.instance_sha256, launches: f.launches,
      sessions: t.sessions.length, closed: t.sessions.every(row => row.closed), leaked_key: JSON.stringify(t.sessions.map(row => row.configuration)).includes(key.toString("base64")) }) + "\n");
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
} else if (["--closure-accept", "--closure-finalize"].includes(process.argv[2])) {
  try {
    const data = JSON.parse(fs.readFileSync(process.argv[3])), f = { ...data.fixture, launches: 0 }, key = Buffer.from(data.key_hex, "hex"), t = transport(f);
    const host = createStandardWorkflowMixedHost({ configuration: f.configuration, readSigningKey: () => key, validationProfile: data.validation_profile,
      humanSource: closureHumanSource(data.human_source_file), authorize: async () => ({ authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) }) },
      { controllerFactory: journalController(f, t), validationBoundaryFactory: fixtureValidationBoundary });
    const result = process.argv[2] === "--closure-finalize" ? await host.step({ write: true }) : await host.acceptOperation(data.operation_id, { write: true });
    process.stdout.write(JSON.stringify({ ...(result.operation_id ? { operation_id: result.operation_id } : {}), instance_sha256: result.record.instance_sha256, status: result.cursor.status, launches: f.launches, sessions: t.sessions.length }));
  } finally {
    const resolved = fs.realpathSync(root); assert.equal(path.dirname(resolved), fs.realpathSync(os.tmpdir())); assert.ok(path.basename(resolved).startsWith("aidn-agentic-execution-"));
    fs.rmSync(resolved, { recursive: true, force: true });
  }
} else if (process.argv[2] === "--recovery-record") {
  try {
    const data = JSON.parse(fs.readFileSync(process.argv[3])), f = { ...data.fixture, launches: 0 }, key = Buffer.from(data.key_hex, "hex"), t = transport(f);
    const host = createStandardWorkflowMixedHost({ configuration: f.configuration, readSigningKey: () => key, validationProfile: data.validation_profile,
      authorize: async () => ({ authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) }) }, { controllerFactory: journalController(f, t), ...(data.validation_profile ? { validationBoundaryFactory: fixtureValidationBoundary } : {}) });
    const result = await host.step({ write: true });
    process.stdout.write(JSON.stringify({ operation_id: result.operation_id, instance_sha256: result.record.instance_sha256,
      status: result.cursor.status, launches: f.launches, sessions: t.sessions.length }) + "\n");
  } finally {
    const owned = fs.realpathSync(root);
    assert.equal(path.dirname(owned), fs.realpathSync(os.tmpdir())); assert.ok(path.basename(owned).startsWith("aidn-agentic-execution-"));
    fs.rmSync(owned, { recursive: true, force: true });
  }
} else if (startupScopeChild) {
  const { createNativeStartupScopeFailureFixture } = await import('./native-startup-scope-fixture-lib.mjs');
  const output = process.argv[3];
  assert(path.isAbsolute(output) && !fs.existsSync(output));
  const data = await createNativeStartupScopeFailureFixture({ operatorHome: fs.realpathSync(path.dirname(output)), mixedFixture, bootstrapMixed });
  fs.writeFileSync(output, JSON.stringify(data), { flag: 'wx' });
  if (process.send) {
    process.send({ ready: 'startup_scope_owner_active' });
    await new Promise(resolve => process.once('message', resolve));
  }
} else if (readOnlyRejectedChild) {
  const { createReadOnlyRejectedAnswerFixture } = await import('./native-readonly-rejected-fixture-lib.mjs');
  const output = process.argv[3];
  assert(path.isAbsolute(output) && !fs.existsSync(output));
  const data = await createReadOnlyRejectedAnswerFixture({ operatorHome: fs.realpathSync(path.dirname(output)), mixedFixture, bootstrapMixed });
  fs.writeFileSync(output, JSON.stringify(data), { flag: 'wx' });
  if (process.send) {
    process.send({ ready: 'read_only_rejected_owner_active' });
    await new Promise(resolve => process.once('message', resolve));
  }
} else if (readOnlyStorageChild) {
  const { createReadOnlyStorageStopFixture } = await import('./native-readonly-storage-fixture-lib.mjs');
  const mode = process.argv[2].slice('--native-readonly-storage-create='.length), output = process.argv[3];
  assert(['dual', 'db-only'].includes(mode));
  assert(path.isAbsolute(output) && !fs.existsSync(output));
  const data = await createReadOnlyStorageStopFixture({ mode, operatorHome: fs.realpathSync(path.dirname(output)), mixedFixture, bootstrapMixed });
  fs.writeFileSync(output, JSON.stringify(data), { flag: 'wx' });
  console.log(JSON.stringify({ status: 'SYNTHETIC_READ_ONLY_STORAGE_STOP', model_calls: 0 }));
  if (process.send) {
    process.send({ ready: 'read_only_storage_owner_active' });
    await new Promise(resolve => process.once('message', resolve));
  }
} else if (process.argv[2] === "--resume-allocation") {
  try {
    const data = JSON.parse(fs.readFileSync(process.argv[3])), f = { ...data.fixture, launches: 0 }, key = Buffer.from(data.key_hex, "hex"), t = transport(f);
    const actor = createJournaledNativeAllocation({ configuration: f.configuration, readSigningKey: () => key,
      ...(f.environment ? { environment: f.environment } : {}) }, { controllerFactory: journalController(f, t) });
    const result = await actor.run({ execute: true, resume: true, authorization: data.authorization });
    process.stdout.write(JSON.stringify({ result, launches: f.launches, sessions: t.sessions.length,
      closed: t.sessions.every(row => row.closed), leaked_key: JSON.stringify(t.sessions.map(row => row.configuration)).includes(key.toString("base64")) }) + "\n");
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
} else if (process.argv[2]?.startsWith('--native-post-assignment-create=')) {
  let passed = false;
  try {
    const mode = process.argv[2].slice('--native-post-assignment-create='.length), output = process.argv[3];
    const scenario = process.argv.find(a => a.startsWith('--profile='))?.slice('--profile='.length) ?? 'confirmed_return_failure';
    if (!output || !path.isAbsolute(output) || fs.existsSync(output)) throw Error('POST_ASSIGNMENT_CREATOR_OUTPUT_INVALID');
    if (process.argv.includes('--hold') && typeof process.send !== 'function') throw Error('POST_ASSIGNMENT_CREATOR_HOLD_REQUIRES_IPC');
    const protectedHome = fs.realpathSync(path.dirname(output));
    const { f, beforeNative } = await createNativePostAssignmentHostFixture({ mode, scenario, protectedHome, mixedFixture, bootstrapMixed });
    const journal = f.open().inspectAllocations(), entry = journal.allocations.at(-1);
    assert.equal(entry.phase, scenario === 'confirmed_return_failure' ? 'failed' : 'unresolved');
    assert.ok(entry.checkpoint); assert.ok(entry.consumption);
    assert.equal(entry.consumption.responses_observed, 1);
    const artifacts = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root });
    const dispatchRows = artifacts.observeInventory().rows.filter(r => r.path.startsWith('workflows/native-dispatches/'));
    assert.equal(dispatchRows.length, 1);
    const dispatch = JSON.parse(dispatchRows[0].content), diagnostic = f.open().inspectDiagnostic();
    const input = { expectedSha256: diagnostic.record.instance_sha256, dispatchId: dispatch.dispatch_id, generation: entry.generation };
    const data = { proof_class: 'controlled-Native-RPC-and-supervisor-common-host-only', mode, scenario,
      root: f.configuration.target_root, private_root: f.base, operator_home: protectedHome,
      configuration: f.configuration, model: f.model, input,
      initial_instance_sha256: beforeNative.instance_sha256, checkpoint_instance_sha256: entry.checkpoint.instance_sha256,
      original_journal_sha256: artifacts.read('workflows/native-allocations/' + journal.journal_id + '.json').sha256,
      original_dispatch_sha256: artifacts.read('workflows/native-dispatches/' + dispatch.dispatch_id + '.json').sha256,
      journal_id: journal.journal_id, first_failure: entry.first_failure, phase: entry.phase,
      consumption: entry.consumption, creator_pid: process.pid, allocations: 1, responses: 1 };
    fs.writeFileSync(output, JSON.stringify(data, null, 2) + String.fromCharCode(10), { flag: 'wx' });
    console.log(JSON.stringify({ status: 'ACTUAL_POST_ASSIGNMENT_NATIVE_OWNER_PRODUCED_CONTROLLED_WIRE', root: data.root, creator_pid: process.pid, phase: entry.phase, model_calls: 0 }));
    passed = true;
    if (process.argv.includes('--hold')) { process.send?.({ ready: 'original_post_assignment_creator_active' }); await new Promise(resolve => process.once('message', resolve)); }
  } catch (error) {
    console.error(error); process.exitCode = 1;
  } finally {
    const report = path.join(root, 'retained-fixture.json');
    fs.writeFileSync(report, JSON.stringify({ proof_class: 'controlled-post-assignment-owner-creator-only', completed: passed,
      pid: process.pid, observed_at_utc: new Date().toISOString(), root, business_roots: businessRoots }, null, 2));
    console.error('Fixture retained for diagnosis/restart: ' + report);
  }
} else if (process.argv[2]?.startsWith('--native-post-assignment-mode=')) {
  let passed = false;
  try {
    const mode = process.argv[2].slice('--native-post-assignment-mode='.length);
    const witness = await verifyNativePostAssignmentHostFixture({ mode, mixedFixture, bootstrapMixed });
    fs.writeFileSync(path.join(root, 'post-assignment-host-fixture.json'), JSON.stringify(witness, null, 2) + String.fromCharCode(10));
    passed = true;
    console.log(JSON.stringify({ ok: true, mode, scenarios: witness.scenarios.length, common_host_ports: 'actual', Native_RPC: 'controlled', model_calls: 0, evidence: path.join(root, 'post-assignment-host-fixture.json'), full_standard_workflow: false }));
  } catch (error) {
    console.error(error); process.exitCode = 1;
  } finally {
    const report = path.join(root, 'retained-fixture.json');
    fs.writeFileSync(report, JSON.stringify({ proof_class: 'controlled-post-assignment-common-host-only', completed: passed, pid: process.pid,
      observed_at_utc: new Date().toISOString(), root, business_roots: businessRoots }, null, 2));
    console.error('Fixture retained for diagnosis/restart: ' + report);
  }
} else try {
  await check("native human port: current source, subject, reservation and cancellation remain authenticated", async () => {
    console.log(JSON.stringify(await verifyNativeHumanVerificationPort()));
  });
  if (driftWorkerMode) await check("drift worker current human: " + driftWorkerMode, async () => {
    const claims = new Map(); let f, review, live = true, expire = false, currentVerifications = 0, postObservationVerifications = 0, armed = false, mutation = null;
    const actualNow = Date.now;
    const agedReview = driftWorkerMode.startsWith("expired"), succeeds = driftWorkerMode === "nominal" || agedReview;
    let preparingReview = false;
    const humanSource = { read: ({ sourceRef }) => claims.get(sourceRef) ?? null, async verify({ source, sourceRef, question, historical }) {
      await new Promise(resolve => setImmediate(resolve));
      currentVerifications++;
      if (armed && !historical) postObservationVerifications++;
      if (armed && !historical && !mutation && driftWorkerMode.endsWith("-last-human-await")) {
        const head = () => execFileSync("git", ["-C", f.configuration.target_root, "rev-parse", "HEAD"], { encoding: "utf8", windowsHide: true, timeout: 10000 }).trim();
        mutation = { stage: "after-final-observation-during-current-H-await", head_before: head(), source_sha256: shadowHash(source), review_age_ms: Date.now() - review.prepared_at_ms };
        if (driftWorkerMode === "head-last-human-await") execFileSync("git", ["-C", f.configuration.target_root, "-c", "core.hooksPath=NUL", "-c", "commit.gpgSign=false", "commit", "--allow-empty", "-m", "fixture current-H race"], { stdio: "pipe", windowsHide: true, timeout: 10000 });
        else fs.appendFileSync(path.join(f.configuration.target_root, "docs/audit/parking-lot.md"), "\nFixture context changed during current H authentication.\n");
        mutation.head_after = head();
      }
      if (f?.launches >= 2 && expire) Date.now = () => actualNow() + 300001;
      if (!live || shadowHash(claims.get(sourceRef)) !== shadowHash(source) || source.question_sha256 !== shadowHash(question)) return { outcome: "unverified" };
      return { outcome: "verified", authority_id: f?.launches >= 2 && driftWorkerMode === "wrong-authority" ? "another" : source.authority_id,
        source_sha256: f?.launches >= 2 && driftWorkerMode === "wrong-subject" ? "f".repeat(64) : shadowHash(source) };
    } };
    let beforeChild = null;
    // Instrumentation is outside every configuration root witnessed below;
    // inspecting a host must not fail because its test observer writes a trace.
    const workerOptions = { recovery: true, finalize: false, rediagnosis: true, humanSource, independentDriftWorker, retainHost: true, hostTrace: true,
      hostTraceRoot: root,
      ...(agedReview ? { now: () => actualNow() - (preparingReview ? 86400000 : 0) } : {}),
      observeWorkerScenario: () => ({ mode: driftWorkerMode, beforeChild, mutation, current_verifications: currentVerifications,
        current_human_source_sha256: claims.has("current") ? shadowHash(claims.get("current")) : null }),
      beforeWorker() {
        if (f.launches < 2) return;
        beforeChild = { current_verifications: currentVerifications, review_age_ms: Date.now() - review.prepared_at_ms,
          head: execFileSync("git", ["-C", f.configuration.target_root, "rev-parse", "HEAD"], { encoding: "utf8", windowsHide: true, timeout: 10000 }).trim() };
        if (driftWorkerMode === "revoked") live = false;
      },
      afterWorkerObservation() {
        armed = true;
        if (driftWorkerMode === "revoked-after-observe") live = false;
        if (driftWorkerMode === "expired-after-observe") expire = true;
      } };
    const state = driftWorkerPhase === "race" ? JSON.parse(fs.readFileSync(driftWorkerState, "utf8")) : null;
    if (state) {
      assert.equal(state.proof_class, "independent-worker-fixture-setup.v1");
      assert.equal(state.mode, driftWorkerMode);
      assert.equal(shadowHash(state.fixture.configuration), state.authorization.configuration_sha256);
      assert.equal(state.fixture.configuration.implementation_sha256, agenticProcessImplementationPins().sha256);
      f = { ...state.fixture, launches: 1, key: Buffer.alloc(32, 91), t: transport(state.fixture, workerOptions) };
      f.open = () => createStandardWorkflowMixedHost({ configuration: f.configuration, readSigningKey: () => f.key, humanSource,
        ...(workerOptions.now ? { now: workerOptions.now } : {}),
        authorize: async () => ({ authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) }) },
        { controllerFactory: journalController(f, f.t, workerOptions) });
    } else f = finalizationFixture("files", workerOptions);
    f.sessionObjective = "Learn through an explicitly admitted bounded SPIKE";
    f.cycleObjective = "Determine whether a bounded prototype is useful";
    try {
      const authorization = state?.authorization ?? await bootstrapMixed(f);
      const originalAuthorizationSha256 = shadowHash(authorization);
      // Existing "expired" selectors now qualify an unchanged day-old review.
      // Its explicit producer clock was injected before the retained host was
      // created by bootstrap. Native keeps its original real-clock grant.
      const host = f.open();
      if (!state) {
        await prepareCompletionCycle(f, "DONE");
        const first = await host.step({ write: true, authorization });
        assert.equal(first.journal_phase, "closed", JSON.stringify(first));
        await host.step({ write: true });
        if (driftWorkerPhase === "setup") {
          assert.ok(f.t.sessions.every(row => row.closed && row.confirmedClosures === 1 && row.closeCalls >= 1));
          const file = path.join(f.base, "independent-worker-setup.json");
          fs.writeFileSync(file, JSON.stringify({ proof_class: "independent-worker-fixture-setup.v1", mode: driftWorkerMode, authorization,
            first_allocation: first, fixture: Object.fromEntries(["configuration", "dirs", "base", "model"].map(name => [name, f[name]])),
            parent_sessions: f.t.sessions.map(({ turns, closed, closeCalls, confirmedClosures }) => ({ turns, closed, closeCalls, confirmedClosures })) }, null, 2), { flag: "wx" });
          console.log(JSON.stringify({ setup_state_file: file, mode: driftWorkerMode, status: "SETUP_ONLY", race: "NOT_RUN", published_process: "NOT_RUN" }));
          return;
        }
      }
      let waiting;
      preparingReview = agedReview;
      try { waiting = await host.step({ write: true }); } finally { preparingReview = false; }
      assert.equal(waiting.status, "waiting_for_human");
      review = waiting.question.review; assert.equal(review.contract_version, "standard-drift-recovery-plan.v2");
      if (agedReview) assert.ok(actualNow() - review.prepared_at_ms >= 86400000);
      const claim = { contract_version: "human-drift-recovery-decision.v2", source_kind: "human", authority_id: "fixture_operator",
        source_event_id: "fixture-worker-diagnosis", subject_sha256: shadowHash(review), question_sha256: shadowHash(waiting.question),
        choice: "request_diagnosis", rationale: "Fixture current request; the separate Native grant is still required.",
        evidence_refs: [{ ref: "fixture:current-human", sha256: shadowHash(review) }] };
      claims.set("current", claim); await host.receiveDecision(waiting.operation_id, { write: true, sourceRef: "current" });
      await host.acceptOperation(waiting.operation_id, { write: true });
      const before = host.inspect().record, count = f.t.calls.filter(row => row.method === "turn/start").length, beforeVerifications = currentVerifications, parentSessions = f.t.sessions.length;
      const result = await host.step({ write: true, authorization });
      const child = f.independentWorker;
      if (independentDriftWorker) {
        assert.ok(child, "The second Native request must reconstruct in a separate Node process");
        assert.ok(beforeChild.current_verifications > beforeVerifications, "The parent must admit current H before reservation/worker start");
        assert.ok(beforeChild.review_age_ms >= 0);
        if (agedReview) assert.ok(beforeChild.review_age_ms >= 86400000);
        assert.equal(child.capability_in_native, false);
        assert.equal(f.t.calls.filter(row => row.method === "turn/start").length, count);
        if (driftWorkerMode.endsWith("-after-observe") || driftWorkerMode.endsWith("-last-human-await")) {
          if (succeeds) assert.ok(child.assignedObservations >= 2, "Successful execution must reach the second assigned observation before its later read-only observations");
          else assert.equal(child.assignedObservations, 2);
          assert.equal(child.sessions.length, 1);
          if (driftWorkerMode === "expired-after-observe") {
            assert.equal(armed, true); assert.equal(expire, true);
            assert.ok(postObservationVerifications >= 1, "Current H must be reverified after the exact observed worker boundary");
          }
        } else if (!succeeds) {
          assert.equal(child.sessions.length, 0); assert.equal(child.rpc_calls, 0);
        }
      }
      if (succeeds) { assert.equal(result.journal_phase, "closed", JSON.stringify(result));
        assert.equal(independentDriftWorker ? child.turns : f.t.calls.filter(row => row.method === "turn/start").length - count, 1);
      } else {
        assert.equal(result.first_failure, driftWorkerMode.endsWith("-last-human-await") ? "STANDARD_DRIFT_DIAGNOSIS_REQUEST_STALE" : "PROCESS_HUMAN_NOT_AUTHENTICATED", JSON.stringify({ result, child, mutation }));
        assert.equal(f.t.calls.filter(row => row.method === "turn/start").length, count); assert.equal(f.t.sessions.length, parentSessions);
        if (independentDriftWorker) assert.equal(child.turns, 0);
      }
      assert.ok(f.t.sessions.every(row => row.closed));
      const witnessBeforeDiagnostic = diagnosticFixtureWitness(f.configuration);
      const journalBeforeDiagnostic = host.inspectAllocations(), diagnostic = host.inspectDiagnostic();
      assert.equal(shadowHash(diagnostic.record.events.slice(0, before.events.length)), shadowHash(before.events));
      assert.deepEqual(diagnostic.native.journal, journalBeforeDiagnostic);
      assert.equal(diagnostic.native.written, false); assert.equal(diagnostic.native.native_started, false);
      if (!succeeds) {
        assert.equal(diagnostic.native.journal.allocations.at(-1).phase, "failed");
        assert.equal(diagnostic.native.journal.allocations.at(-1).first_failure, result.first_failure);
        assert.throws(() => host.inspect(), { code: "STANDARD_PROCESS_NATIVE_ALLOCATION_ACTIVE" });
        for (const write of [false, true]) await assert.rejects(host.step({ write, authorization }), { code: "STANDARD_PROCESS_NATIVE_ALLOCATION_ACTIVE" });
      }
      assert.deepEqual(host.inspectAllocations(), journalBeforeDiagnostic);
      assert.deepEqual(diagnosticFixtureWitness(f.configuration), witnessBeforeDiagnostic);
      const diagnosticRefusals = succeeds ? "NOT_APPLICABLE" : verifyTerminalDiagnosticRefusals({
        host, configuration: f.configuration, readSigningKey: () => f.key, humanSource, state: diagnostic });
      assert.equal(f.t.calls.filter(row => row.method === "turn/start").length, count + (succeeds && !independentDriftWorker ? 1 : 0));
      assert.equal(JSON.stringify(f.t.calls).includes("human_verification"), false);
      assert.equal(shadowHash(authorization), originalAuthorizationSha256);
      if (independentDriftWorker) {
        const previous = currentVerifications;
        await f.assertWorkerChannelClosed({ source: claim, question: waiting.question });
        assert.equal(currentVerifications, previous, "Closed transport must not call H again");
        assert.ok(Date.now() < authorization.global_deadline_ms, "The separate Native grant must remain current");
      }
      console.log(JSON.stringify({ scope: "production-parent-worker-ports-with-fixture-actors", mode: driftWorkerMode, result,
        original_review_prepared_at_ms: review.prepared_at_ms, aged_review: agedReview,
        post_observation_verifications: postObservationVerifications,
        original_human_source_unchanged: shadowHash(claims.get("current")) === shadowHash(claim), published_process: "NOT_RUN",
        diagnostic_history_authenticated: true, allocation_phase_preserved: diagnostic.native.journal.allocations.at(-1).phase,
        diagnostic_witness_sha256: shadowHash(witnessBeforeDiagnostic), diagnostic_refusals: diagnosticRefusals,
        independent_worker_process: independentDriftWorker ? { beforeChild, mutation, ...child, stdout: undefined, channel_closed: true } : "NOT_RUN", native: "fixture" }));
    } finally { Date.now = actualNow; }
  });
  if (selectedSpikeMode) await check("standard spike: published model and real conversion wrapper", () => verifyStandardSpikeExecution({
    mixedFixture, storageMode: selectedSpikeMode, choice: selectedSpikeChoice, experiment: selectedSpikeExperiment, closeSession: selectedSpikeSessionClose }));
  if (selectedModeWorkResumeMode) await check("standard mode resume: expired authority and new cold authenticated decision", () => verifyModeWorkContinuationExecution({
    storageMode: selectedModeWorkResumeMode, sessionMode: selectedModeWorkSession, choice: selectedModeWorkResumeChoice,
    firstDisposition: selectedModeWorkResumeDisposition, mixedFixture }));
  if (selectedModeWorkMode) await check("standard mode analysis: published mixed execution and cold read-only polling", () => verifyModeAnalysisExecution({
    storageMode: selectedModeWorkMode, sessionMode: selectedModeWorkSession, disposition: selectedModeWorkDisposition, mixedFixture, closeSession: selectedModeWorkClose, closureChoice: selectedModeClosureChoice,
  }));
  if (selectedStandardComposedMode) await check(`standard composed ${selectedStandardComposedMode}: ${standardCheckpointRecoveryPrefix ? 'retain actual prefix before Git checkpoint; checkpoint recovery not yet executed' : 'shipped model owns actual startup/cycle/R05 prefix to ' + standardComposedStop}`, async () => {
    const mode = selectedStandardComposedMode;
    let sourceFile;
    const humanSource = { read: options => sourceFile ? closureHumanSource(sourceFile).read(options) : null,
      verify: options => sourceFile ? closureHumanSource(sourceFile).verify(options) : { outcome: "unverified" } };
    const resumed = standardResumeInput;
    const factory = standardComposedResume ? (_mode, options) => restoreComposedFixture(resumed, options) : mixedFixture;
    const stopsBeforeCorrectionChoice = standardComposedStop === "session_pr_correction_decide";
    const stopsAtPrEffects = standardComposedStop === "pr_effects_pending";
    const runsPromotion = standardComposedStop === "component_complete" || stopsAtPrEffects || stopsBeforeCorrectionChoice || nominalPostMerge;
    const runsClosure = runsPromotion || standardComposedStop === "promotion_decide";
    const runsCycle = runsClosure || standardComposedStop === "closure_decide";
    let nativeAnswerSource;
    const f = factory(mode, { standardModel: true, validation: runsCycle, r09: nominalPostMerge || standardPublicCheckpointPrefix, humanSource, hostTrace: standardHostTrace, async answer({ params }) {
      const observed = readFixtureActivityDiagnostic(params.input[0].text);
      if (observed.context.contract_version === "standard-cycle-prework-context.v1") {
        const planning = preworkPlanningContext(observed);
        const proposal = fullCorrection ? composedCyclePlan(planning) : cyclePlanProposal(planning);
        return { outcome: "completed", summary: "Controlled current intent and architecture judgement", report: preworkPlanningReport(observed, proposal) };
      }
      if (observed.context.contract_version === "standard-cycle-plan-context.v1")
        return { outcome: "completed", summary: "Scoped read-only plan proposal", report: fullCorrection ? composedCyclePlan(observed) : cyclePlanProposal(observed) };
      if (observed.context.contract_version === "standard-cycle-audit-context.v1")
        return { outcome: "completed", summary: "Scoped read-only audit proposal", report: cycleAuditProposal(observed) };
      if (observed.context.contract_version === "standard-pr-triage-context.v1") {
        return fullCorrection ? composedTriageAnswer(observed, nativeAnswerSource) : standardReviewScenarioAnswer(observed, standardScenarioName);
      }
      if (observed.context.contract_version === "standard-cycle-task-work-context.v1") {
        const context = observed.context;
        const cycleId = context.source_context.cycle_id;
        const corrected = fullCorrection && cycleId !== parameters.cycle.cycle_id;
        const from = corrected ? 2 : 1, to = corrected ? 3 : 2;
        assert.ok(cycleId);
        if (corrected) {
          assert.equal(nativeAnswerSource?.kind, 'task');
          assert.equal(nativeAnswerSource.cycle_id, cycleId);
        }
        const request = { tool_name: "apply_patch", cwd: f.configuration.target_root,
          tool_input: { command: `*** Begin Patch\n*** Update File: product/app.mjs\n@@\n-export const value = ${from};\n+export const value = ${to};\n*** End Patch` } };
        const admission = await preWriteAdmit({ targetRoot: f.configuration.target_root, skill: "start-session", nativeRequest: request });
        assert.equal(admission.write_decision.outcome, "allow", JSON.stringify(admission.write_decision));
        assert.equal(fs.readFileSync(path.join(f.configuration.product_root, 'app.mjs'), 'utf8'), `export const value = ${from};\n`);
        fs.writeFileSync(path.join(f.configuration.product_root, "app.mjs"), `export const value = ${to};\n`);
        return { outcome: "completed", summary: "Admitted fixture product change; host verification remains separate", report: {
          contract_version: CYCLE_TASK_WORK_CONTRACT, context_sha256: observed.context_sha256, task_id: context.task.id, task: context.task.task,
          work_outcome: "changed", changes: [{ path: "product/app.mjs", operation: "update" }], notes: ["Host verification remains separate"] } };
      }
      assert.equal(observed.context.contract_version, "standard-drift-context.v2");
      return { outcome: "completed", summary: "Scoped diagnostic fixture; production ports remain real", report: {
        contract_version: "standard-drift-report.v1", context_sha256: observed.context_sha256,
        original_objective: observed.context.original_objective, current_objective: observed.context.original_objective,
        drift_level: "none", objective_changed: false, changes: [], keep: ["Current scope"], discard: [],
        split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
        recommendation: "continue", rationale: "Fake native wire diagnostic; no recovery or completion claim", evidence_refs: observed.evidence_refs } };
    } });
    sourceFile = resumed?.fixture.human_source_file ?? path.join(f.configuration.control_root, "standard-human-sources.json");
    if (!resumed) arrangeStandardReviewScenario(f.configuration.control_root, fullCorrection ? 'correction' : standardScenarioName);
    if (!resumed) fs.writeFileSync(sourceFile, "{}");
    if (!fs.existsSync(sourceFile)) throw Error("STANDARD_FIXTURE_HUMAN_SOURCE_HISTORY_REQUIRED");
    const publish = (ref, claim, question) => {
      if (f.r09) return f.r09.publishDecision(ref, question, claim);
      const entries = JSON.parse(fs.readFileSync(sourceFile, "utf8"));
      if (entries[ref] && shadowHash(entries[ref]) !== shadowHash(claim)) throw Error("STANDARD_FIXTURE_HUMAN_SOURCE_CHANGED");
      fs.writeFileSync(sourceFile, JSON.stringify({ ...entries, [ref]: claim }));
    };
    // One admitted objective; a distinct cycle goal needs its recovery route.
    const objective = "Exercise the published standard workflow on a disposable project";
    const parameters = { session: { session_id: "S001", session_branch: "S001-standard", objective },
      cycle: { cycle_id: "C001", cycle_type: "feature", title: "standard-prefix", objective } };
    if (runsCycle && !resumed) {
      f.validationProfile = fullCorrection ? composedCycleValidationProfile(f.base) : createValidationProfileFixture(f.base, { testRef: "TEST-001" }).profileRef;
      const criteria = fullCorrection ? 'Follow the host-selected cycle task: first value 2, corrective value 3; preserve the exported interface and use the separate planned verifier.'
        : "The admitted local value becomes 2 while preserving its exported interface; host verification remains separate.";
      fs.writeFileSync(f.configuration.criteria.path, criteria); f.configuration.criteria.sha256 = sha(criteria);
      f.configuration.instructions.implement = "Implement only the host-selected task. Host validation, progression and governance writes remain separate.";
    }
    const resumeFile = path.join(f.configuration.control_root, "standard-resume.json");
    let r09Request = resumed?.fixture.r09Request;
    if (f.r09 && !resumed) {
      const { contract_version, model, skills, activity_outputs, implementation_sha256, ...execution } = f.configuration;
      r09Request = { contract_version: "standard-workflow-execution.v1", execution, parameters, validation_profile: f.validationProfile };
      Object.assign(f.configuration, resolveStandardWorkflowConfiguration(r09Request).configuration);
    }
    const readAdmissions = async () => {
      const targetRoot = f.configuration.target_root, key = "AIDN_STANDARD_HOST_HOME", previous = process.env[key];
      process.env[key] = f.r09.environment[key];
      try {
        const content = createStandardWorkflowArtifacts({ targetRoot }).read("sessions/S001.md", { required: true }).content;
        const continuity = readStandardPostMergeContinuity({ targetRoot, sessionId: "S001", content });
        return { continuity, start: await runStartSessionAdmitUseCase({ targetRoot }), cycle: await runCycleCreateAdmitUseCase({ targetRoot }) };
      } finally {
        if (previous === undefined) delete process.env[key]; else process.env[key] = previous;
      }
    };
    const ordinary = options => runStandardWorkflowEntry({ request: r09Request, environment: f.r09.environment, ...options },
      { providerTransport: f.r09.providerTransport });
    let auth;
    if (resumed) {
      auth = resumed.authorization;
      if (standardComposedBudgetText !== undefined && (auth.global_deadline_ms - auth.authorized_at_ms !== standardComposedBudgetMs
        || auth.workflow_deadline_ms !== auth.global_deadline_ms)) throw Error("STANDARD_COMPOSED_FIXTURE_ORIGINAL_BUDGET_CHANGED");
    }
    else {
      if (f.r09) {
        for (const kind of ["prepare_host", "initialize"]) {
          const proposed = await ordinary();
          assert.equal(proposed.preview.kind, kind);
          assert.equal(proposed.written, false);
          const applied = await ordinary({ preparedAction: proposed.preview, expectPlan: proposed.action_sha256, execute: true });
          assert.equal(applied.written, true);
        }
        assert.equal(f.open().inspect().record.model_sha256, loadStandardWorkflowAssets().source.model_sha256);
        console.log(JSON.stringify({ composed_ordinary_entry: true, native_calls: 0 }));
      } else {
        const initial = f.open().initialize({ parameters });
        f.open().initialize({ parameters, write: true, expectedResultSha256: initial.record.instance_sha256 });
      }
      auth = f.authorize(); auth.global_deadline_ms += 1800000; auth.workflow_deadline_ms += 1800000; auth.max_turn_ms = 300000;
      auth.max_responses = standardScenario.max_responses;
      if (runsClosure) {
        auth.global_deadline_ms = auth.workflow_deadline_ms = auth.authorized_at_ms + standardComposedBudgetMs;
        auth.max_bytes = 32 * 1024 * 1024;
      }
      fs.writeFileSync(resumeFile, JSON.stringify({ proof_class: "offline-fixture-only", fixture: { configuration: f.configuration, base: f.base, dirs: f.dirs,
        human_source_file: sourceFile, sessionPushRemoteRoot: f.sessionPushRemoteRoot, ...(r09Request ? { r09Request } : {}), ...(f.validationProfile ? { validationProfile: f.validationProfile } : {}) },
        scenario: standardScenario, preflight: standardPreflight, authorization: auth,
        experiment: { host_trace: standardHostTrace, checkpoint_ack_loss: standardCheckpointAckLoss, checkpoint_owner_ack_loss: standardCheckpointOwnerAckLoss,
          ...(standardCheckpointRecoveryPrefix ? { checkpoint_recovery_prefix: true } : {}),
          ...(standardPublicCheckpointPrefix ? { public_checkpoint_prefix: true } : {}) } }));
    }
    const priorNativeResults = resumed ? f.open().inspect().record.events.filter(event => event.kind === "result").length : 0;
    let childNativeSessions = 0, coldContinuation = false;
    for (let step = 0; step < (fullCorrection ? 160 : 80); step++) {
      const state = f.open().inspect();
      if (runsPromotion && state.cursor.status === "COMPLETED") break;
      const call = state.cursor.occurrences.find(row => row.status === "WAITING" && ["call_entry", "call_return"].includes(row.wait_reason));
      if (call) {
        const host = f.open(), expectedSha256 = state.record.instance_sha256, prefix = state.record.events;
        const allocations = host.inspectAllocations(), nativeSessions = f.t.sessions.length;
        const proposed = await host.step({ expectedInstanceSha256: expectedSha256 });
        assert.equal(proposed.kind, "call");
        assert.equal(proposed.written, false);
        assert.equal(proposed.transition.transition, call.wait_reason);
        const event = proposed.record.events.at(-1), entering = call.wait_reason === "call_entry";
        assert.equal(event.kind, entering ? "call_enter" : "call_return");
        assert.equal(event.occurrence_id, call.occurrence_id);
        const checkpointDrift = state.record.model.nodes.find(node => node.id === call.node_id)?.target?.model_id === "aidn-standard-corrective-drift";
        if (!standardDataCallTargets.has(call.node_id) && (entering || !checkpointDrift)) assert.deepEqual(event.witnesses, []);
        const journals = new Map();
        const accepted = (id, binding) => {
          const journal = host.readOperation(id), receipt = journal.results.at(-1)?.receipt;
          assert.equal(journal.intent.binding_ref, binding);
          assert.equal(receipt?.outcome, "completed");
          assert.ok(prefix.some(row => row.kind === "operation_result" && shadowHash(row.receipt) === shadowHash(receipt)));
          journals.set(id, shadowHash(journal));
          return journal;
        };
        if (call.node_id === "session_setup") {
          if (entering) {
            assert.deepEqual(event.resolution.input, parameters.session);
            assert.ok(event.resolution.sources.every(source => source.source === "parameter"));
          } else {
            const operations = state.cursor.occurrences.filter(row => row.call_scope_id === call.occurrence_id && row.operation?.intent);
            assert.deepEqual(operations.map(row => row.node_id).sort(), ["mode_decision", "session_admit", "session_initialize", "session_mode_apply"]);
            for (const operation of operations) accepted(operation.operation.intent.operation_id,
              operation.node_id === "session_admit" ? "session_entry_admit" : operation.node_id);
            assert.deepEqual(event.resolution.input, {});
          }
        } else if (["session_pr_review_capture", "correction_pr_review_capture"].includes(call.node_id)) {
          assert.deepEqual(event.resolution.input, {});
          assert.deepEqual(event.resolution.sources, []);
        } else if (["session_pr_effects_pending", "correction_pr_effects_pending"].includes(call.node_id)) {
          if (entering) {
            const triage = accepted(event.resolution.input.triage_operation_id, "session_pr_triage_evaluate");
            const triageNode = call.node_id.replace("_effects_pending", "_triage_evaluate");
            assert.equal(state.cursor.occurrences.find(row => row.occurrence_id === triage.intent.occurrence_id)?.node_id, triageNode);
            assert.deepEqual(event.resolution.input, { triage_operation_id: triage.intent.operation_id });
          } else {
            assert.equal(nominalPostMerge, true);
            const completion = state.cursor.occurrences.find(row => row.call_scope_id === call.occurrence_id
              && row.node_id === "pr_post_merge_reconciled_complete" && row.status === "COMPLETED");
            assert.ok(completion);
            accepted(completion.operation.intent.operation_id, "session_pr_post_merge_complete");
            assert.deepEqual(event.resolution.input, {});
          }
        } else if (checkpointDrift) {
          if (call.node_id !== "cycle_drift_finalize") assert.equal(fullCorrection, true);
          verifyCorrectiveDriftCall({ call, cursor: state.cursor, prefix, event, accepted,
            evaluationNode: call.node_id.replace(/_finalize$/, "_evaluate") });
        } else if (standardDataCallTargets.has(call.node_id)) {
          verifyStandardDataCallFixture({ call, model: state.record.model, parameters: state.record.initial_parameters,
            cursor: state.cursor, event, entering, accepted, readOperation: id => host.readOperation(id) });
        } else if (entering) {
          assert.ok(["final_verification", "correction_final_verification"].includes(call.node_id), "unsupported composed fixture call before final-verification lookup");
          const { validation_operation_id, progress_operation_id } = event.resolution.input;
          accepted(validation_operation_id, "cycle_validation_execute");
          const progress = accepted(progress_operation_id, "cycle_task_advance");
          assert.equal(progress.results.at(-1).output.observations.validation_operation_id, validation_operation_id);
        } else {
          const entry = prefix.find(row => row.kind === "call_enter" && row.occurrence_id === call.occurrence_id);
          const operations = state.cursor.occurrences.filter(row => row.call_scope_id === call.occurrence_id && row.operation?.intent);
          assert.equal(operations.length, 2);
          const evaluation = accepted(operations.find(row => row.node_id === "final_validation").operation.intent.operation_id, "cycle_validation_evaluate");
          const verification = accepted(operations.find(row => row.node_id === "verification_enter").operation.intent.operation_id, "cycle_verification_enter");
          assert.deepEqual(evaluation.preview.input, entry.resolution.input);
          assert.deepEqual(verification.preview.input, { evaluation_operation_id: evaluation.intent.operation_id });
          assert.deepEqual(event.resolution.input, {});
        }
        assert.equal(host.inspect().record.instance_sha256, expectedSha256);
        const result = await host.applyCall(proposed.transition, { expectedSha256, write: true });
        assert.equal(result.written, true);
        assert.notEqual(result.projection, "reconciliation_required");
        assert.equal(result.record.instance_sha256, proposed.transition.result_sha256);
        const reopened = f.reopen(), retained = reopened.inspect().record;
        assert.equal(retained.instance_sha256, result.record.instance_sha256);
        assert.equal(retained.revision, state.record.revision + 1);
        assert.deepEqual(retained.events, [...prefix, event]);
        assert.deepEqual(reopened.inspectAllocations(), allocations);
        assert.equal(f.t.sessions.length, nativeSessions);
        for (const [id, sha256] of journals) assert.equal(shadowHash(reopened.readOperation(id)), sha256);
        console.log(JSON.stringify({ composed_call: event.kind, occurrence_id: event.occurrence_id, prefix_sha256: expectedSha256,
          result_sha256: retained.instance_sha256, events_appended: 1, preserved_operation_journals: journals.size, new_native_allocations: 0 }));
        continue;
      }
      const frame = state.cursor.occurrences.find(row => row.status === "READY")
        ?? state.cursor.occurrences.find(row => row.status === "WAITING" && row.operation?.receipt?.outcome === "deferred");
      const reviewWait = state.cursor.occurrences.find(row => ['session_pr_review_wait', 'correction_pr_review_wait'].includes(row.node_id) && row.status === "WAITING");
      if (reviewWait) {
        const control = { instanceId: state.record.instance_id, expectedSha256: state.record.instance_sha256, occurrenceId: reviewWait.occurrence_id };
        const sourceRef = f.r09 ? "REVIEW_fixture" : "fixture:standard-review";
        const request = f.open().prepareControl(control), capture = () => f.open().captureControl({ ...control, sourceRef, write: true });
        assert.equal((await f.open().step({ write: false })).kind, "wait");
        assert.equal((await capture()).status, "waiting_for_control");
        assert.equal(f.open().inspect().record.instance_sha256, state.record.instance_sha256);
        await assert.rejects(f.open().captureControl({ ...control, sourceRef: "fixture:claim", captureKind: "claim", write: true }), { code: "PROCESS_CONTROL_CAPTURE_KIND_INVALID" });
        const redelivery = reviewWait.node_id === 'correction_pr_review_wait' || state.cursor.occurrences.some(row =>
          row.occurrence_id === reviewWait.call_scope_id && row.node_id === "correction_pr_review_capture");
        const intent = state.record.events.filter(row => row.kind === "operation_intent" && row.intent.binding_ref === (redelivery ? 'session_pr_redelivery_push' : 'session_pr_update_push')).at(-1).intent;
        const p = f.open().readOperation(intent.operation_id).results.at(-1).output.observations.pull_request;
        const event = { contract_version: "github-pr-review-event.v1", authority_id: "fixture_provider", source_event_id: redelivery ? 'standard-review-event-2' : "standard-review-event-1",
          repository_id: p.repository_id, pull_request_id: p.node_id, pull_request_number: p.number, head_oid: p.head_oid, base_oid: p.base_oid,
          head_ref: p.head_branch, base_ref: p.base_branch, event_key: "review_snapshot", revision: redelivery ? 'fixture-review-revision-2' : "fixture-review-revision-1",
          occurred_at: new Date().toISOString(), actor: { node_id: "U_fixture", login: "fixture-reviewer", type: "User" } };
        if (f.r09) assert.equal(f.r09.publishReview(), sourceRef);
        else {
          const file = path.join(f.configuration.control_root, "standard-pr-review-event.json");
          fs.writeFileSync(file, JSON.stringify({ event, authorized: false, current: true }));
          await assert.rejects(capture(), { code: "PROCESS_CONTROL_PR_NOT_AUTHENTICATED" });
          fs.writeFileSync(file, JSON.stringify({ event, authorized: true, current: true }));
        }
        const reserved = await capture(); assert.equal(reserved.status, "reserved");
        const captured = f.open().readControl(reserved.inbox_id);
        assert.equal(captured.request.instance_sha256, request.instance_sha256);
        assert.equal(captured.payload.observation.observations.update_operation_id, intent.operation_id);
        assertCapturedStandardReviewScenario(captured, fullCorrection ? 'correction' : standardScenarioName);
        assert.equal(captured.phase, "reserved"); assert.equal(f.open().inspect().record.instance_sha256, state.record.instance_sha256);
        const allocations = f.open().inspectAllocations();
        const child = JSON.parse(execFileSync(process.execPath, [fileURLToPath(new URL("standard-pr-review-control-resume-fixture.mjs", import.meta.url)), resumeFile, reserved.inbox_id],
          { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], windowsHide: true, timeout: 600000, maxBuffer: 1048576 }));
        assert.equal(child.new_native_allocations, 0); assert.equal(child.signed_payload_consumed, true);
        assert.equal(f.reopen().inspect().record.instance_sha256, child.instance_sha256);
        assert.deepEqual(f.open().inspectAllocations(), allocations);
        console.log(JSON.stringify({ standard_pr_wait_selected: true, signed_payload_consumed: true, fresh_process_resume: true, new_native_allocations: 0 }));
        continue;
      }
      assert.ok(frame, JSON.stringify({ status: state.cursor.status, waits: state.cursor.occurrences.filter(row => row.status === "WAITING") }));
      if (frame.node_id === standardComposedStop) break;
      if (stopsAtPrEffects && frame.node_id === "pr_premerge_observe") {
        const observed = await f.open().step({ write: true, authorization: auth });
        assert.equal(observed.status, "WAITING");
        break;
      }
      if (f.r09 && frame.node_id === "pr_post_merge_reconciled_complete") {
        const admission = await readAdmissions();
        assert.equal(admission.continuity.completion, null);
        assert.notEqual(admission.start.action, "create_session_allowed");
        assert.equal(admission.cycle.reason_code, "CYCLE_CREATE_SESSION_PR_OPEN");
      }
      if (f.r09 && frame.node_id === "pr_post_merge_checkout") {
        const git = (...args) => execFileSync("git", ["-C", f.configuration.target_root, "-c", "core.hooksPath=NUL", ...args],
          { encoding: "utf8", windowsHide: true, stdio: "pipe", timeout: 10000 }).trim();
        const beforeRefs = git("show-ref"), beforeBranch = git("branch", "--show-current");
        const preview = await ordinary({ authorization: auth });
        assert.equal(preview.preview.kind, "operation");
        assert.equal(preview.preview.payload.preview.binding.id, "session_pr_post_merge_checkout");
        assert.equal(preview.can_apply, true);
        assert.equal(git("branch", "--show-current"), beforeBranch);
        assert.equal(git("show-ref"), beforeRefs);
        const applied = await ordinary({ preparedAction: preview.preview, execute: true, expectPlan: preview.action_sha256, authorization: auth });
        assert.equal(applied.result.operation_outcome, "completed");
        assert.equal(applied.result.effect_status, beforeBranch === "dev" ? "no_effect" : "confirmed");
        assert.equal(git("branch", "--show-current"), "dev");
        assert.equal(git("show-ref"), beforeRefs);
        assert.equal(git("status", "--porcelain"), "");
        console.log(JSON.stringify({ composed_post_merge_checkout_recorded: true, public_entry: true, branch_refs_unchanged: true, external_operator_checkout: false }));
        continue;
      }
      if (f.r09 && frame.node_id === "pr_post_merge_fetch") {
        const checkout = state.record.events.findLast(row => row.kind === "operation_intent" && row.intent.binding_ref === "session_pr_post_merge_checkout");
        assert(checkout, "POST_MERGE_CHECKOUT_RECEIPT_REQUIRED");
        assert.equal(f.open().readOperation(checkout.intent.operation_id).results.at(-1).receipt.outcome, "completed");
      }
      // The provider subject is signed after the question is issued. Gather
      // fixture evidence beforehand so inspection does not spend consent time.
      const mergeEvidence = f.r09 && frame.node_id === "pr_merge_consent"
        ? f.open().readOperation(state.record.events.findLast(row => row.kind === "operation_intent"
          && row.intent.binding_ref === "session_pr_checks_accept").intent.operation_id).results.at(-1).output.evidence_refs
        : null;
      let result;
      if (standardCheckpointRecoveryPrefix && frame.node_id === 'session_pr_correction_checkpoint') {
        console.log(JSON.stringify(await retainStandardGitCheckpointPrefix({ host: f.open(), resumeFile,
          authorization: auth, readSigningKey: f.r09?.authority.readKey ?? (() => f.key) })));
        return;
      }
      if (standardCheckpointOwnerAckLoss && frame.node_id === 'session_pr_correction_checkpoint') {
        const lost = await loseCheckpointOwnerReleaseAck({ targetRoot: f.configuration.target_root }, () => f.open().step({ write: true, authorization: auth }));
        const original = f.open().readOperation(lost.operation_id);
        assert.equal(lost.result.status, 'WAITING'); assert.equal(original.results[0].receipt.effect_status, 'unknown');
        assert.ok(f.open().inspect().record.events.some(row => row.kind === 'operation_result' && shadowHash(row.receipt) === shadowHash(original.results[0].receipt)));
        const child = spawnSync(process.execPath, [fileURLToPath(new URL('standard-pr-correction-checkpoint-host-resume-fixture.mjs', import.meta.url)), resumeFile, lost.operation_id],
          { encoding: 'utf8', windowsHide: true, timeout: 600000, maxBuffer: 1048576 });
        retainComposedChild(f.configuration.control_root, 'checkpoint-recovery-child', child);
        console.error(JSON.stringify({ checkpoint_recovery_child: true, pid: child.pid ?? null, status: child.status, signal: child.signal,
          error_code: child.error?.code ?? null, stdout_bytes: Buffer.byteLength(child.stdout ?? ''), stderr_bytes: Buffer.byteLength(child.stderr ?? '') }));
        assert.equal(child.status, 0, ((child.stdout ?? '') + (child.stderr ?? '')).slice(-16384));
        const proof = JSON.parse(child.stdout);
        assert.equal(proof.dispatcher_unknown_recovered_by_real_host, true); assert.equal(proof.new_native_allocations, 0);
        assert.equal(f.reopen().inspect().record.instance_sha256, proof.instance_sha256);
        assert.deepEqual(f.open().readOperation(lost.operation_id).results[0], original.results[0]);
        console.log(JSON.stringify({ standard_checkpoint_unknown_proof: proof, fault: 'actual owner unlink succeeded; acknowledgement lost; dispatcher signed unknown', owner: lost.owner }));
        result = { kind: 'operation', operation_id: lost.operation_id, status: proof.workflow_status };
      } else if (standardCheckpointAckLoss && frame.node_id === 'session_pr_correction_checkpoint') {
        const lost = await loseCheckpointReceipt({ targetRoot: f.configuration.target_root }, () => f.open().step({ write: true, authorization: auth }));
        const original = f.open().readOperation(lost.operation_id);
        assert.equal(original.phase, 'dispatching'); assert.deepEqual(original.results, []);
        const child = JSON.parse(execFileSync(process.execPath, [fileURLToPath(new URL('standard-pr-correction-checkpoint-host-resume-fixture.mjs', import.meta.url)), resumeFile, lost.operation_id],
          { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true, timeout: 600000, maxBuffer: 1048576 }));
        assert.equal(child.missing_receipt_recovered_by_real_host, true); assert.equal(child.new_native_allocations, 0);
        assert.equal(f.reopen().inspect().record.instance_sha256, child.instance_sha256);
        const recovered = f.open().readOperation(lost.operation_id);
        for (const key of ['preview', 'intent', 'grant', 'owner']) assert.deepEqual(recovered[key], original[key]);
        assert.equal(recovered.results.length, 1); assert.equal(recovered.results[0].receipt.receipt_id, lost.attempted_receipt.receipt_id);
        assert.equal(recovered.results[0].output.observations.git.commit_sha, lost.output.observations.git.commit_sha);
        console.log(JSON.stringify({ standard_checkpoint_ack_loss_proof: child, effect: 'actual Git commit; interrupted receipt rename; cold real-host recovery' }));
        result = { kind: 'operation', operation_id: lost.operation_id, status: child.workflow_status };
      } else {
        if (fullCorrection) nativeAnswerSource = prepareComposedNativeAnswer({ nodeId: frame?.node_id, instance: state.record,
          readOperation: id => f.open().readOperation(id) });
        result = await f.open().step({ write: true, authorization: auth });
      }
      if (result.operation_id) {
        if (result.status === "waiting_for_human") {
          const binding = f.open().readOperation(result.operation_id).intent.binding_ref;
          let claim, ref;
          if (binding === "mode_decision") {
            ref = "standard-mode";
            claim = { contract_version: "human-mode-decision.v1", source_kind: "human", authority_id: "fixture_operator", source_event_id: "standard-mode-committing",
              subject_sha256: "a".repeat(64), question_sha256: shadowHash(result.question), choice: "COMMITTING", evidence_refs: [{ ref: "fixture:operator-mode", sha256: "a".repeat(64) }] };
          } else if (binding === 'session_pr_correction_decision') {
            assert.equal(fullCorrection, true);
            ref = 'correction_' + result.operation_id;
            const beforeWait = f.open().inspect().record.instance_sha256, nativeCount = f.t.sessions.length;
            assert.equal((await f.open().receiveDecision(result.operation_id, { sourceRef: 'missing-correction', write: true })).status, 'waiting_for_human');
            assert.equal(f.open().inspect().record.instance_sha256, beforeWait); assert.equal(f.t.sessions.length, nativeCount);
            claim = composedCorrectionChoice(result.question, result.operation_id);
          } else if (["drift_recovery_decision", "drift_completion_decision"].includes(binding)) {
            const question = result.question, parent = state.cursor.occurrences.find(row => row.occurrence_id === frame.call_scope_id);
            if (frame.node_id !== "cycle_drift_decide") {
              assert.equal(state.record.model.nodes.find(node => node.id === parent?.node_id)?.target?.model_id, "aidn-standard-corrective-drift");
              assert.equal(fullCorrection, true);
            }
            assert.equal(question.contract_version, "standard-drift-recovery-question.v2");
            assert.ok(question.choices.includes("confirm_alignment"));
            const beforeWait = f.open().inspect().record.instance_sha256, nativeCount = f.t.sessions.length;
            assert.equal((await f.open().receiveDecision(result.operation_id, { sourceRef: "missing-corrective-drift", write: true })).status, "waiting_for_human");
            assert.equal(f.open().inspect().record.instance_sha256, beforeWait); assert.equal(f.t.sessions.length, nativeCount);
            ref = "corrective_drift_" + result.operation_id;
            claim = { contract_version: "human-drift-recovery-decision.v2", source_kind: "human", authority_id: "fixture_operator",
              source_event_id: "standard:" + ref, subject_sha256: shadowHash(question.review), question_sha256: shadowHash(question),
              choice: "confirm_alignment", rationale: binding === "drift_completion_decision"
                ? `The fixture operator confirms the witnessed completion at ${frame.node_id}.`
                : `The fixture operator reviews the current objectives at ${frame.node_id}.`,
              evidence_refs: [{ ref: "fixture:operator-corrective-drift", sha256: shadowHash(question.review) }] };
          } else if (binding === "session_branch_integration_decision") {
            assert.ok(runsPromotion); assert.ok(result.question.choices.includes("integrate-to-session"));
            const beforeWait = f.open().inspect().record.instance_sha256, nativeCount = f.t.sessions.length;
            assert.equal((await f.open().receiveDecision(result.operation_id, { sourceRef: "missing-session-integration", write: true })).status, "waiting_for_human");
            assert.equal(f.open().inspect().record.instance_sha256, beforeWait); assert.equal(f.t.sessions.length, nativeCount);
            ref = "session_integration_" + result.operation_id;
            claim = { contract_version: "human-session-branch-integration-decision.v1", source_kind: "human", authority_id: "fixture_operator",
              source_event_id: "standard:" + ref, subject_sha256: shadowHash(result.question.review), question_sha256: shadowHash(result.question), choice: "integrate-to-session",
              rationale: "Explicit fixture consent for the exact retained-cycle to canonical-session Git transaction",
              evidence_refs: [{ ref: "fixture:operator-session-integration", sha256: "a".repeat(64) }] };
          } else if (binding === "session_closure_decision") {
            assert.ok(runsPromotion); assert.ok(result.question.choices.includes("close"));
            const beforeWait = f.open().inspect().record.instance_sha256, nativeCount = f.t.sessions.length;
            assert.equal((await f.open().receiveDecision(result.operation_id, { sourceRef: "missing-session-close", write: true })).status, "waiting_for_human");
            assert.equal(f.open().inspect().record.instance_sha256, beforeWait); assert.equal(f.t.sessions.length, nativeCount);
            ref = "session_closure_" + result.operation_id;
            claim = { contract_version: "human-session-closure-decision.v1", source_kind: "human", authority_id: "fixture_operator",
              source_event_id: "standard:" + ref, subject_sha256: shadowHash(result.question.review), question_sha256: shadowHash(result.question), choice: "close",
              rationale: "Explicit fixture request after authenticated R05 and canonical admission", session_report: { summary: "Verified cycle retained",
                open_loops: [], blockers: [], next_entry_point: "Finish the governed session close chain" }, evidence_refs: [{ ref: "fixture:operator-session-close", sha256: "a".repeat(64) }] };
          } else if (f.r09 && ["session_pr_merge_consent", "session_pr_post_merge_decision"].includes(binding)) {
            // Missing-source probes live in the focused consent and R09 cases.
            // The nominal operator answers the exact question immediately.
            const question = result.question, merge = binding === "session_pr_merge_consent";
            if (merge) assert.ok(mergeEvidence?.length);
            const evidence = merge ? mergeEvidence
              : [{ ref: "git:" + question.subject.alignment.proof_ref, sha256: shadowHash(question.subject.alignment) }];
            const choice = merge ? "approve_merge" : "fast_forward";
            assert.ok(question.choices.includes(choice));
            ref = "choice_" + result.operation_id;
            claim = { contract_version: merge ? "human-pr-merge-consent.v1" : "human-pr-post-merge-decision.v1",
              source_kind: "human", authority_id: "fixture_operator", source_event_id: ref,
              question_sha256: shadowHash(question), subject_sha256: shadowHash(question.subject), choice,
              rationale: "The fixture operator authorizes the exact reviewed operation.", evidence_refs: evidence };
          } else if (binding === "baseline_promotion_decision") {
            assert.ok(runsPromotion); assert.ok(result.question.choices.includes("promote"));
            const beforeWait = f.open().inspect().record.instance_sha256, nativeCount = f.t.sessions.length;
            assert.equal((await f.open().receiveDecision(result.operation_id, { sourceRef: "missing", write: true })).status, "waiting_for_human");
            assert.equal(f.open().inspect().record.instance_sha256, beforeWait); assert.equal(f.t.sessions.length, nativeCount);
            ref = "promotion_" + result.operation_id;
            claim = { contract_version: "human-baseline-promotion-decision.v1", source_kind: "human", authority_id: "fixture_operator",
              source_event_id: "standard:" + ref, subject_sha256: shadowHash(result.question.review), question_sha256: shadowHash(result.question), choice: "promote",
              rationale: "Explicit fixture choice after confirmed retained closure", promotion: { version: frame.node_id.startsWith('correction_') ? 'v0.4' : "v0.3", summary: "Retain the verified fixture outcome" },
              evidence_refs: [{ ref: "fixture:operator-promotion", sha256: "a".repeat(64) }] };
          } else {
            assert.equal(binding, "cycle_closure_decision"); assert.ok(runsClosure);
            const beforeWait = f.open().inspect().record.instance_sha256, nativeCount = f.t.sessions.length;
            assert.equal((await f.open().receiveDecision(result.operation_id, { sourceRef: "missing", write: true })).status, "waiting_for_human");
            assert.equal(f.open().inspect().record.instance_sha256, beforeWait); assert.equal(f.t.sessions.length, nativeCount);
            const choice = resumed ? "retain" : "deferred";
            assert.ok(result.question.choices.includes(choice)); ref = "closure_" + result.operation_id;
            claim = { contract_version: "human-cycle-closure-decision.v1", source_kind: "human", authority_id: "fixture_operator",
              source_event_id: "standard:" + ref, subject_sha256: shadowHash(result.question.review), question_sha256: shadowHash(result.question), choice,
              rationale: choice === "deferred" ? "Explicit fixture deferral before a cold process resumes" : "Explicit fixture choice after reviewing the current audit",
              risk_acceptances: [], evidence_refs: [{ ref: "fixture:operator-closure", sha256: "a".repeat(64) }] };
          }
          publish(ref, claim, result.question);
          await f.open().receiveDecision(result.operation_id, { sourceRef: ref, write: true });
          await f.open().acceptOperation(result.operation_id, { write: true });
        }
        const record = f.open().readOperation(result.operation_id), output = record.results.at(-1)?.output;
        console.log(JSON.stringify({ composed_step: record.intent.binding_ref, outcome: output?.outcome, reason: output?.observations?.reason_code,
          facts: output?.facts, coverage: output?.observations?.coverage }));
        if (output?.outcome === "deferred" && runsClosure && !resumed) {
          assert.equal(record.intent.binding_ref, "cycle_closure_decision"); assert.equal(output.effect_status, "no_effect"); assert.deepEqual(output.facts, {});
          const waiting = f.open().inspect(); assert.equal(waiting.cursor.status, "WAITING");
          const retained = waiting.record.events.filter(event => event.kind === "operation_intent").map(event => ({ id: event.intent.operation_id, sha256: shadowHash(f.open().readOperation(event.intent.operation_id)) }));
          const beforeNative = f.t.sessions.length;
          fs.writeFileSync(path.join(f.configuration.control_root, "standard-prefix-preservation.json"), JSON.stringify({
            contract_version: "fixture-standard-prefix-preservation.v1", model_sha256: waiting.record.model_sha256,
            event_prefix_count: waiting.record.events.length, event_prefix_sha256: shadowHash(waiting.record.events),
            operation_journals: retained, native_results_prior: beforeNative }));
          console.log(JSON.stringify({ composed_human_deferred: true, cursor: waiting.cursor.status, native_sessions: beforeNative, cold_resume_starting: true }));
          const childStartedAt = Date.now(), childTimeoutMs = Math.max(1, auth.global_deadline_ms - childStartedAt + 60000);
          const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--standard-composed-mode=" + mode, "--standard-composed-stop=" + standardComposedStop,
            "--standard-composed-resume=" + resumeFile, "--standard-composed-budget-ms=" + standardComposedBudgetMs,
            "--standard-composed-scenario=" + standardScenarioName,
            "--standard-composed-max-responses=" + standardScenario.max_responses, "--retain-on-failure",
            ...(standardHostTrace ? ['--standard-composed-host-trace'] : []), ...(standardCheckpointAckLoss ? ['--standard-composed-checkpoint-ack-loss'] : []),
            ...(retainAlways ? ['--retain-always'] : []),
            ...(standardCheckpointRecoveryPrefix ? ['--standard-composed-checkpoint-recovery-prefix'] : []),
            ...(standardPublicCheckpointPrefix ? ['--standard-composed-public-checkpoint-prefix'] : []),
            ...(standardCheckpointOwnerAckLoss ? ['--standard-composed-checkpoint-owner-ack-loss'] : [])],
          { encoding: "utf8", shell: false, windowsHide: true, timeout: childTimeoutMs, maxBuffer: 262144 });
          retainComposedChild(f.configuration.control_root, 'composed-cold-child', child);
          // Keep the subprocess failure distinct from the parent assertion.
          // These observations neither renew authority nor prove tree closure.
          console.error(JSON.stringify({ composed_cold_child: true, pid: child.pid ?? null, status: child.status, signal: child.signal,
            error_code: child.error?.code ?? null, timeout_ms: childTimeoutMs, elapsed_ms: Date.now() - childStartedAt,
            stdout_bytes: Buffer.byteLength(child.stdout ?? ''), stderr_bytes: Buffer.byteLength(child.stderr ?? '') }));
          assert.equal(child.status, 0, ((child.stdout ?? "") + (child.stderr ?? "")).slice(-16384)); process.stdout.write(child.stdout);
          const reports = child.stdout.split(/\r?\n/).filter(line => line.startsWith("{")).map(line => JSON.parse(line));
          if (standardCheckpointRecoveryPrefix) {
            const prefix = reports.find(row => row.standard_checkpoint_recovery_prefix === true);
            assert.ok(prefix, 'COLD_COMMON_GIT_CHECKPOINT_PREFIX_REQUIRED');
            assert.equal(prefix.original_authorization_sha256, shadowHash(auth));
            const afterChild = f.reopen().inspect();
            assert.equal(afterChild.record.instance_sha256, prefix.instance_sha256);
            assert.deepEqual(afterChild.record.events.slice(0, waiting.record.events.length), waiting.record.events);
            for (const item of retained) assert.equal(shadowHash(f.open().readOperation(item.id)), item.sha256);
            console.log(JSON.stringify({ ...prefix, propagated_by_original_parent: true }));
            return;
          }
          const proof = reports.find(row => row.standard_composed_proof === true);
          assert.ok(proof); assert.equal(proof.native_prior_results, beforeNative); assert.equal(proof.cold_resume, true);
          childNativeSessions = proof.native_sessions_started;
          assert.equal(childNativeSessions + beforeNative, standardPreflight.responses_required); coldContinuation = true;
          f.reopen();
          for (const item of retained) assert.equal(shadowHash(f.open().readOperation(item.id)), item.sha256);
          const afterChild = f.open().inspect(); assert.deepEqual(afterChild.record.events.slice(0, waiting.record.events.length), waiting.record.events);
          assert.equal(f.t.sessions.length, beforeNative); break;
        }
        assert.equal(output?.outcome, "completed");
      } else {
        console.log(JSON.stringify({ composed_native: frame.node_id, status: result.status, journal_phase: result.journal_phase }));
        assert.equal(result.kind, "native"); assert.equal(result.journal_phase, "closed");
        f.reopen(); // Persisted native results determine the next occurrence.
      }
    }
    const final = f.open().inspect();
    if (stopsAtPrEffects) {
      assert.equal(final.cursor.status, "WAITING");
      const call = final.cursor.occurrences.find(row => row.node_id === (fullCorrection ? "correction_pr_effects_pending" : "session_pr_effects_pending"));
      assert.equal(call.status, "RUNNING");
      const frame = final.cursor.occurrences.find(row => row.node_id === "pr_premerge_observe" && row.call_scope_id === call.occurrence_id);
      assert.equal(frame.status, "WAITING");
      assert.equal(frame.wait_reason, "deferred");
      assert.equal(frame.operation.receipt.outcome, "deferred");
      assert.equal(frame.operation.receipt.effect_status, "no_effect");
      assert.deepEqual(frame.operation.receipt.facts, {});
    } else if (standardComposedStop === "component_complete" || nominalPostMerge) assert.equal(final.cursor.status, "COMPLETED");
    else assert.equal(final.cursor.occurrences.find(row => row.status === "READY")?.node_id, standardComposedStop);
    assert.equal(final.record.model_sha256, loadStandardWorkflowAssets().source.model_sha256);
    const callEvents = final.record.events.filter(row => ["call_enter", "call_return"].includes(row.kind));
    assert.deepEqual(callEvents.map(({ kind, occurrence_id }) => ({ kind, occurrence_id })),
      standardPreflight.call_transitions.map(({ kind, occurrence_id }) => ({ kind, occurrence_id })));
    const acceptedOperations = final.record.events.filter(event => event.kind === "operation_intent").map(event => f.open().readOperation(event.intent.operation_id));
    const correctionStart = acceptedOperations.findIndex(row => row.intent.binding_ref === 'session_pr_correction_decision');
    const firstCycleOperations = fullCorrection && correctionStart >= 0 ? acceptedOperations.slice(0, correctionStart) : acceptedOperations;
    const last = binding => firstCycleOperations.filter(row => row.intent.binding_ref === binding).at(-1)?.results.at(-1)?.output;
    assert.equal(last("drift_check_finalize").facts.drift_check_completed, true);
    if (standardComposedStop !== "cycle_admit") assert.equal(last("cycle_checkpoint_finalize").outcome, "completed");
    if (f.r09) {
      const completion = last("session_pr_post_merge_complete"), merge = last("session_pr_merge_execute");
      const basis = last('session_pr_merge_basis');
      assert.equal(basis.contract_version, 'standard-pr-merge-basis-output.v2');
      assert.deepEqual(basis.facts, { session_pr_incident_tracking_required: false });
      assert.ok(!acceptedOperations.some(row => ['session_pr_incident_record', 'session_pr_incident_resolve', 'session_pr_incident_close'].includes(row.intent.binding_ref)));
      assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).inventory().paths.filter(name => /^incidents\/INC-TMP-/.test(name)).length, 0);
      const admission = await readAdmissions(), aligned = admission.continuity.completion?.plan.aligned_head;
      assert.equal(completion?.outcome, "completed");
      assert.equal(aligned, merge.observations.merge.provider.pull_request.merge_oid);
      assert.equal(admission.start.action, "create_session_allowed");
      assert.notEqual(admission.cycle.reason_code, "CYCLE_CREATE_SESSION_PR_OPEN");
      assert.deepEqual(f.r09.sends(), ["merge", "fetch"]);
      for (const observation of ["replay", "simulate"]) {
        const proof = await ordinary({ observation });
        assert.equal(proof.result.instance_sha256, final.record.instance_sha256);
        assert.equal(proof.result.native_started, false);
        assert.equal(proof.written, false);
      }
      assert.deepEqual(f.r09.sends(), ["merge", "fetch"]);
      console.log(JSON.stringify({ composed_nominal_post_merge: true, instance_sha256: final.record.instance_sha256,
        model_sha256: final.record.model_sha256, aligned_head: aligned, sends: f.r09.sends(), ordinary_replay_sim: true,
        source_admissions_released: true, provider: "transport-double", native: "transport-double" }));
    }
    const expectedNative = standardPreflight.responses_required;
    assert.equal(f.t.sessions.length + childNativeSessions, expectedNative - priorNativeResults); assert.ok(f.t.sessions.every(row => row.closed));
    if (runsCycle) {
      for (const binding of ["cycle_plan_record", "cycle_implementation_enter", "cycle_validation_execute", "cycle_task_advance", "cycle_verification_enter", "cycle_audit_evaluate"])
        assert.equal(last(binding)?.outcome, "completed");
      assert.equal(final.cursor.status, stopsAtPrEffects ? "WAITING" : standardComposedStop === "component_complete" || nominalPostMerge ? "COMPLETED" : "RUNNING");
      if (!runsClosure) assert.equal(acceptedOperations.filter(row => row.intent.binding_ref === "cycle_closure_decision").length, 0);
    }
    if (runsClosure) {
      assert.equal(last("cycle_closure_decision").facts.cycle_retention_requested, true);
      assert.equal(last("cycle_terminal_checkpoint").facts.cycle_terminal_checkpoint_completed, true);
      assert.equal(last("cycle_terminal_checkpoint").facts.cycle_close_completed, false);
      assert.equal(last("cycle_close_finalize").facts.cycle_close_completed, true); assert.equal(last("cycle_close_finalize").facts.cycle_retained, true);
      if (!runsPromotion) assert.equal(acceptedOperations.filter(row => row.intent.binding_ref === "baseline_promotion_decision").length, 0);
      assert.ok(acceptedOperations.some(row => row.intent.binding_ref === "cycle_closure_decision" && row.results.at(-1).output.outcome === "deferred"));
      if (!resumed) assert.equal(coldContinuation, true);
    }
    if (runsPromotion) {
      assert.equal(last("baseline_promotion_record").facts.baseline_recorded, true);
      assert.equal(last("baseline_promotion_checkpoint").facts.baseline_checkpoint_completed, true);
      assert.equal(last("baseline_promotion_checkpoint").facts.baseline_promotion_completed, false);
      assert.equal(last("baseline_promotion_finalize").facts.baseline_promotion_completed, true);
      assert.equal(last("session_preclose_checkpoint").facts.session_preclose_checkpoint_completed, true);
      assert.equal(last("session_preclose_checkpoint").facts.session_close_completed, false);
      assert.equal(last("session_closure_decision").facts.session_closure_requested, true);
      assert.equal(last("session_closure_decision").facts.session_close_completed, false);
      assert.equal(last("session_close_record").facts.session_close_report_recorded, true);
      assert.equal(last("session_close_record").facts.session_close_completed, false);
      assert.equal(last("session_close_checkpoint").facts.session_close_checkpoint_completed, true);
      assert.equal(last("session_close_finalize").facts.session_close_completed, true);
      assert.equal(last("session_delivery_checkpoint").facts.session_delivery_checkpoint_completed, true);
      assert.equal(last("session_branch_integration_decision").effect_status, "no_effect");
      assert.equal(last("session_branch_integration_decision").facts.session_branch_integration_requested, true);
      assert.equal(last("session_branch_integrate").facts.session_branch_integrated, true);
      assert.equal(last("session_branch_integrate").effect_status, "confirmed");
      assert.equal(last("session_pr_admit").facts.session_pr_admitted, true);
      assert.equal(last("session_pr_admit").effect_status, "no_effect");
      assert.equal(last("session_pr_admit").observations.reload.cache_written, false);
      assert.equal(last("session_push").outcome, "completed"); assert.equal(last("session_push").effect_status, "confirmed");
      assert.equal(last("session_push").facts.session_remote_head_confirmed, true);
      const pushedHead = fullCorrection ? last('session_pr_update_push').observations.git.remote_head : execFileSync("git", ["--git-dir=" + f.sessionPushRemoteRoot, "rev-parse", "refs/heads/S001-standard"],
        { encoding: "utf8", stdio: "pipe", windowsHide: true, timeout: 10000 }).trim();
      assert.equal(pushedHead, last("session_pr_update_push").observations.git.remote_head);
      assert.equal(last("session_push").observations.git.remote_head, last("session_pr_admit").observations.head);
      assert.equal(last("session_pr_open").outcome, "completed"); assert.equal(last("session_pr_open").effect_status, "confirmed");
      assert.deepEqual(last("session_pr_open").facts, { session_pr_open_confirmed: true });
      const provider = createGithubPrOpenTransportFixture({ remoteRoot: f.sessionPushRemoteRoot, controlRoot: f.configuration.control_root });
      assert.equal(provider.read().posts, 1); assert.equal(provider.read().pulls[0].head.sha, last("session_push").observations.git.remote_head);
      assert.equal(last("session_pr_open").observations.pull_request.node_id, provider.read().pulls[0].node_id);
      assert.equal(last("session_pr_record").outcome, "completed"); assert.equal(last("session_pr_record").effect_status, "confirmed");
      assert.deepEqual(last("session_pr_record").facts, { session_pr_lifecycle_recorded: true, session_pr_checkpoint_required: true });
      const lifecycle = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root });
      assert.match(lifecycle.read("sessions/S001.md", { required: true }).content, /pr_status: open/);
      assert.equal(last("session_pr_record").observations.checkpoint, "pending");
      assert.equal(last("session_pr_record").observations.push, "pending");
      assert.equal(last("session_pr_checkpoint").outcome, "completed");
      assert.equal(last("session_pr_checkpoint").facts.session_pr_checkpoint_completed, true);
      assert.equal(last("session_pr_update_push").outcome, "completed");
      assert.equal(last("session_pr_update_push").observations.pull_request.head_oid, pushedHead);
      assert.equal(last("session_pr_update_push").observations.inherited_review_evidence, "none");
      assert.equal(last("session_pr_update_push").observations.review, "pending");
      const review = last("session_pr_review_content_observe");
      assert.equal(review.outcome, "completed"); assert.equal(review.effect_status, "no_effect");
      assert.deepEqual(review.facts, { session_pr_review_evidence_available: true, session_pr_triage_required: true });
      assert.equal(review.observations.head_oid, pushedHead);
      assert.equal(review.observations.merge_authorization, "not-established");
      assert.equal(review.observations.evidence.pull_request.head_oid, pushedHead);
      const received = last("session_pr_review_receive");
      assert.equal(received.outcome, "completed"); assert.equal(received.effect_status, "no_effect");
      assert.deepEqual(received.facts, { session_pr_review_event_received: true, session_pr_triage_required: true });
      assert.equal(received.observations.payload.observation.observations.head_oid, pushedHead);
      const classified = last("session_pr_triage_evaluate");
      assert.equal(classified.outcome, "completed"); assert.equal(classified.effect_status, "no_effect");
      const correction = fullCorrection || standardScenarioName === "correction";
      assert.deepEqual(classified.facts, { session_pr_findings_classified: true, session_pr_corrections_required: correction, session_pr_responses_required: correction });
      assert.equal(classified.observations.triage_completion, "pending-effects-and-verification");
      assert.equal(classified.observations.merge_authorization, "not-established");
      if (correction && !fullCorrection) {
        const reopened = last("session_pr_correction_reopen");
        assert.equal(reopened.outcome, "completed", JSON.stringify(reopened)); assert.equal(reopened.effect_status, "confirmed");
        assert.deepEqual(reopened.facts, { session_pr_correction_context_open: true, session_pr_correction_cycle_required: true });
        const session = lifecycle.read("sessions/S001.md", { required: true }).content;
        assert.match(session, /^state: OPEN$/m); assert.match(session, /^session_closure_status: correction_pending$/m);
        assert.match(session, /^## Historical Process session closure before op_/m);
        assert.match(session, /^## Historical Process session closure completion before op_/m);
        assert.match(lifecycle.read("CURRENT-STATE.md", { required: true }).content, /^active_cycle: none$/m);
        for (const row of reopened.observations.postimages) {
          assert.equal(lifecycle.read(row.path, { required: true }).sha256, row.sha256);
          assert.equal(lifecycle.metadataHash(row.path), row.metadata_sha256);
        }
        assert.equal(reopened.observations.implementation_admission, "not-established");
        assert.equal(reopened.observations.merge_authorization, "not-established");
        const checkpointed = last("session_pr_correction_checkpoint"), oldHead = last("session_pr_update_push").observations.pull_request.head_oid;
        assert.equal(checkpointed.outcome, "completed", JSON.stringify(checkpointed));
        assert.equal(checkpointed.facts.session_pr_correction_checkpoint_completed, true);
        assert.equal(checkpointed.observations.remote_head, oldHead);
        assert.equal(checkpointed.observations.product_admission, "not-established");
        assert.equal(checkpointed.observations.cycle, "not-created");
        const localHead = execFileSync("git", ["-C", f.configuration.target_root, "rev-parse", "HEAD"], { encoding: "utf8", windowsHide: true, timeout: 10000 }).trim();
        if (mode === "db-only") {
          assert.equal(checkpointed.effect_status, "no_effect"); assert.equal(localHead, oldHead);
        } else {
          assert.equal(checkpointed.effect_status, "confirmed");
          assert.equal(checkpointed.observations.git.parent_sha, oldHead); assert.equal(checkpointed.observations.git.commit_sha, localHead);
        }
        const denied = await preWriteAdmit({ targetRoot: f.configuration.target_root, skill: "start-session", nativeRequest: {
          tool_name: "apply_patch", cwd: f.configuration.target_root, tool_input: { command: "*** Begin Patch\n*** Update File: product/app.mjs\n@@\n-export const value = 2;\n+export const value = 3;\n*** End Patch" } } });
        assert.equal(denied.write_decision.outcome, "deny");
        console.log(JSON.stringify({ standard_correction_host_proof: true, canonical_writes: "confirmed", received_and_triage_producers: "authenticated-host-and-native-fixture",
          correction_checkpoint: "confirmed-or-db-only-no-effect", product_write_admission: "denied-no-new-cycle", provider_transport: "fixture", native_transport: "fixture", full_standard: false }));
      }
      assert.equal(final.record.events.filter(row => row.kind === "control").length, fullCorrection ? 2 : 1);
      assert.equal(loadStandardWorkflowAssets().catalog.scope.complete_standard_workflow, false);
    }
    if (fullCorrection && !stopsBeforeCorrectionChoice) {
      const rows = acceptedOperations.slice(correctionStart), get = binding => rows.filter(row => row.intent.binding_ref === binding).at(-1);
      const selected = get('session_pr_correction_decision'), initialized = get('session_pr_correction_cycle_initialize');
      const candidate = selected.results.at(-1).output.observations.candidate_cycle;
      assert.deepEqual(Object.fromEntries(['cycle_id', 'title', 'objective'].map(key => [key, initialized.preview.input[key]])), candidate);
      assert.notEqual(candidate.cycle_id, parameters.cycle.cycle_id);
      assert.equal(Object.hasOwn(selected.preview.input, 'candidate_cycle'), false);
      assert.equal(selected.preview.input.contract_version, 'standard-pr-correction-review-input.v3');
      assert.equal(initialized.results.at(-1).output.facts.cycle_dor_ready, false);
      const required = ['session_pr_correction_cycle_initialize', 'branch_cycle_audit', 'cycle_checkpoint_finalize', 'session_start_finalize',
        'cycle_plan_evaluate', 'cycle_plan_record', 'cycle_readiness_evaluate', 'cycle_implementation_enter', 'cycle_task_work_evaluate',
        'cycle_validation_execute', 'cycle_task_advance', 'cycle_verification_enter', 'cycle_audit_evaluate', 'cycle_closure_decision',
        'cycle_terminal_checkpoint', 'cycle_close_finalize', 'baseline_promotion_finalize', 'session_close_admit', 'session_closure_decision',
        'session_close_record', 'session_close_finalize', 'session_branch_integrate', 'session_pr_redelivery_push', 'session_pr_review_receive', 'session_pr_triage_evaluate'];
      let prior = -1;
      for (const binding of required) {
        const record = get(binding); assert.ok(record, binding);
        assert.equal(record.results.at(-1).output.outcome, 'completed', binding);
        const at = rows.indexOf(record); assert.ok(at > prior, binding); prior = at;
      }
      const evaluated = get('cycle_plan_evaluate').results.at(-1).output.observations.proposal;
      assert.equal(evaluated.cycle_id, candidate.cycle_id); assert.equal(evaluated.objective, candidate.objective);
      assert.equal(evaluated.cycle_type, 'corrective'); assert.deepEqual(evaluated.tasks[0].test_refs, ['TEST-002']);
      assert.equal(get('cycle_readiness_evaluate').results.at(-1).output.facts.cycle_readiness_satisfied, true);
      assert.equal(get('cycle_validation_execute').results.at(-1).output.observations.checks[0].test_ref, 'TEST-002');
      assert.equal(get('cycle_close_finalize').results.at(-1).output.facts.cycle_retained, true);
      assert.equal(get('session_close_finalize').results.at(-1).output.facts.session_close_completed, true);
      const delivered = get('session_pr_redelivery_push').results.at(-1).output;
      assert.equal(delivered.facts.session_pr_head_confirmed, true);
      assert.notEqual(delivered.observations.pull_request.head_oid, last('session_pr_update_push').observations.pull_request.head_oid);
      const remote = execFileSync('git', ['--git-dir=' + f.sessionPushRemoteRoot, 'rev-parse', 'refs/heads/S001-standard'], { encoding: 'utf8', windowsHide: true }).trim();
      assert.equal(remote, delivered.observations.pull_request.head_oid);
      const triage = get('session_pr_triage_evaluate').results.at(-1).output;
      assert.equal(triage.facts.session_pr_corrections_required, false);
      assert.equal(triage.observations.merge_authorization, 'not-established');
      assert.equal(fs.readFileSync(path.join(f.configuration.product_root, 'app.mjs'), 'utf8'), 'export const value = 3;\n');
      const artifacts = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root });
      const session = artifacts.read('sessions/S001.md', { required: true }).content;
      assert.match(session, /^## Historical Process session closure before op_/m);
      assert.match(session, /^## Historical Process session closure completion before op_/m);
      console.log(JSON.stringify({ standard_corrective_cycle_journey: true, selected_cycle: candidate, new_head: remote,
        causal_operations: required, provider_review_deliveries: 2, final_product_value: 3, same_published_model: true,
        human_native_provider: 'fixture', provider_replies_and_merge: 'NOT_RUN', full_standard_workflow: false }));
    }
    const replayWitness = () => {
      const artifacts = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root });
      return shadowHash({ product: sha(fs.readFileSync(path.join(f.configuration.product_root, 'app.mjs'))),
        artifacts: ['CURRENT-STATE.md', 'snapshots/context-snapshot.md', 'sessions/S001.md', ...artifacts.cycles().map(row => row.path)]
          .map(name => ({ path: name, sha256: artifacts.read(name, { required: true }).sha256, metadata_sha256: artifacts.metadataHash(name) })),
        allocations: f.open().inspectAllocations(), validation_calls: fs.readFileSync(path.join(f.base, 'validation-control/calls.jsonl'), 'utf8'),
        provider: fs.readFileSync(path.join(f.configuration.control_root, 'pr-open-provider-fixture.json'), 'utf8') });
    };
    const replayBefore = fullCorrection && runsPromotion ? replayWitness() : null;
    let replayLast, replaySteps = 0;
    for (const row of iterateAgenticProcessSimulation({ instanceId: final.record.instance_id, model: final.record.model, policyPins: final.record.policy_pins,
      scopeId: final.record.scope_id, parameters: final.record.initial_parameters, facts: final.record.initial_facts, events: final.record.events })) {
      replayLast = row; replaySteps++;
    }
    assert.equal(replaySteps, final.record.events.length + 1);
    assert.equal(replayLast.instance_sha256, final.record.instance_sha256);
    if (replayBefore) assert.equal(replayWitness(), replayBefore);
    console.log(JSON.stringify({ standard_composed_proof: true, model_sha256: final.record.model_sha256, instance_sha256: final.record.instance_sha256,
      events: final.record.events.length, call_transitions: callEvents.length, application_operations: acceptedOperations.length, native_sessions_started: f.t.sessions.length,
      scenario_sha256: standardPreflight.scenario_sha256, planned_responses: standardPreflight.responses_required,
      original_max_responses: auth.max_responses, original_deadline_ms: auth.global_deadline_ms,
      native_sessions_started_in_child: childNativeSessions, native_prior_results: priorNativeResults, cold_resume: Boolean(resumed),
      cold_continuation: coldContinuation, prior_operation_journals_preserved: coldContinuation, simulation_trace_mode: "streamed-bounded-rows", simulation_steps: replaySteps, terminal_ready_node: stopsAtPrEffects || standardComposedStop === "component_complete" || nominalPostMerge ? null : standardComposedStop, component_completed: final.cursor.status === "COMPLETED", full_standard_workflow: false, workflow_status: final.cursor.status, model_calls: 0,
      verification_boundary: runsCycle ? "fixture-with-actual-Node-check" : "not-used", human_and_effect_authority: "fixture", session_push_transport: runsPromotion ? "actual-local-bare-git" : "not-used", pr_transport: runsPromotion ? "doubled-REST-reading-actual-bare-refs" : "not-used", replay_exact: true }));
  });
  await check("cycle closure contract: typed review and authenticated inbox preserve pending lifecycle", () => {
    const cases = [["verify-standard-cycle-closure-decision-fixtures.mjs"], ["verify-standard-cycle-closure-review-fixtures.mjs"],
      ...["dual", "db-only"].map(mode => ["verify-standard-cycle-closure-inbox-fixtures.mjs", "--mode=" + mode])];
    for (const [name, ...args] of cases) {
      const child = spawnSync(process.execPath, [fileURLToPath(new URL("./" + name, import.meta.url)), ...args], { encoding: "utf8", windowsHide: true, shell: false, timeout: 60000 });
      assert.equal(child.status, 0, (child.stdout + child.stderr).slice(-8192)); process.stdout.write(child.stdout);
    }
  });
  await check("cycle closure contract: authored IR binds the human port without a native resource", () => {
    const f = mixedFixture("files", { planning: true, readiness: true, work: true, validation: true, taskProgress: true, audit: true, closure: true, taskFinalValue: 3 });
    const before = fs.readFileSync(path.join(f.configuration.product_root, "app.mjs"));
    const host = f.open(), preview = host.initialize({ parameters: { session: { session_id: "S001", session_branch: "S001-human", objective: "Model-bound human closure fixture" } } });
    const node = preview.record.model.nodes.find(row => row.id === "closure_decide");
    assert.equal(node.kind, "operation"); assert.equal(node.binding_ref, "cycle_closure_decision"); assert.equal(node.role_ref, undefined);
    assert.equal(f.t.sessions.length, 0); assert.equal(f.launches ?? 0, 0); assert.deepEqual(fs.readFileSync(path.join(f.configuration.product_root, "app.mjs")), before);
  });
  await check("cycle audit contract: typed checklist and canonical inventory remain read-only components", () => {
    for (const name of ["verify-standard-cycle-audit-fixtures.mjs", "verify-standard-workflow-inventory-fixtures.mjs", "verify-standard-cycle-audit-context-fixtures.mjs"]) {
      const child = spawnSync(process.execPath, [fileURLToPath(new URL("./" + name, import.meta.url))], { encoding: "utf8", windowsHide: true, shell: false, timeout: 60000 });
      assert.equal(child.status, 0, (child.stdout + child.stderr).slice(-8192)); process.stdout.write(child.stdout);
    }
  });
  await check("cycle tasks contract: ordered progress and typed work preserve historical parsing", () => {
    const child = spawnSync(process.execPath, [fileURLToPath(new URL("./verify-standard-cycle-task-progress-fixtures.mjs", import.meta.url))], { encoding: "utf8", windowsHide: true, shell: false, timeout: 30000 });
    assert.equal(child.status, 0, (child.stdout + child.stderr).slice(-8192)); process.stdout.write(child.stdout);
  });
  await check("cycle validation contract: controlled checks, refusals and unknown effects", async () => {
    const child = spawnSync(process.execPath, [fileURLToPath(new URL("./verify-standard-cycle-validation-fixtures.mjs", import.meta.url))], { encoding: "utf8", windowsHide: true, shell: false, timeout: 180000 });
    assert.equal(child.status, 0, (child.stdout + child.stderr).slice(-8192));
    process.stdout.write(child.stdout);
  });
  await verifyCycleVerificationContracts(check, cyclePlanProposal({ context_sha256: "a".repeat(64), context: { session_id: "S001", cycle_id: "C001", cycle_type: "feature", mode: "COMMITTING", original_objective: "Update the product", allowed_product_files: ["product/app.mjs"] }, evidence_refs: [{ ref: "audit:SPEC.md", sha256: "b".repeat(64) }] }));
  await verifyCyclePlanningContracts(check);
  await verifyCanonicalResumeExecution(check, { mixedFixture, selectedMode: selectedCanonicalResumeNativeMode, phase: selectedCanonicalResumeNativePhase, intent: selectedCanonicalResumeNativeIntent });
  await verifyPublishedExistingOpen(check, { mixedFixture, selectedMode: selectedStandardExistingOpenMode });
  await verifyPublishedExistingOpen(check, { mixedFixture, selectedMode: selectedStandardExistingCompleteMode, complete: true });
  await verifyPublishedSelectedRoot(check, { mixedFixture, selectedMode: selectedPublishedChoiceMode });
  await verifyPublishedExistingOpenWork(check, { mixedFixture, selectedMode: selectedStandardExistingOpenWorkMode });
  await verifyCanonicalPlanAdoption(check, { mixedFixture, cyclePlanProposal, selectedMode: selectedCanonicalPlanAdoptionMode });
  await verifyCanonicalPlanAdoption(check, { mixedFixture, cyclePlanProposal, selectedMode: selectedCanonicalPlanReadinessMode, readiness: true });
  await verifyCanonicalPlanAdoption(check, { mixedFixture, cyclePlanProposal, selectedMode: selectedCanonicalPlanSelectionMode, readiness: true, selection: true });
  await verifyCanonicalPlanWork(check, { mixedFixture, script: fileURLToPath(import.meta.url) });
  await verifyCycleWorkContracts(check, { mixedFixture });
  await verifyCycleReadinessContracts(check, { createFixture: () => createFreshStandardWorkflowFixture("dual", businessRoots) });
  await check("cycle plan contract refuses a writable native planning profile before any session", async () => {
    const f = mixedFixture("files", { planning: true }), model = structuredClone(f.model);
    const node = model.nodes.find(row => row.id === "analyze"); model.policies.find(row => row.id === node.policy_ref).allowed_permissions.push("write:product");
    const text = JSON.stringify(model); fs.writeFileSync(f.configuration.model.path, text); f.configuration.model.sha256 = sha(text);
    assert.throws(() => f.open(), { code: "PROCESS_ACTIVITY_OUTPUT_BINDING_INVALID" }); assert.equal(f.t.sessions.length, 0);
  });
  await check("cycle close record contract: typed terminal facts and pure artifact rendering", () => {
    for (const name of ["verify-standard-cycle-close-contract-fixtures.mjs", "verify-standard-cycle-close-render-fixtures.mjs"]) {
      const child = spawnSync(process.execPath, [fileURLToPath(new URL("./" + name, import.meta.url))], { encoding: "utf8", windowsHide: true, shell: false, timeout: 30000 });
      assert.equal(child.status, 0, (child.stdout + child.stderr).slice(-8192)); process.stdout.write(child.stdout);
    }
    const f = mixedFixture("files", { planning: true, readiness: true, work: true, validation: true, taskProgress: true, audit: true, closure: true, closeRecord: true, taskFinalValue: 3 });
    const preview = f.open().initialize({ parameters: { session: { session_id: "S001", session_branch: "S001-mixed", objective: "Execute real mixed bootstrap" } } }); assert.equal(preview.record.model.operation_pins.cycle_close_record, shadowHash(standardWorkflowOperationBindings().find(row => row.id === "cycle_close_record")));
    assert.equal(f.t.sessions.length, 0); assert.equal(f.launches ?? 0, 0);
  });
  await check("cycle close finalize contract: model resolves the terminal journal identity with fixed implementation pins", () => {
    const f = mixedFixture("files", { planning: true, readiness: true, work: true, validation: true, taskProgress: true, audit: true, closure: true, closeRecord: true, closeFinalize: true, taskFinalValue: 3 });
    const result = f.open().initialize({ parameters: { session: { session_id: "S001", session_branch: "S001-mixed", objective: "Execute real mixed bootstrap" } } });
    assert.equal(result.record.model.operation_pins.cycle_close_finalize, shadowHash(standardWorkflowOperationBindings().find(row => row.id === "cycle_close_finalize")));
    assert.deepEqual(result.record.model.data_bindings.inputs.find(row => row.node_id === "close_finalize").fields, { closure_operation_id: { source: "operation_id", node_id: "close_record" } });
    assert.equal(f.t.sessions.length, 0); assert.equal(f.launches ?? 0, 0);
  });
  if (selectedCycleCloseFinalizeMode) await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true, validation: true, taskProgress: true, audit: true, closure: true, closeRecord: true, closeFinalize: true });
  await verifyNativeAuthorizationEpochs(check, { readyResumeFixture, mixedFixture, bootstrapMixed });
  await verifyInitialNativeAuthorizationEpochs(check, { journalFixture, mixedFixture, bootstrapMixed });
  if (process.argv.includes("--cycle-plan-select-native-only")) await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, selectPlan: true });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url) });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true, validation: true });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true, validation: true, verification: true });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true, validation: true, taskProgress: true });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true, validation: true, taskProgress: true, audit: true });
  if (selectedCycleClosureMode) await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true, validation: true, taskProgress: true, audit: true, closure: true });
  await verifyCyclePlanExecution(check, { mixedFixture, bootstrapMixed, script: fileURLToPath(import.meta.url), readiness: true, work: true, validation: true, taskProgress: true, audit: true, closure: true, closeRecord: true });
  for (const mode of ["dual", "db-only"]) await check(`dataflow ${mode}: the IR resolves durable parameters and accepted result identities through real ports`, async () => {
    const claims = new Map(), humanSource = { read: ({ sourceRef }) => claims.get(sourceRef) ?? null,
      verify: ({ source, sourceRef }) => claims.has(sourceRef) && shadowHash(claims.get(sourceRef)) === shadowHash(source)
        ? { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) } : { outcome: "unverified" } };
    const f = finalizationFixture(mode, { dataBindings: true, humanSource, inputSource: mode === "dual" ? "operation_input" : "operation_output" });
    const parameters = { session: { session_id: "S001", session_branch: "S001-mixed", objective: "Execute real mixed bootstrap" } };
    const initial = f.open().initialize({ parameters }); f.open().initialize({ parameters, write: true, expectedResultSha256: initial.record.instance_sha256 });
    const authorization = f.authorize(); authorization.global_deadline_ms += 1800000; authorization.workflow_deadline_ms += 1800000;
    const before = f.open().inspect(), results = [];
    await assert.rejects(f.open().step({ input: { forged: true } }), /PROCESS_INPUT_OVERRIDE_FORBIDDEN/);
    assert.equal(f.open().inspect().record.instance_sha256, before.record.instance_sha256);
    // No node order, input ID or routing choice in the driver: each fresh host
    // advances its model cursor until an authenticated human wait is reached.
    for (let step = 0; step < 32; step++) {
      const prior = f.open().inspect(), result = await f.open().step({ write: true, authorization }); results.push(result);
      assert.notEqual(result.kind, "native", "R05 must follow the authenticated mode decision");
      assert.notEqual(f.open().inspect().record.instance_sha256, prior.record.instance_sha256, "model driver made no progress");
      if (result.status === "waiting_for_human") break;
    }
    const waiting = f.open().inspect();
    const human = results.at(-1); assert.equal(human.status, "waiting_for_human"); assert.equal(human.question.session_id, "S001");
    const captured = f.open().readOperation(human.operation_id); assert.equal(captured.intent.binding_ref, "mode_decision"); assert.equal(captured.preview.input.session_id, "S001");
    assert.equal(captured.preview.input_resolution.sources[0].source, mode === "dual" ? "operation_input" : "operation_output");
    assert.equal(f.t.sessions.length, 0);
    assert.equal(waiting.cursor.status, "WAITING");
    assert.equal((await f.open().step()).kind, "human_wait");
    const simulation = simulateAgenticProcess({ instanceId: waiting.record.instance_id, scopeId: waiting.record.scope_id, model: waiting.record.model,
      policyPins: waiting.record.policy_pins, parameters: waiting.record.initial_parameters, events: waiting.record.events });
    assert.equal(simulation.trace.at(-1).instance_sha256, waiting.record.instance_sha256);
    assert.equal((await f.open().receiveDecision(human.operation_id, { sourceRef: "missing", write: true })).status, "waiting_for_human");
    assert.equal(f.open().inspect().record.instance_sha256, waiting.record.instance_sha256);
    claims.set("selected-mode", { contract_version: "human-mode-decision.v1", source_kind: "human", authority_id: "fixture_operator", source_event_id: "dataflow-mode-thinking",
      subject_sha256: "a".repeat(64), question_sha256: shadowHash(human.question), choice: "THINKING", evidence_refs: [{ ref: "fixture:dataflow-mode", sha256: "a".repeat(64) }] });
    await f.open().receiveDecision(human.operation_id, { sourceRef: "selected-mode", write: true }); await f.open().acceptOperation(human.operation_id, { write: true });
    for (let step = 0; step < 32 && f.open().inspect().cursor.status !== "COMPLETED"; step++) {
      const prior = f.open().inspect(), result = await f.open().step({ write: true, authorization }); results.push(result);
      if (result.kind === "native") assert.equal(result.journal_phase, "closed", JSON.stringify({ phase: result.journal_phase, failure: result.first_failure }));
      assert.notEqual(f.open().inspect().record.instance_sha256, prior.record.instance_sha256, "model driver made no progress after mode selection");
    }
    const final = f.open().inspect(); assert.equal(final.cursor.status, "COMPLETED");
    const journals = results.filter(row => row.operation_id).map(row => f.open().readOperation(row.operation_id));
    const applied = journals.find(row => row.intent.binding_ref === "session_mode_apply");
    assert.equal(applied.preview.input.decision_operation_id, human.operation_id); assert.equal(applied.results.at(-1).output.effect_status, "confirmed");
    const evaluation = journals.find(row => row.intent.binding_ref === "drift_report_evaluate");
    assert.equal(evaluation.preview.input_resolution.sources[0].source, "occurrence_id");
    assert.equal(evaluation.preview.input.report_occurrence_id, final.record.events.find(row => row.kind === "result").occurrence_id);
    const journal = journals.find(row => row.intent.binding_ref === "drift_check_finalize");
    assert.equal(journal.preview.input.evaluation_operation_id, evaluation.operation_id);
    assert.equal(journal.preview.input_resolution.sources[0].operation_id, evaluation.operation_id);
    assert.equal(journal.results.at(-1).output.facts.drift_check_completed, true);
    assert.equal((await f.open().dispatchOperation(journal.operation_id, { write: true })).status, "retained_result");
    assert.equal(f.t.sessions.length, 1); assert.ok(f.t.sessions.every(row => row.closed));
    const completedSimulation = simulateAgenticProcess({ instanceId: final.record.instance_id, scopeId: final.record.scope_id, model: final.record.model,
      policyPins: final.record.policy_pins, parameters: final.record.initial_parameters, events: final.record.events });
    assert.equal(completedSimulation.trace.at(-1).instance_sha256, final.record.instance_sha256);
  });
  for (const mode of ["dual", "db-only"]) await check(`drift cycle ${mode}: authenticated recovery waits for Git reconciliation and ${publishedRecoverySelection
    ? "selects and initializes a fresh cycle through the published call" : "initializes a real cycle with exact simulation"}`, async () => {
    const claims = new Map(), humanSource = { read: ({ sourceRef }) => claims.get(sourceRef) ?? null,
      verify: ({ source, sourceRef }) => claims.has(sourceRef) && shadowHash(claims.get(sourceRef)) === shadowHash(source)
        ? { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) } : { outcome: "unverified" } };
    const withCr = mode === "dual";
    let preparingRecoveryCycleSelection = false;
    const f = mixedFixture(mode, { drift: true, recovery: true, recoveryCycle: !publishedRecoverySelection,
      ...(publishedRecoverySelection ? { now: () => Date.now() - (preparingRecoveryCycleSelection ? 86400000 : 0) } : {}),
      publishedRecoveryCall: publishedRecoverySelection, changeRequest: withCr, humanSource, answer({ params }) {
      const context = readFixtureActivityDiagnostic(params.input[0].text);
      return { outcome: "completed", summary: "Cycle recovery diagnostic fixture.", report: { contract_version: "standard-drift-report.v1", context_sha256: context.context_sha256,
        original_objective: context.context.original_objective, current_objective: "Implement the revised goal in a separately admitted cycle", drift_level: "severe", objective_changed: true,
        changes: ["Confirmed fixture goal change requiring a new cycle."], keep: ["Original traceability"], discard: [],
        split_recommendation: { new_cycle: true, new_branch: true, change_request_required: true, impact: "high" },
        recommendation: "human_arbitration", rationale: "Native wire fixture; actual admitted cycle and context ports.", evidence_refs: context.evidence_refs } };
    } });
    const auth = await bootstrapMixed(f), operations = createStandardWorkflowOperations({ targetRoot: f.configuration.target_root });
    const git = (...args) => { const value = spawnSync("git", ["-c", "core.hooksPath=NUL", ...args], { cwd: f.configuration.target_root, encoding: "utf8", shell: false }); assert.equal(value.status, 0, value.stderr.slice(-1024) || value.stdout.slice(-1024)); return value.stdout.trim(); };
    if (withCr) await prepareCompletionCycle(f, "OPEN");
    else { const modePlan = await operations.prepareMode({ session_id: "S001", mode: "COMMITTING" });
      assert.equal((await operations.applyMode(modePlan, { write: true, expectPlan: modePlan.plan_sha256 })).outcome, "completed");
      git("add", "."); git("-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "--allow-empty", "-m", "fixture committing session precondition"); }
    console.log(`STEP drift cycle ${mode}: real mode/cycle precondition prepared`);
    const native = await f.open().step({ write: true, authorization: auth }); assert.equal(native.journal_phase, "closed", JSON.stringify(native));
    await f.open().step({ write: true }); const waiting = await f.open().step({ write: true }); assert.equal(waiting.status, "waiting_for_human");
    claims.set("accept", { contract_version: "human-drift-recovery-decision.v1", source_kind: "human", authority_id: "fixture_operator",
      source_event_id: `cycle-${mode}`, subject_sha256: "a".repeat(64), question_sha256: shadowHash(waiting.question), choice: withCr ? "requirements_delta" : "new_cycle",
      evidence_refs: [{ ref: "fixture:operator/cycle", sha256: "a".repeat(64) }] });
    await f.open().receiveDecision(waiting.question.operation_id, { sourceRef: "accept", write: true }); await f.open().acceptOperation(waiting.question.operation_id, { write: true }); claims.clear();
    if (publishedRecoverySelection) {
      const entering = await f.open().step({ write: true });
      assert.equal(entering.kind, "call");
      assert.equal(entering.transition.transition, "call_entry");
      assert.equal(entering.record.events.at(-1).resolution.input.decision_operation_id, waiting.question.operation_id);
    }
    const recorded = await f.open().step({ write: true }); assert.equal(f.open().readOperation(recorded.operation_id).results.at(-1).output.effect_status, "confirmed");
    if (withCr) { const cr = await f.open().step({ write: true }); assert.equal(f.open().readOperation(cr.operation_id).results.at(-1).output.effect_status, "confirmed"); }
    const refreshed = await f.open().step({ write: true }), refreshOutput = f.open().readOperation(refreshed.operation_id).results.at(-1).output;
    assert.equal(refreshOutput.facts.drift_recovery_context_refreshed, true, JSON.stringify(refreshOutput));
    console.log(`STEP drift cycle ${mode}: authenticated recovery context refreshed`);
    let checked = await f.open().step({ write: true });
    if (mode !== "db-only") {
      const blocked = f.open().readOperation(checked.operation_id).results.at(-1).output;
      assert.equal(blocked.outcome, "blocked"); assert.equal(blocked.observations.reason_code, "STANDARD_RECOVERY_GIT_CHECKPOINT_REQUIRED"); assert.deepEqual(blocked.facts, {});
      assert.equal(f.open().inspect().cursor.status, "WAITING");
      // This is an external human Git action, not an application effect or a
      // claim that AIDN automatically approves/commits product changes.
      git("add", "."); git("-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "-m", "fixture external workflow checkpoint");
      const previous = checked.operation_id; checked = await f.open().step({ write: true }); assert.notEqual(checked.operation_id, previous);
    }
    const checkpointOutput = f.open().readOperation(checked.operation_id).results.at(-1).output;
    assert.equal(checkpointOutput.facts.drift_recovery_checkpoint_verified, true, JSON.stringify(checkpointOutput)); assert.equal(checkpointOutput.effect_status, "no_effect");
    assert.equal((await f.open().dispatchOperation(refreshed.operation_id, { write: true })).status, "retained_result");
    console.log(`STEP drift cycle ${mode}: external checkpoint observed`);
    let selectedCycle = f.cycleParameters;
    if (publishedRecoverySelection) {
      let waitingSelection;
      // Original preparation is old before any H source is captured; the
      // existing explicit clock capability was supplied before bootstrap.
      preparingRecoveryCycleSelection = true;
      try { waitingSelection = await f.open().step({ write: true }); } finally { preparingRecoveryCycleSelection = false; }
      assert.equal(waitingSelection.status, "waiting_for_human");
      const originalSelection = f.open().readOperation(waitingSelection.operation_id);
      assert.ok(Date.now() - originalSelection.preview.prepared_at_ms >= 86400000);
      assert.equal(Object.hasOwn(originalSelection.preview.prepared, "expires_at_ms"), false);
      const { question } = waitingSelection;
      assert.equal(question.contract_version, "standard-drift-recovery-cycle-question.v2");
      assert.equal(Object.hasOwn(question, "expires_at_ms"), false);
      assert.equal(question.subject.checkpoint_operation_id, checked.operation_id);
      assert.equal(checkpointOutput.observations.causal_transition.after_head, git("rev-parse", "HEAD"));
      assert.equal(question.subject.head, git("rev-parse", "HEAD"));
      selectedCycle = { cycle_id: "C" + String(question.subject.minimum_cycle_number).padStart(3, "0"),
        cycle_type: "spike", title: "admitted-recovery" };
      const claim = { contract_version: "human-drift-recovery-cycle-decision.v1", source_kind: "human", authority_id: "fixture_operator",
        source_event_id: "fresh-recovery-cycle", subject_sha256: shadowHash(question.subject), question_sha256: shadowHash(question),
        choice: "select_cycle", selected_cycle: selectedCycle, rationale: "Select the next cycle after the observed external checkpoint.",
        evidence_refs: [{ ref: "fixture:operator/fresh-cycle", sha256: "a".repeat(64) }] };
      const id = question.operation_id;
      claims.set("wrong", { ...claim, selected_cycle: { ...selectedCycle, cycle_id: "C000" } });
      await assert.rejects(f.open().receiveDecision(id, { sourceRef: "wrong", write: true }), { code: "STANDARD_RECOVERY_CYCLE_SELECTION_CHANGED" });
      claims.set("wrong-head", { ...claim, subject_sha256: "b".repeat(64) });
      await assert.rejects(f.open().receiveDecision(id, { sourceRef: "wrong-head", write: true }), { code: "STANDARD_RECOVERY_CYCLE_SELECTION_CHANGED" });
      claims.set("select-cycle", claim);
      await f.open().receiveDecision(id, { sourceRef: "select-cycle", write: true });
      await f.open().acceptOperation(id, { write: true });
      assert.deepEqual(f.open().readOperation(id).results.at(-1).output.observations.selected_cycle, selectedCycle);
      claims.clear();
    }
    let initialized;
    if (mode === "files") {
      const file = put(f.base, "cycle-restart.json", JSON.stringify({ fixture: { configuration: f.configuration, dirs: f.dirs, base: f.base }, key_hex: f.key.toString("hex") }));
      const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--recovery-record", file], { encoding: "utf8", shell: false, windowsHide: true, timeout: 300000 });
      assert.equal(child.status, 0, child.stderr); const value = JSON.parse(child.stdout); assert.equal(value.status, "WAITING"); assert.equal(value.launches, 0); assert.equal(value.sessions, 0); initialized = { operation_id: value.operation_id };
    } else initialized = await f.open().step({ write: true });
    const output = f.open().readOperation(initialized.operation_id).results.at(-1).output; assert.equal(output.effect_status, "confirmed", JSON.stringify(output));
    assert.equal(output.facts.drift_recovery_cycle_initialized, true); assert.equal(output.facts.cycle_dor_ready, false); assert.equal(output.facts.drift_check_completed, false);
    assert.equal(output.observations.causal_transition.before_context_sha256, checkpointOutput.observations.causal_transition.after_context_sha256);
    assert.equal(git("branch", "--show-current"), `spike/${selectedCycle.cycle_id}-admitted-recovery`);
    assert.equal((await f.open().dispatchOperation(initialized.operation_id, { write: true })).status, "retained_result");
    if (publishedRecoverySelection) {
      const returning = await f.open().step({ write: true });
      assert.equal(returning.kind, "call");
      assert.equal(returning.transition.transition, "call_return");
      assert.ok(returning.cursor.occurrences.some(row => row.node_id === "recovery_action_pending" && row.wait_reason === "event"));
    }
    const after = f.open().inspect(); assert.equal(after.cursor.status, "WAITING");
    const simulated = simulateAgenticProcess({ instanceId: after.record.instance_id, model: after.record.model, parameters: after.record.initial_parameters,
      scopeId: after.record.scope_id, policyPins: after.record.policy_pins, events: after.record.events });
    assert.equal(simulated.trace.at(-1).instance_sha256, after.record.instance_sha256); assert.equal(f.t.sessions.length, 1); assert.ok(f.t.sessions.every(row => row.closed));
  });
  for (const mode of ["dual", "db-only"]) await check(`drift CR ${mode}: IR consumes confirmed recovery and creates a pending CR through admitted canonical ports`, async () => {
    const claims = new Map(), humanSource = {
      read: ({ sourceRef }) => claims.get(sourceRef) ?? null,
      verify: ({ source, sourceRef }) => claims.has(sourceRef) && shadowHash(claims.get(sourceRef)) === shadowHash(source)
        ? { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) } : { outcome: "unverified" },
    };
    let permit = true;
    const publishedRecoveryCall = mode === "files";
    const f = mixedFixture(mode, { drift: true, recovery: true, changeRequest: true, publishedRecoveryCall, humanSource,
      authorize: async ({ binding }) => ({ authorized: binding.id !== "drift_change_request_record" || permit, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) }),
      answer({ params }) {
        const context = readFixtureActivityDiagnostic(params.input[0].text);
        return { outcome: "completed", summary: "CR diagnostic fixture.", report: { contract_version: "standard-drift-report.v1", context_sha256: context.context_sha256,
          original_objective: context.context.original_objective, current_objective: context.context.original_objective + " with changed scope", drift_level: "severe", objective_changed: true,
          changes: ["Confirmed CR fixture scope expansion."], keep: ["Original scope"], discard: [],
          split_recommendation: { new_cycle: true, new_branch: true, change_request_required: true, impact: "high" },
          recommendation: "human_arbitration", rationale: "Fixture transport; real application writer.", evidence_refs: context.evidence_refs } };
      } });
    const auth = await bootstrapMixed(f), cycle = await prepareCompletionCycle(f, "OPEN");
    console.log(`STEP drift CR ${mode}: admitted active cycle prepared`);
    const native = await f.open().step({ write: true, authorization: auth }); assert.equal(native.journal_phase, "closed", JSON.stringify(native));
    console.log(`STEP drift CR ${mode}: native producer closed`);
    await f.open().step({ write: true }); const waiting = await f.open().step({ write: true }); assert.equal(waiting.status, "waiting_for_human");
    assert.ok(waiting.question.choices.includes("requirements_delta"));
    claims.set("accept", { contract_version: "human-drift-recovery-decision.v1", source_kind: "human", authority_id: "fixture_operator",
      source_event_id: `cr-${mode}`, subject_sha256: "a".repeat(64), question_sha256: shadowHash(waiting.question), choice: "requirements_delta",
      evidence_refs: [{ ref: "fixture:operator/cr", sha256: "a".repeat(64) }] });
    await f.open().receiveDecision(waiting.question.operation_id, { sourceRef: "accept", write: true });
    await f.open().acceptOperation(waiting.question.operation_id, { write: true }); claims.clear();
    if (publishedRecoveryCall) {
      const entering = await f.open().step({ write: true });
      assert.equal(entering.kind, "call");
      assert.equal(entering.transition.transition, "call_entry");
      assert.equal(entering.record.events.at(-1).resolution.input.decision_operation_id, waiting.question.operation_id);
    }
    const recorded = await f.open().step({ write: true }), findings = f.open().readOperation(recorded.operation_id).results.at(-1).output;
    assert.equal(findings.effect_status, "confirmed");
    const crPath = cycle.statusPath.replace("status.md", "change-requests.md"), before = cycle.artifacts.read(crPath);
    const preview = await f.open().step({ write: false }); assert.equal(preview.kind, "operation_preview");
    assert.equal(cycle.artifacts.read(crPath).sha256, before.sha256);
    permit = false; await assert.rejects(f.open().step({ write: true }), /STANDARD_HOST_AUTHORIZATION_REQUIRED/);
    assert.equal(cycle.artifacts.read(crPath).sha256, before.sha256); assert.equal(cycle.artifacts.ownerPending(), false); permit = true;
    console.log(`STEP drift CR ${mode}: accepted findings retained; exact CR preview is ready`);
    let completed;
    if (mode === "files") {
      const file = put(f.base, "cr-restart.json", JSON.stringify({ fixture: { configuration: f.configuration, dirs: f.dirs, base: f.base }, key_hex: f.key.toString("hex") }));
      const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--recovery-record", file], { encoding: "utf8", shell: false, windowsHide: true, timeout: 300000 });
      assert.equal(child.status, 0, child.stderr); const reopened = JSON.parse(child.stdout);
      assert.equal(reopened.status, "WAITING"); assert.equal(reopened.launches, 0); assert.equal(reopened.sessions, 0);
      assert.equal(f.open().inspect().record.instance_sha256, reopened.instance_sha256); completed = { operation_id: reopened.operation_id };
    } else completed = await f.open().step({ write: true });
    const output = f.open().readOperation(completed.operation_id).results.at(-1).output;
    assert.equal(output.outcome, "completed", JSON.stringify(output)); assert.equal(output.effect_status, "confirmed");
    assert.equal(output.facts.drift_change_request_recorded, true); assert.equal(output.facts.drift_check_completed, false);
    assert.equal(output.observations.decision, "pending"); assert.equal(output.observations.new_cycle_required, true);
    assert.equal(output.observations.causal_transition.before_context_sha256, findings.observations.causal_transition.after_context_sha256);
    const after = cycle.artifacts.read(crPath); assert.ok(after.content.startsWith(before.content));
    assert.match(after.content, /## CR-002/); assert.match(after.content, /- Decision: pending/); assert.match(after.content, /Confirmed CR fixture scope expansion/);
    if (publishedRecoveryCall) {
      const returning = await f.open().step({ write: true });
      assert.equal(returning.kind, "call");
      assert.equal(returning.transition.transition, "call_return");
      assert.ok(returning.cursor.occurrences.some(row => row.node_id === "recovery_action_pending" && row.wait_reason === "event"));
    }
    assert.equal(cycle.artifacts.ownerPending(), false); const reopened = f.open().inspect(); assert.equal(reopened.cursor.status, "WAITING");
    assert.equal((await f.open().dispatchOperation(completed.operation_id, { write: true })).status, "retained_result"); assert.equal(cycle.artifacts.read(crPath).sha256, after.sha256);
    const simulated = simulateAgenticProcess({ instanceId: reopened.record.instance_id, model: reopened.record.model, parameters: reopened.record.initial_parameters,
      scopeId: reopened.record.scope_id, policyPins: reopened.record.policy_pins, events: reopened.record.events });
    assert.equal(simulated.trace.at(-1).instance_sha256, reopened.record.instance_sha256); assert.equal(f.t.sessions.length, 1); assert.ok(f.t.sessions.every(row => row.closed));
  });
  if (publishedRollbackCase) await check("drift published rollback: accepts a signed checkpoint and only restores authorized product bytes", async () => {
    let claim, permit = true, restoredContext = null;
    const humanSource = {
      read: ({ sourceRef }) => sourceRef === "rollback" ? claim : null,
      verify: ({ source, question }) => source.question_sha256 === shadowHash(question) && shadowHash(source) === shadowHash(claim)
        ? { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) } : { outcome: "unverified" },
    };
    const f = mixedFixture("files", { drift: true, recovery: true, publishedRecoveryCall: true, publishedRollback: true,
      rollbackRediagnosis: publishedRollbackRediagnosis, humanSource,
      authorize: async ({ binding }) => ({ authorized: binding.id !== "drift_recovery_rollback_apply" || permit, authority_id: "fixture_operator",
        principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) }),
      answer({ params }) {
        const context = readFixtureActivityDiagnostic(params.input[0].text);
        if (restoredContext) {
          assert.equal(context.context_sha256, restoredContext);
          const report = assertStandardDriftReport({ contract_version: "standard-drift-report.v1", context_sha256: context.context_sha256,
            original_objective: context.context.original_objective, current_objective: context.context.original_objective, drift_level: "none",
            objective_changed: false, changes: [], keep: ["Original scope"], discard: [],
            split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
            recommendation: "continue", rationale: "Fixture report bound to the restored product.", evidence_refs: context.evidence_refs });
          return { outcome: "completed", summary: "Restored scope diagnosis.", report };
        }
        const report = assertStandardDriftReport({ contract_version: "standard-drift-report.v1",
          context_sha256: context.context_sha256, original_objective: context.context.original_objective,
          current_objective: context.context.original_objective + " with changed scope", drift_level: "severe", objective_changed: true,
          changes: ["Committed product drift."], keep: ["Original scope"], discard: ["Product drift"],
          split_recommendation: { new_cycle: true, new_branch: true, change_request_required: true, impact: "high" },
          recommendation: "human_arbitration", rationale: "Fixture native transport.", evidence_refs: context.evidence_refs });
        return { outcome: "completed", summary: "Committed product drift fixture.", report };
      } });
    f.cycleObjective = "Execute real mixed bootstrap";
    const auth = await bootstrapMixed(f), cycle = await prepareCompletionCycle(f, "OPEN");
    const product = path.join(f.configuration.product_root, "app.mjs"), original = fs.readFileSync(product);
    completeDriftCheckFixture(f.configuration.target_root);
    const checkpoint = await f.open().step({ write: true });
    const anchor = f.open().readOperation(checkpoint.operation_id);
    assert.equal(anchor.results.at(-1).output.effect_status, "confirmed", JSON.stringify(anchor.results.at(-1).output));
    assert.equal(anchor.results.at(-1).output.facts.cycle_checkpoint_completed, true);
    console.log("STEP drift published rollback: accepted checkpoint");
    const drift = "export const value = 3;\n";
    fs.writeFileSync(product, drift);
    cycle.git("add", "--", "product/app.mjs"); cycle.git("commit", "-m", "fixture product drift");
    const head = cycle.git("rev-parse", "HEAD"), index = cycle.git("write-tree");
    const native = await f.open().step({ write: true, authorization: auth });
    assert.equal(native.journal_phase, "closed", JSON.stringify(native));
    console.log("STEP drift published rollback: diagnostic closed");
    await f.open().step({ write: true });
    const waiting = await f.open().step({ write: true });
    assert.equal(waiting.status, "waiting_for_human");
    assert.ok(waiting.question.choices.includes("rollback"));
    claim = { contract_version: "human-drift-recovery-decision.v1", source_kind: "human", authority_id: "fixture_operator",
      source_event_id: "fixture-published-rollback", subject_sha256: "a".repeat(64), question_sha256: shadowHash(waiting.question), choice: "rollback",
      evidence_refs: [{ ref: "fixture:operator/rollback", sha256: "a".repeat(64) }] };
    await f.open().receiveDecision(waiting.question.operation_id, { sourceRef: "rollback", write: true });
    await f.open().acceptOperation(waiting.question.operation_id, { write: true }); claim = null;
    const entering = await f.open().step({ write: true });
    assert.equal(entering.transition.transition, "call_entry");
    const recorded = await f.open().step({ write: true });
    const findings = f.open().readOperation(recorded.operation_id).results.at(-1).output;
    assert.equal(findings.facts.drift_recovery_rollback, true);
    const preview = await f.open().step({ write: false });
    assert.equal(preview.preview.prepared.plan.checkpoint.receipt_sha256, shadowHash(anchor.results.at(-1).receipt));
    assert.equal(preview.preview.prepared.plan.input.recovery_record_operation_id, recorded.operation_id);
    permit = false;
    await assert.rejects(f.open().step({ write: true }), /STANDARD_HOST_AUTHORIZATION_REQUIRED/);
    assert.equal(fs.readFileSync(product, "utf8"), drift);
    assert.equal(cycle.artifacts.ownerPending(), false);
    permit = true;
    const applied = await f.reopen().step({ write: true });
    const output = f.open().readOperation(applied.operation_id).results.at(-1).output;
    assert.equal(output.effect_status, "confirmed", JSON.stringify(output));
    assert.equal(output.facts.drift_check_completed, false);
    assert.equal(output.observations.before_context_sha256, findings.observations.causal_transition.after_context_sha256);
    assert.deepEqual(fs.readFileSync(product), original);
    assert.equal(cycle.git("rev-parse", "HEAD"), head);
    assert.equal(cycle.git("write-tree"), index);
    assert.equal((await f.open().dispatchOperation(applied.operation_id, { write: true })).status, "retained_result");
    const returning = await f.open().step({ write: true });
    assert.equal(returning.transition.transition, "call_return");
    if (publishedRollbackRediagnosis) {
      restoredContext = output.observations.after_context_sha256;
      const cursor = f.open().inspect().cursor;
      const reports = cursor.occurrences.filter(row => row.node_id === "closure_drift_report");
      assert.deepEqual(reports.map(row => row.status), ["COMPLETED", "READY"]);
      try {
        fs.writeFileSync(product, drift);
        await assert.rejects(f.open().step({ write: true, authorization: auth }), { code: "STANDARD_DRIFT_DIAGNOSIS_REQUEST_STALE" });
        assert.equal(f.t.sessions.length, 1);
      } finally { fs.writeFileSync(product, original); }
      const next = await f.open().step({ write: true, authorization: auth });
      assert.equal(next.journal_phase, "closed", JSON.stringify(next));
      const evaluated = await f.open().step({ write: true });
      const fresh = f.open().readOperation(evaluated.operation_id).results.at(-1).output;
      assert.equal(fresh.facts.drift_present, false);
      assert.equal(fresh.facts.drift_context_complete, true);
      assert.equal(fresh.facts.drift_check_completed, false);
      console.log("STEP drift published rollback: fresh diagnostic accepted");
      const finalized = await f.open().step({ write: true });
      const completion = f.open().readOperation(finalized.operation_id).results.at(-1).output;
      assert.equal(completion.effect_status, "confirmed", JSON.stringify(completion));
      assert.equal(completion.facts.drift_check_completed, true);
    }
    const { record } = f.open().inspect();
    const simulation = simulateAgenticProcess({ instanceId: record.instance_id, model: record.model, parameters: record.initial_parameters,
      scopeId: record.scope_id, policyPins: record.policy_pins, events: record.events });
    assert.equal(simulation.trace.at(-1).instance_sha256, record.instance_sha256);
    assert.equal(f.t.sessions.length, publishedRollbackRediagnosis ? 2 : 1);
  });
  for (const mode of ["dual", "db-only"]) await check(`drift recovery ${mode}: authenticated human review records actual findings without completing recovery`, async () => {
    const claims = new Map(), humanSource = {
      read: ({ sourceRef }) => claims.get(sourceRef) ?? null,
      verify: ({ source, sourceRef, question }) => sourceRef !== "forged" && shadowHash(claims.get(sourceRef)) === shadowHash(source) && source.question_sha256 === shadowHash(question)
        ? { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) } : { outcome: "unverified" },
    };
    const f = mixedFixture(mode, { drift: true, recovery: true, humanSource, answer({ params }) {
      const context = readFixtureActivityDiagnostic(params.input[0].text);
      assert.equal(context.context.mode, "COMMITTING", "isolated R05 observes its actually admitted canonical mode");
      return { outcome: "completed", summary: "Recovery diagnostic fixture.", report: { contract_version: "standard-drift-report.v1", context_sha256: context.context_sha256,
        original_objective: context.context.original_objective, current_objective: context.context.original_objective + " with changed scope", drift_level: "severe", objective_changed: true,
        changes: ["Confirmed fixture scope expansion."], keep: ["Original scope"], discard: [],
        split_recommendation: { new_cycle: true, new_branch: true, change_request_required: true, impact: "high" },
        recommendation: "human_arbitration", rationale: "Typed fixture diagnostic, not a live model verdict.", evidence_refs: context.evidence_refs } };
    } });
    // Canonical mode is fixture setup; authenticated recovery review remains the target.
    f.sessionMode = "COMMITTING";
    const auth = await bootstrapMixed(f), native = await f.open().step({ write: true, authorization: auth }); assert.equal(native.journal_phase, "closed");
    console.log(`STEP drift recovery ${mode}: native producer closed`);
    const evaluated = await f.open().step({ write: true }); assert.equal(evaluated.kind, "operation");
    let waiting = await f.open().step({ write: true }); assert.equal(waiting.status, "waiting_for_human");
    console.log(`STEP drift recovery ${mode}: authenticated review is waiting`);
    const artifacts = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }), beforeParking = artifacts.read("parking-lot.md").sha256,
      beforeCurrent = artifacts.read("CURRENT-STATE.md").sha256, id = waiting.question.operation_id;
    assert.equal(waiting.question.contract_version, "standard-drift-recovery-question.v1");
    assert.deepEqual(waiting.question.choices, ["new_cycle", "rollback", "refused", "deferred", "cancelled"]);
    assert.equal((await f.open().receiveDecision(id, { sourceRef: "missing", write: true })).status, "waiting_for_human");
    const claim = choice => ({ contract_version: "human-drift-recovery-decision.v1", source_kind: "human", authority_id: "fixture_operator",
      source_event_id: `recovery-${mode}-${choice}`, subject_sha256: "a".repeat(64), question_sha256: shadowHash(waiting.question), choice,
      evidence_refs: [{ ref: "fixture:operator/recovery", sha256: "a".repeat(64) }] });
    claims.set("forged", claim("new_cycle"));
    await assert.rejects(f.open().receiveDecision(id, { sourceRef: "forged", write: true }), /PROCESS_HUMAN_NOT_AUTHENTICATED/);
    claims.set("unoffered", claim("requirements_delta"));
    await assert.rejects(f.open().receiveDecision(id, { sourceRef: "unoffered", write: true }), /PROCESS_HUMAN_CHOICE_NOT_OFFERED/);
    claims.set("defer", claim("deferred"));
    await f.open().receiveDecision(id, { sourceRef: "defer", write: true }); await f.open().acceptOperation(id, { write: true });
    assert.equal(f.open().inspect().cursor.status, "WAITING"); assert.equal(artifacts.read("parking-lot.md").sha256, beforeParking);
    waiting = await f.open().step({ write: true }); assert.equal(waiting.status, "waiting_for_human"); assert.notEqual(waiting.question.operation_id, id);
    claims.set("accept", claim("new_cycle"));
    const nextId = waiting.question.operation_id;
    await f.open().receiveDecision(nextId, { sourceRef: "accept", write: true }); await f.open().acceptOperation(nextId, { write: true });
    console.log(`STEP drift recovery ${mode}: deferred review resumed and accepted`);
    const beforeRecord = f.open().inspect(); assert.equal(artifacts.read("parking-lot.md").sha256, beforeParking); assert.equal(artifacts.read("CURRENT-STATE.md").sha256, beforeCurrent);
    claims.clear(); // An accepted, MAC-retained choice survives source disappearance.
    let recorded;
    if (mode === "files") {
      const file = put(f.base, "recovery-restart.json", JSON.stringify({ fixture: { configuration: f.configuration, dirs: f.dirs, base: f.base }, key_hex: f.key.toString("hex") }));
      const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--recovery-record", file], { encoding: "utf8", shell: false, windowsHide: true, timeout: 300000 });
      assert.equal(child.status, 0, child.stderr); const reopened = JSON.parse(child.stdout);
      assert.equal(reopened.status, "WAITING"); assert.equal(reopened.launches, 0); assert.equal(reopened.sessions, 0);
      assert.equal(f.open().inspect().record.instance_sha256, reopened.instance_sha256); recorded = { operation_id: reopened.operation_id };
    } else recorded = await f.open().step({ write: true });
    const output = f.open().readOperation(recorded.operation_id).results.at(-1).output;
    assert.equal(output.outcome, "completed", JSON.stringify(output)); assert.equal(output.effect_status, "confirmed");
    assert.equal(output.facts.drift_recovery_recorded, true); assert.equal(output.facts.drift_check_completed, false); assert.equal(output.observations.recovery_execution, "pending");
    assert.notEqual(artifacts.read("parking-lot.md").sha256, beforeParking); assert.notEqual(artifacts.read("CURRENT-STATE.md").sha256, beforeCurrent);
    assert.equal(artifacts.ownerPending(), false); assert.match(artifacts.read("parking-lot.md").content, /Confirmed fixture scope expansion/);
    assert.equal(output.observations.causal_transition.before_context_sha256, waiting.question.review.context_sha256);
    assert.notEqual(output.observations.causal_transition.after_context_sha256, waiting.question.review.context_sha256);
    const after = f.open().inspect(); assert.equal(after.cursor.status, "WAITING"); assert.ok(after.cursor.occurrences.some(row => row.node_id === "recovery_action_pending"));
    assert.equal((await f.open().dispatchOperation(recorded.operation_id, { write: true })).status, "retained_result");
    const simulation = simulateAgenticProcess({ instanceId: after.record.instance_id, model: after.record.model, parameters: after.record.initial_parameters,
      scopeId: after.record.scope_id, policyPins: after.record.policy_pins, events: after.record.events });
    assert.equal(simulation.trace.at(-1).instance_sha256, after.record.instance_sha256); assert.equal(f.t.sessions.length, 1); assert.ok(f.t.sessions.every(row => row.closed));
    const context = await readStandardDriftContext({ targetRoot: f.configuration.target_root, productRoot: f.configuration.product_root,
      productFiles: f.configuration.product_files, productSha256: f.open().previewNative().product_sha256 });
    assert.equal(context.context.git.other_changes.count, 0); assert.ok(context.evidence_refs.some(row => row.ref === "audit:parking-lot.md"));
    assert.notEqual(beforeRecord.record.instance_sha256, after.record.instance_sha256);
  });
  if (process.argv.includes("--drift-objective-fresh-diagnosis-only")) await check("drift objective mismatch: fresh diagnosis resumes the published loop before one confirmed checkpoint",
    () => verifyFreshDiagnosisFixture({ finalizationFixture, bootstrapMixed, prepareCompletionCycle }));
  if (process.argv.includes("--drift-objective-mismatch-only") && !process.argv.includes("--drift-objective-fresh-diagnosis-only")) await check(process.argv.includes("--drift-objective-construction-only")
    ? "drift objective mismatch: construction preflight builds both exact authorities without Native allocation"
    : process.argv.includes("--drift-objective-finalize-accept") ? "drift objective mismatch: exact accepted opinion reaches authenticated finalization and retained replay"
    : "drift objective mismatch: exact goals retain finalization refusal and prepare an authenticated signal review", async () => {
    // New projects only. This is a diagnostic reproduction, not an admission or
    // a semantic verdict about either objective. Native/Human are fixture ports.
    const sessionObjective = "Learn through an explicitly admitted bounded SPIKE";
    const cycleObjective = "Determine whether a bounded prototype is useful";
    const checkpointOnly = process.argv.includes("--drift-objective-checkpoint-only");
    const publishedCheckpoint = process.argv.includes("--drift-objective-published-checkpoint");
    const terminalContext = process.argv.includes("--drift-objective-terminal-context");
    assert.ok(!terminalContext || process.argv.includes("--drift-objective-published-corrective"));
    assert.ok(!checkpointOnly || publishedCheckpoint);
    for (const route of checkpointOnly ? ["recovery"] : ["finalize", "recovery"]) {
      let humanReads = 0;
      const humanClaims = new Map();
      const published = publishedCheckpoint || process.argv.includes("--drift-objective-published-corrective");
      const finalizeOpinion = published || process.argv.includes("--drift-objective-finalize-accept"), acceptOpinion = finalizeOpinion || process.argv.includes("--drift-objective-human-accept");
      const options = route === "recovery" ? { finalize: false, recovery: true, objectiveFinalize: finalizeOpinion, publishedCorrectiveDrift: published, publishedCheckpoint, humanSource: {
        read({ sourceRef, question }) { humanReads++; assert.equal(question.contract_version, "standard-drift-recovery-question.v2"); return humanClaims.get(sourceRef) ?? null; },
        verify({ source, sourceRef }) { assert.deepEqual(source, humanClaims.get(sourceRef)); return { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) }; },
      } } : {};
      const f = finalizationFixture("files", options);
      Object.assign(f, { sessionObjective, cycleObjective });
      // Validate both exact authorities before allocating a Native fixture.
      // The recovery model has no finalize node and must have no finalize pin.
      f.open();
      if (process.argv.includes("--drift-objective-construction-only")) {
        assert.equal(f.t.sessions.length, 0);
        console.log(JSON.stringify({ drift_objective_model_preflight: route, outcome: "constructed", native_allocations: 0 }));
        continue;
      }
      const auth = await bootstrapMixed(f), c = await prepareCompletionCycle(f, published && !terminalContext ? "OPEN" : "DONE");
      assert.match(c.artifacts.sessions().find(row => row.session_id === "S001").content, new RegExp(sessionObjective));
      const observed = await c.context();
      assert.equal(observed.context.original_objective, cycleObjective);
      assert.equal(observed.context.context_use, published && !terminalContext ? "active_cycle" : "cycle_completion");
      const native = await f.open().step({ write: true, authorization: auth });
      assert.equal(native.journal_phase, "closed", JSON.stringify(native));
      const occurrence = f.open().inspect().cursor.occurrences.find(row => row.node_id === "analyze").occurrence_id;
      const evaluated = await f.open().step({ write: true, input: f.model.data_bindings ? {} : { report_occurrence_id: occurrence } });
      const output = f.open().readOperation(evaluated.operation_id).results.at(-1).output;
      assert.equal(output.facts.drift_present, false);
      assert.equal(output.facts.drift_context_complete, true);
      assert.equal(output.facts.drift_recovery_required, false);
      const before = f.open().inspect().record.instance_sha256;
      function verifyPublishedCall(state, result) {
        const call = state.cursor.occurrences.find(row => row.node_id === "record");
        const prefix = state.record.events;
        verifyCorrectiveDriftCall({ call, cursor: state.cursor, prefix, event: result.record.events.at(-1), evaluationNode: "evaluate",
          accepted(id, binding) {
            const journal = f.open().readOperation(id), receipt = journal.results.at(-1)?.receipt;
            assert.equal(journal.intent.binding_ref, binding);
            assert.equal(receipt?.outcome, "completed");
            assert.ok(prefix.some(row => row.kind === "operation_result" && shadowHash(row.receipt) === shadowHash(receipt)));
            return journal;
          } });
      }
      if (route === "finalize") {
        const preview = await f.open().step({ write: false, input: { evaluation_operation_id: evaluated.operation_id } });
        assert.equal(preview.preview.prepared.can_apply, false);
        assert.equal(preview.preview.prepared.reason_code, "STANDARD_DRIFT_GATE_BLOCKED");
        assert.ok(preview.preview.prepared.gate.levels.level2.active_signals.includes("objective_delta"));
      } else {
        if (published) {
          const state = f.open().inspect();
          const entered = await f.open().step({ write: true });
          assert.equal(entered.kind, "call");
          verifyPublishedCall(state, entered);
          const selection = await f.open().step({ write: true });
          const chosen = f.open().readOperation(selection.operation_id).results.at(-1).output;
          assert.equal(chosen.observations.evaluation_operation_id, evaluated.operation_id);
          assert.equal(chosen.observations.reason_code, "STANDARD_DRIFT_OBJECTIVE_REVIEW");
          assert.equal(chosen.effect_status, "no_effect");
          assert.equal(chosen.facts.drift_objective_review_required, true);
        }
        const beforeReview = f.open().inspect().record.instance_sha256;
        const preview = await f.open().step({ write: false });
        assert.equal(preview.preview.prepared.plan.contract_version, "standard-drift-recovery-plan.v2");
        assert.equal(f.open().inspect().record.instance_sha256, beforeReview);
        const waiting = await f.open().step({ write: true });
        assert.equal(waiting.status, "waiting_for_human"); assert.equal(humanReads, 0);
        assert.equal(waiting.question.contract_version, "standard-drift-recovery-question.v2");
        assert.equal(waiting.question.review.session_objective, sessionObjective);
        assert.equal(waiting.question.review.cycle_objective, cycleObjective);
        assert.deepEqual(waiting.question.choices, ["confirm_alignment", "request_diagnosis", "refused", "deferred", "cancelled"]);
        const parked = c.artifacts.read("parking-lot.md").sha256, current = c.artifacts.read("CURRENT-STATE.md").sha256;
        if (acceptOpinion) {
          const claim = { contract_version: "human-drift-recovery-decision.v2", source_kind: "human", authority_id: "fixture_operator",
            source_event_id: "fixture-objective-alignment-1", subject_sha256: shadowHash(waiting.question.review), question_sha256: shadowHash(waiting.question),
            choice: "confirm_alignment", rationale: "Fixture operator reviews this exact disagreement; signal discharge remains pending.",
            evidence_refs: [{ ref: "fixture:operator/objective", sha256: shadowHash(waiting.question.review) }] };
          if (published) {
            const waitingHash = f.open().inspect().record.instance_sha256;
            assert.equal(f.reopen().inspect().record.instance_sha256, waitingHash);
            assert.equal((await f.open().receiveDecision(waiting.operation_id, { write: true, sourceRef: "missing" })).status, "waiting_for_human");
            assert.equal(f.open().inspect().record.instance_sha256, waitingHash);
          }
          humanClaims.set("accept", claim);
          await f.open().receiveDecision(waiting.operation_id, { write: true, sourceRef: "accept" });
          await f.open().acceptOperation(waiting.operation_id, { write: true });
          const decision = f.open().readOperation(waiting.operation_id).results.at(-1).output;
          assert.equal(decision.observations.signal_discharged, false);
          assert.deepEqual(decision.facts, published
            ? { drift_check_completed: false, drift_route_ready: true, drift_diagnosis_requested: false }
            : { drift_check_completed: false });
          if (finalizeOpinion) {
            const closed = await f.open().step({ write: true }), finalized = f.open().readOperation(closed.operation_id).results.at(-1).output;
            assert.equal(finalized.effect_status, "confirmed", JSON.stringify(finalized));
            assert.equal(finalized.facts.drift_check_completed, true, JSON.stringify(finalized));
            assert.equal(finalized.observations.operation_id, closed.operation_id);
            assert.equal(finalized.observations.hook.invocation, "in_process_authenticated_objective_alignment");
            assert.equal(finalized.observations.hook.payload.objective_alignment.source_sha256, shadowHash(claim));
            assert.equal(finalized.observations.observed_event.objective_alignment_sha256,
              shadowHash(finalized.observations.hook.payload.objective_alignment));
            const record = f.open().readOperation(closed.operation_id);
            assert.equal(record.preview.prepared.plan.contract_version, "standard-drift-finalize-plan.v3");
            assert.equal((await f.open().dispatchOperation(closed.operation_id, { write: true })).status, "retained_result");
            assert.equal(f.open().readOperation(closed.operation_id).results.length, record.results.length);
            if (published) {
              const state = f.open().inspect();
              assert.equal(f.reopen().inspect().record.instance_sha256, state.record.instance_sha256);
              const returned = await f.open().step({ write: true });
              assert.equal(returned.kind, "call");
              verifyPublishedCall(state, returned);
              assert.deepEqual(f.open().readOperation(closed.operation_id), record);
              assert.equal(f.open().readOperation(waiting.operation_id).results.length, 1);
              assert.equal(humanClaims.size, 1);
              assert.equal(f.open().inspect().record.events.some(row => row.kind === "operation_intent"
                && row.intent.binding_ref === "drift_completion_decision"), false);
              const transitions = f.open().inspect().record.events.filter(row => ["call_enter", "call_return"].includes(row.kind));
              assert.deepEqual(transitions.map(row => row.kind), ["call_enter", "call_return"]);
              assert.equal(transitions[0].occurrence_id, transitions[1].occurrence_id);
              if (publishedCheckpoint) {
                assert.deepEqual(waiting.question.review.gate_constraints.level1, { decision: "full", fallback: true, reason_codes: ["MISSING_CACHE"] });
                const previewStarted = performance.now();
                const checkpointPreview = await f.open().step({ write: false });
                const previewMs = Math.round(performance.now() - previewStarted);
                const prepared = checkpointPreview.preview.prepared;
                assert.equal(prepared.can_apply, true, JSON.stringify(prepared));
                assert.equal(prepared.plan.input.evaluation_operation_id, evaluated.operation_id);
                assert.match(prepared.plan.objective_completion_sha256, /^[a-f0-9]{64}$/);
                assert.equal(prepared.plan.objective_completion_sha256, shadowHash(finalized.observations.hook.payload.objective_alignment));
                const stageStarted = performance.now();
                const staged = await f.open().stageOperation(checkpointPreview.preview,
                  { write: true, expectedPreviewSha256: shadowHash(checkpointPreview.preview) });
                const stageMs = Math.round(performance.now() - stageStarted);
                const dispatchStarted = performance.now();
                const checkpoint = await f.open().step({ write: true });
                assert.equal(checkpoint.operation_id, staged.operation_id);
                const checkpointRecord = f.open().readOperation(checkpoint.operation_id), result = checkpointRecord.results.at(-1).output;
                console.log(JSON.stringify({ corrective_checkpoint_timing: true, preview_ms: previewMs, stage_ms: stageMs,
                  dispatch_and_accept_ms: Math.round(performance.now() - dispatchStarted), operation_id: checkpoint.operation_id,
                  outcome: result.outcome, effect_status: result.effect_status }));
                assert.equal(result.effect_status, "confirmed", JSON.stringify(result));
                assert.equal(result.facts.cycle_checkpoint_completed, true);
                assert.equal(result.observations.hook.invocation, "in_process_authenticated_objective_completion");
                assert.equal(result.observations.hook.payload.checkpoint.gate.skipped, false);
                assert.equal(result.observations.event.event, "checkpoint_summary");
                assert.equal((await f.open().dispatchOperation(checkpoint.operation_id, { write: true })).status, "retained_result");
              }
            }
          } else await assert.rejects(f.open().step({ write: false }), /STANDARD_RECOVERY_CONFIRMED_FINDINGS_REQUIRED/);
          const after = f.open().inspect(), simulation = simulateAgenticProcess({ instanceId: after.record.instance_id, model: after.record.model,
            parameters: after.record.initial_parameters, scopeId: after.record.scope_id, policyPins: after.record.policy_pins, events: after.record.events });
          assert.equal(simulation.trace.at(-1).instance_sha256, after.record.instance_sha256);
        }
        assert.equal(c.artifacts.read("parking-lot.md").sha256, parked); assert.equal(c.artifacts.read("CURRENT-STATE.md").sha256, current);
      }
      if (route === "finalize") assert.equal(f.open().inspect().record.instance_sha256, before);
      assert.equal(c.artifacts.ownerPending(), false);
      assert.equal(humanReads, route === "recovery" && acceptOpinion ? published ? 2 : 1 : 0);
      assert.equal(f.t.sessions.length, 1); assert.ok(f.t.sessions.every(row => row.closed));
      console.log(JSON.stringify({ diagnosis: route === "recovery" && finalizeOpinion ? "AUTHENTICATED_FIXTURE_ALIGNMENT_FINALIZED" : "UNRESOLVED_SIGNAL_REPORT_DISAGREEMENT", route,
        session_objective: sessionObjective, cycle_objective: cycleObjective, target: f.configuration.target_root,
        status: route === "recovery" ? finalizeOpinion ? "FINALIZED_FIXTURE_ALIGNMENT" : "REVIEW_AVAILABLE_RESOLUTION_PENDING" : "BLOCKED", human_question_available: route === "recovery", drift_check_completed: route === "recovery" && finalizeOpinion,
        proof_class: "real-context-evaluation-finalization-and-recovery-ports-fixture-native", complete_standard: false }));
    }
  });
  for (const [mode, state] of [["files", "DONE"], ["dual", "NO_GO"], ["db-only", "DROPPED"]]) await check(`drift completion ${mode}: terminal owning context drives the authenticated report and real hook without reopening the cycle`, async () => {
    const f = finalizationFixture(mode), auth = await bootstrapMixed(f), c = await prepareCompletionCycle(f, state, mode === "db-only");
    const current = c.artifacts.read("CURRENT-STATE.md"), status = c.artifacts.read(c.statusPath), original = await c.context();
    assert.equal(original.context.context_use, "cycle_completion"); assert.equal(original.context.cycle_id, "C001");
    assert.equal(original.context.cycle_state, state); assert.equal(original.context.original_objective, c.objective);
    assert.notEqual(original.context.original_objective, "Execute real mixed bootstrap");
    assert.ok(original.evidence_refs.some(row => row.ref === "audit:" + c.briefPath)); assert.match(current.content, /^active_cycle: none$/m);
    const ordinary = await runReloadCheckUseCase({ targetRoot: f.configuration.target_root, args: { cache: ".aidn/runtime/cache/reload-state.json",
      stateMode: mode, stateModeExplicit: true, indexFile: ".aidn/runtime/index/workflow-index.sqlite", indexBackend: "auto", writeCache: false } });
    assert.equal(ordinary.decision, "stop", JSON.stringify(ordinary));
    if (mode === "db-only") {
      put(f.configuration.target_root, "docs/audit/" + c.briefPath, "POISONED_VISIBLE_COMPLETION\n");
      assert.equal((await c.context()).context.original_objective, c.objective);
    }
    if (mode === "files") {
      await c.change([[c.statusPath, status.content.replace(/^usage_matrix_scope:.*$/m, "usage_matrix_scope: shared").replace(/^usage_matrix_state:.*$/m, "usage_matrix_state: PARTIAL")]]);
      await assert.rejects(c.context(), error => error.code === "STANDARD_DRIFT_COMPLETION_ADMISSION_BLOCKED" && error.admission_reason === "CYCLE_CLOSE_USAGE_MATRIX_INCOMPLETE");
      await c.change([[c.statusPath, status.content]]);
      const branch = c.git("branch", "--show-current"); c.git("switch", "-c", "feature/C999-unowned-completion");
      await assert.rejects(c.context(), error => error.code === "STANDARD_DRIFT_COMPLETION_ADMISSION_BLOCKED" && error.admission_reason === "CYCLE_CLOSE_MAPPING_MISSING");
      c.git("switch", branch);
      await c.change([[c.statusPath, status.content.replace(/^state:.*$/m, "state: OPEN")]]);
      await assert.rejects(c.context(), /STANDARD_DRIFT_COMPLETION_CONTEXT_REQUIRED/);
      await c.change([[c.statusPath, status.content]]);
    }
    const native = await f.open().step({ write: true, authorization: auth });
    assert.equal(native.journal_phase, "closed", JSON.stringify({ phase: native.journal_phase, status: native.status, failure: native.first_failure }));
    const beforeEvaluation = f.open().inspect(), occurrence = beforeEvaluation.cursor.occurrences.find(row => row.node_id === "analyze").occurrence_id;
    const evaluated = await f.open().step({ write: true, input: { report_occurrence_id: occurrence } }), input = { evaluation_operation_id: evaluated.operation_id };
    const evaluation = f.open().readOperation(evaluated.operation_id).results.at(-1).output;
    assert.equal(evaluation.facts.drift_recovery_required, false); assert.equal(evaluation.observations.scope.context_use, "cycle_completion");
    if (mode === "files") {
      const brief = c.artifacts.read(c.briefPath); await c.change([[c.briefPath, brief.content.replace(c.objective, "A changed terminal cycle goal that requires a fresh diagnostic")]]);
      await assert.rejects(f.open().step({ input }), /STANDARD_DRIFT_REPORT_STALE/); await c.change([[c.briefPath, brief.content]]);
      assert.equal(f.open().inspect().record.instance_sha256, evaluated.record.instance_sha256);
    }
    const completed = await f.open().step({ write: true, input }), output = f.open().readOperation(completed.operation_id).results.at(-1).output;
    assert.equal(completed.cursor.status, "COMPLETED", JSON.stringify({ outcome: output.outcome, reason: output.observations.reason_code,
      levels: output.observations.gate?.levels, status: completed.cursor.status }));
    assert.equal(output.facts.drift_check_completed, true);
    assert.equal(c.artifacts.read("CURRENT-STATE.md").sha256, current.sha256); assert.equal(c.artifacts.read(c.statusPath).sha256, status.sha256);
    assert.equal((await f.open().dispatchOperation(completed.operation_id, { write: true })).status, "retained_result"); assert.equal(f.t.sessions.length, 1);
    const replay = simulateAgenticProcess({ instanceId: completed.record.instance_id, scopeId: completed.record.scope_id, model: completed.record.model,
      policyPins: completed.record.policy_pins, events: completed.record.events }); assert.equal(replay.trace.at(-1).instance_sha256, completed.record.instance_sha256);
    if (mode === "files") {
      const prefix = "cycles/C002-feature-unrelated/", otherStatus = status.content.replaceAll("C001", "C002")
        .replace(/^branch_name:.*$/m, "branch_name: feature/C002-unrelated").replace(/^state:.*$/m, "state: OPEN").replace(/^outcome:.*$/m, "outcome: ACTIVE");
      await c.change([[prefix + "status.md", otherStatus], [prefix + "brief.md", c.artifacts.read(c.briefPath).content
        .replaceAll("C001", "C002").replace(c.objective, "An unrelated cycle must never replace the branch owner")],
        ...["plan.md", "change-requests.md"].map(name => [prefix + name, c.artifacts.read(c.statusPath.replace("status.md", name)).content.replaceAll("C001", "C002")]),
        [current.path, current.content.replace(/^active_cycle:.*$/m, "active_cycle: C002")]]);
      await assert.rejects(c.context(), /STANDARD_DRIFT_COMPLETION_CONTEXT_REQUIRED/);
      await c.change([[current.path, current.content], [prefix + "status.md", otherStatus.replace(/^branch_name:.*$/m, "branch_name: " + c.git("branch", "--show-current"))]]);
      await assert.rejects(c.context(), error => error.code === "STANDARD_DRIFT_COMPLETION_ADMISSION_BLOCKED" && error.admission_reason === "CYCLE_CLOSE_MAPPING_AMBIGUOUS");
      assert.equal(f.open().inspect().record.instance_sha256, completed.record.instance_sha256);
    }
  });
  await check("drift finalization contract accepts only an evaluation identity and binds a fixed hook run", async () => {
    const f = fixture(), id = "op_" + "a".repeat(40), calls = [];
    assertStandardOperationInput("drift_check_finalize", { evaluation_operation_id: id });
    assert.throws(() => assertStandardOperationInput("drift_check_finalize", { evaluation_operation_id: id, override: true }), /INPUT_INVALID/);
    assert.throws(() => assertStandardOperationInput("drift_check_finalize", { evaluation_operation_id: "../other" }), /INPUT_INVALID/);
    const args = { skill: "drift-check", mode: "COMMITTING", runId: "process_drift_" + id, strict: true };
    const options = { args, targetRoot: f.configuration.target_root, perfDir: fileURLToPath(new URL("./", import.meta.url)),
      processAdapter: { runJsonNodeScript(file, argv) { calls.push({ file, argv }); return { ok: true, result: "ok" }; } } };
    assert.equal(runSkillHookUseCase(options).ok, true);
    assert.equal(path.basename(calls[0].file), "gating-evaluate.mjs"); assert.ok(calls[0].argv.includes("--complete-drift-check"));
    assert.equal(calls[0].argv[calls[0].argv.indexOf("--run-id") + 1], args.runId);
    assert.throws(() => runSkillHookUseCase({ ...options, args: { ...args, runId: "arbitrary; command" } }), /RUN_ID_INVALID/);
    assert.throws(() => runSkillHookUseCase({ ...options, args: { ...args, skill: "start-session" } }), /RUN_ID_INVALID/);
    assert.equal(calls.length, 1);
    for (const facts of [
      { drift_present: true, drift_context_complete: true, drift_recovery_required: true },
      { drift_present: false, drift_context_complete: false, drift_recovery_required: true },
      { drift_present: false, drift_context_complete: true, drift_recovery_required: true },
    ]) {
      const finalizer = createStandardDriftFinalization({ targetRoot: f.configuration.target_root,
        readEvaluation: async () => ({ context: { contract_version: "standard-drift-context.v2", mode: "COMMITTING" }, output: { facts } }),
        readCurrent: () => { throw Error("UNEXPECTED_EFFECT"); } });
      const prepared = await finalizer.prepare({}, { evaluation_operation_id: id }, id);
      assert.equal(prepared.can_apply, false); assert.equal(prepared.reason_code, "STANDARD_DRIFT_RECOVERY_REQUIRED");
    }
  });
  await verifyDriftPreparedPlanValidity(check);
  for (const mode of ["dual", "db-only"]) await check(`drift finalize ${mode}: aged plan persists its real report and own R05 hook without another model call`, async () => {
    let deny = false, preparedClock = null;
    const f = finalizationFixture(mode, { now: () => preparedClock ?? Date.now(), authorize: async ({ binding }) => deny && binding.id === "drift_check_finalize" ? { authorized: false }
      : { authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) } });
    const { evaluated, input } = await readyFinalization(f);
    preparedClock = Date.now() - 86400000;
    const preview = await f.open().step({ input });
    assert.equal(preview.preview.prepared.can_apply, true, JSON.stringify(preview.preview.prepared));
    const events = path.join(f.configuration.target_root, ".aidn/runtime/perf/workflow-events.ndjson"), before = fs.existsSync(events) ? fs.readFileSync(events) : null;
    if (mode === "dual") {
      const instructions = f.configuration.instructions.analyze;
      f.configuration.instructions.analyze += " Apply revised diagnostic criteria.";
      assert.equal(f.open().inspect().record.instance_sha256, evaluated.record.instance_sha256);
      await assert.rejects(f.open().step({ input }), /STANDARD_DRIFT_PRODUCER_CONFIGURATION_CHANGED/);
      f.configuration.instructions.analyze = instructions;
      deny = true; await assert.rejects(f.open().step({ write: true, input }), /AUTHORIZATION_REQUIRED/); deny = false;
      assert.equal(f.open().inspect().record.instance_sha256, evaluated.record.instance_sha256);
      assert.equal(fs.existsSync(events), before !== null);
    }
    // Prepare and sign in the past, then dispatch with the real progressing
    // clock so independent hook-event provenance remains meaningful.
    const staged = await f.open().stageOperation(preview.preview, { write: true, expectedPreviewSha256: shadowHash(preview.preview) });
    preparedClock = null;
    assert.ok(Date.now() - preview.preview.prepared.plan.prepared_at_ms >= 86400000);
    assert.equal((await f.open().dispatchOperation(staged.operation_id, { write: true })).receipt.outcome, "completed");
    const completed = { ...await f.open().acceptOperation(staged.operation_id, { write: true }), operation_id: staged.operation_id };
    assert.equal(completed.cursor.status, "COMPLETED", JSON.stringify(completed));
    const output = f.open().readOperation(completed.operation_id).results.at(-1).output;
    assert.equal(output.facts.drift_check_completed, true); assert.equal(output.observations.hook.payload.result, "ok");
    const artifact = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).read(output.observations.report_path, { required: true });
    assert.equal(artifact.sha256, output.observations.report_sha256); assert.match(artifact.content, /"drift_level": "none"/);
    assert.equal(fs.existsSync(path.join(f.configuration.target_root, "docs/audit", output.observations.report_path)), mode !== "db-only");
    const retained = fs.readFileSync(events), own = retained.toString("utf8").trim().split(/\r?\n/).map(line => JSON.parse(line)).filter(row => row.run_id === "process_drift_" + completed.operation_id);
    assert.equal(own.length, 1); assert.equal(own[0].event, "drift_check_completed");
    assert.equal((await f.open().dispatchOperation(completed.operation_id, { write: true })).status, "retained_result");
    assert.equal((await f.open().step({ write: true })).kind, "terminal"); assert.deepEqual(fs.readFileSync(events), retained); assert.equal(f.t.sessions.length, 1);
    const replay = simulateAgenticProcess({ instanceId: completed.record.instance_id, scopeId: completed.record.scope_id, model: completed.record.model, policyPins: completed.record.policy_pins, events: completed.record.events });
    assert.equal(replay.trace.at(-1).instance_sha256, completed.record.instance_sha256);
  });
  await check("drift finalization revoked: authority is rechecked before the first effect", async () => {
    let f, revoked = false;
    f = finalizationFixture("db-only", { authorize: async ({ binding }) => {
      if (binding.id === "drift_check_finalize" && createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).ownerPending()) {
        revoked = true; return { authorized: false };
      }
      return { authorized: true, authority_id: "fixture_operator", principal_sha256: "a".repeat(64), grant_sha256: "b".repeat(64) };
    } });
    const { input } = await readyFinalization(f), result = await f.open().step({ write: true, input });
    assert.equal(result.cursor.status, "WAITING"); const output = f.open().readOperation(result.operation_id).results.at(-1).output;
    assert.equal(output.outcome, "blocked"); assert.equal(output.effect_status, "no_effect"); assert.deepEqual(output.facts, {});
    assert.equal(output.observations.reason_code, "STANDARD_HOST_AUTHORIZATION_REQUIRED");
    assert.equal(revoked, true);
    assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).ownerPending(), false);
    assert.equal(fs.existsSync(path.join(f.configuration.target_root, ".aidn/runtime/perf/workflow-events.ndjson")), false);
    assert.equal(f.t.sessions.length, 1);
  });
  await check("drift finalization unknown: real hook effects remain unresolved when their observation fails", async () => {
    const f = finalizationFixture(), { input } = await readyFinalization(f), file = path.join(f.configuration.target_root, ".aidn/runtime/perf/workflow-events.ndjson");
    const stat = fs.statSync, before = fs.existsSync(file) ? stat(file).size : 0;
    let result;
    fs.statSync = function(candidate, ...args) { const value = stat.call(this, candidate, ...args);
      if (String(candidate) === file && value.size > before) throw Object.assign(Error("FIXTURE_EVENT_OBSERVATION_FAILED"), { code: "EIO" }); return value; };
    try { result = await f.open().step({ write: true, input }); } finally { fs.statSync = stat; }
    const output = f.open().readOperation(result.operation_id).results.at(-1).output;
    assert.equal(result.cursor.status, "WAITING"); assert.equal(output.outcome, "reconciliation_required"); assert.equal(output.effect_status, "unknown"); assert.deepEqual(output.facts, {});
    const artifacts = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root });
    assert.equal(artifacts.ownerPending(), true); assert.notEqual(artifacts.read(output.observations.report_path).sha256, null);
    assert.ok(fs.readFileSync(file, "utf8").includes("drift_check_completed"));
    const retained = fs.readFileSync(file); assert.equal((await f.open().step({ write: true })).kind, "reconciliation"); assert.deepEqual(fs.readFileSync(file), retained);
    assert.equal(f.t.sessions.length, 1);
  });
  await check("drift controlled Git forwards admitted product diffs and hashes private changes without disclosure", async () => {
    const repo = path.join(root, "diagnostic-git"), productRoot = path.join(repo, "product"); fs.mkdirSync(productRoot, { recursive: true });
    const command = args => spawnSync("git", ["-c", "core.hooksPath=NUL", ...args], { cwd: repo, encoding: "utf8", shell: false });
    assert.equal(command(["init", "-b", "dev"]).status, 0);
    put(productRoot, "app.mjs", "export const value = 1;\n"); put(productRoot, "stable.mjs", "export const stable = true;\n");
    const privateFile = put(repo, "private.txt", "initial\n");
    assert.equal(command(["add", "."]).status, 0);
    assert.equal(command(["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "-m", "fixture"]).status, 0);
    const input = { root: repo, productRoot, productFiles: ["app.mjs", "stable.mjs"], deniedRoots: [privateFile] },
      index = path.join(repo, ".git/index"), alternate = path.join(repo, ".git/fixture-cold-index");
    const coldIndex = (tree = "HEAD") => {
      assert.equal(fs.existsSync(alternate), false);
      const result = spawnSync("git", ["-c", "core.hooksPath=NUL", "read-tree", tree], { cwd: repo, encoding: "utf8", shell: false,
        env: { ...process.env, GIT_INDEX_FILE: alternate, GIT_OPTIONAL_LOCKS: "0" } });
      assert.equal(result.status, 0, result.stderr); fs.copyFileSync(alternate, index); fs.unlinkSync(alternate);
    };
    const observeReadOnly = () => {
      const before = fs.readFileSync(index), files = ["app.mjs", "stable.mjs"].map(name => fs.readFileSync(path.join(productRoot, name))),
        privateBytes = fs.readFileSync(privateFile), head = command(["rev-parse", "HEAD"]).stdout,
        refs = command(["show-ref"]).stdout, observed = readControlledDriftGit(input);
      assert.deepEqual(fs.readFileSync(index), before, "Read-only Git context must preserve a cold index byte for byte");
      assert.equal(fs.existsSync(index + ".lock"), false);
      assert.equal(command(["rev-parse", "HEAD"]).stdout, head); assert.equal(command(["show-ref"]).stdout, refs);
      assert.deepEqual(["app.mjs", "stable.mjs"].map(name => fs.readFileSync(path.join(productRoot, name))), files);
      assert.deepEqual(fs.readFileSync(privateFile), privateBytes); return observed;
    };
    coldIndex(); const clean = observeReadOnly(); assert.equal(clean.diff, ""); assert.equal(clean.other_changes.count, 0);
    fs.writeFileSync(path.join(productRoot, "app.mjs"), "export const value = 2;\n"); fs.writeFileSync(privateFile, "PRIVATE_FIXTURE_CONTENT_A\n");
    coldIndex(); const first = observeReadOnly();
    assert.match(first.diff, /value = 2/); assert.equal(JSON.stringify(first).includes("PRIVATE_FIXTURE_CONTENT"), false);
    assert.equal(JSON.stringify(first).includes("private.txt"), false); assert.equal(first.other_changes.count, 1);
    fs.writeFileSync(privateFile, "PRIVATE_FIXTURE_CONTENT_B\n"); coldIndex(); const next = observeReadOnly();
    assert.equal(first.diff_sha256, next.diff_sha256); assert.notEqual(first.global_diff_sha256, next.global_diff_sha256);
    assert.equal(command(["add", "product/app.mjs"]).status, 0);
    const stagedTree = command(["write-tree"]); assert.equal(stagedTree.status, 0); coldIndex(stagedTree.stdout.trim());
    const staged = observeReadOnly(); assert.equal(staged.diff_sha256, first.diff_sha256); assert.notEqual(staged.status_sha256, next.status_sha256);
    put(repo, "foreign.txt", "PRIVATE_UNTRACKED_FIXTURE_CONTENT\n"); coldIndex(stagedTree.stdout.trim());
    const untracked = observeReadOnly(); assert.equal(untracked.other_changes.count, 2);
    assert.equal(JSON.stringify(untracked).includes("PRIVATE_UNTRACKED_FIXTURE_CONTENT"), false);
    assert.equal(JSON.stringify(untracked).includes("foreign.txt"), false);
    assert.throws(() => assertDiagnosticPathScope(privateFile, [repo]), /SCOPE_DENIED/);
    assert.throws(() => readControlledDriftGit({ ...input, productFiles: ["../private.txt"] }), /SCOPE_INVALID/);
    assert.throws(() => readControlledDriftGit({ ...input, deniedRoots: [productRoot] }), /SCOPE_DENIED/);
    assert.throws(() => readControlledDriftGit({ ...input, environment: { ...process.env, GIT_CONFIG_COUNT: "0" } }), /ENV_SCOPE_CONFLICT/);
  });
  await check("drift controlled Git document boundary preserves cold index bytes and exact owned exclusions", async () => {
    const repo = path.join(root, "diagnostic-document-boundary"), cycle = "cycles/C001-feature-neutral",
      names = [cycle + "/status.md", cycle + "/traceability.md", "snapshots/context-snapshot.md", "CURRENT-STATE.md", cycle + "/plan.md"],
      environment = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key))),
      hash = bytes => createHash("sha256").update(bytes).digest("hex");
    fs.mkdirSync(repo);
    const git = args => {
      const result = spawnSync("git", ["--no-optional-locks", "-c", "diff.autoRefreshIndex=false", "-c", "core.hooksPath=NUL", ...args],
        { cwd: repo, env: environment, encoding: "utf8", shell: false, windowsHide: true });
      assert.equal(result.status, 0, result.stderr); return result.stdout;
    };
    git(["init", "-b", "dev"]); git(["config", "diff.autoRefreshIndex", "true"]);
    for (const name of names) put(repo, "docs/audit/" + name, "fixture " + name + "\n");
    put(repo, "stable.txt", "unchanged tracked product bytes\n"); put(repo, "app.mjs", "export const value = 1;\n");
    git(["add", "."]); git(["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "-c", "commit.gpgsign=false", "commit", "-m", "fixture"]);
    const files = [...names.map(name => "docs/audit/" + name), "stable.txt", "app.mjs"], index = path.join(repo, ".git/index"),
      context = () => ({ mode: "COMMITTING", session_id: "S001", cycle_id: "C001", cycle_state: "VERIFYING",
        metadata_pins: names.map(name => ({ ref: "audit:" + name, sha256: hash(fs.readFileSync(path.join(repo, "docs/audit", name))) })),
        documents: names.map(name => { const content = fs.readFileSync(path.join(repo, "docs/audit", name), "utf8");
          return { ref: "audit:" + name, content, sha256: hash(content) }; }) }),
      observe = () => {
        // Same bytes with a cold stat cache are fixture construction, not age admission.
        fs.utimesSync(path.join(repo, "stable.txt"), new Date(946684800000), new Date(946684800000));
        const before = fs.readFileSync(index), config = fs.readFileSync(path.join(repo, ".git/config")),
          contents = files.map(name => fs.readFileSync(path.join(repo, name))), head = git(["rev-parse", "HEAD"]),
          refs = git(["show-ref"]), entries = git(["ls-files", "--stage", "-z"]),
          value = cycleVerificationBoundary({ root: repo, context: context(), environment }, cycle);
        assert.deepEqual(fs.readFileSync(index), before, "Read-only document boundary must preserve cold index bytes");
        assert.equal(fs.existsSync(index + ".lock"), false); assert.deepEqual(fs.readFileSync(path.join(repo, ".git/config")), config);
        assert.equal(git(["rev-parse", "HEAD"]), head); assert.equal(git(["show-ref"]), refs); assert.equal(git(["ls-files", "--stage", "-z"]), entries);
        assert.deepEqual(files.map(name => fs.readFileSync(path.join(repo, name))), contents); assert.match(value, /^[a-f0-9]{64}$/); return value;
      };
    const clean = observe();
    put(repo, "docs/audit/" + names[0], "owned verification document changed\n");
    assert.equal(observe(), clean, "Unstaged exact owned output is discounted");
    put(repo, "app.mjs", "export const value = 2;\n");
    const product = observe(); assert.notEqual(product, clean, "Foreign product work changes the boundary");
    git(["add", "--", "docs/audit/" + names[0]]);
    const stagedOwn = observe(); assert.notEqual(stagedOwn, product, "Staged owned work remains part of the boundary");
    put(repo, "foreign.txt", "untracked fixture bytes\n"); files.push("foreign.txt");
    assert.notEqual(observe(), stagedOwn, "Untracked foreign work changes the boundary");
    const before = fs.readFileSync(index);
    assert.throws(() => cycleVerificationBoundary({ root: repo, context: context(), environment: { ...environment, GIT_CONFIG_COUNT: "0" } }, cycle), /ENV_SCOPE_CONFLICT/);
    assert.deepEqual(fs.readFileSync(index), before);
  });
  await check("drift contract binds bounded reports and refuses inconsistent or invented evidence", async () => {
    const context = { context_sha256: "a".repeat(64), context: { original_objective: "Original goal", session_id: "S001", cycle_id: null,
      git: { diff_scope: "configured-product-files-only", other_changes: { count: 0 } } }, evidence_refs: [{ ref: "audit:SPEC.md", sha256: "b".repeat(64) }] };
    const report = { contract_version: "standard-drift-report.v1", context_sha256: context.context_sha256, original_objective: "Original goal", current_objective: "Original goal",
      drift_level: "none", objective_changed: false, changes: [], keep: ["Current scope"], discard: [], split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
      recommendation: "continue", rationale: "No scope deviation observed.", evidence_refs: context.evidence_refs };
    assertStandardDriftReport(report); assertNativeActivityAnswer({ outcome: "completed", summary: "Diagnostic", report }, report.contract_version, context.context_sha256);
    const evaluated = evaluateStandardDriftReport({ report, reference: { ref: "execution:report", sha256: "c".repeat(64) }, producer: {} }, context);
    assert.equal(evaluated.observations.skill_completion, "pending"); assert.equal(evaluated.facts.drift_present, false);
    assert.equal(evaluated.facts.drift_context_complete, true); assert.equal(evaluated.facts.drift_recovery_required, false);
    assert.equal(evaluated.facts.drift_check_completed, false);
    const partial = evaluateStandardDriftReport({ report, reference: { ref: "execution:report", sha256: "c".repeat(64) }, producer: {} },
      { ...context, context: { ...context.context, git: { other_changes: { count: 1 } } } });
    assert.equal(partial.facts.drift_present, false); assert.equal(partial.facts.drift_context_complete, false); assert.equal(partial.facts.drift_recovery_required, true);
    assert.throws(() => assertNativeActivityAnswer({ outcome: "completed", summary: "Only a summary" }, report.contract_version, context.context_sha256), /ANSWER_INVALID/);
    assert.throws(() => assertNativeActivityAnswer({ outcome: "completed", summary: "Wrong context", report: { ...report, context_sha256: "d".repeat(64) } }, report.contract_version, context.context_sha256), /ANSWER_INVALID/);
    assert.throws(() => assertNativeActivityAnswer({ outcome: "failed", summary: "Failed", report }, report.contract_version, context.context_sha256), /OUTPUT_NONCOMPLETION/);
    assertNativeActivityAnswer({ outcome: "rejected", summary: "Refused", report: null }, report.contract_version, context.context_sha256);
    assert.throws(() => assertNativeActivityAnswer({ outcome: "completed", summary: "Extra report", report }), /ANSWER_INVALID/);
    assert.throws(() => assertStandardDriftReport({ ...report, objective_changed: true }), /INCONSISTENT/);
    assert.throws(() => assertStandardDriftReport({ ...report, changes: ["Changed scope"] }), /INCONSISTENT/);
    assert.throws(() => assertStandardDriftReport({ ...report, rationale: "x".repeat(4097) }), /INVALID/);
    assert.throws(() => nativeActivityAnswerSchema("caller-selected-schema", context.context_sha256), /UNSUPPORTED/);
    assert.throws(() => evaluateStandardDriftReport({ report: { ...report, evidence_refs: [{ ref: "invented", sha256: "b".repeat(64) }] } }, context), /EVIDENCE_INVALID/);
    assert.throws(() => evaluateStandardDriftReport({ report }, { ...context, context_sha256: "e".repeat(64) }), /STALE/);
    const f = fixture(), authority = { profile: "standard-mixed.v1", read() { throw Error("UNEXPECTED_AUTHORITY_READ"); } };
    f.configuration.activity_outputs = { analyze: "standard-drift-report.v1" };
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration), /OUTPUT_CONTRACT_UNSUPPORTED/);
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration, { processAuthority: authority }), /OUTPUT_BINDING_INVALID/);
    f.configuration.activity_outputs = { analyze: { schema: {} } };
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration, { processAuthority: authority }), /OUTPUT_BINDING_INVALID/);
  });
  for (const [stateMode, level] of [["files", "none"], ["dual", "mild"], ["db-only", "severe"]]) await check(`drift ${stateMode}: authenticated ${level} report routes through the real mixed host without completing R05`, async () => {
    const f = mixedFixture(stateMode, { drift: true, answer({ params }) {
      const context = readFixtureActivityDiagnostic(params.input[0].text);
      assert.equal(context.context.mode, "COMMITTING", "isolated R05 observes its actually admitted canonical mode");
      assert.equal(JSON.stringify(context).includes("PRIVATE_END_TO_END_FIXTURE"), false);
      assert.equal(params.outputSchema.properties.report.anyOf[1].properties.context_sha256.const, context.context_sha256);
      const report = { contract_version: "standard-drift-report.v1", context_sha256: context.context_sha256, original_objective: context.context.original_objective,
        current_objective: context.context.original_objective + (level === "none" ? "" : " with extended scope"), drift_level: level, objective_changed: level !== "none",
        changes: level === "none" ? [] : ["Fixture diagnostic observes scope expansion."], keep: ["Original scope"], discard: [],
        split_recommendation: { new_cycle: level !== "none", new_branch: level !== "none", change_request_required: level !== "none", impact: level === "none" ? "none" : level === "severe" ? "high" : "medium" },
        recommendation: level === "none" ? "continue" : level === "severe" ? "human_arbitration" : "new_cycle", rationale: "Fixture semantic answer; native transport is doubled.", evidence_refs: context.evidence_refs };
      return { outcome: "completed", summary: "Structured diagnostic produced.", report };
    } });
    let privateFile;
    if (stateMode === "files") {
      privateFile = put(f.configuration.target_root, "private.txt", "private fixture baseline\n");
      for (const args of [["add", "private.txt"], ["-c", "core.hooksPath=NUL", "commit", "-m", "private fixture baseline"]]) {
        const done = spawnSync("git", args, { cwd: f.configuration.target_root, encoding: "utf8", shell: false }); assert.equal(done.status, 0, done.stderr);
      }
      f.configuration.native.protected_roots = [privateFile];
    }
    // Prepare the existing real mode port before asking R05 to observe it.
    f.sessionMode = "COMMITTING";
    const auth = await bootstrapMixed(f);
    if (privateFile) fs.writeFileSync(privateFile, "PRIVATE_END_TO_END_FIXTURE\n");
    const native = await f.open().step({ write: true, authorization: auth });
    assert.equal(native.journal_phase, "closed", JSON.stringify(native)); assert.equal(f.t.sessions.length, 1);
    const before = f.open().inspect(), occurrence = before.cursor.occurrences.find(row => row.node_id === "analyze").occurrence_id;
    if (stateMode === "files") {
      const product = path.join(f.dirs.product, "app.mjs"), original = fs.readFileSync(product);
      fs.appendFileSync(product, "// changed after diagnostic\n");
      await assert.rejects(f.open().step({ input: { report_occurrence_id: occurrence } }), /DRIFT_REPORT_STALE/);
      fs.writeFileSync(product, original);
      await assert.rejects(f.open().step({ input: { report_occurrence_id: occurrence, report: {} } }), /OPERATION_INPUT_INVALID/);
    }
    const result = await f.open().step({ write: true, input: { report_occurrence_id: occurrence } });
    assert.equal(result.cursor.status, "WAITING"); assert.equal(f.t.sessions.length, 1);
    assert.equal(result.cursor.occurrences.find(row => row.node_id === (level === "none" && !privateFile ? "finalization_pending" : "recovery_pending")).status, "WAITING");
    const journal = f.open().readOperation(result.operation_id);
    assert.equal(journal.results.at(-1).output.observations.skill_completion, "pending");
    assert.equal(journal.results.at(-1).output.observations.recovery_writes_authorized, false);
    assert.equal(journal.results.at(-1).output.facts.drift_context_complete, !privateFile);
    const replay = simulateAgenticProcess({ instanceId: result.record.instance_id, scopeId: result.record.scope_id, model: result.record.model, policyPins: result.record.policy_pins, events: result.record.events });
    assert.equal(replay.trace.at(-1).instance_sha256, result.record.instance_sha256);
    if (stateMode === "files") {
      const reference = result.record.events.find(row => row.kind === "result").result.evidence_refs.find(row => /-native-result\.json$/.test(row.ref));
      const file = path.join(f.dirs.control, "case", path.basename(reference.ref)), bytes = fs.readFileSync(file);
      fs.appendFileSync(file, "\n"); assert.throws(() => f.open().inspect(), /EVIDENCE_CHANGED/); fs.writeFileSync(file, bytes);
    }
  });
  for (const stateMode of ["dual", "db-only"]) await check(`mixed ${stateMode}: real session bootstrap, native boundaries, signed control and durable review share one IR`, async () => {
    let claim = null;
    const controlSource = { async read() { return claim; }, async verify({ source }) { assert.deepEqual(source, claim); return { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) }; } };
    const f = mixedFixture(stateMode, { controlSource, async beforeWorker(f) {
      assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).ownerPending(), true);
      await assert.rejects(f.open().step({ write: true }), /NATIVE_ALLOCATION_ACTIVE/);
      const blocked = await createStandardWorkflowOperations({ targetRoot: f.configuration.target_root }).prepareSession({ session_id: "S002", session_branch: "S002-other", objective: "Competing operation" });
      assert.equal(blocked.reason_code, "STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
    } });
    const auth = await bootstrapMixed(f);
    assert.equal(f.t.sessions.length, 0); assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).sessions().length, 1);
    const first = await f.open().step({ write: true, authorization: auth }); assert.equal(first.kind, "native"); assert.equal(first.journal_phase, "closed", JSON.stringify(first));
    assert.equal(f.t.sessions.length, 1); assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).ownerPending(), false);
    const post = await f.open().step({ write: true }); assert.equal(post.kind, "operation"); assert.equal(post.cursor.status, "WAITING");
    const state = f.open().inspect(), frame = state.cursor.occurrences.find(row => row.node_id === "external_wait"), request = f.open().prepareControl({ expectedSha256: state.record.instance_sha256, occurrenceId: frame.occurrence_id });
    claim = { contract_version: "process-control-source.v1", source_kind: "external", authority_id: "fixture_review", source_event_id: "review-1", subject_sha256: "a".repeat(64), request_sha256: shadowHash(request), event_key: "review_snapshot", payload_sha256: "b".repeat(64), evidence_refs: [{ ref: "provider:review-1", sha256: "c".repeat(64) }] };
    const captured = await f.open().captureControl({ expectedSha256: state.record.instance_sha256, occurrenceId: frame.occurrence_id, sourceRef: "review", write: true });
    await f.open().deliverControl(captured.inbox_id, { write: true });
    let final;
    if (stateMode === "files") {
      const file = put(f.base, "mixed-restart.json", JSON.stringify({ fixture: { configuration: f.configuration, dirs: f.dirs, base: f.base }, key_hex: f.key.toString("hex"), authorization: { ...auth, authorized_at_ms: Date.now() } }));
      const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--mixed-continue", file], { encoding: "utf8", shell: false, timeout: 300000 });
      assert.equal(child.status, 0, child.stderr); const completed = JSON.parse(child.stdout);
      assert.equal(completed.native.journal_phase, "closed", JSON.stringify(completed)); assert.equal(completed.status, "COMPLETED");
      assert.equal(completed.sessions, 1); assert.equal(completed.closed, true); assert.equal(completed.leaked_key, false);
      final = f.open().inspect(); assert.equal(final.record.instance_sha256, completed.instance_sha256);
    } else {
      const second = await f.open().step({ write: true, authorization: { ...auth, authorized_at_ms: Date.now() } }); assert.equal(second.journal_phase, "closed", JSON.stringify(second));
      final = await f.open().step({ write: true }); assert.equal(final.cursor.status, "COMPLETED");
    }
    assert.equal(f.t.sessions.length, stateMode === "files" ? 1 : 2); assert.equal(f.open().inspectAllocations().allocations.length, 2);
    const replay = simulateAgenticProcess({ instanceId: final.record.instance_id, scopeId: final.record.scope_id, model: final.record.model, policyPins: final.record.policy_pins, events: final.record.events });
    assert.equal(replay.trace.at(-1).instance_sha256, final.record.instance_sha256);
    for (const row of replay.trace) assert.equal(agenticProcessPrefixSha256(final.record, row.step), row.instance_sha256);
    assert.throws(() => agenticProcessPrefixSha256(final.record, -1), /PREFIX_CHECKPOINT_INVALID/);
    const corrupt = structuredClone(final.record); corrupt.instance_sha256 = "0".repeat(64); assert.throws(() => agenticProcessPrefixSha256(corrupt, 0), /INSTANCE_INVALID/);
    assert.equal(f.open().readCheckpoint(2).state.resources.length, 2);
  });
  await check("mixed explicit grant refusal leaves session effects and native calls at zero", async () => {
    const f = mixedFixture("files", { authorize: async () => ({ authorized: false }) }), h = f.open(), initial = h.initialize({ write: false });
    h.initialize({ write: true, expectedResultSha256: initial.record.instance_sha256 });
    await f.open().step({ write: true }); await f.open().step({ write: true });
    const before = f.open().inspect().record.instance_sha256;
    await assert.rejects(f.open().step({ write: true, input: { session_id: "S001", session_branch: "S001-mixed", objective: "Refused mutation" } }), /AUTHORIZATION_REQUIRED/);
    assert.equal(f.open().inspect().record.instance_sha256, before); assert.equal(f.t.sessions.length, 0); assert.equal(f.open().inspectAllocations(), null);
    assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).sessions().length, 0);
  });
  await check("mixed interrupted native ownership blocks further business dispatch without PID takeover", async () => {
    const f = mixedFixture("files", { controllerFailure: true }), auth = await bootstrapMixed(f), result = await f.open().step({ write: true, authorization: auth });
    assert.equal(result.status, "WAITING_FOR_RECONCILIATION"); assert.equal(f.t.sessions.length, 0);
    assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).ownerPending(), true);
    await assert.rejects(f.open().step({ write: true }), /NATIVE_ALLOCATION_ACTIVE/);
    const blocked = await createStandardWorkflowOperations({ targetRoot: f.configuration.target_root }).prepareSession({ session_id: "S002", session_branch: "S002-other", objective: "Uncertain predecessor" });
    assert.equal(blocked.reason_code, "STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED");
  });
  await check("host resource activity: a call preview selects once and applying it rechecks authority", async () => {
    const f = mixedFixture("dual"), component = { contract_version: "agentic-process-model.v2", revision: 1,
      participants: [{ id: "delivery" }], roles: [], policies: [] };
    const child = { ...component, model_id: "child", entry: "reload",
      nodes: [{ id: "reload", kind: "operation", participant_ref: "delivery", binding_ref: "context_reload" }],
      operation_pins: { context_reload: f.model.operation_pins.context_reload },
      call_interface: { parameters: { value: "string" }, returns: { value: { type: "string", node_id: "reload", path: ["value"] } } },
      data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["value"],
        inputs: [{ node_id: "reload", fields: { value: { source: "parameter", key: "value", path: [] } } }] } };
    const target = processModelIdentity(child), text = JSON.stringify({ ...component, model_id: "parent", entry: "invoke",
      nodes: [{ id: "invoke", kind: "call", participant_ref: "delivery", target }], call_targets: [{ ...target, model: child }],
      operation_pins: {}, data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: [],
        inputs: [{ node_id: "invoke", fields: { value: { source: "literal", value: "fixture" } } }] } });
    fs.writeFileSync(f.configuration.model.path, text);
    f.configuration.model.sha256 = sha(text);
    f.configuration.instructions = {};
    const host = f.open(), expectedSha256 = host.initialize({ parameters: {} }).record.instance_sha256;
    host.initialize({ parameters: {}, write: true, expectedResultSha256: expectedSha256 });
    const receipt = path.join(f.configuration.target_root, ".aidn/install/receipt.json"), read = fs.readFileSync;
    let checks = 0, preview;
    try {
      fs.readFileSync = function(file, ...args) {
        if (file === receipt) checks++;
        return Reflect.apply(read, this, [file, ...args]);
      };
      preview = await host.step({ expectedInstanceSha256: expectedSha256 });
      assert.equal(preview.kind, "call");
      assert.equal(checks, 3, "one selection, call admission and predicted result");
    } finally { fs.readFileSync = read; }
    assert.equal(host.inspect().record.instance_sha256, expectedSha256);
    fs.renameSync(receipt, receipt + ".held");
    try { await assert.rejects(host.applyCall(preview.transition, { write: true, expectedSha256 }),
      { code: "PROCESS_EXECUTION_PERSISTENCE_AUTHORITY_UNAVAILABLE" }); }
    finally { fs.renameSync(receipt + ".held", receipt); }
    assert.equal(host.inspect().record.instance_sha256, expectedSha256);
    const applied = await host.applyCall(preview.transition, { write: true, expectedSha256 });
    assert.equal(applied.record.instance_sha256, preview.transition.result_sha256);
    await assert.rejects(host.applyCall(preview.transition, { write: true, expectedSha256 }), { code: "PROCESS_REVISION_CONFLICT" });
    assert.equal(host.inspect().record.events.length, 1);
    assert.equal(f.t.sessions.length, 0);
  });
  await check("host resource activity: ready operation preview authenticates once and staging checks again", async () => {
    const f = mixedFixture("dual"), host = f.open(), initial = host.initialize({ write: false });
    const expectedInstanceSha256 = initial.record.instance_sha256;
    host.initialize({ write: true, expectedResultSha256: expectedInstanceSha256 });
    const watched = new URL("../../src/application/runtime/standard-workflow-operations.mjs", import.meta.url);
    const read = fs.readFileSync;
    let scans = 0, changed = false;
    try {
      fs.readFileSync = function(file, ...args) {
        const bytes = Reflect.apply(read, this, [file, ...args]);
        if (file?.href !== watched.href) return bytes;
        scans++;
        return changed ? Buffer.concat([bytes, Buffer.from(" ")]) : bytes;
      };
      const result = await host.step({ expectedInstanceSha256 });
      assert.equal(result.kind, "operation_preview");
      const { preview } = result, stepScans = scans;
      const request = { expectedSha256: expectedInstanceSha256, occurrenceId: preview.occurrence_id };
      scans = 0;
      const direct = await host.prepareOperation(request);
      const directScans = scans;
      assert.deepEqual(preview.binding, direct.binding);
      assert.deepEqual(preview.input, direct.input);
      assert.equal(preview.instance_sha256, expectedInstanceSha256);
      await assert.rejects(host.step({ expectedInstanceSha256: "0".repeat(64) }), { code: "STANDARD_ENTRY_PRECONDITIONS_CHANGED" });
      changed = true;
      await assert.rejects(host.step(), { code: "STANDARD_IMPLEMENTATION_CHANGED" });
      await assert.rejects(host.prepareOperation(request), { code: "STANDARD_IMPLEMENTATION_CHANGED" });
      await assert.rejects(host.stageOperation(preview, { write: true, expectedPreviewSha256: shadowHash(preview) }),
        { code: "STANDARD_IMPLEMENTATION_CHANGED" });
      assert.ok(directScans > 0);
      assert.equal(stepScans, directScans, "selecting a ready operation repeated the implementation scan");
    } finally { fs.readFileSync = read; }
    assert.equal(host.inspect().record.instance_sha256, expectedInstanceSha256);
    assert.equal(f.t.sessions.length, 0);
  });
  await check("host resource activity: mixed boundary observes the product and one fresh execution scope", async () => {
    const f = mixedFixture("db-only"), root = f.configuration.target_root;
    const receipt = path.join(root, ".aidn/install/receipt.json");
    let actor, changeScope = false;
    const readNativePreview = () => {
      const preview = actor.preview();
      return changeScope ? { ...preview, scope_id: "0".repeat(64) } : preview;
    };
    const authority = createStandardProcessAuthority({ configuration: f.configuration, model: f.model,
      readSigningKey: () => f.key, readProductSha256: () => actor.preview().product_sha256, readNativePreview });
    actor = createJournaledNativeAllocation({ configuration: f.configuration, readSigningKey: () => f.key, processAuthority: authority });
    const separate = () => ({ authority: authority.read(), context: authority.snapshot(actor.preview().product_sha256) });
    const expected = separate(), read = fs.readFileSync;
    let count = 0, deny = false;
    try {
      fs.readFileSync = function(file, ...args) {
        if (file === receipt) {
          count++;
          if (deny && count === 2) throw Object.assign(new Error("fixture access denied"), { code: "EACCES" });
        }
        return Reflect.apply(read, this, [file, ...args]);
      };
      assert.deepEqual(separate(), expected);
      assert.equal(count, 3);
      count = 0;
      assert.deepEqual(authority.observeBoundary(), expected);
      assert.equal(count, 2);
      count = 0;
      deny = true;
      assert.throws(() => authority.observeBoundary(), { code: "PROCESS_EXECUTION_PERSISTENCE_AUTHORITY_UNAVAILABLE" });
      assert.equal(count, 2);
      deny = false;
      changeScope = true;
      assert.throws(() => authority.observeBoundary(), { code: "STANDARD_PROCESS_AUTHORITY_CHANGED" });
      changeScope = false;
      assert.deepEqual(authority.observeBoundary(), expected);
    } finally { fs.readFileSync = read; }
    assert.equal(f.t.sessions.length, 0);
  });
  await check("host resource activity: journal startup binds the executor mode and rechecks it on preview", async () => {
    const f = mixedFixture("dual");
    let actor;
    const processAuthority = createStandardProcessAuthority({ configuration: f.configuration, model: f.model, readSigningKey: () => f.key,
      readProductSha256: () => actor.preview().product_sha256 });
    // A caller cannot pass a fabricated store cursor to history authentication.
    assert.throws(() => processAuthority.authenticateOperationHost({ readInspected: () => ({ cursor: {} }) },
      f.configuration.instance_id, () => {}), { code: "STANDARD_HOST_CONFIGURATION_INVALID" });
    let changed = false;
    const executor = createProjectAgenticProcessExecution(f.configuration, { processAuthority: { ...processAuthority,
      readExecutionAuthority() {
        const result = processAuthority.readExecutionAuthority();
        if (changed) result.authority.policy_pins.extra = "0".repeat(64);
        return result;
      } } });
    const originalPreview = executor.preview();
    changed = true;
    assert.throws(() => executor.preview(), { code: "PROCESS_EXECUTION_AUTHORITY_CHANGED" });
    changed = false;
    assert.deepEqual(executor.preview(), originalPreview);
    const receipt = path.join(f.configuration.target_root, ".aidn/install/receipt.json");
    const read = fs.readFileSync;
    let activations = 0, integrity = 0, altered = false;
    try {
      fs.readFileSync = function(file, ...args) {
        if (file === receipt) activations++;
        if (file instanceof URL && file.pathname.endsWith("/standard-retained-closure-source.mjs")) {
          integrity++;
          if (altered) return Buffer.concat([Reflect.apply(read, this, [file, ...args]), Buffer.from(" ")]);
        }
        return Reflect.apply(read, this, [file, ...args]);
      };
      actor = createJournaledNativeAllocation({ configuration: f.configuration, readSigningKey: () => f.key, processAuthority });
      assert.equal(activations, 1, "one live project observation constructs the mixed journal");
      assert.equal(integrity, 1, "one STANDARD check constructs the mixed journal");
      actor.preview();
      assert.equal(activations, 2, "the first preview observes activation again");
      assert.equal(integrity, 2, "the first preview checks STANDARD again");
      altered = true;
      assert.throws(() => actor.preview(), { code: "STANDARD_IMPLEMENTATION_CHANGED" });
    } finally { fs.readFileSync = read; }
    const before = actor.preview();
    assert.equal(before.journal_sha256, null);
    fs.renameSync(receipt, receipt + ".held");
    try { assert.throws(() => actor.preview(), { code: "PROCESS_EXECUTION_PERSISTENCE_AUTHORITY_UNAVAILABLE" }); }
    finally { fs.renameSync(receipt + ".held", receipt); }
    assert.equal(Object.hasOwn(before, "stateMode"), false);
    const file = path.join(f.configuration.target_root, ".aidn/config.json");
    const original = fs.readFileSync(file), config = JSON.parse(original);
    config.runtime.stateMode = "db-only";
    fs.writeFileSync(file, JSON.stringify(config));
    assert.throws(() => actor.preview(), { code: "STANDARD_PROCESS_AUTHORITY_CHANGED" });
    fs.writeFileSync(file, original);
    assert.deepEqual(actor.preview(), before);
    assert.equal(f.t.sessions.length, 0);
  });
  await check("host resource activity: actual Native run lifetime and failure clear the active call", async () => {
    for (const controllerFailure of [false, true]) {
      let seen = false;
      const f = journalFixture({ stateMode: "dual", controllerFailure, beforeWorker(value) { const activity = value.actor.observeResourceActivity(); assert.equal(activity.active_runs, 1); seen = true; } });
      assert.equal(f.actor.observeResourceActivity().active_runs, 0);
      try { await f.actor.run({ execute: true, authorization: f.authorize() }); }
      catch (cause) { if (!controllerFailure) throw cause; }
      assert(seen); assert.equal(f.actor.observeResourceActivity().active_runs, 0);
      assert.equal(f.actor.observeResourceActivity().human_verification_ports, 0);
    }
  });
  await check("worker mixed private v2 authority stops at an operation boundary without native startup", async () => {
    const f = mixedFixture("db-only"), resourceHome = path.join(f.base, "resource-proof-authority"); fs.mkdirSync(resourceHome);
    f.configuration.native.protected_roots = [...(f.configuration.native.protected_roots ?? []), resourceHome];
    let actor, observedParentResources = false;
    const processAuthority = createStandardProcessAuthority({ configuration: f.configuration, model: f.model, readSigningKey: () => f.key,
      readProductSha256: () => actor.preview().product_sha256 });
    actor = createJournaledNativeAllocation({ configuration: f.configuration, readSigningKey: () => f.key, processAuthority },
      { controllerFactory: journalController(f, f.t, { realWorker: true, beforeWorker() {
        const live = actor.observeResourceActivity(); assert.equal(live.active_runs, 1); assert.equal(live.human_verification_ports, 1); observedParentResources = true;
      } }) });
    const result = await actor.run({ execute: true, authorization: { ...f.authorize(), max_responses: null } });
    assert.equal(f.worker.status, 0, f.worker.stderr); assert.equal(result.journal_phase, "closed", JSON.stringify(result));
    assert(observedParentResources); assert.equal(actor.observeResourceActivity().active_runs, 0); assert.equal(actor.observeResourceActivity().human_verification_ports, 0);
    assert.equal(f.t.sessions.length, 0); assert.equal(f.t.calls.length, 0);
    const checkpoint = actor.readCheckpoint(1).state;
    assert.equal(checkpoint.instance.events.length, 0); assert.equal(checkpoint.resources.length, 0);
    const cursor = inspectAgenticProcess(checkpoint.instance);
    assert.deepEqual(cursor.ready.map(id => cursor.occurrences.find(row => row.occurrence_id === id).node_id), ["reload"]);
    assert.equal(createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root }).ownerPending(), false);
    assert.equal(JSON.stringify({ result, journal: actor.inspect(), worker: f.worker }).includes(f.key.toString("base64")), false);
    if (process.platform === "win32") {
      const environment = { ...process.env, AIDN_STANDARD_HOST_HOME: resourceHome };
      const locator = readResourceProofInstance({ targetRoot: f.configuration.target_root, instanceId: f.configuration.instance_id, environment });
      fs.writeFileSync(path.join(resourceHome, locator.identity + ".key"), f.key, { flag: "wx" });
      const authority = createResourceProofAuthority({ configuration: f.configuration, environment }), sourceHost = f.open();
      const artifacts = createStandardWorkflowArtifacts({ targetRoot: f.configuration.target_root });
      const readInventory = () => sourceHost.prepareReconciliationInventory({ expectedSha256: sourceHost.inspectDiagnostic().record.instance_sha256 });
      const resourceSource = authority.createHandoffResourceSource({ readInventory, readNativeHistory: () => actor.inspectClosureEvidence(),
        observeNativeActivity: () => actor.observeResourceActivity(), observeOperationActivity: () => sourceHost.inspectOperationResourceActivity() });
      const resources = createResourceProofReader({ configuration: f.configuration, signer: createResourceProofSigner(authority.readKey), source: resourceSource,
        readInventory, readNativeHistory: () => actor.inspectClosureEvidence(), readOwnership: () => ({ pending: artifacts.ownerPending(), fence: artifacts.resourceFence().read() }) });
      const observation = await resources.observeForPublication(resources.prepare(), { sourceRef: "standard-handoff" });
      assert.equal(observation.result?.complete_resource_closure, true, JSON.stringify(resourceSource.inspectLastObservation()));
      assert.equal(observation.result.evidence_class, "native"); assert.equal(observation.result.permits_handoff, false);
      const ownerPlan = shadowHash("actual closed Native resource-source publication boundary");
      await artifacts.withLocalEffectOwner(ownerPlan, () => { artifacts.assertLocalEffectOwner(ownerPlan); observation.assertSourceCurrent(); return { effect_status: "no_effect" }; });
      assert.equal(artifacts.ownerPending(), false);
    }
  });
  await check("worker private allocation IPC executes the fixed entry without native startup or retained key bytes", async () => {
    for (const badOwner of [false, true]) {
      const f = journalFixture({ realWorker: true, waitAtEntry: true, mutateAdmission(value) { if (badOwner) value.owner_id = "not-the-reserved-owner"; } });
      const result = await f.actor.run({ execute: true, authorization: f.authorize() });
      assert.equal(f.worker.status, badOwner ? 1 : 0, f.worker.stderr);
      assert.equal(result.status, badOwner ? "FAILED" : "WAITING", JSON.stringify(result));
      assert.equal(f.t.sessions.length, 0); assert.equal(f.t.calls.length, 0);
      if (badOwner) assert.equal(result.first_failure, "PROCESS_WORKER_ALLOCATION_CHANGED");
      else { assert.equal(f.actor.readCheckpoint(1).state.resources.length, 0); assert.equal(f.actor.inspect().allocations[0].consumption.responses_observed, 0); }
      const evidence = JSON.stringify({ result, journal: f.actor.inspect(), worker: f.worker });
      assert.equal(evidence.includes(f.key.toString("base64")), false); assert.equal(evidence.includes("key_base64"), false);
      for (const name of fs.readdirSync(f.dirs.control, { recursive: true }).filter(name => name.endsWith(".json")))
        assert.equal(fs.readFileSync(path.join(f.dirs.control, name), "utf8").includes(f.key.toString("base64")), false);
    }
  });
  await check("resume refuses a self-hashed control event without authenticated inbox provenance", async () => {
    const f = await readyResumeFixture({ uncaptured: true }), store = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: "dual" }), before = store.read("case");
    const delivery = controlDelivery(f.request, f.claim), forged = advanceAgenticProcess(before.record, { event_id: "forged_control", kind: "control", occurrence_id: f.request.occurrence_id, delivery });
    store.compareAndSwap(forged, before.content_sha256);
    await assert.rejects(f.open().run({ execute: true, authorization: f.auth, resume: true }), /CONTROL_NOT_AUTHENTICATED/);
    assert.equal(f.launches, 1); assert.equal(f.actor.inspect().allocations.length, 1); assert.equal(f.t.sessions.length, 2);
  });
  await check("resume refuses changed head before delivery and after an accepted event", async () => {
    const f = await readyResumeFixture({ undelivered: true });
    const commit = () => { const result = spawnSync("git", ["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "--allow-empty", "-m", "new head"], { cwd: f.configuration.target_root, encoding: "utf8", shell: false }); assert.equal(result.status, 0, result.stderr); };
    commit(); await assert.rejects(f.actor.deliverControl(f.capture.inbox_id, { write: true }), /CONTROL_CONTEXT_CHANGED/);
    assert.equal(f.launches, 1); assert.equal(f.actor.inspect().allocations.length, 1);
    // Restore the original head explicitly, deliver, then advance it again.
    const reset = spawnSync("git", ["reset", "--soft", f.request.head], { cwd: f.configuration.target_root, encoding: "utf8", shell: false }); assert.equal(reset.status, 0, reset.stderr);
    await f.actor.deliverControl(f.capture.inbox_id, { write: true }); commit();
    await assert.rejects(f.open().run({ execute: true, authorization: f.auth, resume: true }), /CONTROL_CONTEXT_CHANGED/); assert.equal(f.launches, 1);
  });
  await check("resume requires the current dual projection before reserving another worker", async () => {
    const f = await readyResumeFixture({ stateMode: "dual" }), visible = path.join(f.configuration.target_root, "docs/audit/workflows/process-instances/case.json");
    fs.unlinkSync(visible);
    await assert.rejects(f.open().run({ execute: true, authorization: f.auth, resume: true }), /PROJECTION_RECONCILIATION_REQUIRED/);
    assert.equal(f.launches, 1); assert.equal(f.actor.inspect().allocations.length, 1);
    assert.equal((await f.open().deliverControl(f.capture.inbox_id, { write: true })).retained, true); assert.equal(fs.existsSync(visible), true);
  });
  await check("resume worker authenticates its exact reservation and does not accept a supplied owner", async () => {
    const f = await readyResumeFixture({ mutateAdmission(admission, f) { if (f.launches === 2) admission.owner_id = "other-owner"; } });
    const result = await f.open().run({ execute: true, authorization: f.auth, resume: true });
    assert.equal(result.status, "WAITING_FOR_RECONCILIATION"); assert.equal(result.first_failure, "PROCESS_WORKER_ALLOCATION_CHANGED");
    assert.equal(f.t.sessions.length, 2); assert.equal(f.actor.inspect().allocations.at(-1).phase, "reserved");
  });
  for (const stateMode of ["dual", "db-only"]) await check(`resume ${stateMode}: authenticated event resumes owned native allocation with historical review exclusions and exact replay`, async () => {
    let claim = null, reads = 0, verifies = 0;
    const controlSource = {
      async read() { reads++; return claim; },
      async verify({ source }) { verifies++; assert.deepEqual(source, claim); return { outcome: "verified", authority_id: source.authority_id, source_sha256: shadowHash(source) }; },
    };
    const f = journalFixture({ stateMode, wait: true, resumeReview: true, git: true, controlSource }), auth = f.authorize();
    auth.global_deadline_ms += 180000; auth.workflow_deadline_ms += 180000;
    const first = await f.actor.run({ execute: true, authorization: auth }); assert.equal(first.status, "WAITING", JSON.stringify(first));
    const snapshot = f.actor.readCheckpoint(1), oldWriter = snapshot.state.resources.find(row => row.executor.contributions.length).executor;
    const frame = inspectAgenticProcess(snapshot.state.instance).occurrences.find(row => row.node_id === "external_wait");
    const noEvent = await f.open().run({ execute: true, authorization: auth, resume: true }); assert.equal(noEvent.status, "WAITING"); assert.equal(noEvent.native_started, false); assert.equal(f.launches, 1);
    const request = f.actor.prepareControl(frame.occurrence_id);
    assert.equal((await f.actor.captureControl({ occurrenceId: frame.occurrence_id, sourceRef: "review", write: true })).status, "WAITING");
    assert.equal(f.actor.inspect().allocations.length, 1); assert.equal(f.launches, 1);
    claim = { contract_version: "process-control-source.v1", source_kind: "external", authority_id: "fixture_review", source_event_id: "review-1",
      subject_sha256: "a".repeat(64), request_sha256: shadowHash(request), event_key: "review_snapshot", payload_sha256: "b".repeat(64),
      evidence_refs: [{ ref: "provider:review-1", sha256: "c".repeat(64) }] };
    const captured = await f.open().captureControl({ occurrenceId: frame.occurrence_id, sourceRef: "review", write: true });
    const delivered = await f.open().deliverControl(captured.inbox_id, { write: true }); assert.ok(delivered.cursor.ready.length > 0);
    const beforeResume = f.actor.inspect(), nextAuth = { ...auth, authorized_at_ms: Date.now() };
    let second;
    if (stateMode === "files") {
      const input = put(f.base, "resume-input.json", JSON.stringify({ fixture: { configuration: f.configuration, dirs: f.dirs, base: f.base }, key_hex: f.key.toString("hex"), authorization: nextAuth }));
      const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--resume-allocation", input], { encoding: "utf8", shell: false, timeout: 120000 });
      assert.equal(child.status, 0, child.stderr); const evidence = JSON.parse(child.stdout); second = evidence.result;
      assert.equal(evidence.launches, 1); assert.equal(evidence.sessions, 1); assert.equal(evidence.closed, true); assert.equal(evidence.leaked_key, false);
    } else second = await f.open().run({ execute: true, authorization: nextAuth, resume: true });
    assert.equal(second.status, "COMPLETED", JSON.stringify(second)); assert.equal(second.journal_phase, "closed"); assert.equal(f.launches, stateMode === "files" ? 1 : 2);
    const journal = f.open().inspect(); assert.equal(journal.allocations.length, 2);
    assert.equal(journal.allocations[1].limits.max_responses, auth.max_responses - journal.allocations[0].consumption.responses_observed);
    assert.equal(journal.allocations[1].limits.max_bytes, auth.max_bytes - journal.allocations[0].consumption.storage_debit_bytes);
    assert.deepEqual(journal.allocations[0], beforeResume.allocations[0]);
    const final = f.open().readCheckpoint(2), state = final.state.instance, last = state.events.filter(row => row.kind === "assign").at(-1);
    assert.equal(final.state.resources.length, 3); assert.equal(final.state.results.length, 4); assert.equal(f.t.sessions.length, stateMode === "files" ? 2 : 3);
    assert.ok(last.request.reviewed_contributors.some(row => row.agent_id === oldWriter.agent_id && row.lineage_id === oldWriter.lineage_id));
    assert.ok(!snapshot.state.resources.some(row => row.executor.execution_id === last.decision.execution_id));
    assert.equal(final.state.resources.find(row => row.executor.execution_id === oldWriter.execution_id).executor.contributions.length, oldWriter.contributions.length);
    assert.equal(state.events.filter(row => row.kind === "control").length, 1);
    const simulated = simulateAgenticProcess({ instanceId: state.instance_id, model: state.model, policyPins: state.policy_pins, scopeId: state.scope_id, events: state.events });
    assert.equal(simulated.trace.at(-1).instance_sha256, state.instance_sha256);
    const providerReads = reads, providerVerifies = verifies;
    assert.equal((await f.open().deliverControl(captured.inbox_id, { write: true })).retained, true);
    assert.deepEqual([reads, verifies], [providerReads, providerVerifies]); assert.equal(f.launches, stateMode === "files" ? 1 : 2);
    const serialized = JSON.stringify({ journal, final, sessions: f.t.sessions.map(row => row.configuration) });
    assert.equal(serialized.includes(f.key.toString("base64")), false); assert.equal(serialized.includes("key_base64"), false);
    assert.ok(f.t.sessions.at(-1).cfg.permissions[Object.keys(f.t.sessions.at(-1).cfg.permissions)[0]].filesystem[f.dirs.control.replaceAll("\\", "/")] === "deny");
  });
  await check("journal preview retains no files, reservation or native allocation", async () => {
    const f = journalFixture(), view = f.actor.preview(); assert.equal(view.phase, "absent"); assert.equal(view.written, false);
    assert.throws(() => f.actor.prepareAuthorizationEpoch({ originalAuthorization: f.authorize() }), /NATIVE_EPOCH_INITIAL_AUTHORIZATION_NOT_EXPIRED/);
    // Initial-entry epochs deliberately support an empty allocation history.
    // Observe their read-only request only after a valid original has expired.
    const at = Date.now(), expired = { ...f.authorize(), authorized_at_ms: at - 60001,
      workflow_deadline_ms: at - 1, global_deadline_ms: at - 1 };
    const original = structuredClone(expired), request = f.actor.prepareAuthorizationEpoch({ originalAuthorization: expired });
    assert.equal(request.contract_version, "native-authorization-epoch-request.v2");
    assert.equal(request.next_generation, 1); assert.equal(request.journal_sha256, shadowHash(null));
    assert.equal(request.allocations_sha256, shadowHash([]));
    assert.deepEqual(request.consumption, { known: true, responses: 0, bytes: 0 });
    assert.deepEqual(request.initial_authorization, original); assert.deepEqual(expired, original);
    assert.equal(request.resources.length, 1); assert.equal(request.resources[0].kind, "native_scope");
    assert.ok(request.issued_at_ms >= expired.global_deadline_ms);
    assert.equal(f.actor.inspect(), null); assert.equal(f.launches, undefined); assert.equal(f.t.sessions.length, 0);
    assert.equal(fs.existsSync(path.join(f.configuration.target_root, "docs/audit/workflows/native-allocations")), false);
    await assert.rejects(f.actor.run({ execute: true, authorization: { approved: true } }), /EXPLICIT_AUTHORIZATION_REQUIRED/);
  });
  await check("journal seals actual owned observations and reopens in a new Node process without effects", async () => {
    const f = journalFixture(), result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.journal_phase, "closed", JSON.stringify(result)); assert.equal(result.owned_result.status, "COMPLETED");
    const record = f.actor.inspect(), entry = record.allocations[0]; assertNativeAllocationJournal(record);
    assert.equal(entry.consumption.responses_observed, 3); assert.equal(entry.tree_closed, true); assert.equal(entry.phase, "closed");
    assert.ok(entry.consumption.storage_debit_bytes > result.owned_result.worker_result.storage_budget_debit_bytes);
    assert.equal(f.actor.readCheckpoint(1).state.results.length, 3);
    const file = put(f.base, "reopen.json", JSON.stringify({ configuration: f.configuration, key: f.key.toString("hex") }));
    const module = new URL("../../src/application/runtime/journaled-native-allocation.mjs", import.meta.url).href;
    const script = `import fs from 'node:fs'; import {createJournaledNativeAllocation} from ${JSON.stringify(module)};
      const c=JSON.parse(fs.readFileSync(process.argv[1])); const h=createJournaledNativeAllocation({configuration:c.configuration,readSigningKey:()=>Buffer.from(c.key,'hex')});
      console.log(JSON.stringify({journal:h.inspect(),checkpoint:h.readCheckpoint(1)}));`;
    const reopened = spawnSync(process.execPath, ["--input-type=module", "-e", script, file], { encoding: "utf8", shell: false });
    assert.equal(reopened.status, 0, reopened.stderr); assert.deepEqual(JSON.parse(reopened.stdout).journal, record);
    assert.equal(JSON.parse(reopened.stdout).checkpoint.state.parent_closed, true); assert.equal(f.launches, 1);
    const auth = f.authorize(); auth.global_deadline_ms = entry.limits.global_deadline_ms; auth.workflow_deadline_ms = entry.limits.workflow_deadline_ms;
    await assert.rejects(f.open().run({ execute: true, authorization: auth }), /EXISTING_INSTANCE_REQUIRES_RECONCILIATION/); assert.equal(f.launches, 1);
  });
  await check("journal reservation fences a competing launch before any native effect", async () => {
    const f = journalFixture({ async beforeWorker(f) {
      assert.equal(f.open().inspect().allocations[0].phase, "reserved");
      await assert.rejects(f.open().run({ execute: true, authorization: f.authorize() }), /RECONCILIATION_REQUIRED/);
      assert.equal(f.t.sessions.length, 0);
    } });
    const result = await f.actor.run({ execute: true, authorization: f.authorize() }); assert.equal(result.journal_phase, "closed", JSON.stringify(result)); assert.equal(f.launches, 1);
  });
  await check("journal retains an interrupted reservation and never infers owner death or retries", async () => {
    const f = journalFixture({ controllerFailure: true }), result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.journal_phase, "reconciliation_required"); assert.equal(result.owned_result, null);
    assert.equal(f.open().inspect().allocations[0].phase, "reserved"); assert.equal(f.actor.preview().consumption.known, false);
    await assert.rejects(f.open().run({ execute: true, authorization: f.authorize() }), /RECONCILIATION_REQUIRED/); assert.equal(f.launches, 1);
  });
  await check("journal never promotes unknown tree termination to a successful allocation", async () => {
    const f = journalFixture({ treeUnknown: true }), result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.owned_result.worker_result.status, "COMPLETED"); assert.equal(result.journal_phase, "unresolved");
    assert.equal(result.status, "WAITING_FOR_RECONCILIATION"); assert.equal(result.retry, false);
    assert.equal(f.actor.inspect().allocations[0].tree_closed, false);
    await assert.rejects(f.open().run({ execute: true, authorization: f.authorize() }), /RECONCILIATION_REQUIRED/);
  });
  await check("journal rejected results stay failed with contributions retained and no fresh attempt", async () => {
    const f = journalFixture({ reject: true }), result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.journal_phase, "failed", JSON.stringify(result)); assert.equal(f.actor.readCheckpoint(1).state.results.at(-1).result.outcome, "rejected");
    await assert.rejects(f.open().run({ execute: true, authorization: f.authorize() }), /TERMINAL_FAILURE/);
  });
  await check("journal refuses self-hashed records and changed signing capabilities", async () => {
    const f = journalFixture(); await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.throws(() => f.open(() => Buffer.alloc(32, 74)).inspect(), /NOT_AUTHENTICATED/);
    const record = f.actor.inspect(), file = path.join(f.configuration.target_root, "docs/audit", nativeJournalPath(record.journal_id));
    record.revision++; fs.writeFileSync(file, JSON.stringify(record)); assert.throws(() => f.actor.inspect(), /NOT_AUTHENTICATED/);
  });
  await check("journal authenticates checkpoint, owned closure and nested native evidence bytes after restart", async () => {
    for (const kind of ["checkpoint", "closure", "native-result"]) {
      const f = journalFixture(); await f.actor.run({ execute: true, authorization: f.authorize() }); const record = f.actor.inspect();
      const file = kind === "checkpoint" ? record.allocations[0].checkpoint.path : kind === "closure" ? record.allocations[0].closure_ref.path
        : path.join(f.dirs.control, "case", fs.readdirSync(path.join(f.dirs.control, "case")).find(name => name.endsWith("-native-result.json")));
      fs.appendFileSync(file, "\n"); assert.throws(() => f.open().readCheckpoint(1), /EVIDENCE_CHANGED/);
    }
  });
  await check("journal large checkpoint survives allocation closure and a fresh dual resume", async () => {
    const f = await readyResumeFixture({ stateMode: "dual", largeCheckpoint: true });
    const first = f.actor.inspect().allocations[0], checkpoint = fs.readFileSync(first.checkpoint.path);
    const visible = path.join(f.configuration.target_root, "docs/audit/workflows/process-instances/case.json");
    const projection = fs.readFileSync(visible);
    assert.equal(first.phase, "closed");
    assert.ok(fs.statSync(f.configuration.model.path).size < 262144);
    assert.ok(checkpoint.length > 262144 && projection.length > 262144, JSON.stringify({ checkpoint: checkpoint.length, projection: projection.length }));
    assert.equal(sha(checkpoint), first.checkpoint.sha256);

    const substituted = JSON.parse(checkpoint); substituted.response_sha256[0] = "f".repeat(64);
    fs.writeFileSync(first.checkpoint.path, JSON.stringify(substituted) + "\n");
    assert.throws(() => f.open().readCheckpoint(1), /NATIVE_ALLOCATION_EVIDENCE_CHANGED/);
    await assert.rejects(f.open().run({ execute: true, authorization: f.auth, resume: true }), /NATIVE_ALLOCATION_EVIDENCE_CHANGED/);
    fs.writeFileSync(first.checkpoint.path, checkpoint);
    const genericRef = substituted.state.results[0].reference.ref;
    const genericFile = path.join(path.dirname(first.checkpoint.path), path.posix.basename(genericRef));
    const genericEvidence = fs.readFileSync(genericFile);
    fs.appendFileSync(genericFile, " ".repeat(262144));
    assert.throws(() => f.open().readCheckpoint(1), /AGENT_RUN_FILE_INVALID/);
    fs.writeFileSync(genericFile, genericEvidence);
    const changed = JSON.parse(projection); changed.revision++;
    fs.writeFileSync(visible, JSON.stringify(changed) + "\n");
    await assert.rejects(f.open().run({ execute: true, authorization: f.auth, resume: true }), /NATIVE_ALLOCATION_PROJECTION_RECONCILIATION_REQUIRED/);
    fs.writeFileSync(visible, projection);
    assert.equal(f.launches, 1); assert.deepEqual(f.actor.inspect().allocations, [first]);

    const input = put(f.base, "resume-input.json", JSON.stringify({ fixture: { configuration: f.configuration, dirs: f.dirs, base: f.base }, key_hex: f.key.toString("hex"), authorization: f.auth }));
    const child = spawnSync(process.execPath, [fileURLToPath(import.meta.url), "--resume-allocation", input], { encoding: "utf8", shell: false, timeout: 120000 });
    assert.equal(child.status, 0, child.stderr);
    const { result, launches, sessions, closed } = JSON.parse(child.stdout);
    assert.equal(result.status, "COMPLETED", JSON.stringify(result));
    assert.equal(result.journal_phase, "closed");
    assert.deepEqual({ launches, sessions, closed }, { launches: 1, sessions: 1, closed: true });
    const allocations = f.open().inspect().allocations;
    assert.deepEqual(allocations[0], first);
    assert.equal(allocations[1].limits.max_bytes, f.auth.max_bytes - first.consumption.storage_debit_bytes);
    assert.equal(allocations[1].limits.max_responses, f.auth.max_responses - first.consumption.responses_observed);
    assert.equal(f.open().readCheckpoint(2).state.results.length, 4);
    console.log(JSON.stringify({ checkpoint_bytes: checkpoint.length, projection_bytes: projection.length }));
  });
  await check("journal large checkpoint survives a preventive storage stop", async () => {
    const f = journalFixture({ largeCheckpoint: true }), { rpcFactory } = f.t;
    let scratchCreated = false;
    f.t.rpcFactory = configuration => {
      const rpc = rpcFactory(configuration);
      return { ...rpc, async request(method, ...args) {
        if (method === "turn/start" && !scratchCreated) {
          scratchCreated = true;
          put(f.dirs.control, "case/fixture-turn-scratch.bin", Buffer.alloc(512 * 1024));
        }
        return rpc.request(method, ...args);
      } };
    };
    const authorization = { ...f.authorize(), max_bytes: 2 * 1024 * 1024 };
    const result = await f.actor.run({ execute: true, authorization });
    const worker = result.owned_result.worker_result;
    assert.equal(result.journal_phase, "failed", JSON.stringify(result));
    assert.equal(result.first_failure, "PROCESS_EXECUTION_STORAGE_LIMIT");
    assert.equal(worker.first_failure, result.first_failure);
    assert.ok(worker.native_checkpoint);
    assert.equal(result.owned_result.process_tree.termination_state, "confirmed");
    assert.equal(result.owned_result.process_tree.termination_proof.active_processes, 0);
    const allocation = f.open().inspect().allocations[0];
    assert.ok(allocation.checkpoint && allocation.closure_ref && allocation.consumption);
    assert.ok(allocation.consumption.storage_debit_bytes <= authorization.max_bytes);
    assert.equal(allocation.consumption.responses_observed, 1);
    assert.equal(allocation.consumption.responses_observed, worker.responses_observed);
    const input = put(f.base, "storage-stop-reader.json", JSON.stringify({ configuration: f.configuration, key: f.key.toString("hex") }));
    const reader = new URL("../../src/application/runtime/journaled-native-allocation.mjs", import.meta.url).href;
    const script = `import fs from "node:fs";
      import { createJournaledNativeAllocation } from ${JSON.stringify(reader)};
      const input = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
      const allocator = createJournaledNativeAllocation({ configuration: input.configuration, readSigningKey: () => Buffer.from(input.key, "hex") });
      const checkpoint = allocator.readCheckpoint(1);
      process.stdout.write(JSON.stringify({ responses: checkpoint.response_sha256, parentClosed: checkpoint.state.parent_closed }));`;
    const cold = spawnSync(process.execPath, ["--input-type=module", "-e", script, input],
      { encoding: "utf8", shell: false, timeout: 30000 });
    assert.equal(cold.status, 0, cold.stderr);
    assert.deepEqual(JSON.parse(cold.stdout), { responses: allocation.consumption.response_sha256, parentClosed: true });
    await assert.rejects(f.open().run({ execute: true, authorization, resume: true }), /NATIVE_ALLOCATION_TERMINAL_FAILURE/);
    assert.equal(f.launches, 1);
    console.log(JSON.stringify({ debit_bytes: allocation.consumption.storage_debit_bytes, authorized_bytes: authorization.max_bytes,
      checkpoint_bytes: fs.statSync(allocation.checkpoint.path).size, responses: worker.responses_observed, controlled_native: true }));
  });

  await check("journal large checkpoint cannot spend the aggregate footer reserve", async () => {
    const f = journalFixture({ largeCheckpoint: true }), { rpcFactory } = f.t;
    f.t.rpcFactory = configuration => {
      const rpc = rpcFactory(configuration);
      return { ...rpc, async close() {
        // Grow retained bytes after the final canonical write so the refusal
        // must come from saving the checkpoint, not an earlier CAS guard.
        put(f.dirs.control, "case/fixture-retained.bin", Buffer.alloc(3456 * 1024));
        return rpc.close();
      } };
    };
    const authorization = { ...f.authorize(), max_bytes: 4 * 1024 * 1024 };
    const result = await f.actor.run({ execute: true, authorization });
    const worker = result.owned_result.worker_result;
    assert.equal(result.journal_phase, "failed", JSON.stringify(result));
    assert.equal(worker.first_failure, "PROCESS_EXECUTION_STORAGE_LIMIT");
    assert.equal(worker.native_checkpoint, null);
    assert.equal(worker.responses_observed, 3);
    assert.equal(worker.native_parent_closure.closed, true);
    const current = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: "dual" }).read("case").record;
    assert.equal(inspectAgenticProcess(current).status, "COMPLETED");
    assert.ok(worker.storage_budget_debit_bytes <= authorization.max_bytes - 262144);
    assert.ok(worker.storage_budget_debit_bytes + 262144 > authorization.max_bytes - 262144);
    assert.ok(fs.existsSync(path.join(f.dirs.control, "case/RESULT.json")));
    assert.equal(f.open().inspect().allocations[0].checkpoint, null);
    await assert.rejects(f.open().run({ execute: true, authorization, resume: true }), /NATIVE_ALLOCATION_TERMINAL_FAILURE/);
    assert.equal(f.launches, 1);
    console.log(JSON.stringify({ debit_bytes: worker.storage_budget_debit_bytes, authorized_bytes: authorization.max_bytes }));
  });
  await check("journal retains reconciliation when canonical state disappears after the native worker", async () => {
    const f = journalFixture({ afterWorker(f) { fs.unlinkSync(path.join(f.configuration.target_root, "docs/audit/workflows/process-instances/case.json")); } });
    const result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.owned_result.status, "COMPLETED"); assert.equal(result.journal_phase, "unresolved");
    assert.equal(f.actor.inspect().allocations[0].first_failure, "NATIVE_ALLOCATION_CANONICAL_CHANGED");
  });
  await check("journal refuses budget resets and malformed generation history", async () => {
    const f = journalFixture(); await f.actor.run({ execute: true, authorization: f.authorize() }); const record = f.actor.inspect();
    const auth = f.authorize(); auth.max_responses++; await assert.rejects(f.open().run({ execute: true, authorization: auth }), /LIMIT_INCREASE_UNAUTHORIZED/);
    const bad = structuredClone(record); bad.allocations[0].generation = 2; assert.throws(() => assertNativeAllocationJournal(bad), /GENERATION_INVALID/);
    const unknown = structuredClone(record); unknown.allocations[0].consumption = null; assert.throws(() => assertNativeAllocationJournal(unknown), /CLOSURE_UNCONFIRMED/);
    const excess = structuredClone(record); excess.allocations[0].consumption.storage_debit_bytes = excess.allocations[0].limits.max_bytes + 1;
    assert.throws(() => assertNativeAllocationJournal(excess), /CONSUMPTION_EXCEEDS_LIMIT/);
    const turn = f.authorize(); turn.global_deadline_ms = record.allocations[0].limits.global_deadline_ms;
    turn.workflow_deadline_ms = record.allocations[0].limits.workflow_deadline_ms; turn.max_turn_ms++;
    await assert.rejects(f.open().run({ execute: true, authorization: turn }), /LIMIT_INCREASE_UNAUTHORIZED/);
  });
  await check("journal event wait closes only the allocation and retains an uncompleted workflow", async () => {
    const f = journalFixture({ wait: true }), result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.journal_phase, "closed", JSON.stringify(result)); assert.equal(result.status, "WAITING");
    assert.equal(inspectAgenticProcess(f.open().readCheckpoint(1).state.instance).status, "WAITING");
    assert.equal(f.actor.inspect().allocations[0].consumption.responses_observed, 3); assert.equal(f.launches, 1);
  });
  for (const stateMode of ["dual", "db-only"]) await check(`journal canonical SQLite/${stateMode} retains authenticated allocation and projection policy`, async () => {
    const f = journalFixture({ stateMode }), result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.journal_phase, "closed", JSON.stringify(result)); const record = f.open().inspect();
    assert.equal(f.open().readCheckpoint(1).state.instance.instance_sha256, record.allocations[0].checkpoint.instance_sha256);
    assert.equal(fs.existsSync(path.join(f.configuration.target_root, "docs/audit", nativeJournalPath(record.journal_id))), stateMode === "dual");
    assert.equal(record.allocations.length, 1); assert.equal(f.launches, 1);
  });
  await check("journal keeps actual completed worker outcome when canonical closure recording fails", async () => {
    const f = journalFixture({ stateMode: "db-only", async afterWorker(f) {
      const { DatabaseSync } = await import("node:sqlite"); const db = new DatabaseSync(path.join(f.configuration.target_root, ".aidn/runtime/index/workflow-index.sqlite"));
      try { db.exec("CREATE TRIGGER refuse_native_closure BEFORE UPDATE ON artifacts WHEN NEW.path LIKE 'workflows/native-allocations/%' BEGIN SELECT RAISE(ABORT, 'fixture allocation closure refusal'); END;"); }
      finally { db.close(); }
    } });
    const result = await f.actor.run({ execute: true, authorization: f.authorize() });
    assert.equal(result.journal_phase, "reconciliation_required"); assert.equal(result.owned_result.status, "COMPLETED");
    assert.equal(result.status, "WAITING_FOR_RECONCILIATION"); assert.equal(result.retry, false);
    assert.equal(f.open().inspect().allocations[0].phase, "reserved");
    await assert.rejects(f.open().run({ execute: true, authorization: f.authorize() }), /RECONCILIATION_REQUIRED/); assert.equal(f.launches, 1);
  });
  function checkpoint(f, result) {
    assert.ok(result.native_checkpoint);
    const match = /^execution\/case\/([0-9]{5}-native-host-state\.json)$/.exec(result.native_checkpoint.ref); assert.ok(match);
    const data = fs.readFileSync(path.join(f.dirs.control, "case", match[1])); assert.equal(sha(data), result.native_checkpoint.sha256);
    const retained = JSON.parse(data); assertNativeHostState(retained.state);
    assert.equal(retained.state.instance.instance_sha256, result.instance_sha256);
    assert.equal(retained.responses_observed, result.responses_observed);
    assert.equal(new Set(retained.response_sha256).size, retained.responses_observed);
    assert.equal(retained.authorized_limits.configuration_sha256, shadowHash(f.configuration));
    assert.equal(retained.authorized_limits.global_deadline_ms, result.global_deadline_ms);
    assert.equal(retained.authorized_limits.workflow_deadline_ms, result.workflow_deadline_ms);
    assert.equal(retained.authorized_limits.max_responses, 6);
    assert.equal(retained.authorized_limits.max_bytes, 10 * 1024 * 1024);
    assert.equal(retained.resume_authority, "NOT_ESTABLISHED_SUPERVISOR_AND_AUTHENTICATED_JOURNAL_REQUIRED");
    assert.equal(JSON.stringify(retained).includes("developer_instructions"), false);
    return retained;
  }
  await check("checkpoint retains host-issued identities, contributions, results and observed accounting after closure", async () => {
    const f = fixture(), { result } = await run(f); assert.equal(result.status, "COMPLETED", JSON.stringify(result));
    const retained = checkpoint(f, result);
    assert.equal(retained.state.parent_closed, true); assert.equal(retained.state.resources.length, 2); assert.equal(retained.state.results.length, 3);
    assert.equal(retained.state.resources[0].executor.contributions.length, 2);
    assert.equal(retained.state.resources[1].executor.contributions.length, 0);
    assert.equal(retained.state.native_usage.thread_counters.length, 2);
    const missing = structuredClone(retained.state); missing.resources[0].executor.contributions = [];
    assert.throws(() => assertNativeHostState(missing), { code: "NATIVE_HOST_STATE_CONTRIBUTION_MISSING" });
  });
  await check("checkpoint preserves rejected results and writer lineage instead of manufacturing a successful resume", async () => {
    const f = fixture(), { result } = await run(f, { reject: true }); assert.equal(result.status, "FAILED");
    const retained = checkpoint(f, result);
    assert.equal(retained.state.results.at(-1).result.outcome, "rejected");
    assert.equal(retained.state.resources[0].executor.contributions.length, 2);
    assert.equal(inspectAgenticProcess(retained.state.instance).status, "FAILED");
  });
  await check("checkpoint retains a possible contributor after an interrupted native turn with no accepted result", async () => {
    const f = fixture(), { result } = await run(f, { foreignThread: true }); assert.equal(result.first_failure, "PROCESS_SESSION_FOREIGN_THREAD");
    const retained = checkpoint(f, result);
    assert.equal(retained.state.results.length, 0); assert.equal(retained.state.resources.length, 1);
    assert.equal(retained.state.resources[0].executor.contributions.length, 1);
    assert.equal(retained.state.instance.events.at(-1).kind, "assign");
    assert.equal(retained.state.native_usage.incomplete_turns_may_be_unknown, true);
  });
  await check("checkpoint refuses changed native evidence after closure instead of sealing a successful result", async () => {
    const f = fixture(), { result } = await run(f, { corruptEvidenceOnClose: true });
    assert.equal(result.status, "FAILED"); assert.equal(result.first_failure, "PROCESS_EXECUTION_EVIDENCE_CHANGED");
    assert.equal(result.native_checkpoint, null); assert.equal(result.responses_observed, 3);
  });
  await check("v2 native-only JSON executes real role ports and preserves exact replay without operation fallback", async () => {
    const f = fixture(), model = JSON.parse(fs.readFileSync(f.configuration.model.path));
    model.contract_version = "agentic-process-model.v2"; model.operation_pins = {};
    const text = JSON.stringify(model); fs.writeFileSync(f.configuration.model.path, text); f.configuration.model.sha256 = sha(text);
    const { result, sessions } = await run(f);
    assert.equal(result.status, "COMPLETED", JSON.stringify(result)); assert.equal(result.responses_observed, 3);
    assert.equal(sessions.length, 2); assert.equal(result.native_parent_closure.closed, true);
    const retained = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: "dual" }).read("case").record;
    assert.equal(retained.contract_version, "agentic-process-instance.v2"); assert.equal(retained.profile, "structured-agentic-process.v2");
    assert.equal(retained.events.filter(event => event.kind === "assign").length, 3);
    assert.equal(retained.events.filter(event => event.kind === "result").length, 3);
    const simulation = simulateAgenticProcess({ instanceId: retained.instance_id, model: retained.model, policyPins: retained.policy_pins,
      scopeId: retained.scope_id, events: retained.events });
    assert.equal(simulation.trace.at(-1).instance_sha256, retained.instance_sha256);
  });
  await check("v2 native-only event wait closes resources and cannot restart its history as a pristine instance", async () => {
    const f = fixture(), model = JSON.parse(fs.readFileSync(f.configuration.model.path)), originalEntry = model.entry;
    model.contract_version = "agentic-process-model.v2"; model.operation_pins = {}; model.entry = "with_wait";
    const activity = model.nodes.find(node => node.kind === "activity"), participant_ref = activity.participant_ref;
    model.nodes.push({ id: "with_wait", kind: "sequence", participant_ref, children: [originalEntry, "external_wait"] },
      { id: "external_wait", kind: "event", participant_ref, branches: [
        { flow_id: "review", node_id: "late_review", event_key: "review_snapshot" },
        { flow_id: "checks", node_id: "late_checks", event_key: "checks_snapshot" }] },
      { ...activity, id: "late_review" }, { ...activity, id: "late_checks" });
    const text = JSON.stringify(model); fs.writeFileSync(f.configuration.model.path, text); f.configuration.model.sha256 = sha(text);
    const { result, sessions } = await run(f); assert.equal(result.status, "WAITING", JSON.stringify(result));
    assert.equal(result.responses_observed, 3); assert.equal(sessions.length, 2); assert.equal(result.native_parent_closure.closed, true);
    const retained = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: "dual" }).read("case").record;
    assert.equal(inspectAgenticProcess(retained).status, "WAITING");
    const t = transport(f);
    const reopened = createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory });
    assert.equal(reopened.preview().written, false);
    await assert.rejects(reopened.run({ execute: true, authorization: f.authorize() }), /PROCESS_EXECUTION_EXISTING_INSTANCE_REQUIRES_RECONCILIATION/);
    assert.equal(t.sessions.length, 0);
  });
  await check("v2 native-only composition refuses raw control facts before startup", () => {
    const f = fixture(), model = JSON.parse(fs.readFileSync(f.configuration.model.path)); model.contract_version = "agentic-process-model.v2"; model.operation_pins = {};
    const text = JSON.stringify(model); fs.writeFileSync(f.configuration.model.path, text); f.configuration.model.sha256 = sha(text);
    const control = JSON.stringify({ contract_version: "agentic-process-control-scenario.v1", initial_facts: { approved: true }, events: [] });
    f.configuration.control_scenario = { path: put(f.base, "control.json", control), sha256: sha(control) };
    const t = transport(f);
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory }), /PROCESS_EXECUTION_CONTROL_PROFILE_UNSUPPORTED/);
    assert.equal(t.sessions.length, 0); assert.deepEqual(fs.readdirSync(f.dirs.control), []);
  });
  await check("v2 native-only composition refuses raw control events before startup", () => {
    const f = fixture(), model = JSON.parse(fs.readFileSync(f.configuration.model.path)); model.contract_version = "agentic-process-model.v2"; model.operation_pins = {};
    const text = JSON.stringify(model); fs.writeFileSync(f.configuration.model.path, text); f.configuration.model.sha256 = sha(text);
    const control = JSON.stringify({ contract_version: "agentic-process-control-scenario.v1", initial_facts: {},
      events: [{ after_results: 0, event: { event_id: "raw-approval", kind: "facts", facts: { approved: true } } }] });
    f.configuration.control_scenario = { path: put(f.base, "control.json", control), sha256: sha(control) };
    const t = transport(f);
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory }), /PROCESS_EXECUTION_CONTROL_PROFILE_UNSUPPORTED/);
    assert.equal(t.sessions.length, 0); assert.deepEqual(fs.readdirSync(f.dirs.control), []);
  });
  await check("native tool observations retain counts and hashes without commands, outputs, arguments or reasoning", () => {
    const observation = summarizeAgenticNativeToolItem({ type: "functionCallOutput", name: "exec", output: 'private-secret Process running with session ID 123' });
    assert.equal(observation.tool, "exec"); assert.equal(observation.poll_marker_observed, true);
    assert.equal(JSON.stringify(observation).includes("private-secret"), false);
    assert.equal(summarizeAgenticNativeToolItem({ type: "reasoning", content: ["private-secret"] }), null);
    assert.equal(summarizeAgenticNativeToolItem({ type: "dynamicToolCall", tool: { secret: "private-secret" }, arguments: { password: "private-secret" } }).tool, "other");
  });
  await check("broker replacement preserves bytes across distinct control/product roots and cleans failed atomic staging", () => {
    const base = fs.mkdtempSync(path.join(root, "broker-")), product = path.join(base, "product"), control = path.join(base, "control");
    fs.mkdirSync(product); fs.mkdirSync(control);
    const file = path.join(product, "app.mjs"), data = Buffer.from("export const value = 2;\n"); fs.writeFileSync(file, data);
    republishBrokerProductFile(file, data, { fsPort: { ...fs, renameSync(from, to) {
      if (path.dirname(from) !== path.dirname(to)) throw Object.assign(Error("cross-volume"), { code: "EXDEV" });
      fs.renameSync(from, to);
    } } });
    assert.deepEqual(fs.readFileSync(file), data); assert.deepEqual(fs.readdirSync(product), ["app.mjs"]);
    for (const code of ["EXDEV", "EACCES"]) {
      assert.throws(() => republishBrokerProductFile(file, Buffer.from("replacement"), { fsPort: { ...fs, renameSync() { throw Object.assign(Error("private path must not escape"), { code }); } } }),
        error => error.code === "PROCESS_EXECUTION_BROKER_REPUBLISH_FAILED" && error.fs_code === code && /^[a-f0-9]{64}$/.test(error.path_sha256) && !error.message.includes("private"));
      assert.deepEqual(fs.readFileSync(file), data); assert.deepEqual(fs.readdirSync(product), ["app.mjs"]);
    }
  });
  await check("explicit pinned host scenario drives XML event, two loop iterations, collections and calls without model polling", async () => {
    const f = fixture(), example = JSON.parse(fs.readFileSync(new URL("../../tests/fixtures/agentic-process/compatible-work-and-review.json", import.meta.url)));
    example.policies[0].allowed_permissions.push("write:product");
    const model = compileBpmnProcess({ xml: fs.readFileSync(new URL("../../tests/fixtures/agentic-process/extended-delivery.bpmn", import.meta.url), "utf8"),
      modelId: "native-control-fixture", revision: 1, participantId: "delivery", roles: example.roles, policies: example.policies,
      processRef: "ExtendedDelivery", targetModel: "agentic-process-model.v1" }).model;
    const modelPath = put(f.base, "extended-model.json", JSON.stringify(model));
    f.configuration.model = { path: modelPath, sha256: sha(fs.readFileSync(modelPath)) };
    f.configuration.instructions = Object.fromEntries(model.nodes.filter(n => n.kind === "activity").map(n => [n.id, n.policy_ref === "review" ? "Review without correcting the work." : "Change value to 2."]));
    const initial = createAgenticProcess({ instanceId: "case", model, scopeId: "fixture", policyPins: agenticPolicyPins(model), facts: { refinement_done: false } });
    const wait = inspectAgenticProcess(initial).occurrences.find(row => row.wait_reason === "event");
    const scenario = { contract_version: "agentic-process-control-scenario.v1", initial_facts: { refinement_done: false }, events: [
      { after_results: 0, event: { event_id: "host-message", kind: "message", occurrence_id: wait.occurrence_id, correlation_id: wait.correlation_id, event_key: "approved" } },
      { after_results: 2, event: { event_id: "host-facts", kind: "facts", facts: { refinement_done: true } } }] };
    assertAgenticControlScenario(scenario);
    for (const invalid of [{ ...scenario, events: [...scenario.events].reverse() },
      { ...scenario, events: [{ after_results: 0, event: { event_id: "spoof", kind: "assign" } }] }]) {
      assert.throws(() => assertAgenticControlScenario(invalid), /PROCESS_CONTROL_SCENARIO_INVALID/);
    }
    const scenarioPath = put(f.base, "control-scenario.json", JSON.stringify(scenario));
    f.configuration.control_scenario = { path: scenarioPath, sha256: sha(fs.readFileSync(scenarioPath)) };
    const t = transport(f), auth = { ...f.authorize(), max_responses: 20, global_deadline_ms: Date.now() + 120000, workflow_deadline_ms: Date.now() + 110000 };
    const composition = createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory });
    assert.equal(composition.preview().written, false); assert.equal(t.sessions.length, 0);
    const result = await composition.run({ execute: true, authorization: auth });
    assert.equal(result.status, "COMPLETED", JSON.stringify(result)); assert.equal(result.responses_observed, 10);
    assert.equal(result.control_scenario.events_applied, 2); assert.deepEqual(t.sessions.map(s => s.turns), [9, 1]);
    const retained = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: "dual" }).read("case").record;
    assert.equal(retained.events.filter(e => e.kind === "message").length, 1);
    assert.equal(retained.events.filter(e => e.kind === "facts").length, 1);
    assert.equal(retained.events.filter(e => e.kind === "result").length, 10);
    assert.equal(t.sessions.every(s => s.closed), true);
    fs.appendFileSync(scenarioPath, " ");
    assert.throws(() => composition.preview(), /PROCESS_EXECUTION_INPUT_CHANGED/);
  });
  await check("Windows root-read requirement retains explicit private, author and home denials", () => {
    const original = path.join(root, "profile-project"), product = path.join(original, "app"), slash = p => p.replaceAll("\\", "/");
    put(product, "server.mjs", "// private original\n"); put(product, "tmp/input.txt", "temporary original\n"); put(original, "metadata/common.md", "original metadata\n");
    const profile = buildAgenticNativePermissionProfile({ platform: "win32",
      native: { home: "C:\\Users\\fixture\\.codex", tool_roots: ["C:\\Windows", "G:\\cohort\\runtime"], protected_roots: ["G:\\cohort\\old-author-control"] },
      targetRoot: original, productRoot: product, controlRoot: "G:\\cohort\\control", cwd: "G:\\cohort\\review\\snapshot", writable: false, review: true });
    assert.equal(profile.filesystem[":root"], "read"); assert.equal(profile.filesystem["G:/"], undefined);
    assert.equal(profile.filesystem["C:/Users"], undefined); assert.equal(profile.filesystem["C:/Users/fixture/.codex"], "deny");
    assert.equal(profile.filesystem["G:/cohort/old-author-control"], "deny");
    assert.equal(profile.filesystem[slash(original)], undefined); assert.equal(profile.filesystem["G:/cohort/control"], "deny");
    assert.equal(profile.filesystem[slash(product)], "deny");
    assert.equal(profile.filesystem[slash(path.join(product, "server.mjs"))], undefined);
    assert.equal(profile.filesystem[slash(path.join(original, "metadata"))], "deny");
    assert.equal(profile.filesystem["G:/cohort/review/snapshot"], "read"); assert.equal(profile.filesystem["G:/cohort/runtime"], "read");
    assert.equal(profile.network.enabled, false);
  });
  await check("typed native permission null defaults normalize without discarding unexpected permissions", () => {
    const expected = { extends: ":workspace", filesystem: { ":root": "deny", ":minimal": "read" }, network: { enabled: false } };
    const native = { ...expected, description: null, workspace_roots: null,
      filesystem: { ...expected.filesystem, glob_scan_max_depth: null },
      network: { ...expected.network, proxy_url: null, enable_socks5: null, socks_url: null, enable_socks5_udp: null,
        allow_upstream_proxy: null, dangerously_allow_non_loopback_proxy: null, dangerously_allow_all_unix_sockets: null,
        mode: null, domains: null, unix_sockets: null, allow_local_binding: null, mitm: null, transparent_tcp: null } };
    assert.deepEqual(normalizePermissionProfile(native), expected);
    assert.notDeepEqual(normalizePermissionProfile({ ...native, network: { ...native.network, transparent_tcp: true } }), expected);
    assert.notDeepEqual(normalizePermissionProfile({ ...native, unknown_policy: null }), expected);
    assert.notDeepEqual(normalizePermissionProfile({ ...native, network: { ...native.network, proxy_url: "http://foreign.invalid" } }), expected);
    assert.notDeepEqual(normalizePermissionProfile({ ...native, filesystem: { ...native.filesystem, ":root": "write" } }), expected);
  });
  await check("project preview performs no writes or native startup; explicit pinned authorization required", async () => {
    const f = fixture(), before = fs.readdirSync(f.dirs.control), t = transport(f);
    const service = createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory });
    assert.equal(service.preview().written, false); assert.deepEqual(fs.readdirSync(f.dirs.control), before); assert.equal(t.sessions.length, 0);
    await assert.rejects(() => service.run({ execute: true, authorization: {} }), /EXPLICIT_AUTHORIZATION_REQUIRED/);
    assert.equal(t.sessions.length, 0);
  });
  await check("native-only composition refuses the operation profile before native allocation", () => {
    const f = fixture(), model = { contract_version: "agentic-process-model.v2", model_id: "operations", revision: 1, participants: [{ id: "project" }], roles: [], policies: [],
      entry: "reload", operation_pins: { reload: "a".repeat(64) }, nodes: [{ id: "reload", kind: "operation", participant_ref: "project", binding_ref: "reload" }] };
    const text = JSON.stringify(model); fs.writeFileSync(f.configuration.model.path, text); f.configuration.model.sha256 = sha(text);
    const t = transport(f);
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory }), /PROCESS_EXECUTION_MODEL_PROFILE_UNSUPPORTED/);
    assert.equal(t.sessions.length, 0); assert.deepEqual(fs.readdirSync(f.dirs.control), []);
  });
  await check("actual internal CLI preview and fixed worker EOF path stay offline and reject unauthenticated execution", () => {
    const f = fixture(), text = JSON.stringify(f.configuration), file = put(f.base, "configuration.json", text);
    const runner = fileURLToPath(new URL("../runtime/run-agentic-process.mjs", import.meta.url));
    const command = spawnSync(process.execPath, [runner, "--preview", "--configuration", file, "--configuration-sha256", sha(text)],
      { encoding: "utf8", timeout: 10000, windowsHide: true });
    assert.equal(command.status, 0, command.stderr); assert.equal(JSON.parse(command.stdout).native_started, false);
    const publicCli = fileURLToPath(new URL("../../bin/aidn.mjs", import.meta.url));
    const ordinary = spawnSync(process.execPath, [publicCli, "runtime", "workflow-run", "--target", f.configuration.target_root,
      "--configuration", file, "--json"], { encoding: "utf8", timeout: 10000, windowsHide: true });
    assert.equal(ordinary.status, 0, ordinary.stderr + ordinary.stdout);
    const selected = JSON.parse(ordinary.stdout);
    assert.equal(selected.engine, "agentic"); assert.equal(selected.preview.native_started, false); assert.equal(selected.written, false);
    assert.deepEqual(fs.readdirSync(f.dirs.control), []);
    const worker = fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url));
    const refused = spawnSync(process.execPath, [worker], { input: JSON.stringify({ configuration: f.configuration, authorization: {} }),
      encoding: "utf8", timeout: 10000, windowsHide: true });
    assert.equal(refused.status, 1); assert.equal(JSON.parse(refused.stdout).first_failure, "PROCESS_EXECUTION_EXPLICIT_AUTHORIZATION_REQUIRED");
    assert.match(refused.stderr, /PROCESS_EXECUTION_EXPLICIT_AUTHORIZATION_REQUIRED/);
    assert.deepEqual(fs.readdirSync(f.dirs.control), []);
  });
  await check("native answer: retain bounded refusal evidence and preserve acceptance with the production session adapter", async () => {
    for (const fault of ["none", "json", "schema", "semantics", "storage", "budget", "escaped-limit"]) {
      const f = fixture(), records = [], model = JSON.parse(fs.readFileSync(f.configuration.model.path));
      const contract = "standard-drift-report.v1", context = "c".repeat(64), bindings = { original_objective: "Scoped work" };
      const answer = { outcome: "completed", summary: "Final answer only", report: {
        contract_version: contract, context_sha256: context, original_objective: "Scoped work", current_objective: "Scoped work",
        drift_level: "none", objective_changed: false, changes: [], keep: [], discard: [],
        split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
        recommendation: "continue", rationale: "No deviation observed", evidence_refs: [{ ref: "fixture:report", sha256: "a".repeat(64) }] } };
      if (["schema", "storage", "budget"].includes(fault)) answer.report.rationale = "";
      if (fault === "semantics") answer.report.changes = ["Unexpected deviation"];
      const finalText = fault === "json" ? "{PRIVATE_INVALID_JSON" : fault === "escaped-limit" ? "\u0000".repeat(65536) : JSON.stringify(answer);
      const t = transport(f, { answerText: finalText });
      const sessions = createAgenticCodexSessions({ native: f.configuration.native, targetRoot: f.configuration.target_root,
        productRoot: f.dirs.product, controlRoot: path.join(f.dirs.control, "case"), rpcFactory: t.rpcFactory,
        evidence: { async retain(kind, value, options) {
          records.push({ kind, value: structuredClone(value), options });
          if (["storage", "budget"].includes(fault) && kind === "native-answer-rejected")
            throw Object.assign(Error("private storage failure"), { code: fault === "storage" ? "ENOSPC" : "PROCESS_EXECUTION_STORAGE_LIMIT" });
          return { ref: "fixture/" + kind, sha256: shadowHash(value) };
        }, diagnostic() {} }, budget: { maxTurnMs: 1000, remainingBytes: () => 1000000, response() {} } });
      try {
        const session = await sessions.open({ role: model.roles[0], policy: model.policies.find(row => row.id === "work"),
          input: { developer_instructions: "Common fixture authority" }, deadline: Date.now() + 60000 });
        const execute = () => session.run({ instruction: "Assess without effects", request_sha256: "b".repeat(64),
          output_contract: contract, output_context_sha256: context, output_bindings: bindings });
        if (fault === "none") {
          assert.equal((await execute()).outcome, "completed");
          assert.deepEqual(records.find(row => row.kind === "native-result").value.answer, answer);
          assert.equal(records.some(row => row.kind === "native-answer-rejected"), false);
        } else {
          const code = fault === "semantics" ? "STANDARD_DRIFT_REPORT_INCONSISTENT" : "PROCESS_SESSION_ANSWER_INVALID";
          await assert.rejects(execute(), { code });
          const retained = records.find(row => row.kind === "native-answer-rejected");
          assert.equal(retained.options.failureCode, code);
          assert.equal(retained.value.code, code);
          assert.equal(retained.value.validation.stage, ["json", "escaped-limit"].includes(fault) ? "json_parse" : fault === "semantics" ? "report_semantics" : "schema");
          assert.equal(Buffer.from(retained.value.answer_base64, "base64").toString(), finalText);
          assert.equal(retained.value.answer_sha256, sha(finalText));
          assert.equal(retained.value.answer_bytes, Buffer.byteLength(finalText));
          assert.equal(retained.value.answer_schema_sha256, shadowHash(nativeActivityAnswerSchema(contract, context, bindings)));
          assert(Buffer.byteLength(JSON.stringify(retained.value)) < 100000);
          assert.equal(records.some(row => row.kind === "native-result"), false);
          assert(!JSON.stringify(retained.value.validation).includes("PRIVATE_INVALID_JSON"));
        }
        assert(!JSON.stringify(records).includes("private command/output must not be retained"));
        assert.equal(t.calls.filter(row => row.method === "turn/start").length, 1);
      } finally { assert.equal((await sessions.close()).closed, true); }
    }
  });
  await check("native answer: missing prework rule or plan evidence retains the original answer and a field-specific refusal", async () => {
    for (const fault of ["audit_rule", "plan_evidence"]) {
      const f = fixture(), records = [], model = JSON.parse(fs.readFileSync(f.configuration.model.path));
      const contract = "standard-cycle-prework-report.v1", context = "c".repeat(64);
      const bindings = { kind: "audit_canonical_plan", subject_sha256: "d".repeat(64), origin_operation_id: "op_" + "e".repeat(40), proposal: null };
      const audit = rules => ({ verdict: "passed", rationale: "Current judgement against the supplied canonical source", rule_refs: rules,
        evidence_refs: [{ ref: "audit:SPEC.md", sha256: "a".repeat(64) }], findings: [], questions: [] });
      const answer = { outcome: "completed", summary: "Current canonical assessment", report: {
        contract_version: contract, context_sha256: context, ...bindings,
        audits: { intent: audit(["SPEC-R04", "SPEC-R05"]), architecture: audit(["SPEC-R04", "SPEC-R11"]) } } };
      let code = "STANDARD_PREWORK_REPORT_INVALID", issue = "$.report.audits.intent.rule_refs: must include SPEC-R03";
      if (fault === "plan_evidence") {
        const planning = { session_id: "S001", cycle_id: "C001", cycle_type: "feature", mode: "COMMITTING",
          original_objective: "Update the scoped product", allowed_product_files: ["product/app.mjs"] };
        const proposal = cyclePlanProposal({ context_sha256: "f".repeat(64), context: planning,
          evidence_refs: [{ ref: "audit:brief.md", sha256: "a".repeat(64) }] });
        proposal.evidence_refs = [{ ref: "audit:brief.md", sha256: "a".repeat(64) }];
        bindings.kind = "propose_plan";
        bindings.proposal = Object.fromEntries(["context_sha256", "session_id", "cycle_id", "cycle_type", "objective"].map(key => [key, proposal[key]]));
        answer.report.kind = "propose_plan"; answer.report.proposal = proposal;
        answer.report.audits.intent.rule_refs = ["SPEC-R03"];
        code = "STANDARD_CYCLE_PLAN_EVIDENCE_INVALID";
        issue = "$.report.proposal.evidence_refs: must include audit:SPEC.md";
      }
      const finalText = JSON.stringify(answer), t = transport(f, { answerText: finalText });
      const sessions = createAgenticCodexSessions({ native: f.configuration.native, targetRoot: f.configuration.target_root,
        productRoot: f.dirs.product, controlRoot: path.join(f.dirs.control, "case"), rpcFactory: t.rpcFactory,
        evidence: { async retain(kind, value, options) { records.push({ kind, value: structuredClone(value), options });
          return { ref: "fixture/" + kind, sha256: shadowHash(value) }; }, diagnostic() {} },
        budget: { maxTurnMs: 1000, remainingBytes: () => 1000000, response() {} } });
      try {
        const session = await sessions.open({ role: model.roles[0], policy: model.policies.find(row => row.id === "work"),
          input: { developer_instructions: "Common fixture authority" }, deadline: Date.now() + 60000 });
        await assert.rejects(() => session.run({ instruction: nativeActivityOutputInstructions(contract), request_sha256: "b".repeat(64),
          output_contract: contract, output_context_sha256: context, output_bindings: bindings }), { code });
        const retained = records.find(row => row.kind === "native-answer-rejected");
        assert.equal(retained.value.code, code);
        assert.deepEqual(retained.value.validation, { stage: "report_semantics", issues: [issue] });
        assert.equal(Buffer.from(retained.value.answer_base64, "base64").toString(), finalText);
        assert.equal(retained.value.answer_sha256, sha(finalText));
        assert.equal(retained.value.answer_bytes, Buffer.byteLength(finalText));
        assert.equal(records.some(row => row.kind === "native-result"), false);
        const turns = t.calls.filter(row => row.method === "turn/start");
        assert.equal(turns.length, 1);
        assert(turns[0].params.input[0].text.includes("audits.intent.rule_refs must include SPEC-R03"));
        assert(turns[0].params.input[0].text.includes("audits.architecture.rule_refs must include SPEC-R04"));
        assert(turns[0].params.input[0].text.includes("report.proposal.evidence_refs must include audit:SPEC.md"));
        assert.equal(fs.readFileSync(path.join(f.dirs.product, "app.mjs"), "utf8"), "export const value = 1;\n");
      } finally { assert.equal((await sessions.close()).closed, true); }
      assert(t.sessions.every(session => session.closed));
    }
  });
  await check("native answer: hosted activity scope reaches reused work and isolated review without credential or hook bypass", async () => {
    const agentsText = fs.readFileSync(new URL("../../scaffold/root/AGENTS.md", import.meta.url), "utf8").replace(/\r\n/g, "\n").trim();
    for (const noAdmission of [false, true]) {
      const f = fixture({ agentsText }); persistenceFixture(f, "postgres", "db-only");
      const { result, sessions, calls } = await run(f, { noAdmission });
      const starts = calls.filter(row => row.method === "thread/start");
      assert.equal(starts.length, noAdmission ? 1 : 2);
      for (const { params } of starts) {
        const developer = params.developerInstructions;
        const boundary = developer.slice(0, developer.indexOf("Common authority "));
        assert.match(boundary, /hosted Native activity within an existing AIDN workflow/);
        assert.match(boundary, /host owns project activation, session and cycle admission/);
        assert.match(boundary, /Do not invoke the AIDN CLI, bootstrap, admission commands or workflow hooks from model tools/);
        assert.match(boundary, /live admission hooks, sandbox and independent-review requirements remain mandatory/);
        assert.match(boundary, /valid rejected outcome/);
        assert(developer.includes(agentsText), "Supply the installed contract with its ordinary-session startup and hosted-activity scope");
        assert.doesNotMatch(developer, /fixture:fixture|AIDN_TEST_DB/);
      }
      assert.equal(sessions[0].configuration.env.AIDN_TEST_DB, f.environment.AIDN_TEST_DB);
      for (const session of sessions) {
        assert.equal(session.cfg.shell_environment_policy.filters.AIDN_TEST_DB, undefined);
        assert.deepEqual(Object.keys(session.cfg.shell_environment_policy.filters).sort(), [...CODEX_STARTUP_ENVIRONMENT_PROFILES.worker].sort());
      }
      if (noAdmission) {
        assert.equal(result.first_failure, "PROCESS_SESSION_ADMISSION_HOOKS_REQUIRED");
        assert.equal(calls.filter(row => row.method === "turn/start").length, 0);
        assert.equal(fs.readFileSync(path.join(f.dirs.product, "app.mjs"), "utf8"), "export const value = 1;\n");
      } else {
        assert.equal(result.status, "COMPLETED", JSON.stringify(result));
        assert.deepEqual(calls.filter(row => row.method === "turn/start").map(row => row.thread), ["thread-1", "thread-1", "thread-2"]);
        assert.equal(sessions[1].configuration.env.AIDN_TEST_DB, undefined);
        assert.notEqual(sessions[0].configuration.cwd, sessions[1].configuration.cwd);
        assert.equal(sessions[1].cfg.permissions.aidn_agentic_2.filesystem[sessions[1].configuration.cwd.replaceAll("\\", "/")], "read");
        const inputs = fs.readdirSync(path.join(f.dirs.control, "case")).filter(name => name.endsWith("-activity-input.json"))
          .sort().map(name => JSON.parse(fs.readFileSync(path.join(f.dirs.control, "case", name))));
        assert.deepEqual(inputs.map(input => input.developer_sha256), [starts[0], starts[0], starts[1]].map(row => shadowHash(row.params.developerInstructions)));
        assert.equal(fs.readFileSync(path.join(f.dirs.product, "app.mjs"), "utf8"), "export const value = 2;\n");
      }
      assert(sessions.every(session => session.closed));
    }
  });
  await check("native answer: drift evidence pairs are source-bound before provider projection without repairing rejected output", async () => {
    const contract = "standard-drift-report.v1", contextHash = "c".repeat(64), context = { original_objective: "Assess the scoped change" };
    const refs = [{ ref: "audit:brief.md", sha256: "a".repeat(64) }, { ref: "git:diff", sha256: "b".repeat(64) }];
    const bindings = nativeActivityOutputBindings(contract, context, refs);
    const schema = { $schema: "http://json-schema.org/draft-07/schema#", $id: "aidn://contracts/workflow-definition/native-activity-answer.v1",
      ...nativeActivityTransportSchema(contract, contextHash, bindings) };
    const valid = { outcome: "completed", summary: "Current diagnostic", report: {
      contract_version: contract, context_sha256: contextHash, original_objective: context.original_objective, current_objective: context.original_objective,
      drift_level: "none", objective_changed: false, changes: [], keep: [], discard: [],
      split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
      recommendation: "continue", rationale: "No deviation observed", evidence_refs: structuredClone(refs) } };
    assertNativeActivityAnswer(valid, contract, contextHash, bindings);
    assert.equal(validateJsonSchema(valid, schema, "$", { contractKind: "workflow-definition" }).length, 0);
    const prompted = binding => JSON.parse(nativeActivityAnswerInstructions(contract, contextHash, binding).split("\n").at(-1));
    const dossier = { context, context_sha256: contextHash, evidence_refs: refs };
    const render = (binding, packet) => nativeActivityAnswerInstructions(contract, contextHash, binding, packet);
    const brief = render(bindings, dossier);
    assert.match(brief, /If split_recommendation.impact is medium or high, set split_recommendation.new_cycle to true/);
    assert.deepEqual(readFixtureActivityDiagnostic(brief), dossier);
    for (const [binding, packet] of [
      [bindings, { ...dossier, evidence_refs: refs.toReversed() }],
      [bindings, { ...dossier, evidence_refs: [refs[0]] }],
      [bindings, { ...dossier, evidence_refs: [refs[0], { ...refs[1], sha256: contextHash }] }],
      [bindings, { ...dossier, evidence_refs: [refs[0], { ...refs[1], ref: "git:status" }] }],
      [nativeActivityOutputBindings(contract, context, [refs[0]]), { ...dossier, evidence_refs: [refs[0]] }],
      [nativeActivityOutputBindings(contract, context), dossier]
    ]) {
      const fallback = render(binding, packet);
      assert.equal(fallback.split("\n").at(-1), JSON.stringify(packet));
      assert(!fallback.includes("Use the evidence_refs item enum "));
    }
    assert.throws(() => evaluateStandardDriftReport({ report: valid.report }, { ...dossier, context_sha256: "f".repeat(64) }), /STANDARD_DRIFT_REPORT_STALE/);
    assert.throws(() => evaluateStandardDriftReport({ report: valid.report }, { ...dossier, evidence_refs: [refs[1]] }), /STANDARD_DRIFT_REPORT_EVIDENCE_INVALID/);
    const compact = prompted(bindings), full = nativeActivityAnswerSchema(contract, contextHash, bindings);
    const textSchema = { $schema: schema.$schema, $id: schema.$id, ...compact };
    assert.deepEqual(validateJsonSchema(valid, textSchema, "$", { contractKind: "workflow-definition" }), []);
    assert(JSON.stringify(compact).length < JSON.stringify(full).length);
    // Expand the common constraints and compare the entire original schema.
    const expanded = structuredClone(compact), evidence = expanded.properties.report.anyOf[1].properties.evidence_refs;
    const { enum: pairs, ...common } = evidence.items;
    assert.deepEqual(pairs, refs);
    evidence.items = { anyOf: pairs.map(({ ref, sha256 }) => ({ ...common, properties: {
      ref: { ...common.properties.ref, const: ref },
      sha256: { ...common.properties.sha256, const: sha256 },
    } })) };
    assert.deepEqual(expanded, full);
    const reordered = { ...valid, report: { ...valid.report, evidence_refs: refs.map(({ ref, sha256 }) => ({ sha256, ref })) } };
    assert.deepEqual(validateJsonSchema(reordered, textSchema, "$", { contractKind: "workflow-definition" }), []);
    assertNativeActivityAnswer(reordered, contract, contextHash, bindings);
    const single = nativeActivityOutputBindings(contract, context, [refs[0]]);
    assert.deepEqual(prompted(single), nativeActivityAnswerSchema(contract, contextHash, single));
    for (const evidence of [
      [{ ...refs[0], sha256: "a".repeat(82) }], [{ ...refs[0], sha256: "0".repeat(64) }],
      [{ ref: refs[0].ref }], [{ ...refs[0], extra: true }],
      [{ ...refs[0], sha256: refs[1].sha256 }], [{ ...refs[0], ref: "audit:foreign.md" }]
    ]) {
      const rejected = { ...valid, report: { ...valid.report, evidence_refs: evidence } }, before = JSON.stringify(rejected);
      assert(validateJsonSchema(rejected, schema, "$", { contractKind: "workflow-definition" }).length);
      assert(validateJsonSchema(rejected, textSchema, "$", { contractKind: "workflow-definition" }).length);
      assert.throws(() => assertNativeActivityAnswer(rejected, contract, contextHash, bindings), /PROCESS_SESSION_ANSWER_INVALID/);
      assert.equal(JSON.stringify(rejected), before);
    }
    const duplicate = { ...valid, report: { ...valid.report, evidence_refs: [refs[0], refs[0]] } };
    assert.throws(() => assertNativeActivityAnswer(duplicate, contract, contextHash, bindings), /STANDARD_DRIFT_REPORT_EVIDENCE_INVALID/);
    assert.throws(() => assertNativeActivityAnswer({ ...valid, report: { ...valid.report, context_sha256: "d".repeat(64) } }, contract, contextHash, bindings), /PROCESS_SESSION_ANSWER_INVALID/);
    for (const bad of [null, [], [refs[0], refs[0]], [{ ...refs[0], sha256: "a".repeat(82) }], [{ ...refs[0], authority: true }]])
      assert.throws(() => nativeActivityOutputBindings(contract, context, bad), /PROCESS_ACTIVITY_OUTPUT_BINDINGS_INVALID/);
    const stale = nativeActivityOutputBindings(contract, context, [{ ...refs[0], sha256: "d".repeat(64) }]);
    assert.throws(() => assertNativeActivityAnswer(valid, contract, contextHash, stale), /PROCESS_SESSION_ANSWER_INVALID/);
    refs[0].sha256 = "e".repeat(64);
    assert.equal(bindings.evidence_refs[0].sha256, "a".repeat(64), "The binding owns its source snapshot");
    const historical = nativeActivityOutputBindings(contract, context);
    assert.deepEqual(historical, { original_objective: context.original_objective });
    assert.deepEqual(prompted(historical), nativeActivityAnswerSchema(contract, contextHash, historical));
    assertNativeActivityAnswer(valid, contract, contextHash, historical);
  });
  await check("native answer: full bound constraints reach the turn with matching prompt evidence", async () => {
    let prompt;
    const f = mixedFixture("db-only", { drift: true, answer({ params }) {
      prompt = params.input[0].text;
      const transmitted = JSON.parse(prompt.split("\n").at(-1));
      assert.equal(Object.hasOwn(transmitted, "evidence_refs"), false);
      const observed = readFixtureActivityDiagnostic(prompt);
      const contract = "standard-drift-report.v1", bindings = nativeActivityOutputBindings(contract, observed.context, observed.evidence_refs);
      assert(prompt.includes(nativeActivityAnswerInstructions(contract, observed.context_sha256, bindings)));
      const schema = { $schema: "http://json-schema.org/draft-07/schema#", $id: "aidn://contracts/workflow-definition/native-activity-answer.v1", ...params.outputSchema };
      const variants = schema.properties.report.anyOf[1].properties.evidence_refs.items.anyOf;
      assert.deepEqual(variants.map(row => ({ ref: row.properties.ref.const, sha256: row.properties.sha256.const })), observed.evidence_refs);
      const wrongPair = { ...observed.evidence_refs[0], sha256: "0".repeat(64) };
      const itemSchema = { $schema: schema.$schema, $id: schema.$id, ...schema.properties.report.anyOf[1].properties.evidence_refs.items };
      assert.equal(validateJsonSchema(observed.evidence_refs[0], itemSchema, "$", { contractKind: "workflow-definition" }).length, 0);
      assert(validateJsonSchema(wrongPair, itemSchema, "$", { contractKind: "workflow-definition" }).length);

      const objective = observed.context.original_objective;
      return { outcome: "completed", summary: "Current diagnostic", report: {
        contract_version: contract, context_sha256: observed.context_sha256, original_objective: objective, current_objective: objective,
        drift_level: "none", objective_changed: false, changes: [], keep: [], discard: [],
        split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
        recommendation: "continue", rationale: "No deviation observed", evidence_refs: observed.evidence_refs } };
    } });
    f.sessionMode = "COMMITTING";
    const auth = await bootstrapMixed(f);
    const result = await f.open().step({ write: true, authorization: auth });
    assert.equal(result.journal_phase, "closed", JSON.stringify(result));
    assert.equal(f.t.calls.filter(row => row.method === "turn/start").length, 1);
    const inputs = fs.readdirSync(f.dirs.control, { recursive: true }).filter(name => name.endsWith("-activity-input.json"))
      .map(name => JSON.parse(fs.readFileSync(path.join(f.dirs.control, name))));
    assert.equal(inputs.length, 1); assert.equal(inputs[0].instruction_sha256, shadowHash(prompt));
    const contexts = fs.readdirSync(f.dirs.control, { recursive: true }).filter(name => name.endsWith("-activity-context.json"));
    assert.equal(contexts.length, 1);
    const { occurrence_id, ...retained } = JSON.parse(fs.readFileSync(path.join(f.dirs.control, contexts[0])));
    assert.equal(occurrence_id, inputs[0].occurrence_id);
    assert.deepEqual(readFixtureActivityDiagnostic(prompt), retained);
    assert(f.t.sessions.every(session => session.closed));
  });
  await check("native answer: rejected evidence cannot replace the first composition failure or grant a result", async () => {
    for (const fault of ["none", "disk", "budget"]) {
      const f = fixture(), original = fs.writeFileSync;
      persistenceFixture(f, "sqlite", "db-only");
      if (fault === "disk") fs.writeFileSync = function(file, ...args) {
        if (String(file).endsWith("-native-answer-rejected.json")) throw Object.assign(Error("fixture full disk"), { code: "ENOSPC" });
        return original.call(this, file, ...args);
      };
      try {
        const { result, calls, sessions } = await run(f, { answer() {
          if (fault === "budget") put(f.dirs.control, "case/refusal-storage-pressure.bin", Buffer.alloc(11 * 1024 * 1024));
          return { outcome: "not-an-outcome", summary: "Invalid fixture response" };
        } });
        // Budget exhaustion during buffered notification capture predates
        // answer validation and must keep that earlier storage refusal.
        assert.equal(result.first_failure, fault === "budget" ? "PROCESS_EXECUTION_STORAGE_LIMIT" : "PROCESS_SESSION_ANSWER_INVALID");
        assert.equal(result.status, "FAILED"); assert.equal(result.native_parent_closure.closed, true);
        assert.equal(calls.filter(row => row.method === "turn/start").length, 1);
        assert(sessions.every(session => session.closed));
        const files = fs.readdirSync(path.join(f.dirs.control, "case"));
        assert(!files.some(name => name.endsWith("-native-result.json")));
        assert.equal(files.some(name => name.endsWith("-native-answer-rejected.json")), fault === "none");
      } finally { fs.writeFileSync = original; }
    }
  });
  await check("abort during pre-turn observation and exhausted deadline prohibit turn/start", async () => {
    for (const expired of [false, true]) {
      const f = fixture(), controller = new AbortController(); let armed = false;
      const t = transport(f, { onConfigRead() { if (armed && !expired) controller.abort(); } });
      const model = JSON.parse(fs.readFileSync(f.configuration.model.path));
      const sessions = createAgenticCodexSessions({ native: f.configuration.native, targetRoot: f.configuration.target_root,
        productRoot: f.dirs.product, controlRoot: path.join(f.dirs.control, "case"), rpcFactory: t.rpcFactory,
        evidence: { async retain() { return { ref: "fixture/native", sha256: "a".repeat(64) }; }, diagnostic() {} },
        budget: { maxTurnMs: 1000, remainingBytes: () => 1000000, response() {} } });
      try {
        const session = await sessions.open({ role: model.roles[0], policy: model.policies.find(row => row.id === "work"),
          input: { developer_instructions: "Common fixture authority." }, deadline: Date.now() + (expired ? -1 : 60000) });
        armed = true;
        await assert.rejects(() => session.run({ instruction: "Never start this turn.", request_sha256: "b".repeat(64), signal: controller.signal }),
          expired ? /PROCESS_SESSION_DEADLINE/ : /PROCESS_SESSION_BUSY_OR_CANCELLED/);
        assert.equal(t.calls.filter(row => row.method === "turn/start").length, 0);
      } finally { assert.equal((await sessions.close()).closed, true); }
    }
  });
  await check("worker private before-turn authority runs after awaited native observation and refuses a paid turn", async () => {
    for (const fault of ["nominal", "revoked", "expired"]) {
      const f = fixture(); let observed = false, checked = false;
      const t = transport(f, { onConfigRead() { observed = true; } }), model = JSON.parse(fs.readFileSync(f.configuration.model.path));
      const sessions = createAgenticCodexSessions({ native: f.configuration.native, targetRoot: f.configuration.target_root,
        productRoot: f.dirs.product, controlRoot: path.join(f.dirs.control, "case"), rpcFactory: t.rpcFactory,
        evidence: { async retain() { return { ref: "fixture/native", sha256: "a".repeat(64) }; }, diagnostic() {} },
        budget: { maxTurnMs: 1000, remainingBytes: () => 1000000, response() {} } });
      let opened;
      try {
        const session = await sessions.open({ role: model.roles[0], policy: model.policies.find(row => row.id === "work"),
          input: { developer_instructions: "Common fixture authority." }, deadline: Date.now() + 60000 });
        opened = session;
        observed = false;
        const execute = () => session.run({ instruction: "Fixture bounded turn.", request_sha256: "b".repeat(64), async beforeTurn() {
          assert.equal(observed, true); checked = true; await new Promise(resolve => setImmediate(resolve));
          if (fault !== "nominal") throw Object.assign(Error(), { code: fault === "revoked" ? "PROCESS_HUMAN_NOT_AUTHENTICATED" : "STANDARD_DRIFT_DIAGNOSIS_REQUEST_EXPIRED" });
        } });
        if (fault === "nominal") await execute(); else await assert.rejects(execute());
        assert.equal(checked, true); assert.equal(t.calls.filter(row => row.method === "turn/start").length, fault === "nominal" ? 1 : 0);
      } finally {
        // These are the two production host close paths: resource session,
        // then the factory's retained clients. Keep both attempts observable.
        if (opened) assert.equal((await opened.close()).closed, true);
        assert.equal((await sessions.close()).closed, true);
      }
      assert.deepEqual(t.sessions.map(({ closeCalls, confirmedClosures }) => ({ closeCalls, confirmedClosures })), [{ closeCalls: 2, confirmedClosures: 1 }]);
      console.log(JSON.stringify({ scope: "production-session-adapter-with-RPC-double", fault,
        close_paths: ["resource.session.close", "sessionFactory.close"], close_attempts: 2, confirmed_fixture_closures: 1 }));
    }
  });
  await check("worker private before-turn close: production RPC stops its direct child once across repeated close calls", async () => {
    const child = new EventEmitter(); child.stdin = new PassThrough(); child.stdout = new PassThrough(); child.stderr = new PassThrough();
    let kills = 0, failures = 0;
    child.kill = () => { kills++; queueMicrotask(() => child.emit("close", 0, null)); return true; };
    const rpc = createAgenticCodexRpc({ executable: process.execPath, sha256: sha(fs.readFileSync(process.execPath)), args: [], cwd: root, env: {},
      deadline: Date.now() + 10000, onNotification() {}, onFailure() { failures++; }, spawnProcess() { return child; } });
    assert.equal((await rpc.close()).closed, true);
    assert.equal((await rpc.close()).closed, true);
    assert.equal(kills, 1); assert.equal(failures, 1);
    console.log(JSON.stringify({ scope: "production-RPC-with-child-process-double", close_calls: 2, child_kill_calls: kills,
      stop_notifications: failures, actual_child_process: "NOT_RUN", native: "NOT_RUN" }));
  });
  await check("pre-aborted composition retains cancellation without canonical initialization or native allocation", async () => {
    const f = fixture(), { result, sessions, calls } = await run(f, { signal: AbortSignal.abort() });
    assert.equal(result.first_failure, "PROCESS_EXECUTION_CANCELLED"); assert.equal(result.status, "FAILED");
    assert.equal(result.responses_observed, 0); assert.equal(sessions.length, 0); assert.equal(calls.length, 0);
    assert.equal(result.instance_sha256, null);
  });
  await check("live metadata disappearance is zero retained bytes; permission errors and missing required roots still stop", async () => {
    for (const mode of ["child-ENOENT", "child-EACCES", "root-ENOENT"]) {
      const f = fixture(), output = path.join(f.dirs.control, "case"), transient = path.join(output, "transient.tmp"), original = fs.lstatSync;
      let injected = false;
      fs.lstatSync = function(file, ...args) {
        if (!injected && file === (mode === "root-ENOENT" ? output : transient) && fs.existsSync(transient)) {
          injected = true;
          if (mode === "child-ENOENT") fs.unlinkSync(transient);
          throw Object.assign(Error("fixture metadata race"), { code: mode.endsWith("EACCES") ? "EACCES" : "ENOENT" });
        }
        return original.call(this, file, ...args);
      };
      try {
        const { result } = await run(f, { transientStorage: true }); assert.equal(injected, true);
        if (mode === "child-ENOENT") {
          assert.equal(result.status, "COMPLETED", JSON.stringify(result)); assert.equal(result.responses_observed, 3);
          assert.ok(result.storage_observation.vanished_entries >= 1); assert.equal(result.storage_observation.first_read_failure, null);
        } else {
          assert.equal(result.first_failure, "PROCESS_EXECUTION_STORAGE_UNVERIFIABLE"); assert.equal(result.status, "FAILED");
          const diagnostic = result.storage_observation.first_read_failure;
          assert.equal(diagnostic.error_code, mode.endsWith("EACCES") ? "EACCES" : "ENOENT");
          assert.equal(diagnostic.operation, "lstatSync"); assert.equal(diagnostic.entry_sha256, sha(Buffer.from(mode === "root-ENOENT" ? output : transient)));
          assert.ok(Number.isSafeInteger(diagnostic.observed_at_ms)); assert.equal(Object.hasOwn(diagnostic, "path"), false);
          assert.equal(result.responses_observed, 1); assert.equal(result.consumption.thread_counters.length, 1);
        }
        assert.equal(result.native_parent_closure.closed, true);
      } finally { fs.lstatSync = original; }
    }
  });
  await check("unverifiable storage retains first failure, known usage and explicit unknown bytes on stdout", async () => {
    const { result } = await run(fixture(), { unverifiableStorage: true });
    assert.equal(result.first_failure, "PROCESS_EXECUTION_STORAGE_SYMLINK"); assert.equal(result.status, "FAILED");
    assert.equal(result.responses_observed, 1); assert.equal(result.consumption.thread_counters.length, 1);
    assert.equal(result.native_parent_closure.closed, true); assert.equal(result.bytes_retained, null);
    assert.equal(result.storage_budget_debit_bytes, null); assert.equal(result.seal, "STDOUT_ONLY_STORAGE_UNVERIFIABLE");
    assert.ok(Buffer.byteLength(JSON.stringify(result)) < 65536);
  });
  await check("failed footer write preserves the structured result and an earlier cancellation", async () => {
    for (const cancelled of [false, true]) {
      const f = fixture(), original = fs.writeFileSync;
      fs.writeFileSync = function(file, ...args) {
        if (file === path.join(f.dirs.control, "case/RESULT.json")) throw Object.assign(Error("fixture full disk"), { code: "ENOSPC" });
        return original.call(this, file, ...args);
      };
      try {
        const { result } = await run(f, cancelled ? { signal: AbortSignal.abort() } : {});
        assert.equal(result.first_failure, cancelled ? "PROCESS_EXECUTION_CANCELLED" : "PROCESS_EXECUTION_SEAL_WRITE_FAILED");
        assert.equal(result.status, "FAILED"); assert.equal(result.seal, "STDOUT_ONLY_WRITE_FAILED");
        assert.equal(result.native_parent_closure.closed, true); assert.ok(result.bytes_retained >= 0);
        if (!cancelled) { assert.equal(result.responses_observed, 3); assert.equal(result.consumption.thread_counters.length, 2); }
        assert.ok(Buffer.byteLength(JSON.stringify(result)) < 65536);
      } finally { fs.writeFileSync = original; }
    }
  });
  await check("default JSON creation enters the actual production host without replacing its pristine checkpoint", async () => {
    const f = fixture(), model = JSON.parse(fs.readFileSync(f.configuration.model.path));
    const service = createProjectWorkflowInstanceService({ targetRoot: f.configuration.target_root });
    const initial = service.initialize({ instanceId: f.configuration.instance_id, model, write: true });
    assert.equal(initial.record.events.length, 0);
    const { result, sessions } = await run(f);
    assert.equal(result.status, "COMPLETED", JSON.stringify(result)); assert.equal(sessions.length, 2);
    assert.equal(service.inspect(f.configuration.instance_id).cursor.status, "COMPLETED");
  });
  await check("real composition: same session across compatible roles; distinct independent reviewer and canonical results", async () => {
    const f = fixture(), { result, sessions } = await run(f);
    assert.equal(result.status, "COMPLETED", JSON.stringify(result)); assert.equal(sessions.length, 2);
    assert.deepEqual(sessions.map(session => session.turns), [2, 1]); assert.equal(result.responses_observed, 3);
    const receipts = fs.readdirSync(path.join(f.dirs.control, "case")).filter(name => name.endsWith("-native-result.json"))
      .map(name => JSON.parse(fs.readFileSync(path.join(f.dirs.control, "case", name))));
    assert.equal(receipts.length, 3);
    assert(receipts.every(row => row.exchanges.native_responses === 1 && row.exchanges.observed_tool_items === 1));
    const observations = fs.readdirSync(path.join(f.dirs.control, "case")).filter(name => name.endsWith("-native-tool.json"))
      .map(name => fs.readFileSync(path.join(f.dirs.control, "case", name), "utf8"));
    assert.equal(observations.length, 3); assert(observations.every(text => !text.includes("private command/output")));
    assert.notEqual(sessions[0].configuration.cwd, sessions[1].configuration.cwd);
    assert.equal(fs.readFileSync(path.join(sessions[1].configuration.cwd, "app.mjs"), "utf8"), "export const value = 2;\n");
    const state = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: "dual" }).read("case").record;
    const assignments = state.events.filter(row => row.kind === "assign");
    assert.equal(assignments[0].decision.execution_id, assignments[1].decision.execution_id);
    assert.notEqual(assignments[1].decision.lineage_id, assignments[2].decision.lineage_id);
    assert.equal(state.events.filter(row => row.kind === "result").length, 3);
    const next = createProjectAgenticProcessExecution(f.configuration, { rpcFactory: () => { throw Error("must not restart"); } });
    await assert.rejects(() => next.run({ execute: true, authorization: f.authorize() }), /EXISTING_INSTANCE_REQUIRES_RECONCILIATION/);
  });
  for (const backend of ["sqlite", "postgres"]) for (const mode of ["dual", "db-only"])
    await check(`configured ${backend}/${mode}: real canonical CAS, review and projection contract`, async () => {
      const f = fixture(); persistenceFixture(f, backend, mode);
      const { result, sessions } = await run(f);
      assert.equal(result.status, "COMPLETED", JSON.stringify(result)); assert.equal(result.persistence.backend, backend);
      assert.deepEqual(sessions.map(session => session.turns), [2, 1]);
      assert.equal(sessions[0].configuration.env.AIDN_TEST_DB, backend === "postgres" ? f.environment.AIDN_TEST_DB : undefined);
      assert.equal(sessions[1].configuration.env.AIDN_TEST_DB, undefined);
      assert.equal(createCodexHostEnvironment(sessions[0].configuration.env).AIDN_TEST_DB, undefined);
      const store = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: mode, env: f.environment,
        ...(f.artifactStoreFactory ? { artifactStoreFactory: f.artifactStoreFactory } : {}) });
      const state = store.read("case"); assert.equal(state.record.events.filter(row => row.kind === "result").length, 3);
      assert.throws(() => store.compareAndSwap(state.record, "a".repeat(64)), /REVISION_CONFLICT/);
      const visible = path.join(f.configuration.target_root, "docs/audit/workflows/process-instances/case.json");
      assert.equal(fs.existsSync(visible), mode !== "db-only");
      if (backend === "postgres") {
        assert.equal(fs.existsSync(path.join(f.configuration.target_root, ".aidn/runtime/index/workflow-index.sqlite")), false);
        const pg = JSON.parse(fs.readFileSync(f.pgState));
        assert.ok(pg.queries.some(sql => sql === "ROLLBACK")); assert.ok(pg.queries.some(sql => sql.includes("pg_advisory_xact_lock")));
        assert.equal(pg.queries.some(sql => /CREATE |ALTER |DROP |DELETE /i.test(sql)), false);
        assert.ok(result.persistence.canonical_payload_bytes_acknowledged > 0); assert.equal(result.persistence.server_physical_bytes, "NON_MESURE");
        assert.doesNotMatch(JSON.stringify(result), /fixture:fixture|never-connected/);
      }
    });
  await check("PostgreSQL outage refuses before native startup and never creates a SQLite fallback", async () => {
    const f = fixture(); persistenceFixture(f, "postgres", "files"); mutatePg(f, { unavailable: true });
    const t = transport(f), execution = createProjectAgenticProcessExecution(f.configuration,
      { rpcFactory: t.rpcFactory, artifactStoreFactory: f.artifactStoreFactory, environment: f.environment });
    assert.equal(execution.preview().persistence.backend, "postgres");
    await assert.rejects(() => execution.run({ execute: true, authorization: f.authorize() }), /ARTIFACT_POSTGRES_WORKER_UNAVAILABLE/);
    assert.equal(t.sessions.length, 0); assert.equal(fs.existsSync(path.join(f.configuration.target_root, ".aidn/runtime/index/workflow-index.sqlite")), false);
  });
  for (const [options, reason] of [[{ reserved: true }, "ARTIFACT_EXECUTION_SCOPE_RESERVED"], [{ failBlob: true }, "ARTIFACT_POSTGRES_COMMAND_FAILED"],
    [{ failReadAfterWrite: true }, "PROCESS_EXECUTION_PROJECTION_RECONCILIATION_REQUIRED"]])
    await check("PostgreSQL canonical refusal retained before model: " + reason, async () => {
      const f = fixture(); persistenceFixture(f, "postgres", "dual"); mutatePg(f, options);
      const { result, sessions } = await run(f); assert.equal(result.status, "FAILED"); assert.equal(result.first_failure, reason, JSON.stringify(result));
      assert.equal(sessions.length, 0);
      const pg = JSON.parse(fs.readFileSync(f.pgState));
      assert.equal(pg.tables.artifacts.length, options.failReadAfterWrite ? 1 : 0);
      assert.equal(fs.existsSync(path.join(f.configuration.target_root, ".aidn/runtime/index/workflow-index.sqlite")), false);
    });
  await check("changing a PostgreSQL project to SQLite during execution stops rather than accepting a foreign backend", async () => {
    const f = fixture(); persistenceFixture(f, "postgres", "db-only"); const { result } = await run(f, { backendDrift: true });
    assert.equal(result.status, "FAILED"); assert.equal(result.first_failure, "WORKFLOW_INSTANCE_PERSISTENCE_CHANGED");
    assert.equal(fs.existsSync(path.join(f.configuration.target_root, ".aidn/runtime/index/workflow-index.sqlite")), false);
  });
  await check("bulk projection cannot overwrite or omit process checkpoints on either backend", () => {
    for (const directory of ["instances", "definitions", "process-instances"]) {
      const row = { path: `workflows/${directory}/case.json`, content_format: "utf8", content: "canonical" };
      assert.doesNotThrow(() => assertWorkflowRecordProjection([row], [row]));
      assert.throws(() => assertWorkflowRecordProjection([row], [{ ...row, content: "stale" }]), /PROJECTION_CONFLICT/);
      assert.throws(() => assertWorkflowRecordProjection([row], []), /PROJECTION_CONFLICT/);
    }
  });
  await check("actual PostgreSQL bulk projection path protects canonical process instances before row replacement", async () => {
    const f = fixture(), fake = createRuntimePersistenceFakePgClientFactory();
    const store = createPostgresRuntimeArtifactStore({ targetRoot: f.configuration.target_root,
      connectionString: "postgres://fixture:fixture@localhost/never-connected", clientFactory: fake.factory });
    const row = { path: "workflows/process-instances/case.json", content_format: "utf8", content: "canonical process checkpoint", kind: "agentic_process_instance" };
    const payload = { schema_version: 2, generated_at: "2030-01-01T00:00:00Z", cycles: [], sessions: [], artifacts: [row] };
    await store.writeIndexProjection({ payload });
    await assert.rejects(store.writeIndexProjection({ payload: { ...payload, artifacts: [{ ...row, content: "stale projection" }] } }), /PROJECTION_CONFLICT/);
    await assert.rejects(store.writeIndexProjection({ payload: { ...payload, artifacts: [] } }), /PROJECTION_CONFLICT/);
    assert.ok(fake.state.queryLog.some(query => query.sql.includes("path LIKE 'workflows/process-instances/%'")));
  });
  await check("SQLite local lock refusal does not promote it to PostgreSQL or replay an abandoned writer", async () => {
    const f = fixture(); persistenceFixture(f, "sqlite", "files");
    put(f.configuration.target_root, "docs/audit/workflows/process-instances/case.json.lock", "retained lock, owner unknown");
    const { result, sessions } = await run(f);
    assert.equal(result.first_failure, "WORKFLOW_INSTANCE_LOCK_RECONCILIATION_REQUIRED"); assert.equal(sessions.length, 0);
  });
  await check("worker persistence: SQLite keeps explicit identity and leaves absent overrides absent", () => {
    const f = fixture(); persistenceFixture(f, "sqlite", "db-only");
    for (const identity of [{}, { AIDN_PROJECT_ID: "local-project", AIDN_WORKSPACE_ID: "local-workspace", AIDN_PROJECT_ROOT: f.configuration.target_root }]) {
      const env = { ...f.environment, ...identity }, pin = agenticProcessPersistence({ targetRoot: f.configuration.target_root, env });
      const worker = createAgenticProcessWorkerEnvironment({ targetRoot: f.configuration.target_root, expectedBinding: pin.binding_sha256, env });
      assert.deepEqual(resolveRuntimeProjectContext({ targetRoot: f.configuration.target_root, env: worker }),
        resolveRuntimeProjectContext({ targetRoot: f.configuration.target_root, env }));
      for (const name of ["AIDN_PROJECT_ID", "AIDN_PROJECT_ROOT", "AIDN_WORKSPACE_ID"]) {
        assert.equal(worker[name], env[name]);
        assert.equal(createCodexHostEnvironment(worker)[name], undefined);
        for (const value of [42, "invalid\0identity"]) assert.throws(() => createAgenticProcessWorkerEnvironment({
          targetRoot: f.configuration.target_root, expectedBinding: pin.binding_sha256, env: { ...env, [name]: value } }), /PROJECT_ENVIRONMENT_INVALID/);
      }
    }
  });
  await check("worker persistence: trusted host home and credentials stay outside model shells and reviews", async () => {
    const f = fixture(); persistenceFixture(f, "postgres", "db-only");
    const hostHome = path.join(f.configuration.control_root, "fixture-host-home");
    const env = { ...f.environment, AIDN_STANDARD_HOST_HOME: hostHome, PGPASSWORD: "fixture-password", PGSSLMODE: "require", NODE_OPTIONS: "--bad-injection",
      AIDN_PROJECT_ID: "fixture-project", AIDN_WORKSPACE_ID: "fixture-workspace", AIDN_PROJECT_ROOT: f.configuration.target_root };
    const pin = agenticProcessPersistence({ targetRoot: f.configuration.target_root, env });
    const workerEnv = createAgenticProcessWorkerEnvironment({ targetRoot: f.configuration.target_root, expectedBinding: pin.binding_sha256, env });
    const context = resolveRuntimeProjectContext({ targetRoot: f.configuration.target_root, env });
    mutatePg(f, { scope: context.runtime_scope_id });
    const canonical = f.artifactStoreFactory({ targetRoot: f.configuration.target_root, env: workerEnv });
    const artifact = { path: "workflows/worker-scope.json", content_format: "utf8", content: '{"fixture":"canonical"}', kind: "fixture" };
    canonical.upsertArtifact(artifact);
    assert.equal(canonical.getArtifact(artifact.path).content, artifact.content);
    assert.deepEqual(resolveRuntimeProjectContext({ targetRoot: f.configuration.target_root, env: workerEnv }), context);
    for (const name of ["AIDN_PROJECT_ID", "AIDN_WORKSPACE_ID"]) {
      const changed = f.artifactStoreFactory({ targetRoot: f.configuration.target_root, env: { ...workerEnv, [name]: "foreign" } });
      assert.throws(() => changed.getArtifact(artifact.path), /ARTIFACT_CANONICAL_SCOPE_MISSING_OR_AMBIGUOUS/);
    }
    const modelEnv = createCodexHostEnvironment(workerEnv);
    for (const name of ["AIDN_PROJECT_ID", "AIDN_PROJECT_ROOT", "AIDN_WORKSPACE_ID"]) assert.equal(modelEnv[name], undefined);
    assert.equal(workerEnv.AIDN_TEST_DB, env.AIDN_TEST_DB); assert.equal(workerEnv.PGPASSWORD, "fixture-password");
    assert.equal(workerEnv.PGSSLMODE, "require"); assert.equal(workerEnv.NODE_OPTIONS, undefined);
    assert.equal(workerEnv.AIDN_STANDARD_HOST_HOME, hostHome);
    assert.equal(createCodexHostEnvironment(workerEnv).AIDN_STANDARD_HOST_HOME, undefined);
    for (const invalid of ["", "relative", "invalid\0home", 42]) assert.throws(() => createAgenticProcessWorkerEnvironment({
      targetRoot: f.configuration.target_root, expectedBinding: pin.binding_sha256, env: { ...env, AIDN_STANDARD_HOST_HOME: invalid } }), /HOST_HOME_INVALID/);
    assert.equal(createCodexHostEnvironment(workerEnv).AIDN_TEST_DB, undefined); assert.equal(createCodexHostEnvironment(workerEnv).PGPASSWORD, undefined);
    assert.doesNotMatch(JSON.stringify(pin), /fixture-password|fixture:fixture/);
    assert.throws(() => createAgenticProcessWorkerEnvironment({ targetRoot: f.configuration.target_root, expectedBinding: "a".repeat(64), env }), /PERSISTENCE_CHANGED/);
    assert.throws(() => createAgenticProcessWorkerEnvironment({ targetRoot: f.configuration.target_root, expectedBinding: pin.binding_sha256,
      env: { ...env, AIDN_TEST_DB: "" } }), /CONNECTION_UNAVAILABLE/);
    for (const name of ["AIDN_PROJECT_ID", "AIDN_PROJECT_ROOT", "AIDN_WORKSPACE_ID"]) {
      const unsafe = { ...env, AIDN_RUNTIME_PERSISTENCE_BACKEND: "postgres", AIDN_RUNTIME_PERSISTENCE_CONNECTION_REF: "env:" + name };
      const unsafePin = agenticProcessPersistence({ targetRoot: f.configuration.target_root, env: unsafe });
      assert.throws(() => createAgenticProcessWorkerEnvironment({ targetRoot: f.configuration.target_root,
        expectedBinding: unsafePin.binding_sha256, env: unsafe }), /PERSISTENCE_ENVIRONMENT_UNSAFE/);
    }
    const worker = fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url));
    f.configuration.controller = { node_sha256: sha(fs.readFileSync(process.execPath)), worker_sha256: sha(fs.readFileSync(worker)),
      helper_path: "fixture", helper_sha256: "a".repeat(64), helper_source_sha256: "b".repeat(64) };
    const authorization = f.authorize(); let captured;
    await runOwnedAgenticProcess({ configuration: f.configuration, authorization, execute: true }, { environment: env, controllerFactory: () => ({
      async checkAvailability() { return { available: true }; },
      async run(request, { onEvent }) {
        captured = request; assert.equal(request.env.AIDN_TEST_DB, env.AIDN_TEST_DB); assert.equal(request.env.NODE_OPTIONS, undefined);
        assert.equal(request.env.AIDN_STANDARD_HOST_HOME, hostHome);
        assert.equal(request.env.AIDN_PROJECT_ID, env.AIDN_PROJECT_ID);
        assert.equal(request.env.AIDN_WORKSPACE_ID, env.AIDN_WORKSPACE_ID);
        assert.equal(request.env.AIDN_PROJECT_ROOT, env.AIDN_PROJECT_ROOT);
        assert.doesNotMatch(request.stdin, /fixture-password|fixture:fixture/);
        const spec = JSON.parse(request.stdin); assert.equal(spec.persistenceBinding, pin.binding_sha256);
        await onEvent({ type: "stdout", bytes: Buffer.from(JSON.stringify({ contract_version: "agentic-process-execution-result.v1", status: "COMPLETED",
          first_failure: null, global_deadline_ms: spec.authorization.global_deadline_ms })) });
        return { outcome: "completed", termination_state: "confirmed", termination_proof: { active_processes: 0 } };
      },
    }) });
    assert.ok(captured);
    let invoked = false;
    const expired = createProjectArtifactStore({ targetRoot: f.configuration.target_root, env, deadlineMs: Date.now() - 1,
      workerRunner() { invoked = true; throw Error("must not execute"); } });
    assert.throws(() => expired.getArtifact("workflows/process-instances/case.json"), /DEADLINE_EXCEEDED/); assert.equal(invoked, false);
  });
  for (const [name, options, reason] of [
    ["foreign thread", { foreignThread: true }, "PROCESS_SESSION_FOREIGN_THREAD"],
    ["foreign turn", { foreignTurn: true }, "PROCESS_SESSION_FOREIGN_TURN"],
    ["missing usage", { noUsage: true }, "PROCESS_SESSION_CAPTURE_INCOMPLETE"],
    ["changed profile", { badProfile: true }, "PROCESS_SESSION_EFFECTIVE_PROFILE_CHANGED"],
    ["changed default permission profile", { changedDefault: true }, "PROCESS_SESSION_EFFECTIVE_PROFILE_CHANGED"],
    ["unavailable sandbox refuses provisioning", { backendMissing: true }, "PROCESS_SESSION_SANDBOX_NOT_PREEXISTING"],
    ["profile forbidden by managed requirements", { profileDenied: true }, "PROCESS_SESSION_PERMISSION_PROFILE_UNAVAILABLE"],
    ["unexpected native hooks", { foreignHook: true }, "PROCESS_SESSION_HOOKS_CHANGED"],
    ["assignment cannot replace native pre-write admission", { noAdmission: true }, "PROCESS_SESSION_ADMISSION_HOOKS_REQUIRED"],
    ["corrected reviewed artifact", { mutateReview: true }, "PROCESS_BINDING_UNAVAILABLE"],
    ["mutated read-only review snapshot", { mutateSnapshot: true }, "PROCESS_BINDING_UNAVAILABLE"],
    ["revoked activation", { revoke: true }, "PROCESS_AUTHORITY_UNAVAILABLE"],
    ["unconfirmed direct-child closure", { closeFailure: true }, "PROCESS_HOST_CLOSE_UNCONFIRMED"],
    ["response cap prohibits the next activity", { maxResponses: 1 }, "PROCESS_EXECUTION_RESPONSE_LIMIT"],
    ["per-turn timeout", { silence: true }, "PROCESS_SESSION_DEADLINE"],
  ]) await check("stop without retry and retain partial: " + name, async () => {
    const { result, sessions } = await run(fixture(), options);
    assert.equal(result.status, "FAILED"); assert.equal(result.first_failure, reason, JSON.stringify(result));
    assert.ok(sessions.length <= 2); assert.equal(result.retry, false);
    if (options.changedDefault) assert.ok(sessions.length === 1 && sessions[0].turns === 0);
  });
  await check("authenticated rejection remains terminal failure, never replaced by a favorable retry", async () => {
    const f = fixture(), { result } = await run(f, { reject: true }); assert.equal(result.status, "FAILED");
    const state = createAgenticProcessStore({ targetRoot: f.configuration.target_root, stateMode: "dual" }).read("case").record;
    assert.equal(state.events.at(-1).result.outcome, "rejected"); assert.equal(result.responses_observed, 3);
  });
  await check("unexpected native storage overflow preserves first reason and structured stdout partial instead of masking it with seal failure", async () => {
    const { result } = await run(fixture(), { storage: true });
    assert.equal(result.first_failure, "PROCESS_EXECUTION_STORAGE_LIMIT");
    assert.equal(result.seal, "STDOUT_ONLY_STORAGE_LIMIT"); assert.ok(result.bytes_retained > 10 * 1024 * 1024);
    assert.equal(result.consumption.thread_counters.length, 1);
  });
  await check("pinned criteria and physical tool roots cannot silently change", () => {
    const f = fixture(); put(f.base, "criteria.md", "weaker criteria");
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration), /INPUT_CHANGED/);
    const other = fixture(); other.configuration.native.tool_roots.push(other.base);
    assert.throws(() => createProjectAgenticProcessExecution(other.configuration), /TOOL_ROOT_OVERLAP/);
  });
  await check("expired budgets and altered implementation pins refuse before native allocation", async () => {
    const f = fixture(), t = transport(f), service = createProjectAgenticProcessExecution(f.configuration, { rpcFactory: t.rpcFactory });
    const auth = f.authorize(); auth.global_deadline_ms = auth.authorized_at_ms - 1;
    await assert.rejects(() => service.run({ execute: true, authorization: auth }), /EXPLICIT_AUTHORIZATION_REQUIRED/);
    assert.equal(t.sessions.length, 0);
    f.configuration.implementation_sha256 = "a".repeat(64);
    assert.throws(() => createProjectAgenticProcessExecution(f.configuration), /IMPLEMENTATION_CHANGED/);
  });
  await check("owned Native response ceiling: explicit refusal before allocation", async () => {
    const f = fixture(), configuration = f.configuration;
    const authorization = { ...f.authorize(), max_responses: 2 };
    const refuse = { code: "PROCESS_EXECUTION_RESPONSE_LIMIT_UNENFORCEABLE" };
    const observer = {
      beforeLaunch() { assert.fail("allocation must not be reserved"); },
      afterClosure() { assert.fail("worker must not be launched"); },
    };
    const execution = createProjectAgenticProcessExecution(configuration);
    const before = fs.readdirSync(configuration.control_root);
    assert.equal(execution.preview().native_started, false);
    await assert.rejects(execution.run({ execute: true, authorization }), refuse);
    await assert.rejects(runOwnedAgenticProcess({ configuration, authorization, execute: true }, { allocationObserver: observer }), refuse);
    const withoutCeiling = { ...authorization, max_responses: null };
    await assert.rejects(runOwnedAgenticProcess({ configuration, authorization: withoutCeiling, execute: true }, { allocationObserver: observer }),
      { code: "PROCESS_EXECUTION_CONTROLLER_PIN_INVALID" });
    const shortDeadline = withoutCeiling.authorized_at_ms + 15000;
    await assert.rejects(execution.run({ execute: true, authorization: { ...withoutCeiling,
      global_deadline_ms: shortDeadline, workflow_deadline_ms: shortDeadline } }), { code: "PROCESS_EXECUTION_CLOSURE_RESERVE" });
    assert.deepEqual(fs.readdirSync(configuration.control_root), before);
  });
  await check("owned Native response ceiling: journal retains observed responses without a ceiling", async () => {
    const f = journalFixture({ responsesPerTurn: 41 });
    const result = await f.actor.run({ execute: true, authorization: { ...f.authorize(), max_responses: null } });
    assert.equal(result.status, "COMPLETED", JSON.stringify(result));
    const allocation = f.open().inspect().allocations[0], checkpoint = f.open().readCheckpoint(1);
    assert.equal(allocation.phase, "closed");
    assert.equal(allocation.limits.max_responses, null);
    assert.equal(allocation.consumption.responses_observed, 123);
    assert.deepEqual(allocation.consumption.response_sha256, checkpoint.response_sha256);
  });
  await check("owned Native response ceiling: an existing capped authorization cannot be widened", async () => {
    const f = journalFixture({ wait: true }), authorization = f.authorize();
    const result = await f.actor.run({ execute: true, authorization });
    assert.equal(result.journal_phase, "closed", JSON.stringify(result));
    const journal = f.actor.inspect();
    await assert.rejects(f.actor.run({ execute: true, authorization: { ...authorization, max_responses: null } }),
      { code: "NATIVE_ALLOCATION_LIMIT_INCREASE_UNAUTHORIZED" });
    assert.equal(f.launches, 1);
    assert.deepEqual(f.open().inspect(), journal);
  });
  await check("owned reservation cannot spend the closure reserve and still launch a worker", async () => {
    const f = fixture(), worker = fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url));
    f.configuration.controller = { node_sha256: sha(fs.readFileSync(process.execPath)), worker_sha256: sha(fs.readFileSync(worker)),
      helper_path: "fixture", helper_sha256: "a".repeat(64), helper_source_sha256: "b".repeat(64) };
    const originalDate = Date.now, descriptor = Object.getOwnPropertyDescriptor(performance, "now"), originalMono = performance.now.bind(performance);
    let offset = 0, launched = false, reserved = false;
    try {
      Date.now = () => originalDate() + offset;
      Object.defineProperty(performance, "now", { configurable: true, value: () => originalMono() + offset });
      await assert.rejects(runOwnedAgenticProcess({ configuration: f.configuration, authorization: f.authorize(), execute: true }, {
        controllerFactory: () => ({ async checkAvailability() { return { available: true }; }, async run() { launched = true; throw Error("must not launch"); } }),
        allocationObserver: { beforeLaunch() { reserved = true; offset = 45000; return { generation: 1 }; }, afterClosure() { throw Error("no closure exists"); } },
      }), /CLOSURE_RESERVE/);
      assert.equal(reserved, true); assert.equal(launched, false);
    } finally { Date.now = originalDate; if (descriptor) Object.defineProperty(performance, "now", descriptor); else delete performance.now; }
  });
  await check("owned entry transmits the original deadline and requires process-tree termination proof", async () => {
    for (const confirmed of [true, false]) {
      const f = fixture(), worker = fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url));
      f.configuration.controller = { node_sha256: sha(fs.readFileSync(process.execPath)), worker_sha256: sha(fs.readFileSync(worker)), helper_path: "fixture", helper_sha256: "a".repeat(64), helper_source_sha256: "b".repeat(64) };
      const auth = f.authorize(); auth.authorized_at_ms -= 12000; let sent;
      const result = await runOwnedAgenticProcess({ configuration: f.configuration, authorization: auth, execute: true }, { controllerFactory: () => ({
        async checkAvailability() { return { available: true }; },
        async run(request, { onEvent }) { sent = JSON.parse(request.stdin); assert.ok(request.maxDurationMs <= auth.global_deadline_ms - Date.now());
          await onEvent({ type: "stdout", bytes: Buffer.from(JSON.stringify({ contract_version: "agentic-process-execution-result.v1", status: "COMPLETED", first_failure: null, storage_budget_debit_bytes: 0, global_deadline_ms: sent.authorization.global_deadline_ms })) });
          return { outcome: "completed", termination_state: confirmed ? "confirmed" : "unknown", termination_proof: confirmed ? { active_processes: 0 } : null }; },
      }) });
      assert.equal(sent.authorization.global_deadline_ms, auth.global_deadline_ms);
      assert.equal(result.first_failure, confirmed ? null : "PROCESS_EXECUTION_TREE_CLOSE_UNCONFIRMED");
      assert.ok(result.elapsed_global_ms >= 12000);
    }
  });
  await check("owned footer preserves stdout-only worker results, unknown bytes and closure write failures", async () => {
    for (const mode of ["STDOUT_ONLY_STORAGE_LIMIT", "STDOUT_ONLY_STORAGE_UNVERIFIABLE", "STDOUT_ONLY_WRITE_FAILED", "outer-write-failure", "outer-first-failure", "unknown-bytes", "outer-stat-failure"]) {
      const f = fixture(), worker = fileURLToPath(new URL("../../src/adapters/agents/agentic-process-worker.mjs", import.meta.url));
      f.configuration.controller = { node_sha256: sha(fs.readFileSync(process.execPath)), worker_sha256: sha(fs.readFileSync(worker)), helper_path: "fixture", helper_sha256: "a".repeat(64), helper_source_sha256: "b".repeat(64) };
      const auth = f.authorize(), originalWrite = fs.writeFileSync, originalExists = fs.existsSync;
      let closureWrites = 0;
      fs.writeFileSync = function(file, ...args) {
        if (file === path.join(f.dirs.control, "case-CLOSURE.json")) { closureWrites++; throw Object.assign(Error("fixture full disk"), { code: "ENOSPC" }); }
        return originalWrite.call(this, file, ...args);
      };
      fs.existsSync = function(file) {
        if (mode === "outer-stat-failure" && file === path.join(f.dirs.control, "case/RESULT.json")) throw Object.assign(Error("fixture unreadable"), { code: "EACCES" });
        return originalExists.call(this, file);
      };
      try {
        const prior = mode === "outer-first-failure" ? null : "PROCESS_EXECUTION_CANCELLED";
        const payload = { contract_version: "agentic-process-execution-result.v1", status: prior ? "FAILED" : "COMPLETED", first_failure: prior,
          global_deadline_ms: auth.global_deadline_ms, storage_budget_debit_bytes: mode === "unknown-bytes" || mode === "STDOUT_ONLY_STORAGE_UNVERIFIABLE" ? null : 100,
          responses_observed: 1, consumption: { observed_tokens: 42 }, ...(mode.startsWith("STDOUT_ONLY") ? { seal: mode } : {}) };
        const result = await runOwnedAgenticProcess({ configuration: f.configuration, authorization: auth, execute: true }, { controllerFactory: () => ({
          async checkAvailability() { return { available: true }; },
          async run(request, { onEvent }) { await onEvent({ type: "stdout", bytes: Buffer.from(JSON.stringify(payload)) });
            return { outcome: "completed", termination_state: "confirmed", termination_proof: { active_processes: 0 } }; },
        }) });
        assert.equal(result.first_failure, prior ?? "PROCESS_EXECUTION_SEAL_WRITE_FAILED"); assert.equal(result.status, "FAILED");
        assert.deepEqual(result.worker_result, payload); assert.equal(result.process_tree.termination_proof.active_processes, 0);
        assert.equal(result.seal, mode.startsWith("STDOUT_ONLY") ? mode : ["unknown-bytes", "outer-stat-failure"].includes(mode) ? "STDOUT_ONLY_STORAGE_UNVERIFIABLE" : "STDOUT_ONLY_WRITE_FAILED");
        assert.equal(closureWrites, mode.startsWith("outer-") && mode !== "outer-stat-failure" ? 1 : 0);
        assert.ok(Buffer.byteLength(JSON.stringify(result)) < 65536);
      } finally { fs.writeFileSync = originalWrite; fs.existsSync = originalExists; }
    }
  });
  await check("real RPC parser correlates numeric reply IDs, rejects foreign IDs and stops on malformed notification", async () => {
    for (const mode of ["valid", "foreign", "notification"]) {
      const child = new EventEmitter(); child.stdin = new PassThrough(); child.stdout = new PassThrough(); child.stderr = new PassThrough();
      child.kill = () => { queueMicrotask(() => child.emit("close", 0)); return true; };
      const rpc = createAgenticCodexRpc({ executable: process.execPath, sha256: sha(fs.readFileSync(process.execPath)), args: [], cwd: root,
        env: {}, deadline: Date.now() + 10000, spawnProcess: () => child, onNotification() { throw Object.assign(Error("bad turn"), { code: "PROCESS_SESSION_FOREIGN_TURN" }); } });
      child.stdin.on("data", data => { const request = JSON.parse(data);
        child.stdout.write(JSON.stringify(mode === "notification" ? { method: "item/completed", params: {} } : { id: mode === "foreign" ? "call-id" : request.id, result: { ok: true } }) + "\n"); });
      if (mode === "valid") assert.deepEqual(await rpc.request("initialize", {}), { ok: true });
      else await assert.rejects(() => rpc.request("initialize", {}), mode === "foreign" ? /FOREIGN_REPLY/ : /FOREIGN_TURN/);
      assert.equal((await rpc.close()).closed, true);
    }
  });
  await check("historical diagnostic: public mixed port preserves authenticated old bindings and current effect fences", verifyStandardHistoricalDiagnosticFixtures);

  await check("historical diagnostic: mixed reconciliation observes unresolved Native without effect admission", async () => {
    const f = mixedFixture("files"), host = f.open(), key = f.key;
    const [{ createNativeAllocationJournalStore }, { createProcessOperationJournalStore },
      { nativeJournalId }, { createOperationJournalSigner }, { assertProcessReconciliationInventory }] = await Promise.all([
      import("../../src/adapters/runtime/native-allocation-journal-store.mjs"),
      import("../../src/adapters/runtime/process-operation-journal-store.mjs"),
      import("../../src/core/workflow/native-allocation-journal.mjs"),
      import("../../src/core/workflow/process-operation-journal.mjs"),
      import("../../src/core/workflow/process-reconciliation-inventory.mjs"),
    ]);
    const initial = host.initialize({});
    host.initialize({ write: true, expectedResultSha256: initial.record.instance_sha256 });
    const preview = await host.prepareOperation({ expectedSha256: initial.record.instance_sha256, occurrenceId: initial.cursor.ready[0] });
    const staged = await host.stageOperation(preview, { write: true, expectedPreviewSha256: shadowHash(preview) });
    const instance = host.inspect().record, options = { targetRoot: f.configuration.target_root, stateMode: "dual" };
    const signer = createOperationJournalSigner(() => key), operations = createProcessOperationJournalStore(options);
    const original = operations.read(staged.operation_id);
    const dispatching = signer.seal({ ...original.record, phase: "dispatching", revision: original.record.revision + 1,
      owner: { generation: "11111111-1111-1111-1111-111111111111", pid: process.pid } });
    operations.compareAndSwap(dispatching, original.content_sha256);
    const journalId = nativeJournalId(instance), configSha = shadowHash(f.configuration);
    const limits = { configuration_sha256: configSha, authorized_at_ms: 1, global_deadline_ms: 100,
      workflow_deadline_ms: 100, max_turn_ms: 10, max_responses: 1, max_bytes: 1048576 };
    const allocation = { generation: 1, owner_id: "fixture_retained", configuration_sha256: configSha,
      authorization_sha256: "a".repeat(64), initial_instance_sha256: instance.instance_sha256, limits, phase: "reserved",
      owned_result_sha256: null, tree_proof_sha256: null, tree_closed: false, owned_status: null, first_failure: null,
      checkpoint: null, consumption: null, closure_ref: null };
    const native = createNativeAllocationJournalStore(options);
    const reserved = signer.seal({ contract_version: "native-allocation-journal.v1", journal_id: journalId, instance_id: instance.instance_id,
      scope_id: instance.scope_id, model_sha256: instance.model_sha256, revision: 1, allocations: [allocation] });
    native.compareAndSwap(reserved, null);
    const expected = { expectedSha256: instance.instance_sha256 };
    const witness = () => diagnosticFixtureWitness(f.configuration);
    const verifyInventory = phase => {
      const before = witness(), retained = native.read(journalId).record;
      const inventory = assertProcessReconciliationInventory(signer.verify(host.prepareReconciliationInventory(expected)));
      assert.equal(inventory.instance_sha256, instance.instance_sha256);
      assert.equal(inventory.accounting.native_known, false);
      assert.equal(inventory.accounting.unresolved_native_allocations, 1);
      assert.equal(inventory.accounting.unknown_operations, 1);
      assert.equal(inventory.resources.find(row => row.kind === "native_allocation").details.phase, phase);
      assert.equal(inventory.written, false);
      assert.equal(inventory.permits_effects, false);
      assert.equal(inventory.complete_resource_closure, false);
      assert.equal(host.prepareProcessOwnerObservation({ ...expected, operationId: staged.operation_id }).observation.owner_status, "unresolved");
      assert.throws(() => host.inspect(), { code: "STANDARD_PROCESS_NATIVE_ALLOCATION_ACTIVE" });
      assert.throws(() => host.prepareOperationDisposition(staged.operation_id, expected), { code: "STANDARD_PROCESS_NATIVE_ALLOCATION_ACTIVE" });
      assert.deepEqual(native.read(journalId).record, retained);
      assert.deepEqual(witness(), before);
      assert.equal(f.t.sessions.length, 0);
      return inventory;
    };
    assert.equal(verifyInventory("reserved").accounting.storage_debit_bytes_minimum, 0);

    const state = { contract_version: "native-host-state.v1", authority_id: "fixture_retained", instance,
      parent_closed: true, resources: [], results: [], native_usage: null };
    const evidence = { state, responses_observed: 0, response_sha256: [], authorized_budget_sha256: allocation.authorization_sha256,
      authorized_limits: limits, resume_authority: "NOT_ESTABLISHED_SUPERVISOR_AND_AUTHENTICATED_JOURNAL_REQUIRED" };
    const checkpoint = put(f.configuration.control_root, instance.instance_id + "/00001-native-host-state.json", JSON.stringify(evidence));
    const closure = { status: "FAILED", first_failure: "FIXTURE_NATIVE_FAILURE", process_tree: { termination_state: "confirmed", termination_proof: { active_processes: 0 } } };
    const closureFile = put(f.configuration.control_root, instance.instance_id + "-CLOSURE.json", JSON.stringify(closure));
    const failed = signer.seal({ ...reserved, revision: 2, allocations: [{ ...allocation, phase: "failed",
      owned_result_sha256: shadowHash(closure), tree_proof_sha256: shadowHash(closure.process_tree), tree_closed: true,
      owned_status: "FAILED", first_failure: closure.first_failure,
      checkpoint: { path: checkpoint, sha256: sha(fs.readFileSync(checkpoint)), state_sha256: shadowHash(state), instance_sha256: instance.instance_sha256 },
      closure_ref: { path: closureFile, sha256: sha(fs.readFileSync(closureFile)) },
      consumption: { responses_observed: 0, response_sha256: [], storage_debit_bytes: 7, native_usage_sha256: null } }] });
    native.compareAndSwap(failed, native.read(journalId).content_sha256);
    assert.equal(verifyInventory("failed").accounting.storage_debit_bytes_minimum, 7);
    fs.appendFileSync(checkpoint, "\n");
    assert.throws(() => host.prepareReconciliationInventory(expected), { code: "NATIVE_ALLOCATION_EVIDENCE_CHANGED" });
  });

  completed = true;
  console.log(JSON.stringify({ ok: true, checks, proof_class: "offline-production-composition-with-fake-native-wire", model_calls: 0, native_client: "NOT_RUN", native_process_tree: "NOT_RUN" }));
} finally {
  // Unexpected failures may follow partial effects. Preserve their original
  // realm by default; teardown is reserved for fully completed fixture checks.
  if (retainAlways || !completed) {
    const report = path.join(root, "retained-fixture.json");
    fs.writeFileSync(report, JSON.stringify({ proof_class: "offline-diagnostic-only", completed, pid: process.pid,
      observed_at_utc: new Date().toISOString(), root, business_roots: businessRoots }, null, 2));
    console.error("Fixture retained for diagnosis/restart: " + report);
  } else {
    const physicalRoot = fs.realpathSync(root);
    if (path.dirname(physicalRoot) !== fs.realpathSync(os.tmpdir()) || !path.basename(physicalRoot).startsWith("aidn-agentic-execution-")) throw Error("FIXTURE_CLEANUP_SCOPE_INVALID");
    fs.rmSync(physicalRoot, { recursive: true, force: true });
  for (const businessRoot of businessRoots) {
    const physical = fs.realpathSync(businessRoot);
    if (path.dirname(physical) !== fs.realpathSync(os.tmpdir()) || !path.basename(physical).startsWith("aidn-standard-fresh-")) throw Error("FIXTURE_CLEANUP_SCOPE_INVALID");
    fs.rmSync(physical, { recursive: true, force: true });
  }
  }
}
