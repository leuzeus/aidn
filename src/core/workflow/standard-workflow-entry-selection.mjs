import schemaV19 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v19.schema.json' with { type: 'json' };
import { assertRetainedMergeConsentEntry } from './standard-retained-merge-consent.mjs';
import schemaV18 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v18.schema.json' with { type: 'json' };
import schemaV17 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v17.schema.json' with { type: 'json' };
import schemaV16 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v16.schema.json' with { type: 'json' };
import { assertRetainedPostMergeDecisionEntry } from './standard-retained-post-merge-decision.mjs';
import schemaV15 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v15.schema.json' with { type: 'json' };
import { assertRetainedPostMergeEntry } from './standard-retained-post-merge.mjs';
import schemaV14 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v14.schema.json' with { type: 'json' };
import { assertRetainedMergeCaptureEntry } from './standard-retained-merge-capture.mjs';
import schemaV13 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v13.schema.json' with { type: 'json' };
import { assertRetainedExternalMergeEntry } from './standard-retained-external-merge.mjs';
import schemaV12 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v12.schema.json' with { type: 'json' };
import { assertRetainedSessionPrOpenEntry } from './standard-retained-session-pr-open.mjs';
import schemaV11 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v11.schema.json' with { type: 'json' };
import { assertRetainedSessionIntegrationEntry } from './standard-retained-session-integration.mjs';
import schemaV10 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v10.schema.json' with { type: 'json' };
import { assertRetainedSessionDeliveryEntry } from './standard-retained-session-delivery.mjs';
import schemaV9 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v9.schema.json' with { type: 'json' };
import { assertRetainedSessionCheckpointEntry } from './standard-retained-session-checkpoint.mjs';
import schemaV8 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v8.schema.json' with { type: 'json' };
import { assertRetainedSessionClosureEntry } from './standard-retained-session-closure.mjs';
import schemaV3 from "../contracts/workflow-definition/standard-workflow-entry-selection-output.v3.schema.json" with { type: "json" };
import schemaV4 from "../contracts/workflow-definition/standard-workflow-entry-selection-output.v4.schema.json" with { type: "json" };
import schemaV5 from "../contracts/workflow-definition/standard-workflow-entry-selection-output.v5.schema.json" with { type: "json" };
import schemaV6 from "../contracts/workflow-definition/standard-workflow-entry-selection-output.v6.schema.json" with { type: "json" };
import schemaV7 from '../contracts/workflow-definition/standard-workflow-entry-selection-output.v7.schema.json' with { type: 'json' };
import { assertRetainedPromotionEntry } from './standard-retained-promotion.mjs';
import { assertRetainedCompletionEntry } from './standard-retained-completion.mjs';
import { assertRetainedClosureEntry } from "./standard-retained-closure.mjs";
import { assertRetainedAuditEntry } from "./standard-retained-audit.mjs";
import { assertRetainedVerificationEntry } from "./standard-retained-verification.mjs";
import schema from "../contracts/workflow-definition/standard-workflow-entry-selection-output.v1.schema.json" with { type: "json" };
import schemaV2 from "../contracts/workflow-definition/standard-workflow-entry-selection-output.v2.schema.json" with { type: "json" };
import { assertRetainedValidationEntry } from "./standard-retained-validation.mjs";
import admissionSchema from "../contracts/workflow-definition/standard-cycle-entry-output.v1.schema.json" with { type: "json" };
import { validateJsonSchema } from "../contracts/json-schema-validator.mjs";
import { checkShadowJson, shadowHash } from "./shadow-json.mjs";

const fail = code => { throw Object.assign(Error(code), { code }); };
export const workflowEntrySelectOperation = "workflow_entry_select";
export function standardEntryPoint(parameters = {}) {
  const value = Object.hasOwn(parameters, "entry_point") ? parameters.entry_point : "session";
  if (value === "session") return value;
  if (value?.kind === 'retained_merge_consent') {
    assertRetainedMergeConsentEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_post_merge_decision') {
    assertRetainedPostMergeDecisionEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_post_merge') {
    assertRetainedPostMergeEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_external_merge_capture') {
    assertRetainedMergeCaptureEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_external_merge') {
    assertRetainedExternalMergeEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_session_pr_open') {
    assertRetainedSessionPrOpenEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_session_integration') {
    assertRetainedSessionIntegrationEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_session_delivery') {
    assertRetainedSessionDeliveryEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_session_checkpoint') {
    assertRetainedSessionCheckpointEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_session_closure') {
    assertRetainedSessionClosureEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_promotion') {
    assertRetainedPromotionEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (value?.kind === 'retained_completion') {
    assertRetainedCompletionEntry(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? '')) fail('STANDARD_ENTRY_SESSION_REQUIRED');
    return value.kind;
  }
  if (["retained_validation", "retained_verification", "retained_audit", "retained_closure"].includes(value?.kind)) {
    (value.kind === "retained_closure" ? assertRetainedClosureEntry : value.kind === "retained_audit" ? assertRetainedAuditEntry : value.kind === "retained_verification" ? assertRetainedVerificationEntry : assertRetainedValidationEntry)(value);
    if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? "")) fail("STANDARD_ENTRY_SESSION_REQUIRED");
    return value.kind;
  }
  if (!value || typeof value !== "object" || Array.isArray(value) || Object.keys(value).sort().join(",") !== "checkpoint_operation_id,kind"
    || value.kind !== "owned_cycle" || !/^op_[a-f0-9]{40}$/.test(value.checkpoint_operation_id ?? "")) fail("STANDARD_ENTRY_POINT_INVALID");
  if (!/^S[0-9]{3,6}$/.test(parameters.session?.session_id ?? "")) fail("STANDARD_ENTRY_SESSION_REQUIRED");
  return value.kind;
}
export function assertStandardEntrySelection(value) {
  if (checkShadowJson(value) || validateJsonSchema(value, value?.contract_version === 'standard-workflow-entry-selection-output.v19' ? schemaV19 : value?.contract_version === 'standard-workflow-entry-selection-output.v18' ? schemaV18 : value?.contract_version === 'standard-workflow-entry-selection-output.v17' ? schemaV17 : value?.contract_version === 'standard-workflow-entry-selection-output.v16' ? schemaV16 : value?.contract_version === 'standard-workflow-entry-selection-output.v15' ? schemaV15 : value?.contract_version === 'standard-workflow-entry-selection-output.v14' ? schemaV14 : value?.contract_version === 'standard-workflow-entry-selection-output.v13' ? schemaV13 : value?.contract_version === 'standard-workflow-entry-selection-output.v12' ? schemaV12 : value?.contract_version === 'standard-workflow-entry-selection-output.v11' ? schemaV11 : value?.contract_version === 'standard-workflow-entry-selection-output.v10' ? schemaV10 : value?.contract_version === 'standard-workflow-entry-selection-output.v9' ? schemaV9 : value?.contract_version === 'standard-workflow-entry-selection-output.v8' ? schemaV8 : value?.contract_version === 'standard-workflow-entry-selection-output.v7' ? schemaV7 : value?.contract_version === 'standard-workflow-entry-selection-output.v6' ? schemaV6 : value?.contract_version === "standard-workflow-entry-selection-output.v5" ? schemaV5 : value?.contract_version === "standard-workflow-entry-selection-output.v4" ? schemaV4 : value?.contract_version === "standard-workflow-entry-selection-output.v3" ? schemaV3 : value?.contract_version === "standard-workflow-entry-selection-output.v2" ? schemaV2 : schema, "$", { contractKind: "workflow-definition" }).length)
    fail("STANDARD_ENTRY_SELECTION_INVALID");
  if (value.outcome !== "completed") return value;
  if (['retained_merge_consent', 'retained_completion', 'retained_promotion', 'retained_session_closure', 'retained_session_checkpoint', 'retained_session_delivery', 'retained_session_integration', 'retained_session_pr_open', 'retained_external_merge', 'retained_external_merge_capture', 'retained_post_merge', 'retained_post_merge_decision'].includes(value.observations.entry_point)) return value;
  const owned = ["owned_cycle", "retained_validation", "retained_verification", "retained_audit", "retained_closure"].includes(value.observations.entry_point), entry = value.observations.admission;
  if (owned !== value.facts.owned_cycle_continuation_requested || owned !== (entry !== null)
    || owned && (entry.outcome !== "completed" || entry.effect_status !== "no_effect"
      || entry.facts.cycle_entry_resume_allowed !== true || entry.facts.cycle_entry_creation_allowed !== false
      || entry.facts.cycle_entry_choice_required !== false || entry.observations.action !== "resume_cycle"
      || entry.observations.reason_code !== null || entry.observations.implementation_authorized !== false
      || !entry.observations.selected_cycle)
    || owned && !value.observations.continuation
    || shadowHash(value.evidence_refs) !== shadowHash(entry?.evidence_refs ?? [])) fail("STANDARD_ENTRY_SELECTION_INVALID");
  return value;
}
export function selectStandardEntry(parameters, admission = null, continuation = null) {
  const selected = value => assertStandardEntrySelection({ ...value, facts: value.outcome === 'completed' ? { retained_promotion_refresh_required: false, retained_merge_consent_requested: false, retained_pr_merge_route_requested: value.facts.retained_external_merge_requested === true || value.facts.retained_merge_consent_requested === true, ...value.facts } : value.facts });
  const point = standardEntryPoint(parameters), owned = point !== "session";
  if (['retained_merge_consent', 'retained_external_merge', 'retained_external_merge_capture', 'retained_post_merge', 'retained_post_merge_decision'].includes(point)) {
    if (admission !== null || (point === 'retained_merge_consent' ? continuation?.consent_operation_id !== parameters.entry_point.consent_operation_id : point === 'retained_post_merge_decision' ? continuation?.decision_operation_id !== parameters.entry_point.decision_operation_id : point === 'retained_post_merge' ? continuation?.fetch_operation_id !== parameters.entry_point.fetch_operation_id : point === 'retained_external_merge_capture' ? continuation?.capture_id !== parameters.entry_point.capture_id : continuation?.update_operation_id !== parameters.entry_point.update_operation_id)) fail('STANDARD_ENTRY_CONTINUATION_REQUIRED');
    return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
      outcome: 'completed', effect_status: 'no_effect', facts: { retained_external_merge_capture_requested: point === 'retained_external_merge_capture', retained_external_merge_requested: point !== 'retained_merge_consent', retained_merge_consent_requested: point === 'retained_merge_consent', retained_session_pr_open_requested: false, retained_session_integration_requested: true, retained_session_delivery_requested: false, retained_session_checkpoint_requested: false, owned_cycle_continuation_requested: true, retained_preparation_requested: true,
        retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false,
        retained_completion_requested: false, retained_promotion_requested: false, retained_session_closure_requested: true,
        session_closure_requested: true, mode_committing: true, mode_thinking: false, mode_exploring: false, cycle_work_requested: false, cycle_retained: true },
      observations: { entry_point: point, admission: null, continuation }, evidence_refs: [] });
  }
  if (point === 'retained_session_pr_open') {
    if (admission !== null || continuation?.open_operation_id !== parameters.entry_point.open_operation_id
      || parameters.entry_point.version === 2 && continuation.source_instance_sha256 !== parameters.entry_point.original_instance_sha256) fail('STANDARD_ENTRY_CONTINUATION_REQUIRED');
    return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
      outcome: 'completed', effect_status: 'no_effect', facts: { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: true, retained_session_integration_requested: true, retained_session_delivery_requested: false, retained_session_checkpoint_requested: false, owned_cycle_continuation_requested: true, retained_preparation_requested: true,
        retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false,
        retained_completion_requested: false, retained_promotion_requested: false, retained_session_closure_requested: true,
        session_closure_requested: true, mode_committing: true, mode_thinking: false, mode_exploring: false, cycle_work_requested: true, cycle_retained: true },
      observations: { entry_point: point, admission: null, continuation }, evidence_refs: [] });
  }
  if (point === 'retained_session_integration') {
    if (admission !== null || continuation?.decision_operation_id !== parameters.entry_point.decision_operation_id) fail('STANDARD_ENTRY_CONTINUATION_REQUIRED');
    return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
      outcome: 'completed', effect_status: 'no_effect', facts: { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: false, retained_session_integration_requested: true, retained_session_delivery_requested: false, retained_session_checkpoint_requested: false, owned_cycle_continuation_requested: true, retained_preparation_requested: true,
        retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false,
        retained_completion_requested: false, retained_promotion_requested: false, retained_session_closure_requested: true,
        session_closure_requested: true, mode_committing: true, mode_thinking: false, mode_exploring: false, cycle_work_requested: true, cycle_retained: true },
      observations: { entry_point: point, admission: null, continuation }, evidence_refs: [] });
  }
  if (point === 'retained_session_delivery') {
    if (admission !== null || continuation?.finalization_operation_id !== parameters.entry_point.finalization_operation_id
      || [2, 3].includes(parameters.entry_point.version) && continuation?.source_instance_sha256 !== parameters.entry_point.original_instance_sha256) fail('STANDARD_ENTRY_CONTINUATION_REQUIRED');
    return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
      outcome: 'completed', effect_status: 'no_effect', facts: { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: false, retained_session_integration_requested: false, retained_session_delivery_requested: true, retained_session_checkpoint_requested: false, owned_cycle_continuation_requested: true, retained_preparation_requested: true,
        retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false,
        retained_completion_requested: false, retained_promotion_requested: false, retained_session_closure_requested: true,
        session_closure_requested: true, mode_committing: true, mode_thinking: false, mode_exploring: false, cycle_work_requested: true, cycle_retained: true },
      observations: { entry_point: point, admission: null, continuation }, evidence_refs: [] });
  }
  if (point === 'retained_session_checkpoint') {
    if (admission !== null || continuation?.recovery_operation_id !== parameters.entry_point.recovery_operation_id) fail('STANDARD_ENTRY_CONTINUATION_REQUIRED');
    return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
      outcome: 'completed', effect_status: 'no_effect', facts: { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: false, retained_session_integration_requested: false, retained_session_delivery_requested: false, retained_session_checkpoint_requested: true, owned_cycle_continuation_requested: true, retained_preparation_requested: true,
        retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false,
        retained_completion_requested: false, retained_promotion_requested: false, retained_session_closure_requested: true,
        session_closure_requested: true, mode_committing: true, mode_thinking: false, mode_exploring: false, cycle_work_requested: true, cycle_retained: true },
      observations: { entry_point: point, admission: null, continuation }, evidence_refs: [] });
  }
  if (point === 'retained_session_closure') {
    if (admission !== null || continuation?.decision_operation_id !== parameters.entry_point.decision_operation_id
      || parameters.entry_point.version === 2 && continuation.source_instance_sha256 !== parameters.entry_point.original_instance_sha256)
      fail('STANDARD_ENTRY_CONTINUATION_REQUIRED');
    return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
      outcome: 'completed', effect_status: 'no_effect', facts: { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: false, retained_session_integration_requested: false, retained_session_delivery_requested: false, retained_session_checkpoint_requested: false, owned_cycle_continuation_requested: true, retained_preparation_requested: true,
        retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false,
        retained_completion_requested: false, retained_promotion_requested: false, retained_session_closure_requested: true,
        session_closure_requested: true, mode_committing: true, mode_thinking: false, mode_exploring: false, cycle_work_requested: true, cycle_retained: true },
      observations: { entry_point: point, admission: null, continuation }, evidence_refs: [] });
  }
  if (['retained_completion', 'retained_promotion'].includes(point)) {
    const retainedPromotion = point === 'retained_promotion';
    const refresh = retainedPromotion && parameters.entry_point.version === 2;
    if (admission !== null || (retainedPromotion
      ? refresh ? continuation?.version !== 2 || continuation.checkpoint_operation_id !== parameters.entry_point.checkpoint_operation_id
        || continuation.native_dispatch_id !== parameters.entry_point.native_dispatch_id
        : continuation?.failed_finalization_operation_id !== parameters.entry_point.failed_finalization_operation_id
      : continuation?.closure_operation_id !== parameters.entry_point.closure_operation_id)) fail('STANDARD_ENTRY_CONTINUATION_REQUIRED');
    return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
      outcome: 'completed', effect_status: 'no_effect', facts: { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: false, retained_session_integration_requested: false, retained_session_delivery_requested: false, retained_session_checkpoint_requested: false, owned_cycle_continuation_requested: true, retained_preparation_requested: true,
        retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false,
        retained_completion_requested: true, retained_promotion_requested: retainedPromotion, ...(refresh ? { retained_promotion_refresh_required: true } : {}), retained_session_closure_requested: false, mode_committing: true, mode_thinking: false, mode_exploring: false, cycle_work_requested: true, cycle_retained: true },
      observations: { entry_point: point, admission: null, continuation }, evidence_refs: [] });
  }
  if (owned) {
    if (checkShadowJson(admission) || validateJsonSchema(admission, admissionSchema, "$", { contractKind: "workflow-definition" }).length)
      fail("STANDARD_ENTRY_SELECTION_INVALID");
    if (admission.outcome !== "completed" || admission.facts.cycle_entry_resume_allowed !== true) {
      const reason = admission.observations.reason_code;
      return selected({ contract_version: 'standard-workflow-entry-selection-output.v19', operation_ref: workflowEntrySelectOperation,
        outcome: "blocked", effect_status: "no_effect", facts: {}, observations: { reason_code: /^[A-Z][A-Z0-9_]{0,127}$/.test(reason ?? "") ? reason : "STANDARD_OWNED_CYCLE_REQUIRED" }, evidence_refs: [] });
    }
    if (!admission.observations.canonical.some(row => row.path === `sessions/${parameters.session.session_id}.md`)) fail("STANDARD_ENTRY_SESSION_CHANGED");
    if (!continuation || (point === "owned_cycle" ? continuation.checkpoint_operation_id !== parameters.entry_point.checkpoint_operation_id
      : point === "retained_closure" ? continuation.decision_operation_id !== parameters.entry_point.decision_operation_id
      : point === "retained_audit" ? continuation.failed_evaluation_operation_id !== parameters.entry_point.failed_evaluation_operation_id
      : point === "retained_verification" ? continuation.audit_operation_id !== parameters.entry_point.audit_operation_id : continuation.recovery_operation_id !== parameters.entry_point.recovery_operation_id)) fail("STANDARD_ENTRY_CONTINUATION_REQUIRED");
  }
  return selected({ contract_version: 'standard-workflow-entry-selection-output.v19',
    operation_ref: workflowEntrySelectOperation, outcome: "completed", effect_status: "no_effect",
    facts: owned ? { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: false, retained_session_integration_requested: false, retained_session_delivery_requested: false, retained_session_checkpoint_requested: false, retained_session_closure_requested: false, retained_promotion_requested: false, retained_completion_requested: false, retained_preparation_requested: point.startsWith("retained_"), owned_cycle_continuation_requested: true, mode_committing: true, mode_thinking: false,
      mode_exploring: false, cycle_work_requested: true, retained_validation_requested: point === "retained_validation", retained_verification_requested: point === "retained_verification", retained_audit_requested: ["retained_audit", "retained_closure"].includes(point), retained_closure_requested: point === "retained_closure" } : { retained_external_merge_capture_requested: false, retained_external_merge_requested: false, retained_session_pr_open_requested: false, retained_session_integration_requested: false, retained_session_delivery_requested: false, retained_session_checkpoint_requested: false, retained_session_closure_requested: false, retained_promotion_requested: false, retained_completion_requested: false, retained_preparation_requested: false, owned_cycle_continuation_requested: false, retained_validation_requested: false, retained_verification_requested: false, retained_audit_requested: false, retained_closure_requested: false },
    observations: { entry_point: point, admission, ...(owned ? { continuation } : {}) }, evidence_refs: admission?.evidence_refs ?? [] });
}
