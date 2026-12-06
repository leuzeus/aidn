import externalMergeInputV3 from '../contracts/workflow-definition/standard-pr-external-merge-disposition-input.v3.schema.json' with { type: 'json' };
import { retainedVerificationAdmit, assertRetainedVerificationInput, assertRetainedVerificationOutput } from "./standard-retained-verification.mjs";
import spikeReviewInput from "../contracts/workflow-definition/standard-spike-review-input.v1.schema.json" with { type: "json" };
import spikeExperimentInput from "../contracts/workflow-definition/standard-spike-experiment-input.v1.schema.json" with { type: "json" };
import spikeExperimentOutput from "../contracts/workflow-definition/standard-spike-experiment-admission-output.v1.schema.json" with { type: "json" };
import spikeExperimentOutputV2 from "../contracts/workflow-definition/standard-spike-experiment-admission-output.v2.schema.json" with { type: "json" };
import spikeExperimentOutputV3 from "../contracts/workflow-definition/standard-spike-experiment-admission-output.v3.schema.json" with { type: "json" };
import planSelectionOutput from "../contracts/workflow-definition/standard-cycle-plan-selection-output.v1.schema.json" with { type: "json" };
import { cycleExecutionSourceSelectOperation, assertCyclePlanSourceSelection, assertCycleExecutionSourceSelection } from "./standard-cycle-source-selection.mjs";
import planAdoptionOutput from "../contracts/workflow-definition/standard-cycle-plan-adoption-output.v1.schema.json" with { type: "json" };
import { assertStandardCyclePlan } from "./standard-cycle-planning.mjs";
import { assertStandardCyclePreworkSelection, assertStandardCyclePreworkEvaluation, assertStandardCyclePreworkWitness } from "./standard-cycle-prework.mjs";
import spikeInitializeInput from "../contracts/workflow-definition/standard-spike-initialize-input.v1.schema.json" with { type: "json" };
import spikeFinalizeInput from "../contracts/workflow-definition/standard-spike-finalize-input.v1.schema.json" with { type: "json" };
import spikeOutput from "../contracts/workflow-definition/standard-spike-output.v1.schema.json" with { type: "json" };
import { assertSpikeDecisionOutput } from "./standard-spike-decision.mjs";
import { handoffPreparationOperations, assertHandoffPreparationInput, assertHandoffPreparationOutput, assertHandoffGitOutput } from "./standard-handoff-preparation.mjs";
import { assertHandoffResourceOperationInput, assertHandoffResourceOperationOutput } from "./standard-handoff-resource-operation.mjs";
import modeWorkPreflight from "../contracts/workflow-definition/standard-mode-work-preflight-input.v1.schema.json" with { type: "json" };
import modeWorkEvaluate from "../contracts/workflow-definition/standard-mode-work-evaluate-input.v1.schema.json" with { type: "json" };
import modeWorkOutput from "../contracts/workflow-definition/standard-mode-work-output.v1.schema.json" with { type: "json" };
import modeWorkDecisionInput from "../contracts/workflow-definition/standard-mode-work-decision-input.v1.schema.json" with { type: "json" };
import { assertModeWorkObservationOutput, assertModeWorkDecisionOutput } from "./standard-mode-work-continuation.mjs";
import prCorrectionReviewInputV2 from "../contracts/workflow-definition/standard-pr-correction-review-input.v2.schema.json" with { type: "json" };
import prCorrectionReviewInputV3 from "../contracts/workflow-definition/standard-pr-correction-review-input.v3.schema.json" with { type: "json" };
import prCorrectionCycleInput from '../contracts/workflow-definition/standard-pr-correction-cycle-input.v1.schema.json' with { type: 'json' };
import prCorrectionCycleOutput from '../contracts/workflow-definition/standard-pr-correction-cycle-output.v1.schema.json' with { type: 'json' };
import prCorrectionReviewInput from "../contracts/workflow-definition/standard-pr-correction-review-input.v1.schema.json" with { type: "json" };
import { assertPrCorrectionDecisionOutput } from "./standard-pr-correction-decision.mjs";
import prCorrectionCheckpointInput from "../contracts/workflow-definition/standard-pr-correction-checkpoint-input.v1.schema.json" with { type: "json" };
import prCorrectionCheckpointPlan from "../contracts/workflow-definition/standard-pr-correction-checkpoint-plan.v1.schema.json" with { type: "json" };
import prCorrectionCheckpointOutput from "../contracts/workflow-definition/standard-pr-correction-checkpoint-output.v1.schema.json" with { type: "json" };
import prTriageSelectInput from "../contracts/workflow-definition/standard-pr-triage-select-input.v1.schema.json" with { type: "json" };
import prCorrectionInput from "../contracts/workflow-definition/standard-pr-correction-reopen-input.v1.schema.json" with { type: "json" };
import prCorrectionPlan from "../contracts/workflow-definition/standard-pr-correction-reopen-plan.v1.schema.json" with { type: "json" };
import prCorrectionOutput from "../contracts/workflow-definition/standard-pr-correction-reopen-output.v1.schema.json" with { type: "json" };
import prTriageEvaluateInput from "../contracts/workflow-definition/standard-pr-triage-evaluate-input.v1.schema.json" with { type: "json" };
import prTriageSelectOutput from "../contracts/workflow-definition/standard-pr-triage-select-output.v1.schema.json" with { type: "json" };
import prTriageOutput from "../contracts/workflow-definition/standard-pr-triage-output.v1.schema.json" with { type: "json" };
import prReplySelectInput from "../contracts/workflow-definition/standard-pr-review-reply-select-input.v1.schema.json" with { type: "json" };
import prReplySelectOutput from "../contracts/workflow-definition/standard-pr-review-reply-select-output.v1.schema.json" with { type: "json" };
import prReplyPublishInput from "../contracts/workflow-definition/standard-pr-review-reply-publish-input.v1.schema.json" with { type: "json" };
import prReplyPublishOutput from "../contracts/workflow-definition/standard-pr-review-reply-publish-output.v1.schema.json" with { type: "json" };
import prResolutionSelectInput from "../contracts/workflow-definition/standard-pr-review-resolution-select-input.v1.schema.json" with { type: "json" };
import prResolutionSelectOutput from "../contracts/workflow-definition/standard-pr-review-resolution-select-output.v1.schema.json" with { type: "json" };
import prThreadResolveInput from "../contracts/workflow-definition/standard-pr-review-thread-resolve-input.v1.schema.json" with { type: "json" };
import prThreadResolveOutput from "../contracts/workflow-definition/standard-pr-review-thread-resolve-output.v1.schema.json" with { type: "json" };
import prReviewEffectsInput from "../contracts/workflow-definition/standard-session-pr-review-effects-input.v1.schema.json" with { type: "json" };
import prResolutionSelectOutputV2 from "../contracts/workflow-definition/standard-pr-review-resolution-select-output.v2.schema.json" with { type: "json" };
import prResolutionExceptionInput from "../contracts/workflow-definition/standard-pr-review-resolution-exception-input.v1.schema.json" with { type: "json" };
import { assertResolutionExceptionOutput, resolutionExceptionOperation } from "./standard-pr-resolution-exception.mjs";
import checksAcceptInput from "../contracts/workflow-definition/standard-pr-checks-accept-input.v1.schema.json" with { type: "json" };
import mergeConsentInput from "../contracts/workflow-definition/standard-pr-merge-consent-input.v1.schema.json" with { type: "json" };
import { assertExternalMergeDisposition, assertExternalMergeObservation, externalMergeDisposition, externalMergeObservationVersion } from "./standard-pr-external-merge.mjs";
import mergeBasisOutput from "../contracts/workflow-definition/standard-pr-merge-basis-output.v1.schema.json" with { type: "json" };
import mergeBasisOutputV2 from "../contracts/workflow-definition/standard-pr-merge-basis-output.v2.schema.json" with { type: "json" };
import externalMergeInputV2 from "../contracts/workflow-definition/standard-pr-external-merge-disposition-input.v2.schema.json" with { type: "json" };
import { assertRetainedMergeCaptureSelection } from './standard-retained-merge-capture.mjs';
import reviewEventRouteOutput from "../contracts/workflow-definition/standard-pr-review-event-route-output.v1.schema.json" with { type: "json" };
import externalMergeInput from "../contracts/workflow-definition/standard-pr-external-merge-disposition-input.v1.schema.json" with { type: "json" };
import checksAcceptInputV2 from "../contracts/workflow-definition/standard-pr-checks-accept-input.v2.schema.json" with { type: "json" };
import prMergeInputV2 from "../contracts/workflow-definition/standard-session-pr-merge-observe-input.v2.schema.json" with { type: "json" };
import premergeOpen from "../contracts/workflow-definition/standard-pr-premerge-observe-output.v2.schema.json" with { type: "json" };
import premergeOutput from "../contracts/workflow-definition/standard-pr-premerge-observe-output.v1.schema.json" with { type: "json" };
import { assertMergeConsentOutput, assertRequiredChecksOutput, checksOperation, mergeConsentOperation, mergeConsentOutputVersion } from "./standard-pr-merge-consent.mjs";
import postMergeDecisionInput from "../contracts/workflow-definition/standard-pr-post-merge-decision-input.v1.schema.json" with { type: "json" };
import { assertPostMergeDecisionOutput, assertPostMergeRecoveryOutput, postMergeDecisionOperation, postMergeRecoveryOutputVersion } from "./standard-pr-post-merge-decision.mjs";
import { assertPostMergeMeasureOutput, postMergeMeasureOperation, assertPostMergeAlignmentInput, assertPostMergeAlignmentOutput, assertPostMergeFetchInput, assertPostMergeFetchOutput, postMergeAlignmentOperation, postMergeFetchOperation } from "./standard-pr-post-merge-fetch.mjs";
import { assertPostMergeFastForwardInput, assertPostMergeFastForwardOutput, postMergeFastForwardOperation } from "./standard-pr-post-merge-fast-forward.mjs";
import { assertPostMergeCheckoutOutput, postMergeCheckoutOperation } from "./standard-pr-post-merge-checkout.mjs";
import { assertPostMergeCompleteInput, assertPostMergeCompleteOutput, postMergeCompleteOperation } from "./standard-pr-post-merge-complete.mjs";
import { assertPrIncidentTrackingInput, assertPrIncidentTrackingOutput, prIncidentTrackingOperations } from "./standard-pr-incident-tracking.mjs";
import { assertPrIncidentCloseInput, assertPrIncidentCloseOutput, prIncidentCloseOperation } from "./standard-pr-incident-close.mjs";
import { assertHandoffPublicationInput } from "./standard-handoff-publication.mjs";
import { assertHandoffOperationOutput, handoffPublicationOperation } from "./standard-handoff-operation.mjs";
import { assertMergeExecuteInput, assertMergeExecuteOutput, assertPostMergeWaitOutput, mergeExecuteOperation, postMergeWaitOperation } from "./standard-pr-merge-execute.mjs";
import prReviewEffectsOutputV2 from "../contracts/workflow-definition/standard-session-pr-review-effects-output.v2.schema.json" with { type: "json" };
import prReviewEffectsOutput from "../contracts/workflow-definition/standard-session-pr-review-effects-output.v1.schema.json" with { type: "json" };
import prMergeProvider from "../contracts/workflow-definition/github-pr-merge-observation.v1.schema.json" with { type: "json" };
import prMergeInput from "../contracts/workflow-definition/standard-session-pr-merge-observe-input.v1.schema.json" with { type: "json" };
import prMergeOutput from "../contracts/workflow-definition/standard-session-pr-merge-observe-output.v1.schema.json" with { type: "json" };
import prReceiveInput from "../contracts/workflow-definition/standard-session-pr-review-receive-input.v1.schema.json" with { type: "json" };
import prReceiveOutput from "../contracts/workflow-definition/standard-session-pr-review-receive-output.v1.schema.json" with { type: "json" };
import prReviewContentOutput from "../contracts/workflow-definition/standard-session-pr-review-content-output.v1.schema.json" with { type: "json" };
import prReviewInput from "../contracts/workflow-definition/standard-session-pr-review-observe-input.v1.schema.json" with { type: "json" };
import prReviewOutput from "../contracts/workflow-definition/standard-session-pr-review-observe-output.v1.schema.json" with { type: "json" };
import prCheckpointInput from "../contracts/workflow-definition/standard-session-pr-checkpoint-input.v1.schema.json" with { type: "json" };
import prCheckpointOutput from "../contracts/workflow-definition/standard-session-pr-checkpoint-output.v1.schema.json" with { type: "json" };
import prRedeliveryInput from "../contracts/workflow-definition/standard-session-pr-redelivery-push-input.v1.schema.json" with { type: "json" };
import prRedeliveryOutput from "../contracts/workflow-definition/standard-session-pr-redelivery-push-output.v1.schema.json" with { type: "json" };
import prUpdateInput from "../contracts/workflow-definition/standard-session-pr-update-push-input.v1.schema.json" with { type: "json" };
import prUpdateOutput from "../contracts/workflow-definition/standard-session-pr-update-push-output.v1.schema.json" with { type: "json" };
import prRecordInput from "../contracts/workflow-definition/standard-session-pr-record-input.v1.schema.json" with { type: "json" };
import prRecordOutput from "../contracts/workflow-definition/standard-session-pr-record-output.v1.schema.json" with { type: "json" };
import prOpenInput from "../contracts/workflow-definition/standard-session-pr-open-input.v1.schema.json" with { type: "json" };
import prOpenOutput from "../contracts/workflow-definition/standard-session-pr-open-output.v1.schema.json" with { type: "json" };
import pushInput from "../contracts/workflow-definition/standard-session-push-input.v1.schema.json" with { type: "json" };
import pushOutput from "../contracts/workflow-definition/standard-session-push-output.v1.schema.json" with { type: "json" };
import prAdmissionInput from "../contracts/workflow-definition/standard-session-pr-admission-input.v1.schema.json" with { type: "json" };
import prAdmissionOutput from "../contracts/workflow-definition/standard-session-pr-admission-output.v1.schema.json" with { type: "json" };
import deliveryInput from "../contracts/workflow-definition/standard-session-delivery-checkpoint-input.v2.schema.json" with { type: "json" };
import deliveryOutput from "../contracts/workflow-definition/standard-session-delivery-checkpoint-output.v1.schema.json" with { type: "json" };
import precloseInput from "../contracts/workflow-definition/standard-session-preclose-checkpoint-input.v1.schema.json" with { type: "json" };
import precloseOutput from "../contracts/workflow-definition/standard-session-preclose-checkpoint-output.v1.schema.json" with { type: "json" };
import sessionCloseHookInput from "../contracts/workflow-definition/standard-session-close-hook-input.v2.schema.json" with { type: "json" };
import sessionCloseHookOutputV2 from "../contracts/workflow-definition/standard-session-close-hook-output.v2.schema.json" with { type: "json" };
import sessionCloseHookOutput from "../contracts/workflow-definition/standard-session-close-hook-output.v1.schema.json" with { type: "json" };
import sessionCloseCheckpointInput from "../contracts/workflow-definition/standard-session-close-checkpoint-input.v1.schema.json" with { type: "json" };
import sessionCloseCheckpointOutput from "../contracts/workflow-definition/standard-session-close-checkpoint-output.v1.schema.json" with { type: "json" };
import sessionClosureInput from "../contracts/workflow-definition/standard-session-closure-review-input.v1.schema.json" with { type: "json" };
import sessionCloseInput from "../contracts/workflow-definition/standard-session-close-input.v1.schema.json" with { type: "json" };
import sessionCloseOutput from "../contracts/workflow-definition/standard-session-close-output.v1.schema.json" with { type: "json" };
import { assertSessionClosureDecisionOutput } from "./standard-session-closure-decision.mjs";
import sessionCloseAdmissionOutput from "../contracts/workflow-definition/standard-session-close-admission-output.v1.schema.json" with { type: "json" };
import promotionCheckpointInput from "../contracts/workflow-definition/standard-baseline-promotion-checkpoint-input.v1.schema.json" with { type: "json" };
import promotionCheckpointOutput from "../contracts/workflow-definition/standard-baseline-promotion-checkpoint-output.v1.schema.json" with { type: "json" };
import terminalCheckpointInput from "../contracts/workflow-definition/standard-cycle-terminal-checkpoint-input.v1.schema.json" with { type: "json" };
import terminalCheckpointOutput from "../contracts/workflow-definition/standard-cycle-terminal-checkpoint-output.v1.schema.json" with { type: "json" };
import gitCheckpointInput from "../contracts/workflow-definition/standard-session-git-checkpoint-input.v1.schema.json" with { type: "json" };
import gitCheckpointOutput from "../contracts/workflow-definition/standard-session-git-checkpoint-output.v1.schema.json" with { type: "json" };
import promotionHookInput from "../contracts/workflow-definition/standard-baseline-promotion-hook-input.v1.schema.json" with { type: "json" };
import promotionHookOutput from "../contracts/workflow-definition/standard-baseline-promotion-hook-output.v1.schema.json" with { type: "json" };
import promotionReviewInput from "../contracts/workflow-definition/standard-baseline-promotion-review-input.v1.schema.json" with { type: "json" };
import promotionDecisionOutput from "../contracts/workflow-definition/standard-baseline-promotion-decision-output.v1.schema.json" with { type: "json" };
import promotionInput from "../contracts/workflow-definition/standard-baseline-promotion-input.v1.schema.json" with { type: "json" };
import promotionOutput from "../contracts/workflow-definition/standard-baseline-promotion-output.v1.schema.json" with { type: "json" };
import closeHookInput from "../contracts/workflow-definition/standard-cycle-close-hook-input.v1.schema.json" with { type: "json" };
import closeHookOutput from "../contracts/workflow-definition/standard-cycle-close-hook-output.v1.schema.json" with { type: "json" };
import closeHookOutputV2 from "../contracts/workflow-definition/standard-cycle-close-hook-output.v2.schema.json" with { type: "json" };
import closeSelectionOutput from "../contracts/workflow-definition/standard-cycle-close-selection-output.v1.schema.json" with { type: "json" };
import closeSelectionOutputV2 from '../contracts/workflow-definition/standard-cycle-close-selection-output.v2.schema.json' with { type: 'json' };
import spikeSelectionOutput from "../contracts/workflow-definition/standard-spike-selection-output.v1.schema.json" with { type: "json" };
import closeInput from "../contracts/workflow-definition/standard-cycle-close-input.v2.schema.json" with { type: "json" };
import closeOutput from "../contracts/workflow-definition/standard-cycle-close-output.v1.schema.json" with { type: "json" };
import closureInput from "../contracts/workflow-definition/standard-cycle-closure-review-input.v1.schema.json" with { type: "json" };
import closureOutput from "../contracts/workflow-definition/standard-cycle-closure-decision-output.v1.schema.json" with { type: "json" };
import auditSelectInput from "../contracts/workflow-definition/standard-cycle-audit-select-input.v1.schema.json" with { type: "json" };
import auditEvaluateInput from "../contracts/workflow-definition/standard-cycle-audit-evaluate-input.v2.schema.json" with { type: "json" };
import auditSelectOutput from "../contracts/workflow-definition/standard-cycle-audit-selection-output.v1.schema.json" with { type: "json" };
import auditOutput from "../contracts/workflow-definition/standard-cycle-audit-output.v1.schema.json" with { type: "json" };
import empty from "../contracts/workflow-definition/standard-empty-input.v1.schema.json" with { type: "json" };
import initialize from "../contracts/workflow-definition/standard-session-initialize-input.v1.schema.json" with { type: "json" };
import output from "../contracts/workflow-definition/standard-operation-output.v1.schema.json" with { type: "json" };
import plan from "../contracts/workflow-definition/standard-session-initialize-plan.v1.schema.json" with { type: "json" };
import sessionPlanV2 from "../contracts/workflow-definition/standard-session-initialize-plan.v2.schema.json" with { type: "json" };
import outputV2 from "../contracts/workflow-definition/standard-operation-output.v2.schema.json" with { type: "json" };
import outputV3 from "../contracts/workflow-definition/standard-operation-output.v3.schema.json" with { type: "json" };
import sessionRef from "../contracts/workflow-definition/standard-session-reference-input.v1.schema.json" with { type: "json" };
import modeApply from "../contracts/workflow-definition/standard-mode-apply-input.v1.schema.json" with { type: "json" };
import cycleInput from "../contracts/workflow-definition/standard-cycle-initialize-input.v1.schema.json" with { type: "json" };
import cycleRef from "../contracts/workflow-definition/standard-cycle-reference-input.v1.schema.json" with { type: "json" };
import cycleCheckpointInput from "../contracts/workflow-definition/standard-cycle-checkpoint-input.v1.schema.json" with { type: "json" };
import cycleOutput from "../contracts/workflow-definition/standard-cycle-output.v1.schema.json" with { type: "json" };
import cycleCheckpointOutput from "../contracts/workflow-definition/standard-cycle-checkpoint-output.v1.schema.json" with { type: "json" };
import cyclePlanInput from "../contracts/workflow-definition/standard-cycle-plan-evaluate-input.v1.schema.json" with { type: "json" };
import cyclePlanRecordInput from "../contracts/workflow-definition/standard-cycle-plan-record-input.v1.schema.json" with { type: "json" };
import cyclePlanningOutput from "../contracts/workflow-definition/standard-cycle-planning-output.v1.schema.json" with { type: "json" };
import readinessInput from "../contracts/workflow-definition/standard-cycle-readiness-evaluate-input.v1.schema.json" with { type: "json" };
import implementationInput from "../contracts/workflow-definition/standard-cycle-implementation-enter-input.v1.schema.json" with { type: "json" };
import readinessOutput from "../contracts/workflow-definition/standard-cycle-readiness-output.v1.schema.json" with { type: "json" };
import workInput from "../contracts/workflow-definition/standard-cycle-work-evaluate-input.v1.schema.json" with { type: "json" };
import workOutput from "../contracts/workflow-definition/standard-cycle-work-output.v1.schema.json" with { type: "json" };
import validationInput from "../contracts/workflow-definition/standard-cycle-validation-input.v1.schema.json" with { type: "json" };
import validationOutput from "../contracts/workflow-definition/standard-cycle-validation-output.v1.schema.json" with { type: "json" };
import validationEvaluationInput from "../contracts/workflow-definition/standard-cycle-validation-evaluate-input.v2.schema.json" with { type: "json" };
import verificationInput from "../contracts/workflow-definition/standard-cycle-verification-enter-input.v1.schema.json" with { type: "json" };
import taskInput from "../contracts/workflow-definition/standard-cycle-task-select-input.v1.schema.json" with { type: "json" };
import taskAdvanceInput from "../contracts/workflow-definition/standard-cycle-task-advance-input.v1.schema.json" with { type: "json" };
import taskOutput from "../contracts/workflow-definition/standard-cycle-task-output.v1.schema.json" with { type: "json" };
import taskWorkOutput from "../contracts/workflow-definition/standard-cycle-task-work-output.v1.schema.json" with { type: "json" };
import verificationOutput from "../contracts/workflow-definition/standard-cycle-verification-output.v1.schema.json" with { type: "json" };
import driftInput from "../contracts/workflow-definition/standard-drift-evaluate-input.v1.schema.json" with { type: "json" };
import driftFollowup from "../contracts/workflow-definition/standard-drift-followup-input.v1.schema.json" with { type: "json" };
import driftRouteOutput from "../contracts/workflow-definition/standard-drift-route-output.v1.schema.json" with { type: "json" };
import driftOutput from "../contracts/workflow-definition/standard-drift-output.v1.schema.json" with { type: "json" };
import recoveryInput from "../contracts/workflow-definition/standard-drift-recovery-record-input.v1.schema.json" with { type: "json" };
import recoveryOutput from "../contracts/workflow-definition/standard-drift-recovery-output.v1.schema.json" with { type: "json" };
import changeRequestInput from "../contracts/workflow-definition/standard-drift-change-request-input.v1.schema.json" with { type: "json" };
import rollbackInput from "../contracts/workflow-definition/standard-drift-rollback-input.v1.schema.json" with { type: "json" };
import rollbackOutput from "../contracts/workflow-definition/standard-drift-rollback-output.v1.schema.json" with { type: "json" };
import changeRequestOutput from "../contracts/workflow-definition/standard-drift-change-request-output.v1.schema.json" with { type: "json" };
import driftCycleContext from "../contracts/workflow-definition/standard-drift-cycle-context-input.v1.schema.json" with { type: "json" };
import driftCycleCheckpoint from "../contracts/workflow-definition/standard-drift-cycle-checkpoint-input.v1.schema.json" with { type: "json" };
import recoveryCycleSelectionInput from "../contracts/workflow-definition/standard-drift-recovery-cycle-selection-input.v1.schema.json" with { type: "json" };
import { recoveryCycleSelection, assertRecoveryCycleSelectionOutput } from "./standard-drift-recovery-cycle-selection.mjs";
import cycleEntryChoiceInput from "../contracts/workflow-definition/standard-cycle-entry-choice-input.v1.schema.json" with { type: "json" };
import { cycleEntryChoiceOperation, assertCycleEntryChoiceOutput } from "./standard-cycle-entry-choice.mjs";
import cycleEntryChoiceRecordInput from "../contracts/workflow-definition/standard-cycle-entry-choice-record-input.v1.schema.json" with { type: "json" };
import { cycleEntryChoiceRecordOperation, assertStandardCycleEntryChoiceRecordOutput } from "./standard-cycle-entry-choice-record.mjs";
import cycleEntryChoiceCheckpointInput from "../contracts/workflow-definition/standard-cycle-entry-choice-checkpoint-input.v1.schema.json" with { type: "json" };
import { cycleEntryChoiceCheckpointOperation, assertCycleChoiceCheckpointOutput } from "./standard-cycle-entry-choice-checkpoint.mjs";
import { cycleEntryChoiceActivationOperation, assertCycleChoiceActivationInput, assertCycleChoiceActivationOutput } from "./standard-cycle-entry-choice-activation.mjs";
import { cycleEntrySelectedCheckpointOperation, assertSelectedContextCheckpointOutput } from "./standard-cycle-entry-selected-checkpoint.mjs";
import { assertCycleEntrySelectedInput } from "./standard-cycle-entry-selected-source.mjs";
import { cycleEntrySelectedFocusOperation, assertSelectedFocusInput, assertSelectedFocusOutput } from "./standard-cycle-entry-selected-focus.mjs";
import { cycleEntryFocusCheckpointOperation, assertFocusCheckpointInput, assertFocusCheckpointOutput } from "./standard-cycle-entry-focus-checkpoint.mjs";
import { canonicalCycleResumeAdmitOperation, canonicalCycleResumeObserveOperation, ownedCanonicalCycleResumeAdmitOperation, assertCanonicalResumeInput, assertCanonicalResumeObserveInput, assertCanonicalResumeOutput, assertCanonicalResumeObserveOutput } from "./standard-canonical-cycle-resume.mjs";
import { assertOwnedCanonicalResumeInput, assertOwnedCanonicalResumeOutput } from "./standard-owned-cycle-resume.mjs";
import { ownedCyclePlanningSelectOperation, assertOwnedCyclePlanningSelection } from "./standard-owned-cycle-planning.mjs";
import { workflowEntrySelectOperation, assertStandardEntrySelection } from "./standard-workflow-entry-selection.mjs";
import { retainedValidationAdmit, retainedTaskWork, workPhaseSelect, assertRetainedValidationInput, assertRetainedValidationOutput } from "./standard-retained-validation.mjs";
import driftCycleInput from "../contracts/workflow-definition/standard-drift-cycle-initialize-input.v1.schema.json" with { type: "json" };
import driftCycleOutput from "../contracts/workflow-definition/standard-drift-cycle-output.v1.schema.json" with { type: "json" };
import { validateJsonSchema } from "../contracts/json-schema-validator.mjs";
import { checkShadowJson, shadowHash } from "./shadow-json.mjs";

const fail = code => { throw Object.assign(new Error(code), { code }); };
import sessionEntryInput from "../contracts/workflow-definition/standard-session-entry-input.v1.schema.json" with { type: "json" };
import sessionEntryOutput from "../contracts/workflow-definition/standard-session-entry-output.v1.schema.json" with { type: "json" };
import cycleEntryInput from "../contracts/workflow-definition/standard-cycle-entry-input.v1.schema.json" with { type: "json" };
import cycleEntryOutput from "../contracts/workflow-definition/standard-cycle-entry-output.v1.schema.json" with { type: "json" };
import cycleEntryObservation from "../contracts/workflow-definition/standard-cycle-entry-observation-output.v1.schema.json" with { type: "json" };
export function normalizeStandardOperationInput(operation, value) {
  assertStandardOperationInput(operation, value);
  if (operation === "session_initialize") return { ...value, mode: value.mode ?? "UNKNOWN" };
  if (operation === "cycle_initialize") return { ...value, objective: value.objective.replace(/\s+/gu, " ").trim() };
  return structuredClone(value);
}
export function assertStandardOperationInput(operation, value) {
  if (operation === 'session_close_record' && value && Object.keys(value).length === 0) {
    if (checkShadowJson(value) || validateJsonSchema(value, empty, '$', { contractKind: 'workflow-definition' }).length) fail('STANDARD_OPERATION_INPUT_INVALID');
    return value;
  }
  if (operation === retainedVerificationAdmit) return assertRetainedVerificationInput(value);
  if ([retainedValidationAdmit, retainedTaskWork, workPhaseSelect].includes(operation)) return assertRetainedValidationInput(operation, value);
  if (operation === workflowEntrySelectOperation) {
    if (checkShadowJson(value) || validateJsonSchema(value, empty, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === "cycle_prework_evaluate") return assertStandardOperationInput("cycle_plan_evaluate", value);
  if (operation === cycleExecutionSourceSelectOperation) return assertStandardOperationInput("cycle_readiness_evaluate", value);
  if (operation === cycleEntryChoiceActivationOperation) return assertCycleChoiceActivationInput(value);
  if (operation === cycleEntrySelectedCheckpointOperation) return assertCycleEntrySelectedInput(value);
  if (operation === cycleEntrySelectedFocusOperation) return assertSelectedFocusInput(value);
  if (operation === cycleEntryFocusCheckpointOperation) return assertFocusCheckpointInput(value);
  if (operation === canonicalCycleResumeAdmitOperation) return assertCanonicalResumeInput(value);
  if (operation === ownedCanonicalCycleResumeAdmitOperation) return assertOwnedCanonicalResumeInput(value);
  if (operation === ownedCyclePlanningSelectOperation) return assertOwnedCanonicalResumeInput(value);
  if (operation === canonicalCycleResumeObserveOperation) return assertCanonicalResumeObserveInput(value);
  if (operation === cycleEntryChoiceCheckpointOperation) {
    if (checkShadowJson(value) || validateJsonSchema(value, cycleEntryChoiceCheckpointInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === cycleEntryChoiceRecordOperation) {
    if (checkShadowJson(value) || validateJsonSchema(value, cycleEntryChoiceRecordInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === cycleEntryChoiceOperation) {
    if (checkShadowJson(value) || validateJsonSchema(value, cycleEntryChoiceInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["cycle_entry_admit", "cycle_entry_observe"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, cycleEntryInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === "session_entry_admit") {
    if (checkShadowJson(value) || validateJsonSchema(value, sessionEntryInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === recoveryCycleSelection) {
    if (checkShadowJson(value) || validateJsonSchema(value, recoveryCycleSelectionInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["cycle_plan_select", "cycle_plan_adopt", "cycle_prework_select"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, empty, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === "spike_experiment_execution_admit") {
    if (checkShadowJson(value) || validateJsonSchema(value, spikeExperimentInput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["spike_conversion_admit", "spike_conversion_decision", "spike_cycle_initialize", "spike_conversion_finalize", "spike_experiment_admit"].includes(operation)) {
    const schema = operation === "spike_cycle_initialize" ? spikeInitializeInput : ["spike_conversion_finalize", "spike_experiment_admit"].includes(operation) ? spikeFinalizeInput : spikeReviewInput;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["mode_work_preflight", "mode_work_evaluate", "mode_work_observe", "mode_work_continue_decision"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, operation === "mode_work_continue_decision" ? modeWorkDecisionInput : operation === "mode_work_preflight" ? modeWorkPreflight : modeWorkEvaluate, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === 'session_pr_correction_cycle_initialize') {
    if (checkShadowJson(value) || validateJsonSchema(value, prCorrectionCycleInput, '$', { contractKind: 'workflow-definition' }).length) fail('STANDARD_OPERATION_INPUT_INVALID');
    return value;
  }
  if (operation === "session_pr_correction_decision") {
    if (checkShadowJson(value) || validateJsonSchema(value, value?.contract_version === "standard-pr-correction-review-input.v3" ? prCorrectionReviewInputV3 : value?.contract_version === "standard-pr-correction-review-input.v2" ? prCorrectionReviewInputV2 : prCorrectionReviewInput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["session_pr_correction_checkpoint", "session_pr_correction_reopen"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, operation === "session_pr_correction_checkpoint" ? prCorrectionCheckpointInput : prCorrectionInput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["session_pr_triage_select", "session_pr_triage_evaluate"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, operation === "session_pr_triage_select" ? prTriageSelectInput : prTriageEvaluateInput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["session_pr_review_reply_select", "session_pr_review_reply_publish"].includes(operation)) {
    const schema = operation === "session_pr_review_reply_select" ? prReplySelectInput : prReplyPublishInput;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["session_pr_review_resolution_select", "session_pr_review_thread_resolve", resolutionExceptionOperation].includes(operation)) {
    const schema = operation === "session_pr_review_resolution_select" ? prResolutionSelectInput
      : operation === resolutionExceptionOperation ? prResolutionExceptionInput : prThreadResolveInput;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === "session_pr_review_effects_verify") {
    if (checkShadowJson(value) || validateJsonSchema(value, prReviewEffectsInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if ([postMergeAlignmentOperation, postMergeMeasureOperation].includes(operation)) return assertPostMergeAlignmentInput(value);
  if (operation === postMergeDecisionOperation) {
    if (checkShadowJson(value) || validateJsonSchema(value, postMergeDecisionInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === postMergeFastForwardOperation) return assertPostMergeFastForwardInput(value);
  if (operation === postMergeCompleteOperation) return assertPostMergeCompleteInput(value);
  if (prIncidentTrackingOperations.includes(operation)) return assertPrIncidentTrackingInput(value);
  if (operation === prIncidentCloseOperation) return assertPrIncidentCloseInput(value);
  if (handoffPreparationOperations.includes(operation)) return assertHandoffPreparationInput(operation, value);
  if (operation === "handoff_resources_observe") return assertHandoffResourceOperationInput(value);
  if (operation === handoffPublicationOperation) return assertHandoffPublicationInput(value);
  if ([postMergeFetchOperation, postMergeCheckoutOperation].includes(operation)) return assertPostMergeFetchInput(value);
  if ([mergeExecuteOperation, postMergeWaitOperation].includes(operation)) return assertMergeExecuteInput(operation, value);
  if ([externalMergeDisposition, "session_pr_merge_basis"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, value?.contract_version === "standard-pr-external-merge-disposition-input.v3" ? externalMergeInputV3 : value?.contract_version === "standard-pr-external-merge-disposition-input.v2" ? externalMergeInputV2 : externalMergeInput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if ([checksOperation, mergeConsentOperation].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, operation === checksOperation ? (value?.contract_version === checksAcceptInputV2.properties.contract_version.const ? checksAcceptInputV2 : checksAcceptInput) : mergeConsentInput,
      "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["session_pr_premerge_observe", "session_pr_merge_observe"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, operation === "session_pr_premerge_observe" && value?.contract_version === prMergeInputV2.properties.contract_version.const ? prMergeInputV2 : prMergeInput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (operation === "session_pr_review_receive") {
    if (checkShadowJson(value) || validateJsonSchema(value, prReceiveInput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  if (["session_pr_review_content_observe", "session_pr_review_observe"].includes(operation)) {
    if (checkShadowJson(value) || validateJsonSchema(value, prReviewInput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_INPUT_INVALID");
    return value;
  }
  const schema = operation === "session_pr_redelivery_push" ? prRedeliveryInput : operation === "session_pr_checkpoint" ? prCheckpointInput : operation === "session_pr_update_push" ? prUpdateInput : operation === "session_pr_record" ? (value?.contract_version === "standard-session-pr-record-input.v1" ? prRecordInput : empty) : operation === "session_pr_open" ? prOpenInput : operation === "session_push" ? pushInput : operation === "session_pr_admit" ? prAdmissionInput : operation === "session_branch_integration_decision" ? integrationReviewInput : operation === "session_branch_integrate" ? (value?.contract_version === "standard-session-branch-integrate-input.v1" ? integrationInput : empty) : operation === "session_delivery_checkpoint" ? deliveryInput : operation === "session_preclose_checkpoint" ? precloseInput : operation === "session_close_finalize" ? sessionCloseHookInput : operation === "session_close_checkpoint" ? sessionCloseCheckpointInput : operation === "session_close_record" ? sessionCloseInput : operation === "session_closure_decision" ? sessionClosureInput : operation === "baseline_promotion_checkpoint" ? promotionCheckpointInput : operation === "cycle_terminal_checkpoint" ? terminalCheckpointInput : operation === "session_git_checkpoint" ? gitCheckpointInput : operation === "baseline_promotion_finalize" ? promotionHookInput : operation === "baseline_promotion_decision" ? promotionReviewInput : operation === "baseline_promotion_record" ? promotionInput : operation === "cycle_close_finalize" ? closeHookInput : operation === "cycle_close_record" ? closeInput : operation === "cycle_closure_decision" ? closureInput : operation === "cycle_audit_select" ? auditSelectInput : operation === "cycle_audit_evaluate" ? auditEvaluateInput : operation === "session_initialize" ? initialize : ["context_reload", "session_admit", "cycle_admit", "session_pr_retained_merge_select", "session_pr_review_event_route", "drift_completion_decision", "drift_completion_select", "cycle_close_completed_select", "spike_conversion_select"].includes(operation) ? empty
    : ["mode_decision", "session_start_finalize", "cycle_context_refresh", "session_close_admit"].includes(operation) ? sessionRef : operation === "session_mode_apply" ? modeApply
    : operation === "cycle_initialize" ? cycleInput : operation === "branch_cycle_audit" ? cycleRef
    : operation === "cycle_checkpoint_finalize" ? cycleCheckpointInput : operation === "drift_report_evaluate" ? driftInput
    : ["drift_check_finalize", "drift_recovery_decision", "drift_followup_select"].includes(operation) ? driftFollowup : operation === "drift_recovery_record" ? recoveryInput
    : operation === "drift_change_request_record" ? changeRequestInput : operation === "drift_recovery_rollback_apply" ? rollbackInput
    : operation === "drift_recovery_context_refresh" ? driftCycleContext
    : operation === "drift_recovery_cycle_initialize" ? driftCycleInput : operation === "drift_recovery_checkpoint_observe" ? driftCycleCheckpoint
    : operation === "cycle_plan_evaluate" ? cyclePlanInput : operation === "cycle_plan_record" ? cyclePlanRecordInput
    : operation === "cycle_readiness_evaluate" ? readinessInput : operation === "cycle_implementation_enter" ? implementationInput : operation === "cycle_work_evaluate" ? workInput : operation === "cycle_validation_execute" ? validationInput
    : operation === "cycle_task_select" ? taskInput : operation === "cycle_task_advance" ? taskAdvanceInput : operation === "cycle_task_work_evaluate" ? workInput
    : operation === "cycle_validation_evaluate" ? validationEvaluationInput : operation === "cycle_verification_enter" ? verificationInput : null;
  if (!schema || checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length)
    fail(operation === "session_initialize" ? "STANDARD_SESSION_INPUT_INVALID" : "STANDARD_OPERATION_INPUT_INVALID");
  return value;
}
// observations is the opaque, host-owned business payload. Full normative
// documents stay outside reducer events: receipts carry their immutable hash.
export function assertStandardOperationOutput(value) {
  if (value?.operation_ref === 'session_pr_retained_merge_select') return assertRetainedMergeCaptureSelection(value);
  if (["standard-workflow-entry-selection-output.v1", "standard-workflow-entry-selection-output.v2", "standard-workflow-entry-selection-output.v3", "standard-workflow-entry-selection-output.v4", "standard-workflow-entry-selection-output.v5", 'standard-workflow-entry-selection-output.v6', 'standard-workflow-entry-selection-output.v7', 'standard-workflow-entry-selection-output.v8', 'standard-workflow-entry-selection-output.v9', 'standard-workflow-entry-selection-output.v10', 'standard-workflow-entry-selection-output.v11', 'standard-workflow-entry-selection-output.v12', 'standard-workflow-entry-selection-output.v13', 'standard-workflow-entry-selection-output.v14', 'standard-workflow-entry-selection-output.v15', 'standard-workflow-entry-selection-output.v16', 'standard-workflow-entry-selection-output.v19', 'standard-workflow-entry-selection-output.v18', 'standard-workflow-entry-selection-output.v17'].includes(value?.contract_version)) return assertStandardEntrySelection(value);
  if (value?.operation_ref === retainedVerificationAdmit) return assertRetainedVerificationOutput(value);
  if ([retainedValidationAdmit, retainedTaskWork, workPhaseSelect].includes(value?.operation_ref)) return assertRetainedValidationOutput(value);
  if (value?.contract_version === "standard-handoff-git-output.v1") return assertHandoffGitOutput(value);
  if (["standard-handoff-summary-output.v1", "standard-handoff-prepare-output.v1", "standard-handoff-admission-output.v1"].includes(value?.contract_version)) return assertHandoffPreparationOutput(value);
  if (value?.contract_version === "standard-handoff-resource-operation-output.v1") return assertHandoffResourceOperationOutput(value);
  if (value?.contract_version === "standard-cycle-prework-selection-output.v1") return assertStandardCyclePreworkSelection(value);
  if (value?.contract_version === "standard-cycle-prework-evaluation-output.v1") return assertStandardCyclePreworkEvaluation(value);
  if (value?.contract_version === "standard-cycle-plan-selection-output.v2") return assertCyclePlanSourceSelection(value);
  if (value?.contract_version === "standard-cycle-execution-source-output.v1") return assertCycleExecutionSourceSelection(value);
  if (["standard-cycle-entry-choice-checkpoint-output.v1", "standard-cycle-entry-choice-checkpoint-output.v2"].includes(value?.contract_version)) return assertCycleChoiceCheckpointOutput(value);
  if (value?.contract_version === "standard-cycle-entry-choice-activation-output.v1") return assertCycleChoiceActivationOutput(value);
  if (value?.contract_version === "standard-cycle-entry-selected-checkpoint-output.v1") return assertSelectedContextCheckpointOutput(value);
  if (value?.contract_version === "standard-cycle-entry-selected-focus-output.v1") return assertSelectedFocusOutput(value);
  if (value?.contract_version === "standard-cycle-entry-focus-checkpoint-output.v1") return assertFocusCheckpointOutput(value);
  if (value?.contract_version === "standard-canonical-cycle-resume-output.v1") return assertCanonicalResumeOutput(value);
  if (value?.contract_version === "standard-owned-cycle-resume-output.v1") return assertOwnedCanonicalResumeOutput(value);
  if (value?.contract_version === "standard-owned-cycle-planning-selection-output.v1") return assertOwnedCyclePlanningSelection(value);
  if (value?.contract_version === "standard-canonical-cycle-resume-observe-output.v1") return assertCanonicalResumeObserveOutput(value);
  if (value?.contract_version === "standard-cycle-entry-choice-record-output.v1") return assertStandardCycleEntryChoiceRecordOutput(value);
  if (value?.contract_version === "standard-cycle-entry-choice-output.v1") return assertCycleEntryChoiceOutput(value);
  if (value?.contract_version === "standard-cycle-plan-adoption-output.v1") {
    const accepted = value.outcome === "completed", observed = value.observations;
    if (checkShadowJson(value) || validateJsonSchema(value, planAdoptionOutput, "$", { contractKind: "workflow-definition" }).length
      || shadowHash(value.facts) !== shadowHash(accepted ? { canonical_cycle_plan_available: true } : {})
      || (observed.proposal !== null) !== accepted || (observed.original_plan_sha256 !== null) !== accepted
      || accepted && observed.reason_code !== null || !accepted && !observed.reason_code
      || new Set(observed.canonical.map(row => row.path)).size !== observed.canonical.length
      || shadowHash(value.evidence_refs) !== shadowHash(observed.canonical.map(row => ({ ref: "audit:" + row.path, sha256: row.sha256 }))))
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    if (accepted) {
      try { assertStandardCyclePlan(observed.proposal); } catch { fail("STANDARD_OPERATION_OUTPUT_INVALID"); }
      const names = ["brief", "plan", "audit-spec", "traceability"].map(name => `${observed.cycle_path}/${name}.md`);
      const selected = names.map(name => observed.canonical.find(row => row.path === name));
      if (observed.proposal.context_sha256 !== observed.context_sha256 || !observed.cycle_path.startsWith(`cycles/${observed.proposal.cycle_id}-`)
        || selected.some(row => !row) || shadowHash(observed.proposal.evidence_refs) !== shadowHash(selected.map(row => ({ ref: "audit:" + row.path, sha256: row.sha256 }))))
        fail("STANDARD_OPERATION_OUTPUT_INVALID");
    }
    return value;
  }
  if (value?.contract_version === "standard-cycle-entry-observation-output.v1") {
    const action = value.observations?.action, blocked = action === "blocked";
    const expected = blocked ? {} : { cycle_entry_fresh_context: action === "prepare_creation", cycle_entry_owned_context: action === "owned_cycle", cycle_entry_choice_required: action === "choose_cycle" };
    if (checkShadowJson(value) || validateJsonSchema(value, cycleEntryObservation, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== (blocked ? "blocked" : "completed") || shadowHash(value.facts) !== shadowHash(expected)
      || (action === "owned_cycle") !== (value.observations.selected_cycle !== null)
      || ["blocked", "choose_cycle"].includes(action) && !value.observations.reason_code
      || ["prepare_creation", "owned_cycle"].includes(action) && value.observations.reason_code !== null
      || !blocked && value.observations.canonical.length !== (action === "owned_cycle" ? 7 : 2)
      || shadowHash(value.evidence_refs) !== shadowHash(value.observations.canonical.map(row => ({ ref: "docs/audit/" + row.path, sha256: row.sha256 }))))
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-cycle-entry-output.v1") {
    const action = value.observations?.action, blocked = action === "blocked";
    const expected = blocked ? {} : { cycle_entry_creation_allowed: action === "create_cycle", cycle_entry_resume_allowed: action === "resume_cycle", cycle_entry_choice_required: action === "choose_cycle" };
    if (checkShadowJson(value) || validateJsonSchema(value, cycleEntryOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== (blocked ? "blocked" : "completed") || shadowHash(value.facts) !== shadowHash(expected)
      || (action === "resume_cycle") !== (value.observations.selected_cycle !== null)
      || ["blocked", "choose_cycle"].includes(action) && !value.observations.reason_code
      || ["create_cycle", "resume_cycle"].includes(action) && value.observations.reason_code !== null
      || !blocked && value.observations.canonical.length !== (action === "resume_cycle" ? 7 : 2)
      || shadowHash(value.evidence_refs) !== shadowHash(value.observations.canonical.map(row => ({ ref: "docs/audit/" + row.path, sha256: row.sha256 }))))
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-entry-output.v1") {
    const accepted = value.outcome === "completed", creation = value.observations?.admission?.lifecycle?.action === "create_session_allowed";
    const mode = value.observations?.session?.mode ?? "UNKNOWN";
    const expected = accepted ? { session_creation_allowed: creation, session_resume_allowed: !creation,
      session_mode_pending: mode === "UNKNOWN", mode_thinking: mode === "THINKING", mode_exploring: mode === "EXPLORING",
      mode_committing: mode === "COMMITTING", cycle_work_requested: mode === "COMMITTING" } : {};
    if (checkShadowJson(value) || validateJsonSchema(value, sessionEntryOutput, "$", { contractKind: "workflow-definition" }).length
      || accepted && (!value.observations.admission?.allowed || !["UNKNOWN", "THINKING", "EXPLORING", "COMMITTING"].includes(mode)
        || !creation && !["resume_current_session", "resume_current_cycle"].includes(value.observations.admission?.lifecycle?.action))
      || shadowHash(value.facts) !== shadowHash(expected)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-drift-recovery-cycle-selection-output.v1") return assertRecoveryCycleSelectionOutput(value);
  if (value?.contract_version === "standard-spike-selection-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, spikeSelectionOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (['standard-cycle-close-selection-output.v1', 'standard-cycle-close-selection-output.v2'].includes(value?.contract_version)) {
    if (checkShadowJson(value) || validateJsonSchema(value, value.contract_version === 'standard-cycle-close-selection-output.v2' ? closeSelectionOutputV2 : closeSelectionOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-operation-output.v3") {
    const choice = value.observations?.choice, accepted = ["THINKING", "EXPLORING", "COMMITTING"].includes(choice);
    if (checkShadowJson(value) || validateJsonSchema(value, outputV3, "$", { contractKind: "workflow-definition" }).length
      || value.effect_status !== "no_effect"
      || value.outcome !== (accepted ? "completed" : choice === "refused" ? "rejected" : choice)
      || shadowHash(value.facts) !== shadowHash(accepted ? { mode_thinking: choice === "THINKING", mode_exploring: choice === "EXPLORING",
        mode_committing: choice === "COMMITTING", cycle_work_requested: choice === "COMMITTING" } : {})) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-spike-experiment-admission-output.v3") {
    if (checkShadowJson(value) || validateJsonSchema(value, spikeExperimentOutputV3, "$", { contractKind: "workflow-definition" }).length
      || shadowHash(value.facts) !== shadowHash(value.outcome === "completed" ? { spike_experiment_execution_admitted: true, cycle_work_requested: true } : {})) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-cycle-plan-selection-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, planSelectionOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-spike-experiment-admission-output.v2") {
    if (checkShadowJson(value) || validateJsonSchema(value, spikeExperimentOutputV2, "$", { contractKind: "workflow-definition" }).length
      || shadowHash(value.facts) !== shadowHash(value.outcome !== "completed" ? {} : value.operation_ref === "spike_experiment_execution_admit"
        ? { spike_experiment_execution_admitted: true } : { spike_experiment_planning_admitted: true, spike_experiment_committing: value.facts.spike_experiment_committing })) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-spike-experiment-admission-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, spikeExperimentOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome === "completed" && (value.operation_ref !== "spike_experiment_admit"
        || typeof value.facts.spike_experiment_committing !== "boolean"
        || shadowHash(value.facts) !== shadowHash({ spike_experiment_planning_admitted: true, spike_experiment_committing: value.facts.spike_experiment_committing }))
      || value.outcome !== "completed" && Object.keys(value.facts).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-spike-decision-output.v1", "standard-spike-decision-output.v2"].includes(value?.contract_version)) return assertSpikeDecisionOutput(value);
  if (value?.contract_version === "standard-spike-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, spikeOutput, "$", { contractKind: "workflow-definition" }).length
      || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || value.outcome !== "completed" && Object.keys(value.facts).length
      || value.outcome === "completed" && (value.operation_ref === "spike_conversion_admit" ? value.effect_status !== "no_effect" || typeof value.facts.mode_work_spike_requested !== "boolean"
        : value.operation_ref === "spike_cycle_initialize" ? value.effect_status !== "confirmed" || shadowHash(value.facts) !== shadowHash({ spike_cycle_initialized: true, spike_conversion_completed: false, spike_experiments_pending: true })
        : value.operation_ref === "spike_conversion_finalize" ? value.effect_status !== "confirmed" || shadowHash(value.facts) !== shadowHash({ spike_conversion_completed: true, spike_experiments_pending: true, mode_analysis_completed: true }) : true)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-mode-work-observation-output.v1", "standard-mode-work-observation-output.v2"].includes(value?.contract_version)) return assertModeWorkObservationOutput(value);
  if (["standard-mode-work-decision-output.v1", "standard-mode-work-decision-output.v2"].includes(value?.contract_version)) return assertModeWorkDecisionOutput(value);
  if (value?.contract_version === "standard-mode-work-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, modeWorkOutput, "$", { contractKind: "workflow-definition" }).length
      || (value.outcome === "blocked" ? Object.keys(value.facts).length !== 0
        : value.operation_ref === "mode_work_preflight" ? shadowHash(value.facts) !== shadowHash({ mode_work_ready: true })
        : value.facts.mode_analysis_completed !== true || typeof value.facts.exploration_nonretained !== "boolean" || Object.keys(value.facts).length !== 2)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === 'standard-pr-correction-cycle-output.v1') {
    if (checkShadowJson(value) || validateJsonSchema(value, prCorrectionCycleOutput, '$', { contractKind: 'workflow-definition' }).length
      || (value.outcome === 'completed' ? value.effect_status !== 'confirmed' || value.facts.session_pr_correction_cycle_initialized !== true || value.facts.cycle_dor_ready !== false : Object.keys(value.facts).length !== 0)) fail('STANDARD_OPERATION_OUTPUT_INVALID');
    return value;
  }
  if (["standard-pr-correction-decision-output.v1", "standard-pr-correction-decision-output.v2", "standard-pr-correction-decision-output.v3"].includes(value?.contract_version)) return assertPrCorrectionDecisionOutput(value);
  if (["standard-pr-correction-checkpoint-output.v1", "standard-pr-correction-reopen-output.v1"].includes(value?.contract_version)) {
    if (checkShadowJson(value) || validateJsonSchema(value, value.contract_version === "standard-pr-correction-checkpoint-output.v1" ? prCorrectionCheckpointOutput : prCorrectionOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-pr-triage-select-output.v1", "standard-pr-triage-output.v1"].includes(value?.contract_version)) {
    const selection = value.contract_version === "standard-pr-triage-select-output.v1";
    if (checkShadowJson(value) || validateJsonSchema(value, selection ? prTriageSelectOutput : prTriageOutput, "$", { contractKind: "workflow-definition" }).length
      || (value.outcome === "blocked" ? Object.keys(value.facts).length !== 0
        : selection ? value.facts.session_pr_triage_source_selected !== true
        : value.facts.session_pr_findings_classified !== true || !["session_pr_corrections_required", "session_pr_responses_required"].every(key => typeof value.facts[key] === "boolean")
          || value.observations.triage_completion !== "pending-effects-and-verification" || value.observations.checks_acceptance !== "not-established"
          || value.observations.merge_authorization !== "not-established")) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-pr-review-reply-select-output.v1", "standard-pr-review-reply-publish-output.v1"].includes(value?.contract_version)) {
    const select = value.contract_version === "standard-pr-review-reply-select-output.v1";
    if (checkShadowJson(value) || validateJsonSchema(value, select ? prReplySelectOutput : prReplyPublishOutput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    const { observations, outcome, facts, effect_status, evidence_refs } = value;
    const { reason_code, selection, reply } = observations;
    if (outcome !== "completed") {
      if (!reason_code || Object.keys(facts).length || evidence_refs.length
        || effect_status !== (outcome === "reconciliation_required" ? "unknown" : "no_effect")) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    } else if (select) {
      if (reason_code || facts.session_pr_replies_observed !== (selection === null)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    } else if (!reply || reply.reply_id === reply.target_comment_id || !(Date.parse(reply.published_at) <= Date.parse(reply.observed_until))
      || (reply.action === "published" ? reply.effect_status !== "confirmed" || effect_status !== "confirmed" : reply.effect_status !== "no_effect" || effect_status === "unknown")
      || evidence_refs.length !== 1 || evidence_refs[0].ref !== "github:pr-review-reply/" + reply.reply_id
      || evidence_refs[0].sha256 !== shadowHash(reply)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if ([mergeConsentOutputVersion, "standard-pr-merge-consent-output.v1"].includes(value?.contract_version)) return assertMergeConsentOutput(value);
  if (["standard-pr-merge-execute-output.v1", "standard-pr-merge-execute-output.v2"].includes(value?.contract_version)) return assertMergeExecuteOutput(value);
  if (value?.contract_version === postMergeRecoveryOutputVersion) return assertPostMergeRecoveryOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-decision-output.v1") return assertPostMergeDecisionOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-measure-output.v1") return assertPostMergeMeasureOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-alignment-output.v1") return assertPostMergeAlignmentOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-fast-forward-output.v1") return assertPostMergeFastForwardOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-checkout-output.v1") return assertPostMergeCheckoutOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-complete-output.v1") return assertPostMergeCompleteOutput(value);
  if (value?.contract_version === "standard-pr-incident-tracking-output.v1") return assertPrIncidentTrackingOutput(value);
  if (value?.contract_version === "standard-pr-incident-close-output.v1") return assertPrIncidentCloseOutput(value);
  if (value?.contract_version === "standard-handoff-operation-output.v1") return assertHandoffOperationOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-fetch-output.v1") return assertPostMergeFetchOutput(value);
  if (value?.contract_version === "standard-pr-post-merge-wait-output.v1") return assertPostMergeWaitOutput(value);
  if (["standard-pr-merge-basis-output.v1", "standard-pr-merge-basis-output.v2", "standard-pr-premerge-observe-output.v2", "standard-pr-review-event-route-output.v1"].includes(value?.contract_version)) {
    const schema = value.contract_version === "standard-pr-merge-basis-output.v2" ? mergeBasisOutputV2 : value.contract_version === "standard-pr-merge-basis-output.v1" ? mergeBasisOutput : value.contract_version === "standard-pr-review-event-route-output.v1" ? reviewEventRouteOutput : premergeOpen;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length
      || [mergeBasisOutput, mergeBasisOutputV2].includes(schema) && (value.outcome === "completed") !== Object.hasOwn(value.observations, "merge_operation_id")
      || schema === mergeBasisOutputV2 && (value.outcome === "completed"
        ? Object.keys(value.facts).join(",") !== "session_pr_incident_tracking_required"
        : Object.keys(value.facts).length !== 0))
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === externalMergeObservationVersion) return assertExternalMergeObservation(value);
  if (value?.contract_version === "standard-pr-external-merge-disposition-output.v1") return assertExternalMergeDisposition(value);
  if (value?.contract_version === "standard-pr-checks-accept-output.v1") return assertRequiredChecksOutput(value);
  if (value?.contract_version === "standard-pr-review-resolution-exception-output.v1") return assertResolutionExceptionOutput(value);
  if (["standard-pr-review-resolution-select-output.v1", "standard-pr-review-resolution-select-output.v2", "standard-pr-review-thread-resolve-output.v1"].includes(value?.contract_version)) {
    const select = value.contract_version !== "standard-pr-review-thread-resolve-output.v1";
    const currentSelect = value.contract_version === "standard-pr-review-resolution-select-output.v2";
    const schema = currentSelect ? prResolutionSelectOutputV2 : select ? prResolutionSelectOutput : prThreadResolveOutput;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    const { observations: { reason_code, selection, resolution, exception_subject_sha256 }, outcome, facts, effect_status, evidence_refs } = value;
    if (outcome !== "completed") {
      if (!reason_code || Object.keys(facts).length || evidence_refs.length
        || effect_status !== (outcome === "reconciliation_required" ? "unknown" : "no_effect")) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    } else if (select) {
      if (reason_code || facts.session_pr_threads_observed_resolved !== (selection === null)
        || currentSelect && (facts.session_pr_resolution_gate_met !== (selection === null)
          || facts.session_pr_resolution_exception_required !== Boolean(exception_subject_sha256))) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    } else if (!resolution || effect_status !== "confirmed"
      || resolution.effect_status !== (resolution.action === "resolved" ? "confirmed" : "no_effect")
      || evidence_refs.length !== 1 || evidence_refs[0].ref !== "github:pr-review-thread/" + resolution.thread_id
      || evidence_refs[0].sha256 !== shadowHash(resolution)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-session-pr-review-effects-output.v1", "standard-session-pr-review-effects-output.v2"].includes(value?.contract_version)) {
    const schema = value.contract_version === "standard-session-pr-review-effects-output.v2" ? prReviewEffectsOutputV2 : prReviewEffectsOutput;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    const { proof } = value.observations;
    if (value.outcome === "completed" ? !proof || value.facts.session_pr_review_effects_verified !== true
      || Date.parse(proof.observed_until) < Date.parse(proof.observed_from)
      || value.evidence_refs.length !== 1 || value.evidence_refs[0].ref !== "github:pr-review-effects/" + proof.pull_request_id
      || value.evidence_refs[0].sha256 !== shadowHash(proof)
      : proof || Object.keys(value.facts).length || value.evidence_refs.length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-session-pr-merge-observe-output.v1", "standard-pr-premerge-observe-output.v1"].includes(value?.contract_version)) {
    const preflight = value.contract_version === "standard-pr-premerge-observe-output.v1";
    if (checkShadowJson(value) || validateJsonSchema(value, preflight ? premergeOutput : prMergeOutput, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    const proof = value.observations.merge_observation;
    if (preflight && ((value.outcome === "completed") !== (value.observations.reason_code === "STANDARD_PR_PREMERGE_OPEN")))
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    if (proof ? validateJsonSchema(proof.provider, prMergeProvider, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "deferred" || value.observations.reason_code !== "STANDARD_PR_MERGE_REVIEW_EFFECTS_REQUIRED"
      || proof.provider.pull_request.state !== "MERGED" || !proof.provider.pull_request.merged
      || proof.provider.pull_request.merge_parent_oids[0] !== proof.pre_merge_base_oid
      || value.evidence_refs.length !== 1 || value.evidence_refs[0].sha256 !== shadowHash(proof)
      : value.evidence_refs.length !== 0 || value.outcome === "deferred"
        && !["STANDARD_PR_MERGE_REVIEW_EFFECTS_REQUIRED", "STANDARD_PR_MERGE_AWAITING_PROVIDER", "STANDARD_PR_MERGE_PROVIDER_REQUIRED"].includes(value.observations.reason_code))
      fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-pr-review-receive-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, prReceiveOutput, "$", { contractKind: "workflow-definition" }).length
      || (value.outcome === "completed" ? value.facts.session_pr_review_event_received !== true || value.facts.session_pr_triage_required !== true
        || value.observations.acceptance !== "pending-triage-and-policy-evaluation" || value.observations.merge_authorization !== "not-established"
        : Object.keys(value.facts).length !== 0)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-pr-review-content-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, prReviewContentOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-pr-review-observe-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, prReviewOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-session-pr-redelivery-push-output.v1", "standard-session-pr-checkpoint-output.v1", "standard-session-pr-update-push-output.v1"].includes(value?.contract_version)) {
    const schema = value.contract_version === "standard-session-pr-redelivery-push-output.v1" ? prRedeliveryOutput : value.contract_version === "standard-session-pr-checkpoint-output.v1" ? prCheckpointOutput : prUpdateOutput;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-pr-record-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, prRecordOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-pr-open-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, prOpenOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-push-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, pushOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-pr-admission-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, prAdmissionOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    const facts = value.facts, completed = value.outcome === "completed";
    if (completed ? facts.session_pr_admitted !== true || typeof facts.session_push_required !== "boolean" || typeof facts.session_pr_open_required !== "boolean"
      || facts.session_push_required === facts.session_pr_open_required || value.evidence_refs.length !== 1
      : Object.keys(facts).length !== 0 || value.evidence_refs.length !== 0) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-branch-integration-decision-output.v1") return assertSessionBranchIntegrationDecisionOutput(value);
  if (["standard-session-branch-integrate-output.v1", "standard-session-branch-integrate-output.v2"].includes(value?.contract_version)) {
    if (checkShadowJson(value) || validateJsonSchema(value, value.contract_version.endsWith('.v2') ? integrationOutputV2 : integrationOutput, "$", { contractKind: "workflow-definition" }).length
      || value.effect_status !== ({ completed: "confirmed", blocked: "no_effect", reconciliation_required: "unknown" })[value.outcome]
      || shadowHash(value.facts) !== shadowHash(value.outcome === "completed" ? { session_branch_integrated: true } : {})) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    if (value.contract_version.endsWith('.v2') && value.outcome === 'completed') {
      const a = value.observations.authorization;
      if (a.kind === 'accepted-session-closure' ? Object.hasOwn(value.observations, 'decision_operation_id')
        : value.observations.decision_operation_id !== a.source_operation_id) fail('STANDARD_OPERATION_OUTPUT_INVALID');
    }
    return value;
  }
  if(value?.contract_version === "standard-session-delivery-checkpoint-output.v1") {
    if(checkShadowJson(value) || validateJsonSchema(value,deliveryOutput,"$",{contractKind:"workflow-definition"}).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-preclose-checkpoint-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, precloseOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-session-close-hook-output.v1", "standard-session-close-hook-output.v2"].includes(value?.contract_version)) {
    if (checkShadowJson(value) || validateJsonSchema(value, value.contract_version.endsWith(".v2") ? sessionCloseHookOutputV2 : sessionCloseHookOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-close-checkpoint-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, sessionCloseCheckpointOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-close-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, sessionCloseOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-closure-decision-output.v1") return assertSessionClosureDecisionOutput(value);
  if (value?.contract_version === "standard-session-close-admission-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, sessionCloseAdmissionOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome === "completed" && value.facts.session_close_admission_satisfied !== true
      || value.outcome !== "completed" && Object.keys(value.facts).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-baseline-promotion-checkpoint-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, promotionCheckpointOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length
      || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || value.outcome === "completed" && (value.effect_status !== "confirmed" || value.facts.baseline_checkpoint_completed !== true
        || value.facts.baseline_promotion_completed !== false || typeof value.facts.baseline_checkpoint_commit_created !== "boolean")) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-cycle-terminal-checkpoint-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, terminalCheckpointOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length
      || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || value.outcome === "completed" && (value.effect_status !== "confirmed" || value.facts.cycle_terminal_checkpoint_completed !== true
        || value.facts.cycle_close_completed !== false || typeof value.facts.cycle_terminal_commit_created !== "boolean")) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-session-git-checkpoint-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, gitCheckpointOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length
      || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || value.outcome === "completed" && value.facts.session_git_ready_for_cycle !== true) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }

  if (["standard-baseline-promotion-hook-output.v1", "standard-baseline-promotion-decision-output.v1", "standard-baseline-promotion-output.v1"].includes(value?.contract_version)) {
    const schema = value.contract_version === "standard-baseline-promotion-hook-output.v1" ? promotionHookOutput : value.contract_version === "standard-baseline-promotion-output.v1" ? promotionOutput : promotionDecisionOutput;
    if (checkShadowJson(value) || validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (["standard-cycle-close-hook-output.v1", "standard-cycle-close-hook-output.v2"].includes(value?.contract_version)) {
    if (checkShadowJson(value) || validateJsonSchema(value, value.contract_version.endsWith(".v2") ? closeHookOutputV2 : closeHookOutput, "$", { contractKind: "workflow-definition" }).length
      || value.effect_status === "confirmed" && (!["DONE", "NO_GO", "DROPPED"].includes(value.observations.target_state)
        || value.facts.cycle_retained !== (value.observations.target_state === "DONE"))) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }

  if (value?.contract_version === "standard-cycle-close-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, closeOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    if (value.outcome === "completed" && (!["DONE", "NO_GO", "DROPPED"].includes(value.observations.target_state)
      || value.facts.cycle_retained !== (value.observations.target_state === "DONE") || value.observations.closure_hook !== "pending" || value.observations.skill_completion !== "pending")) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }

  if (value?.contract_version === "standard-cycle-closure-decision-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, closureOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    const choice = value.observations.choice, accepted = ["retain", "no_go", "drop"].includes(choice);
    const expected = accepted ? { cycle_closure_choice_recorded: true, cycle_retention_requested: choice === "retain", cycle_no_go_requested: choice === "no_go", cycle_drop_requested: choice === "drop" } : {};
    if (value.outcome !== (accepted ? "completed" : choice === "refused" ? "rejected" : choice)
      || Object.keys(value.facts).sort().join(",") !== Object.keys(expected).sort().join(",")
      || Object.keys(expected).some(key => value.facts[key] !== expected[key])) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }

  if (["standard-cycle-audit-selection-output.v1", "standard-cycle-audit-output.v1"].includes(value?.contract_version)) {
    if (checkShadowJson(value) || validateJsonSchema(value, value.contract_version === "standard-cycle-audit-output.v1" ? auditOutput : auditSelectOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }

  if (value?.contract_version === "standard-cycle-task-output.v1" || value?.contract_version === "standard-cycle-task-work-output.v1") {
    const readOnly = value.operation_ref !== "cycle_task_advance";
    if (checkShadowJson(value) || validateJsonSchema(value, value.contract_version === "standard-cycle-task-work-output.v1" ? taskWorkOutput : taskOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || readOnly && value.effect_status !== "no_effect" || value.outcome === "blocked" && value.effect_status !== "no_effect"
      || value.outcome === "completed" && !readOnly && value.effect_status !== "confirmed") fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }

  if (value?.contract_version === "standard-cycle-verification-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, verificationOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || value.operation_ref === "cycle_validation_evaluate" && value.effect_status !== "no_effect"
      || value.outcome === "blocked" && value.effect_status !== "no_effect"
      || value.outcome === "completed" && value.operation_ref === "cycle_verification_enter" && value.effect_status !== "confirmed") fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-cycle-validation-output.v1") {
    if (checkShadowJson(value) || validateJsonSchema(value, validationOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || value.outcome === "blocked" && value.effect_status !== "no_effect"
      || value.outcome === "completed" && (value.effect_status !== "confirmed" || !["passed", "failed", "unavailable"].includes(value.observations.status)
        || value.facts.cycle_validation_passed !== (value.observations.status === "passed") || value.facts.cycle_validation_available !== (value.observations.status !== "unavailable")
        || !["fixture", "native"].includes(value.observations.proof_class) || value.evidence_refs.length !== 1)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-cycle-work-output.v1") {
    if (validateJsonSchema(value, workOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length || value.effect_status !== "no_effect") fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  if (value?.contract_version === "standard-cycle-readiness-output.v1") {
    if (Object.hasOwn(value.observations ?? {}, "initial_audit")) assertStandardCyclePreworkWitness(value.observations.initial_audit);
    if (validateJsonSchema(value, readinessOutput, "$", { contractKind: "workflow-definition" }).length
      || value.outcome !== "completed" && Object.keys(value.facts).length
      || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
      || ["blocked", "deferred"].includes(value.outcome) && value.effect_status !== "no_effect") fail("STANDARD_OPERATION_OUTPUT_INVALID");
    if (Object.hasOwn(value.observations, "planning_source")) {
      const source = value.observations.planning_source;
      if (!source || Object.keys(source).sort().join(",") !== "kind,operation_id,output_sha256" || !["canonical_plan", "canonical_progress"].includes(source.kind)
        || value.operation_ref !== "cycle_readiness_evaluate" || source.operation_id !== value.observations.record_operation_id
        || !/^op_[a-f0-9]{40}$/.test(source.operation_id ?? "") || !/^[a-f0-9]{64}$/.test(source.output_sha256 ?? "")
        || source.output_sha256 !== value.observations.record_sha256) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    }
    return value;
  }
  if (value?.contract_version === "standard-drift-rollback-output.v1") {
    if (validateJsonSchema(value, rollbackOutput, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    const { outcome, effect_status, facts, observations, evidence_refs } = value;
    const { changed_paths = [], reason_code } = observations;
    const confirmed = outcome === "completed";
    if (new Set(changed_paths).size !== changed_paths.length
      || confirmed && (effect_status !== "confirmed" || changed_paths.length === 0 || evidence_refs.length !== 1
        || facts.drift_recovery_rollback_applied !== true || facts.drift_check_completed !== false
        || !observations.recovery_record_operation_id || !observations.before_context_sha256 || !observations.after_context_sha256 || reason_code)
      || !confirmed && (effect_status !== (outcome === "blocked" ? "no_effect" : "unknown") || Object.keys(facts).length !== 0
        || evidence_refs.length !== 0 || !reason_code || outcome === "blocked" && changed_paths.length > 0)) fail("STANDARD_OPERATION_OUTPUT_INVALID");
    return value;
  }
  const schema = value?.contract_version === "standard-drift-route-output.v1" ? driftRouteOutput : value?.contract_version === "standard-cycle-planning-output.v1" ? cyclePlanningOutput : value?.contract_version === "standard-cycle-checkpoint-output.v1" ? cycleCheckpointOutput : value?.contract_version === "standard-drift-cycle-output.v1" ? driftCycleOutput : value?.contract_version === "standard-drift-change-request-output.v1" ? changeRequestOutput : value?.contract_version === "standard-drift-recovery-output.v1" ? recoveryOutput : value?.contract_version === "standard-drift-output.v1" ? driftOutput : value?.contract_version === "standard-cycle-output.v1" ? cycleOutput : value?.contract_version === "standard-operation-output.v2" ? outputV2 : output;
  if (validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length
    || value.outcome !== "completed" && Object.keys(value.facts).length
    || (value.outcome === "reconciliation_required") !== (value.effect_status === "unknown")
    || ["blocked", "deferred"].includes(value.outcome) && value.effect_status !== "no_effect") fail("STANDARD_OPERATION_OUTPUT_INVALID");
  return value;
}
export function assertStandardSessionPlan(value) {
  const current = value?.contract_version === "standard-session-initialize-plan.v2";
  if (validateJsonSchema(value, current ? sessionPlanV2 : plan, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_PLAN_INVALID");
  assertStandardOperationInput("session_initialize", value.input);
  if (value.input.mode !== "UNKNOWN" || value.changes[0].path !== `sessions/${value.input.session_id}.md`
    || value.changes[0].before_sha256 !== null || value.changes[1].path !== "CURRENT-STATE.md" || value.changes[1].before_sha256 === null
    || current && (value.changes[2].path !== "snapshots/context-snapshot.md" || value.changes[2].before_sha256 === null)) fail("STANDARD_PLAN_INVALID");
  return value;
}
export function assertStandardPrCorrectionPlan(value) {
  if (checkShadowJson(value) || validateJsonSchema(value, prCorrectionPlan, "$", { contractKind: "workflow-definition" }).length
    || shadowHash(value.source) !== value.source_sha256 || value.source.triage_operation_id !== value.input.triage_operation_id) fail("STANDARD_PLAN_INVALID");
  assertStandardOperationInput("session_pr_correction_reopen", value.input);
  return value;
}
import integrationReviewInput from "../contracts/workflow-definition/standard-session-branch-integration-review-input.v1.schema.json" with { type: "json" };
import integrationInput from "../contracts/workflow-definition/standard-session-branch-integrate-input.v1.schema.json" with { type: "json" };
import integrationOutput from "../contracts/workflow-definition/standard-session-branch-integrate-output.v1.schema.json" with { type: "json" };
import integrationOutputV2 from "../contracts/workflow-definition/standard-session-branch-integrate-output.v2.schema.json" with { type: "json" };
import { assertSessionBranchIntegrationDecisionOutput } from "./standard-session-branch-integration-decision.mjs";

export function assertStandardPrCorrectionCheckpointPlan(value) {
  if (checkShadowJson(value) || validateJsonSchema(value, prCorrectionCheckpointPlan, "$", { contractKind: "workflow-definition" }).length) fail("STANDARD_PLAN_INVALID");
  assertStandardOperationInput("session_pr_correction_checkpoint", value.input);
  const approved = new Set([`docs/audit/sessions/${value.session_id}.md`, "docs/audit/CURRENT-STATE.md", "docs/audit/snapshots/context-snapshot.md"]);
  if (value.git.files.length > 3 || new Set(value.git.files.map(row => row.path)).size !== value.git.files.length || value.git.files.some(row => !approved.has(row.path))) fail("STANDARD_PLAN_INVALID");
  return value;
}
