import { listGovernanceCoverageExceptions } from "../governance/concept-coverage.mjs";
import { getSourceOfTruthPolicy } from "../source-of-truth/source-of-truth-policy.mjs";

const METADATA_POLICY_VERSION = "metadata-policy-v1";

function normalizeKey(value) {
  return String(value ?? "").trim().toLowerCase().replace(/[\s-]+/g, "_");
}

function freezeDeep(value) {
  if (!value || typeof value !== "object") {
    return value;
  }
  for (const nested of Object.values(value)) {
    freezeDeep(nested);
  }
  return Object.freeze(value);
}

function policy({
  concept,
  label,
  required,
  sourceOfTruthConcept,
  evidenceTargets,
  recommended = [],
  legacyTolerated = [],
  lifecycle = "draft -> active -> verified -> archived",
  notes = "",
}) {
  const sourcePolicy = getSourceOfTruthPolicy(sourceOfTruthConcept);
  if (!sourcePolicy) {
    throw new Error(`Missing source-of-truth policy for metadata concept ${concept}: ${sourceOfTruthConcept}`);
  }
  if (!Array.isArray(evidenceTargets) || evidenceTargets.length === 0) {
    throw new Error(`Missing concept-specific evidence targets for metadata concept ${concept}`);
  }
  return freezeDeep({
    concept: normalizeKey(concept),
    label,
    policy_version: METADATA_POLICY_VERSION,
    required_fields: [...required].map(normalizeKey).filter(Boolean),
    recommended_fields: [...recommended].map(normalizeKey).filter(Boolean),
    legacy_tolerated_missing_fields: [...legacyTolerated].map(normalizeKey).filter(Boolean),
    lifecycle,
    source_of_truth_concept: sourcePolicy.concept,
    owner: sourcePolicy.owner,
    scope: sourcePolicy.scope,
    retention: sourcePolicy.retention,
    migration: sourcePolicy.migration,
    replacement: sourcePolicy.replacement,
    ...(sourcePolicy.coverage_kind ? { coverage_kind: sourcePolicy.coverage_kind } : {}),
    ...(sourcePolicy.authority_backend ? { authority_backend: sourcePolicy.authority_backend } : {}),
    evidence_targets: [...evidenceTargets],
    notes,
  });
}

const COMMON_OPERATIONAL_FIELDS = Object.freeze([
  "id",
  "type",
  "updated_at",
  "source_of_truth",
  "source_mode",
  "lifecycle_status",
]);

const GOVERNED_CONTENT_FIELDS = Object.freeze([
  "contract_version",
  "owner",
  "steward",
  "privacy_classification",
  "retention_policy",
]);

const METADATA_POLICIES = freezeDeep([
  policy({
    concept: "standard_workflow_model", label: "Packaged standard IR component catalog",
    required: ["contract_version", "component_id", "revision", "scope", "model", "specification", "bindings"],
    sourceOfTruthConcept: "standard_workflow_model",
    evidenceTargets: ["package/catalogs/standard.workflow-package.json", "src/core/contracts/workflow-definition/workflow-project.v1.schema.json", "src/application/runtime/standard-workflow-entry.mjs", "src/core/contracts/workflow-definition/standard-github-required-checks.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-review-effects-output.v2.schema.json", "src/core/contracts/workflow-definition/standard-pr-merge-qualification-proof.v1.schema.json", "src/application/runtime/standard-session-pr-merge-consent.mjs", "src/application/runtime/standard-session-pr-merge-execute.mjs", "src/adapters/runtime/local-workflow-post-merge-fetch.mjs", "src/adapters/runtime/local-workflow-post-merge-fast-forward.mjs", "src/core/contracts/workflow-definition/standard-pr-post-merge-fast-forward-plan.v1.schema.json", "tools/perf/verify-standard-post-merge-fast-forward-fixtures.mjs", "src/application/runtime/standard-session-pr-post-merge-fetch.mjs", "src/core/contracts/workflow-definition/standard-pr-post-merge-fetch-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-pr-post-merge-alignment-output.v1.schema.json", "tools/perf/verify-standard-post-merge-fetch-fixtures.mjs", "src/core/contracts/workflow-definition/standard-pr-merge-execute-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-pr-merge-execute-output.v2.schema.json", "src/core/contracts/workflow-definition/standard-pr-checks-accept-output.v1.schema.json", "src/adapters/runtime/standard-host-authority.mjs", "src/core/contracts/workflow-definition/standard-workflow-execution.v1.schema.json", "src/core/contracts/workflow-definition/standard-workflow-action.v1.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-result.v1.schema.json", "tools/perf/verify-standard-ordinary-entry-fixtures.mjs", "src/core/contracts/workflow-definition/github-review-evidence.v2.schema.json", "src/core/contracts/workflow-definition/github-pr-observation-request.v2.schema.json", "src/core/contracts/workflow-definition/github-pr-observation-output.v2.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-review-content-output.v1.schema.json", "tools/perf/verify-github-review-content-fixtures.mjs", "src/adapters/git-provider/github-observation-transport.mjs", "src/adapters/git-provider/github-process-tree-transport.mjs", "tools/perf/verify-github-process-tree-transport-fixtures.mjs", "tools/perf/verify-github-observation-async-fixtures.mjs", "src/adapters/git-provider/github-review-evidence.mjs", "src/application/runtime/standard-session-pr-review-authority.mjs", "src/application/runtime/standard-session-pr-review-observe.mjs", "src/core/contracts/workflow-definition/github-review-evidence-request.v1.schema.json", "src/core/contracts/workflow-definition/github-review-evidence.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-review-observe-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-review-observe-output.v1.schema.json", "tools/perf/verify-github-review-evidence-fixtures.mjs", "tools/perf/verify-standard-session-pr-review-fixtures.mjs", "src/core/contracts/workflow-definition/github-push-preparation.v1.schema.json", "src/adapters/git-provider/github-session-push.mjs", "tools/perf/verify-github-session-push-fixtures.mjs", "src/application/runtime/standard-session-pr-successor-authority.mjs", "src/application/runtime/standard-session-pr-checkpoint.mjs", "src/application/runtime/standard-session-pr-update-push.mjs", "src/core/contracts/workflow-definition/standard-session-pr-checkpoint-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-checkpoint-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-checkpoint-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-update-push-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-update-push-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-update-push-output.v1.schema.json", "tools/perf/verify-standard-process-binding-input-fixtures.mjs", "tools/perf/standard-session-pr-successor-fixture-lib.mjs", "tools/perf/verify-standard-session-pr-successor-fixtures.mjs", "src/application/runtime/standard-session-pr-record.mjs", "src/application/runtime/standard-session-pr-record-authority.mjs", "src/core/workflow/standard-session-pr-record.mjs", "src/core/contracts/workflow-definition/standard-session-pr-record-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-record-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-record-output.v1.schema.json", "tools/perf/verify-standard-session-pr-record-fixtures.mjs", "tools/perf/verify-standard-session-pr-record-authority-fixtures.mjs", "src/application/runtime/standard-session-pr-open.mjs", "src/adapters/git-provider/github-pull-request-open.mjs", "src/core/contracts/workflow-definition/standard-session-pr-open-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-open-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-open-output.v1.schema.json", "src/core/contracts/workflow-definition/github-pr-open-request.v1.schema.json", "src/core/contracts/workflow-definition/github-pr-open-plan.v1.schema.json", "src/core/contracts/workflow-definition/github-pr-link.v1.schema.json", "tools/perf/verify-github-pr-open-fixtures.mjs", "tools/perf/verify-standard-session-pr-open-fixtures.mjs", "src/application/runtime/standard-session-push.mjs", "src/adapters/runtime/local-workflow-session-push.mjs", "src/core/contracts/workflow-definition/standard-session-push-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-push-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-push-output.v1.schema.json", "tools/perf/verify-standard-session-push-fixtures.mjs", "src/application/runtime/standard-session-pr-admission.mjs", "src/core/contracts/workflow-definition/standard-session-pr-admission-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-admission-output.v1.schema.json", "tools/perf/verify-standard-session-pr-admission-fixtures.mjs", "src/application/runtime/standard-session-branch-integration.mjs", "src/application/runtime/standard-session-branch-integration-authority.mjs", "src/core/workflow/standard-session-branch-integration-decision.mjs", "src/core/contracts/workflow-definition/process-decision-inbox.v6.schema.json", "tools/perf/verify-standard-session-branch-integration-human-fixtures.mjs", "tools/perf/verify-standard-session-branch-integration-port-fixtures.mjs", "tools/perf/verify-standard-session-branch-integration-authority-fixtures.mjs", "src/application/runtime/standard-session-delivery-checkpoint.mjs", "src/application/runtime/standard-session-preclose-checkpoint.mjs", "tools/perf/verify-standard-session-preclose-checkpoint-fixtures.mjs", "tools/perf/verify-standard-session-closure-human-fixtures.mjs", "tools/perf/verify-standard-session-closure-context-fixtures.mjs", "src/application/runtime/standard-session-closure-review.mjs", "src/application/runtime/standard-session-closure-authority.mjs", "src/application/runtime/standard-session-close-record.mjs", "src/application/runtime/standard-session-close-checkpoint.mjs", "src/application/runtime/standard-session-close-hook.mjs", "src/core/workflow/standard-session-close-render.mjs", "src/application/runtime/standard-session-closure-context.mjs", "src/core/workflow/standard-session-closure-decision.mjs", "src/core/contracts/workflow-definition/process-decision-inbox.v5.schema.json", "tools/perf/verify-standard-drift-session-scope-fixtures.mjs", "tools/perf/verify-standard-session-close-admission-fixtures.mjs", "src/application/runtime/close-session-admit-use-case.mjs", "src/application/runtime/close-session-context-service.mjs", "src/core/contracts/workflow-definition/standard-session-close-admission-output.v1.schema.json", "tools/perf/verify-standard-baseline-promotion-checkpoint-contract-fixtures.mjs", "src/application/runtime/standard-baseline-promotion-checkpoint.mjs", "src/core/contracts/workflow-definition/standard-baseline-promotion-checkpoint-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-baseline-promotion-checkpoint-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-baseline-promotion-checkpoint-output.v1.schema.json", "tools/perf/verify-standard-cycle-terminal-checkpoint-contract-fixtures.mjs", "src/application/runtime/standard-cycle-terminal-checkpoint.mjs", "src/core/contracts/workflow-definition/standard-cycle-terminal-checkpoint-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-terminal-checkpoint-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-terminal-checkpoint-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-git-checkpoint-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-git-checkpoint-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-git-checkpoint-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-workflow-catalog.v1.schema.json", "src/core/contracts/workflow-definition/standard-workflow-catalog.v2.schema.json", "src/core/contracts/workflow-definition/standard-workflow-catalog.v3.schema.json", "src/application/runtime/standard-workflow-composition.mjs", "tools/perf/verify-standard-workflow-composition-fixtures.mjs", "src/core/contracts/workflow-definition/standard-workflow-startup-catalog.v1.schema.json", "src/core/contracts/workflow-definition/standard-workflow-model-source.v1.schema.json", "src/core/workflow/standard-workflow-model-catalog.mjs", "src/application/runtime/standard-workflow-startup-composition.mjs", "tools/perf/verify-standard-workflow-model-fixtures.mjs", "src/core/contracts/workflow-definition/standard-cycle-create-catalog.v1.schema.json", "src/application/runtime/standard-workflow-cycle-composition.mjs", "tools/perf/verify-standard-workflow-cycle-fixtures.mjs"],
    lifecycle: "authored -> verified package component; full standard delivery is independent",
    recommended: ["evaluator_ref", "observed_subject", "evidence_refs", "transition_policy_ref", "capability_ref"],
    notes: "Exact model/catalog hashes and SPEC/skill/code identities are retained by the trusted host source descriptor. Its hash participates in host scope and its body enters signed operation snapshots. Existing instances retain their model; changed package bindings require a new explicit source revision, never silent conversion or runtime repair.",
  }),
  policy({
    concept: "native_allocation_journal", label: "Authenticated native allocation state",
    required: ["contract_version", "journal_id", "instance_id", "scope_id", "model_sha256", "revision", "key_id", "authentication"],
    sourceOfTruthConcept: "native_allocation_journal",
    evidenceTargets: ["src/core/contracts/workflow-definition/standard-workflow-native-action.v2.schema.json","src/core/contracts/workflow-definition/standard-workflow-native-result.v2.schema.json","tools/perf/standard-native-post-assignment-entry-fixture-lib.mjs","src/application/runtime/standard-workflow-native-entry.mjs","src/core/contracts/workflow-definition/standard-workflow-native-action.v1.schema.json","src/core/contracts/workflow-definition/standard-workflow-native-result.v1.schema.json","tools/perf/standard-native-entry-fixture-lib.mjs","src/application/runtime/standard-native-allocation-reconciliation.mjs","src/core/workflow/native-allocation-reconciliation-record.mjs","src/core/contracts/workflow-definition/native-allocation-reconciliation-record.v1.schema.json","src/application/runtime/native-reconciliation-history.mjs","src/application/runtime/standard-workflow-artifacts.mjs","tools/perf/native-reconciliation-producer-fixture-lib.mjs","tools/perf/native-reconciliation-kernel-fixture-lib.mjs","src/core/workflow/native-allocation-reconciliation.mjs","src/core/contracts/workflow-definition/native-allocation-reconciliation-request.v1.schema.json","src/core/contracts/workflow-definition/native-allocation-reconciliation-grant.v1.schema.json","src/core/contracts/workflow-definition/native-allocation-reconciliation-receipt.v1.schema.json","src/core/contracts/workflow-definition/native-allocation-journal.v4.schema.json","tools/perf/native-owner-disposition-fixture-lib.mjs","src/adapters/runtime/standard-host-authority.mjs","src/core/workflow/native-owner-disposition.mjs","src/application/runtime/local-native-owner-retirement.mjs","src/application/runtime/standard-native-owner-disposition.mjs","src/core/contracts/workflow-definition/native-owner-disposition-plan.v1.schema.json","src/core/contracts/workflow-definition/native-owner-disposition-record.v1.schema.json","src/core/contracts/workflow-definition/native-owner-disposition-receipt.v1.schema.json","src/core/contracts/workflow-definition/native-owner-disposition-authorization-request.v1.schema.json","src/core/contracts/workflow-definition/native-allocation-assessment.v1.schema.json","src/core/workflow/native-allocation-assessment.mjs","src/application/runtime/standard-native-allocation-assessment.mjs","tools/perf/native-allocation-assessment-fixture-lib.mjs","tools/perf/verify-native-dispatch-provenance-fixtures.mjs","src/core/contracts/workflow-definition/native-dispatch-record.v1.schema.json","src/core/workflow/native-dispatch-record.mjs","src/application/runtime/native-dispatch-provenance.mjs","src/core/contracts/workflow-definition/native-allocation-journal.v2.schema.json","src/core/contracts/workflow-definition/native-allocation-journal.v3.schema.json","src/core/contracts/workflow-definition/native-authorization-epoch-request.v2.schema.json","src/core/contracts/workflow-definition/native-authorization.v1.schema.json","src/core/contracts/workflow-definition/native-resource-closure.v1.schema.json","src/core/contracts/workflow-definition/native-authorization-epoch-request.v1.schema.json","src/core/contracts/workflow-definition/native-authorization-epoch-grant.v1.schema.json","src/core/workflow/native-authorization-epoch.mjs","src/application/runtime/native-authorization-epochs.mjs","tools/perf/native-authorization-epoch-fixture-lib.mjs","src/core/contracts/workflow-definition/process-data-bindings.v2.schema.json","src/core/contracts/workflow-definition/process-data-bindings.v3.schema.json","src/core/contracts/workflow-definition/process-resolved-input.v2.schema.json","src/core/contracts/workflow-definition/standard-cycle-work-report.v1.schema.json","src/core/contracts/workflow-definition/standard-cycle-work-output.v1.schema.json","src/core/workflow/standard-cycle-work.mjs","src/core/contracts/workflow-definition/standard-cycle-readiness-output.v1.schema.json","src/core/contracts/workflow-definition/standard-cycle-implementation-plan.v1.schema.json","src/application/runtime/standard-cycle-implementation.mjs","src/core/contracts/workflow-definition/standard-cycle-plan-proposal.v1.schema.json","src/core/workflow/native-activity-output.mjs","src/application/runtime/standard-cycle-plan-context.mjs","tools/perf/cycle-planning-fixture-lib.mjs","src/core/contracts/workflow-definition/native-allocation-journal.v1.schema.json","src/application/runtime/journaled-native-allocation.mjs","src/application/runtime/native-allocation-worker-authority.mjs","src/application/runtime/native-allocation-evidence.mjs","src/application/runtime/native-allocation-controls.mjs","tools/perf/verify-agentic-process-execution-fixtures.mjs","tools/perf/verify-workflow-record-storage-fixtures.mjs","src/core/contracts/workflow-definition/native-owner-disposition-plan.v2.schema.json","src/core/contracts/workflow-definition/native-owner-disposition-authorization-request.v2.schema.json","src/core/contracts/workflow-definition/native-owner-disposition-receipt.v2.schema.json","src/core/contracts/workflow-definition/native-owner-disposition-record.v2.schema.json","tools/perf/native-post-assignment-owner-fixture-lib.mjs","tools/perf/native-post-assignment-owner-contract-fixture-lib.mjs","src/core/contracts/workflow-definition/native-post-assignment-assessment.v1.schema.json","src/core/workflow/native-post-assignment-assessment.mjs","src/application/runtime/standard-native-post-assignment-assessment.mjs","tools/perf/native-post-assignment-assessment-fixture-lib.mjs","src/core/contracts/workflow-definition/native-allocation-reconciliation-request.v2.schema.json","src/core/contracts/workflow-definition/native-allocation-reconciliation-grant.v2.schema.json","src/core/contracts/workflow-definition/native-allocation-reconciliation-receipt.v2.schema.json","src/core/contracts/workflow-definition/native-allocation-journal.v5.schema.json","src/core/contracts/workflow-definition/native-allocation-reconciliation-record.v2.schema.json","tools/perf/native-post-assignment-reconciliation-contract-fixture-lib.mjs","tools/perf/native-post-assignment-reconciliation-fixture-lib.mjs"],
    lifecycle: "explicit expired-unused initial epoch may precede allocation reservation; allocation reserved -> closed|failed|unresolved; Native dispatch reserved/running -> returned|threw; Native owner disposition intent -> acquired -> retired -> confirmed; Native reconciliation audit intent -> acquired -> committed -> confirmed; closed or returned is not workflow success or all-resource closure",
    notes: "Private v4 reconciliation preserves exact legacy origins, failed phases and original debits. The private producer requires exact operator permission and independently authenticated Native scope closure/final accounting, with signed preimages/proposals, durable attempts, fence/CAS and retained commit acknowledgement. Active history requires the confirmed audit and physical old-owner archive; a typed receipt alone is insufficient. New Native execution needs a separate later finite epoch; reconciliation supplies no business effect, retry or global resource-closure permission. Native owner disposition subrecords retain exact signed plans, operator grants, bounded complete attempts, fence intentions and immutable physical-retirement receipts; original allocation/dispatch bytes and unknown accounting remain unchanged. Allocation records additionally require their typed allocations array. Native dispatch subrecords require exact authority/intent, original process identity, owner/fence intentions and physical lease declarations; returned or released evidence supplies no recovery or all-resource-closure verdict. Host MAC binds scope, generation, original ceilings, observed response identities/storage debit and exact protected checkpoint/closure hashes. The ephemeral capability enters only the fixed trusted worker's private bounded IPC, never authored configuration, model processes or retained output. Explicit continuation authenticates closed history and later controls; the opt-in standard-mixed.v1 authority also verifies operation receipts under one scope and existing local effect owner. It retains contributions and creates fresh sessions. Unknown accounting blocks. Explicit epoch activation retains the original signed v1 journal, original grant, every later grant and cumulative debit. Its separate trusted source must verify fresh approval and complete resource closure; hashes or approved booleans do not authenticate those facts. Native epoch continuation grants no business permission, failed/unknown retry, anti-rollback, full standard model or native OS qualification.",
  }),
  policy({
    concept: "process_control_inbox", label: "Authenticated process control source",
    required: ["contract_version", "inbox_id", "source_ref", "request", "source", "delivery", "phase", "delivered_instance_sha256", "key_id", "authentication"],
    sourceOfTruthConcept: "process_control_inbox",
    evidenceTargets: ["src/core/contracts/workflow-definition/process-control-inbox.v1.schema.json", "src/core/contracts/workflow-definition/process-control-inbox.v2.schema.json", "src/core/contracts/workflow-definition/process-control-inbox.v3.schema.json", "src/core/contracts/workflow-definition/process-control-reservation.v1.schema.json", "src/application/runtime/standard-session-pr-pretriage-merge.mjs", "src/core/contracts/workflow-definition/process-pr-review-payload.v1.schema.json", "src/core/contracts/workflow-definition/github-pr-review-event.v1.schema.json", "src/core/contracts/workflow-definition/process-control-source.v1.schema.json", "src/core/contracts/workflow-definition/process-control-request.v1.schema.json", "src/application/runtime/standard-workflow-control-inbox.mjs", "src/application/runtime/standard-session-pr-review-control-source.mjs", "src/application/runtime/standard-session-pr-review-receive.mjs", "src/core/contracts/workflow-definition/standard-session-pr-review-receive-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-pr-review-receive-output.v1.schema.json", "tools/perf/verify-standard-pr-review-control-fixtures.mjs", "tools/perf/verify-standard-workflow-control-fixtures.mjs"],
    lifecycle: "reserved -> delivered; accepted canonical events survive a missing inbox acknowledgement",
    notes: "Source event identity is deduplicated, source and context are bound before delivery, and MAC authentication is distinct from content hashes. Explicit v2 PR captures also require the complete payload, authenticated event actor/revision and repository/PR/head/base identities. Payload verification is version-specific; historical v1 claims acquire no payload. Later events do not change the retained delivery checkpoint. No source absence, refusal, cancellation, stale event, mere allocation closure or content availability grants workflow success.",
  }),
  policy({
    concept: "process_decision_inbox", label: "Authenticated human decision source",
    required: ["contract_version", "inbox_id", "operation_id", "source_ref", "source", "phase", "receipt_sha256", "key_id", "authentication"],
    sourceOfTruthConcept: "process_decision_inbox",
    evidenceTargets: ["src/core/contracts/workflow-definition/standard-codex-form-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-codex-form-input-binding.v1.schema.json", "src/adapters/workflow-console/codex-form-input-store.mjs", "tools/perf/verify-codex-form-input-fixtures.mjs", "src/core/contracts/workflow-definition/standard-cycle-entry-choice-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-entry-choice-subject.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-entry-choice-question.v1.schema.json", "src/core/contracts/workflow-definition/human-cycle-entry-choice.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-entry-choice-output.v1.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v19.schema.json", "src/core/contracts/workflow-definition/standard-spike-question.v2.schema.json", "src/core/contracts/workflow-definition/human-spike-decision.v2.schema.json", "src/core/contracts/workflow-definition/standard-spike-decision-output.v2.schema.json", "src/core/contracts/workflow-definition/standard-spike-selection-output.v1.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v20.schema.json", "src/core/contracts/workflow-definition/standard-mode-work-observation-output.v2.schema.json", "src/core/workflow/standard-cycle-entry-choice.mjs", "src/application/runtime/standard-cycle-entry-choice-context.mjs", "tools/perf/verify-standard-cycle-choice-fixtures.mjs", "src/core/contracts/workflow-definition/standard-pr-external-merge-disposition-question.v1.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v16.schema.json", "src/core/contracts/workflow-definition/standard-pr-review-resolution-exception-question.v1.schema.json", "src/core/contracts/workflow-definition/standard-pr-merge-consent-question.v1.schema.json", "src/core/contracts/workflow-definition/standard-pr-merge-consent-question.v2.schema.json", "src/core/contracts/workflow-definition/human-pr-merge-consent.v1.schema.json", "src/core/contracts/workflow-definition/standard-pr-post-merge-decision-question.v1.schema.json", "src/core/contracts/workflow-definition/human-pr-post-merge-decision.v1.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v15.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v14.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v18.schema.json", "src/core/contracts/workflow-definition/human-pr-review-resolution-exception.v1.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v13.schema.json", "src/core/workflow/standard-drift-objective-review.mjs", "src/core/contracts/workflow-definition/standard-drift-recovery-plan.v2.schema.json", "src/core/contracts/workflow-definition/standard-drift-recovery-question.v2.schema.json", "src/core/contracts/workflow-definition/human-drift-recovery-decision.v2.schema.json", "src/application/runtime/standard-drift-objective-disposition.mjs", "src/application/runtime/standard-drift-objective-completion.mjs", "src/application/runtime/standard-drift-route.mjs", "src/core/contracts/workflow-definition/standard-drift-route-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-drift-recovery-plan.v3.schema.json", "src/core/contracts/workflow-definition/standard-drift-objective-disposition.v1.schema.json", "src/core/contracts/workflow-definition/standard-drift-objective-disposition.v2.schema.json", "src/core/contracts/workflow-definition/standard-drift-finalize-plan.v4.schema.json", "src/core/workflow/standard-drift-retained-objective.mjs", "src/application/runtime/standard-retained-objective-completion.mjs", "src/core/contracts/workflow-definition/standard-retained-promotion-entry.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-promotion-proof.v1.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-selection-output.v7.schema.json", "src/core/contracts/workflow-definition/standard-baseline-promotion-hook-plan.v2.schema.json", "src/application/runtime/standard-retained-promotion-source.mjs", "src/core/workflow/standard-retained-promotion.mjs", "tools/perf/verify-standard-retained-promotion-fixtures.mjs", "tools/perf/verify-standard-retained-objective-fixtures.mjs", "src/core/contracts/workflow-definition/process-decision-inbox.v12.schema.json", "src/application/runtime/standard-session-branch-integration.mjs", "src/application/runtime/standard-session-branch-integration-authority.mjs", "src/core/workflow/standard-session-branch-integration-decision.mjs", "src/core/contracts/workflow-definition/process-decision-inbox.v6.schema.json", "tools/perf/verify-standard-session-branch-integration-human-fixtures.mjs", "tools/perf/verify-standard-session-branch-integration-port-fixtures.mjs", "tools/perf/verify-standard-session-branch-integration-authority-fixtures.mjs", "src/core/contracts/workflow-definition/process-decision-inbox.v2.schema.json", "src/core/contracts/workflow-definition/human-drift-recovery-decision.v1.schema.json", "src/core/contracts/workflow-definition/standard-drift-recovery-plan.v1.schema.json", "src/application/runtime/standard-drift-recovery.mjs", "tools/perf/verify-drift-recovery-fixtures.mjs", "src/core/workflow/standard-mode-work-continuation.mjs", "src/core/contracts/workflow-definition/process-decision-inbox.v10.schema.json", "src/core/contracts/workflow-definition/standard-mode-work-question.v2.schema.json", "src/core/contracts/workflow-definition/human-mode-work-decision.v2.schema.json", "src/core/contracts/workflow-definition/standard-mode-work-decision-output.v2.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v21.schema.json", "src/core/contracts/workflow-definition/process-decision-inbox.v1.schema.json", "src/core/contracts/workflow-definition/human-mode-decision.v1.schema.json", "src/core/contracts/workflow-definition/standard-mode-question.v1.schema.json", "src/application/runtime/standard-workflow-human-decisions.mjs", "tools/perf/verify-standard-workflow-mode-fixtures.mjs"],
    lifecycle: "reserved -> receipted; source and operation identity remain immutable",
    recommended: ["question_sha256", "subject_sha256", "source_event_id", "authority_id"],
    notes: "Protected Codex form inputs and their signed source bindings are private derived provenance, not canonical receipts or permission. Expired R09 challenge renewal preserves the original input and requires authenticated lineage, an identical full business subject and current enrollment/choice permission. Private SPIKE inbox v11 binds explicit cycle/mode/branch choices without product or Native authority. Deduplicate authority/source-kind/source-event identity across operations. Existing captures retain v1-v5; separate explicit session-branch integration decisions use v6 without converting history. Integration consent is not an integration effect or PR authorization. Bind subject, exact question, proposed changes and choice through a trusted verifier. A MAC retains that capture; it does not itself establish human identity, native isolation or provider authentication. Logical decision-source evidence resolves to the immutable source member, not the mutable acknowledgement envelope. Recovery selection leaves actual recovery effects and R05 completion pending.",
  }),
  policy({
    concept: "process_operation_journal", label: "Authenticated operation journal",
    required: ["contract_version", "operation_id", "revision", "phase", "preview", "intent", "grant", "owner", "results", "key_id", "authentication"],
    sourceOfTruthConcept: "process_operation_journal",
    evidenceTargets: ["src/core/workflow/standard-retained-merge-consent.mjs", "src/application/runtime/standard-retained-merge-consent-source.mjs", "src/core/contracts/workflow-definition/standard-retained-merge-consent-entry.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-merge-consent-proof.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-merge-consent-continuation.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-merge-capture-selection.v4.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-selection-output.v19.schema.json", "tools/perf/verify-standard-retained-merge-consent-fixtures.mjs", "src/core/contracts/workflow-definition/standard-retained-post-merge-decision-entry.v2.schema.json", "src/core/contracts/workflow-definition/standard-retained-post-merge-decision-proof.v2.schema.json", "src/application/runtime/standard-accepted-post-merge-decision-source.mjs", "tools/perf/verify-standard-accepted-post-merge-fixtures.mjs", "src/application/runtime/standard-retained-post-merge-continuity.mjs", "src/core/workflow/standard-retained-post-merge.mjs", "src/application/runtime/standard-retained-post-merge-decision-source.mjs", "src/core/workflow/standard-retained-post-merge-decision.mjs", "src/core/contracts/workflow-definition/standard-retained-post-merge-decision-entry.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-post-merge-decision-proof.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-merge-capture-selection.v3.schema.json", "src/application/runtime/standard-checkpointed-promotion-source.mjs", "src/core/contracts/workflow-definition/standard-retained-promotion-entry.v2.schema.json", "src/core/contracts/workflow-definition/standard-retained-promotion-proof.v2.schema.json", "src/core/contracts/workflow-definition/standard-workflow-catalog.v8.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-selection-output.v18.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-selection-output.v17.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-selection-output.v16.schema.json", "src/application/runtime/standard-retained-post-merge-source.mjs", "src/application/runtime/standard-retained-aligned-post-merge-source.mjs", "src/application/runtime/standard-retained-pr-opening-history.mjs", "src/core/contracts/workflow-definition/standard-retained-post-merge-entry.v2.schema.json", "src/core/contracts/workflow-definition/standard-retained-post-merge-proof.v2.schema.json", "src/core/contracts/workflow-definition/standard-retained-post-merge-entry.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-post-merge-proof.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-merge-capture-selection.v2.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-selection-output.v15.schema.json", "src/core/workflow/standard-retained-merge-capture.mjs", "src/application/runtime/standard-retained-merge-capture-source.mjs", "src/core/contracts/workflow-definition/standard-retained-merge-capture-entry.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-merge-capture-proof.v1.schema.json", "src/core/contracts/workflow-definition/standard-retained-merge-capture-selection.v1.schema.json", "src/core/contracts/workflow-definition/standard-workflow-entry-selection-output.v14.schema.json", "src/core/contracts/workflow-definition/standard-pr-external-merge-disposition-input.v3.schema.json", "src/core/contracts/workflow-definition/standard-pr-external-merge-disposition-question.v3.schema.json", "tools/perf/verify-standard-retained-external-merge-fixtures.mjs", "src/application/runtime/standard-session-close-recovery.mjs", "src/application/runtime/standard-session-recovery-entry.mjs", "src/application/runtime/standard-session-recovery-writer.mjs", "src/adapters/runtime/standard-session-close-recovery-store.mjs", "src/core/workflow/standard-session-close-recovery.mjs", "tools/perf/verify-standard-session-recovery-fixtures.mjs", "tools/perf/verify-standard-session-recovery-storage-fixtures.mjs", "src/core/contracts/workflow-definition/standard-session-close-recovery.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-close-recovery-record.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-close-recovery-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-session-close-recovery-result.v1.schema.json", "src/core/contracts/workflow-definition/standard-validation-launch-recovery.v1.schema.json", "src/core/contracts/workflow-definition/standard-validation-launch-recovery-record.v1.schema.json", "src/core/contracts/workflow-definition/standard-validation-launch-recovery-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-validation-launch-recovery-result.v1.schema.json", "src/application/runtime/standard-validation-launch-recovery.mjs", "src/application/runtime/standard-validation-recovery-entry.mjs", "src/application/runtime/standard-validation-recovery-writer.mjs", "src/adapters/runtime/standard-validation-launch-recovery-store.mjs", "src/core/workflow/standard-validation-launch-recovery.mjs", "tools/perf/verify-standard-validation-recovery-fixtures.mjs", "src/application/runtime/standard-retained-validation-source.mjs", "src/core/workflow/standard-retained-validation.mjs", "tools/perf/verify-standard-retained-validation-fixtures.mjs", "tools/perf/verify-standard-validation-recovery-storage-fixtures.mjs", "src/core/contracts/workflow-definition/standard-pr-post-merge-complete-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-pr-post-merge-question-recovery-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-pr-post-merge-question-recovery-plan.v1.schema.json", "src/application/runtime/standard-post-merge-continuity.mjs", "src/core/contracts/workflow-definition/process-dispatch-record.v2.schema.json", "tools/perf/standard-operation-write-disposition-fixture-lib.mjs", "src/application/runtime/standard-reconciliation-inventory.mjs", "src/core/workflow/process-reconciliation-inventory.mjs", "src/core/contracts/workflow-definition/process-reconciliation-inventory.v1.schema.json", "src/core/contracts/workflow-definition/process-owner-observation.v1.schema.json", "src/application/runtime/standard-operation-disposition.mjs", "src/core/contracts/workflow-definition/process-operation-control-intent.v1.schema.json", "src/application/runtime/standard-dispatch-context.mjs", "src/application/runtime/local-artifact-resource-fence.mjs", "src/application/runtime/local-artifact-owner-retirement.mjs", "src/adapters/runtime/local-process-identity.mjs", "src/adapters/runtime/process-dispatch-record-store.mjs", "src/core/workflow/process-dispatch-record.mjs", "tools/perf/verify-standard-operation-disposition-fixtures.mjs", "src/core/contracts/workflow-definition/process-dispatch-record.v1.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition-plan.v1.schema.json", "src/core/contracts/workflow-definition/process-disposition-authorization-request.v2.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition-plan.v2.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition.v1.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition.v2.schema.json", "src/application/runtime/standard-handoff-continuation.mjs", "src/core/contracts/workflow-definition/process-operation-disposition.v3.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition.v4.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition.v5.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition-plan.v3.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition-plan.v4.schema.json", "src/core/contracts/workflow-definition/process-operation-disposition-plan.v5.schema.json", "src/core/contracts/workflow-definition/process-disposition-authorization-request.v3.schema.json", "src/core/contracts/workflow-definition/process-disposition-authorization-request.v4.schema.json", "src/core/contracts/workflow-definition/process-disposition-authorization-request.v5.schema.json", "src/core/workflow/process-operation-disposition.mjs", "tools/perf/verify-standard-pr-incident-continuation-contract-fixtures.mjs", "tools/perf/verify-standard-handoff-disposition-fixtures.mjs", "tools/perf/verify-standard-artifact-disposition-owner-fixtures.mjs", "src/core/contracts/workflow-definition/local-artifact-resource-fence.v1.schema.json", "src/core/contracts/workflow-definition/process-disposition-authorization-request.v1.schema.json", "src/core/contracts/workflow-definition/process-disposition-authorization-grant.v1.schema.json", "src/core/contracts/workflow-definition/process-disposition-authorization-grant.v2.schema.json", "tools/perf/verify-standard-reconciliation-inventory-fixtures.mjs", "src/lib/fs/exact-file-identity.mjs", "src/application/runtime/standard-pr-triage-source.mjs", "src/application/runtime/standard-pr-triage-context.mjs", "src/core/workflow/standard-pr-triage.mjs", "tools/perf/verify-standard-pr-triage-fixtures.mjs", "src/core/contracts/workflow-definition/standard-cycle-plan-proposal.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-plan-record-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-planning-output.v1.schema.json", "src/application/runtime/standard-cycle-plan-record.mjs", "tools/perf/cycle-planning-fixture-lib.mjs", "src/core/contracts/workflow-definition/standard-cycle-checkpoint-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-checkpoint-output.v1.schema.json", "src/application/runtime/standard-cycle-checkpoint.mjs", "tools/perf/verify-standard-workflow-cycle-fixtures.mjs", "src/core/contracts/workflow-definition/standard-drift-cycle-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-drift-cycle-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-context-plan.v2.schema.json", "src/core/contracts/workflow-definition/standard-cycle-initialize-plan.v2.schema.json", "src/application/runtime/standard-drift-cycle.mjs", "tools/perf/drift-cycle-fixture-lib.mjs", "src/core/contracts/workflow-definition/standard-drift-change-request-plan.v1.schema.json", "src/application/runtime/standard-drift-change-request.mjs", "tools/perf/verify-drift-recovery-fixtures.mjs", "src/core/contracts/workflow-definition/standard-drift-finalize-plan.v3.schema.json", "src/core/contracts/workflow-definition/standard-cycle-close-hook-output.v2.schema.json", "src/core/contracts/workflow-definition/standard-cycle-close-renewal-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-cycle-close-selection-output.v1.schema.json", "tools/perf/cycle-close-renewal-fixture-lib.mjs", "src/core/contracts/workflow-definition/standard-drift-finalize-plan.v2.schema.json", "src/core/contracts/workflow-definition/process-data-bindings.v3.schema.json", "src/core/contracts/workflow-definition/process-operation-journal.v1.schema.json", "src/core/contracts/workflow-definition/standard-operation-preview.v1.schema.json", "src/application/runtime/standard-workflow-operation-host.mjs", "tools/perf/verify-standard-workflow-host-fixtures.mjs", "tools/perf/verify-workflow-record-storage-fixtures.mjs"],
    lifecycle: "staged -> dispatching -> receipted; retained uncertainty requires explicit reconciliation; derived retained-resource inventory grants neither closure nor authority",
    notes: "New process-dispatch-record.v2 retains signed normal-writer owner/fence intentions before fence CAS or lock creation. V1 remains readable without conversion. A proposed token is neither a lease nor authority or external-closure proof; incomplete reservations remain UNKNOWN. Standalone legacy writers and Native/H/control/Git/provider discovery remain separate. Private process-operation-control-intent.v1 is retained operation-journal control evidence: proposed fence tokens and OS identities, exact subject/grant/inventory/receipt/debits are durable before acquisition. Its historical reservations never renew permission or prove external closure; bounded CAS retains every attempt without purge. SPIKE evidence belongs to this operation host: immutable local .aidn/runtime/standard-workflow/evidence/spike-<plan-sha256>-{hook,sync}.json blobs retain serialized hook and canonical-projection sync results; historical selective-import stdout remains unchanged, referenced with byte count and SHA256. This applies in dual/db-only (historical FILES evidence is retained); absent evidence is unavailable, never reconstructed or replaced by a projection, and no automatic purge is allowed. Opaque business payload stays outside reducer events. Versioned process-resolved-input.v1/v2 is part of the signed preview; v2 also resolves explicit activity inputs, with bounded source references, hashes and fixed operation normalization. The host signs exact input/output hashes and receipt; key bytes never enter the project journal. Existing artifact CAS/projection is reused. Private cycle/context plans v2 bind metadata preimages and preserve classification/linkage; physical projections are checked before confirmation. Recovery checkpoint observation is read-only and does not authenticate the identity of the external committer. No human/provider authentication, anti-rollback storage or process-tree termination proof follows from a MAC or PID.",
  }),
  policy({
    concept: "process_local_effect_owner", label: "Local process operation owner",
    required: ["contract_version", "token", "pid", "scope_sha256", "plan_sha256", "created_at"],
    sourceOfTruthConcept: "process_local_effect_owner",
    evidenceTargets: ["src/core/contracts/workflow-definition/process-local-effect-owner.v1.schema.json", "src/application/runtime/standard-workflow-artifacts.mjs", "tools/perf/verify-standard-workflow-ports-fixtures.mjs"],
    lifecycle: "absent -> acquired -> released|retained for explicit reconciliation",
    notes: "Cooperative local collision guard shared by mutating business ports and opt-in mixed native allocations. No admission, distributed fence or authenticated effect-completion evidence follows from a PID, token or timestamp. Retain on unknown effects or native termination without automatic takeover.",
  }),
  policy({
    concept: "agent_working_memory", label: "Derived agent working memory",
    required: ["contract_version", "memory", "checkpoint", "observed_revision", "input_ref", "input_sha256", "source_of_truth", "source_mode", "lifecycle_status", "requires_fresh_admission"],
    sourceOfTruthConcept: "agent_working_memory",
    evidenceTargets: ["src/core/contracts/context/agent-working-memory.v1.schema.json", "src/application/runtime/agent-working-memory-service.mjs", "tools/perf/verify-agent-working-memory-fixtures.mjs"],
    lifecycle: "captured -> current|stale|invalid -> explicitly recaptured",
    notes: "Bounded agent claims linked to exact ref/bytes/sha256 evidence. Provenance binds checkpoint input, workspace/worktree, HEAD, content and rules hashes, plus fresh canonical backend/scope/revision in DB modes. Per-observation metrics distinguish measured bytes, client-reported tokens and unknowns. Fresh admissions remain independent.",
  }),
  policy({
    concept: "workflow_selection", label: "Reviewed workflow definition selection",
    required: ["contract_version", "workflow_id", "revision", "scope", "seed", "activations", "selection_sha256"],
    sourceOfTruthConcept: "workflow_selection",
    evidenceTargets: ["src/core/contracts/workflow-definition/workflow-selection.v1.schema.json", "src/core/workflow/workflow-candidate.mjs", "src/application/runtime/workflow-candidate-service.mjs", "src/application/runtime/workflow-console-service.mjs"],
    lifecycle: "proposed -> reviewed -> selected -> superseded",
    notes: "Append-only activation history within the canonical artifact, initial instance reference, retained definition/compilation and review evidence bound to the exact scope and preview hash. Capabilities and control paths cannot expand through suggestions. Projection hashes identify both candidate and compilation. Selection only initializes explicitly requested new instances; it never migrates existing instances or grants native authority.",
  }),
  policy({
    concept: "workflow_instance", label: "Durable workflow instance",
    required: ["contract_version", "instance_id", "revision", "definition", "compilation", "scope", "events", "instance_sha256"],
    sourceOfTruthConcept: "workflow_instance",
    evidenceTargets: ["src/core/contracts/workflow-definition/workflow-instance.v1.schema.json", "src/core/workflow/workflow-instance.mjs", "src/application/runtime/workflow-instance-service.mjs", "src/application/runtime/workflow-console-service.mjs"],
    lifecycle: "waiting -> reconciliation_required -> waiting|terminal",
    notes: "Pinned definition, compilation and context with ordered human decisions, segment intents and observed supervisor results. Revision equals event count plus one. Run identities cannot repeat within an instance. CAS rejects competing revisions; abandoned file locks and uncertain effects require explicit reconciliation. Preserve execution, acceptance, integration, validation and cleanup distinctions. Internal API and durable fixtures do not establish native qualification.",
  }),
  policy({
    concept: "agentic_process_instance", label: "Structured agentic process instance",
    required: ["contract_version", "profile", "instance_id", "model", "model_sha256", "policy_pins", "scope_id", "initial_facts", "revision", "events", "instance_sha256"],
    sourceOfTruthConcept: "agentic_process_instance",
    evidenceTargets: ["src/core/contracts/workflow-definition/agentic-process-instance.v1.schema.json", "src/core/contracts/workflow-definition/agentic-process-instance.v2.schema.json", "src/core/contracts/workflow-definition/process-operation-binding.v1.schema.json", "src/core/contracts/workflow-definition/process-operation-intent.v1.schema.json", "src/core/contracts/workflow-definition/process-operation-receipt.v1.schema.json", "src/core/contracts/workflow-definition/process-control-event.v1.schema.json", "src/core/workflow/agentic-process.mjs", "src/application/runtime/agentic-process-service.mjs", "src/application/runtime/workflow-run-service.mjs", "src/core/contracts/cli-output/runtime-workflow-run.v1.schema.json", "src/core/contracts/workflow-definition/bpmn-process-compilation.v1.schema.json", "src/core/contracts/workflow-definition/bpmn-process-compilation.v2.schema.json", "src/core/contracts/workflow-definition/agentic-process-simulation.v1.schema.json"],
    lifecycle: "READY|RUNNING|WAITING -> COMPLETED|FAILED|CANCELLED",
    notes: "Participants, roles/skills and technical executions remain separate. V2 data_bindings requires hash-bound initial_parameters; models without that opt-in retain their original shape and hashes. Parameters are data, never approval facts or permission. Explicit v2 call_targets embed complete pinned models under this same concept; call_enter/call_return retain scoped typed values and accepted source witnesses through the common event CAS. They confer no authority and reset no accounting. Historical child calls retain their shape and hashes. Structured occurrences bind loop/collection/call scope and event correlation. Append-only events, explicit writes, deduplication and canonical CAS protect progress. Authority ports revalidate contributor/context/permission and revision bindings at result acceptance. Fixed typed activity output is protected result evidence bound to its canonical input context; a drift report and its deterministic evaluation never acknowledge R05 completion or authorize recovery writes. No semantic truth, native or independent-review guarantee follows from authored JSON alone. The optional operation-reliability.v1 settings are pinned in the model. Canonical intents count attempts per occurrence. The signed first preview supplies the wait origin.",
  }),
  policy({
    concept: "execution_run",
    label: "Bounded execution run",
    required: ["contract_version", "run_id", "plan_id", "plan_sha256", "authority_backend", "canonical", "task_ids", "lifecycle_status"],
    sourceOfTruthConcept: "execution_run",
    evidenceTargets: ["src/core/agents/agent-execution-contracts.mjs", "src/core/contracts/agent-execution", "src/core/ports/agent-execution-store-port.mjs", "src/adapters/runtime/postgres-agent-execution-store.mjs", "tools/perf/sql/shared-coordination-postgres-v3.sql", "tools/perf/sql/shared-coordination-postgres-v4.sql", "tools/perf/sql/shared-coordination-postgres-v5.sql", "tools/perf/sql/shared-coordination-postgres-v6.sql", "src/application/runtime/agent-run-lifecycle-service.mjs", "src/core/workflow/workflow-segment-binding.mjs", "src/core/contracts/workflow-definition/workflow-segment-binding.v1.schema.json", "src/application/runtime/agent-run-cleanup-service.mjs", "src/core/contracts/cli-output/runtime-agent-run.v1.schema.json", "src/adapters/runtime/local-agent-verification.mjs", "src/application/runtime/agent-run-supervisor.mjs", "src/application/runtime/agent-task-integration-service.mjs"],
    lifecycle: "planned -> running -> completed|failed|cancelled|recovery_required",
    notes: "PostgreSQL supervision metadata with a fenced supervisor generation and durable run deadline. Public agent-run, agent-run-status, agent-run-resume, agent-run-cancel and agent-run-cleanup form a conditional native prototype requiring explicit pinned configuration and matching qualification. Explicit configuration v2 retains a run-local workflow segment binding under the frozen plan configuration hash; retain the exact configuration with evidence. It grants no macro progress or admission and introduces no new information authority. Reservation binds canonical runtime and shared planning in one transaction. Supervisor ownership, frozen verification controls and proof authority, authenticated final validation and exact integrated SHA belong to the run. Immutable cancellation requests and cleanup resource journals with independently fenced cleaner generations belong to this concept. Validation, integration and cleanup remain separate from execution status; completed-only cleanup retains archives, transcripts and refs with no automatic purge. Codex supplies and configures its sandbox outside the AIDN lifecycle. AIDN retains run authority and native qualification evidence, not host setup journals or Windows administration. Missing or incompatible native prerequisites refuse execution without repair or fallback. Preserve superseded records without automatic purge.",
  }),
  policy({
    concept: "delegated_task",
    label: "Delegated task",
    required: ["contract_version", "run_id", "task_id", "plan_sha256", "task_contract_sha256", "objective", "scope", "acceptance_criteria", "max_duration_ms"],
    sourceOfTruthConcept: "delegated_task",
    evidenceTargets: ["src/core/agents/agent-execution-contracts.mjs", "src/core/contracts/agent-execution", "src/core/ports/agent-execution-store-port.mjs", "src/adapters/runtime/postgres-agent-execution-store.mjs", "tools/perf/sql/shared-coordination-postgres-v3.sql", "tools/perf/sql/shared-coordination-postgres-v4.sql", "tools/perf/sql/shared-coordination-postgres-v5.sql", "tools/perf/sql/shared-coordination-postgres-v6.sql", "src/application/runtime/agent-run-lifecycle-service.mjs", "src/application/runtime/agent-run-cleanup-service.mjs", "src/core/contracts/cli-output/runtime-agent-run.v1.schema.json", "src/adapters/runtime/local-agent-verification.mjs", "src/application/runtime/agent-run-supervisor.mjs", "src/application/runtime/agent-task-integration-service.mjs"],
    lifecycle: "pending -> ready -> running -> accepted|failed|blocked|cancelled",
    notes: "Frozen task descriptor with dependencies, exact scope and optional validation selection. Omitted validation_ids retains all plan validations; final run validation always covers the full plan. The scheduler admits a dependent only after accepted predecessors have applied integration records. Integration intent and prepared/applied evidence belong to the task within the run, remain durable and never replace its immutable acceptance. Public lifecycle commands are a conditional native prototype; metadata completeness does not establish native qualification or a runtime task instance. Cancellation and cleanup remain records of the parent run; no automatic purge.",
  }),
  policy({
    concept: "execution_attempt",
    label: "Execution attempt",
    required: ["contract_version", "run_id", "task_id", "attempt_id", "ordinal", "plan_sha256", "task_contract_sha256", "input_sha", "worktree", "activation", "ownership", "lifecycle_status"],
    sourceOfTruthConcept: "execution_attempt",
    evidenceTargets: ["src/core/agents/agent-execution-contracts.mjs", "src/core/contracts/agent-execution", "src/core/ports/agent-task-executor-port.mjs", "src/core/ports/agent-execution-store-port.mjs", "src/adapters/runtime/postgres-agent-execution-store.mjs", "tools/perf/sql/shared-coordination-postgres-v3.sql", "tools/perf/sql/shared-coordination-postgres-v4.sql", "tools/perf/sql/shared-coordination-postgres-v5.sql", "tools/perf/sql/shared-coordination-postgres-v6.sql", "src/application/runtime/agent-run-lifecycle-service.mjs", "src/application/runtime/agent-run-cleanup-service.mjs", "src/core/contracts/cli-output/runtime-agent-run.v1.schema.json", "src/adapters/runtime/local-agent-verification.mjs", "src/application/runtime/agent-run-supervisor.mjs", "src/application/runtime/agent-task-integration-service.mjs"],
    lifecycle: "launch_intended -> running -> completed|failed|cancelled|timed_out|recovery_required",
    notes: "Attempt with PostgreSQL-timed ownership, durable preparation and launch intent, immutable events, terminal result and acceptance. Preparation evidence is separate from worker event sequences and is reloaded without rerunning a worker or bootstrap. Authenticated verification observations bind acceptance to the actual task commit. Exit zero is not acceptance; stale ownership and unconfirmed descendants require reconciliation without automatic reassignment. Cancellation suppresses new worker tools while allowing termination facts. Run-owned cleanup requires completed, accepted and integrated results; failed or uncertain resources remain retained. Bulk output remains local with bounded hash and size references and no automatic purge. The conditional native prototype and injected verifier fixtures do not establish native qualification.",
  }),
  policy({
    concept: "project_activation",
    label: "Project workflow activation",
    required: ["schema_version", "scope", "authority_id", "revision", "status", "integrity_sha256"],
    sourceOfTruthConcept: "project_activation",
    evidenceTargets: ["src/application/install/project-activation-service.mjs"],
    lifecycle: "absent -> authorized -> revoked",
    notes: "Repository-local authorization revision is distinct from each worktree installation receipt and native client trust. Integrity checks detect corruption, not an adversarial local editor. Public diagnostics expose only state, active, scope, authority_id, revision and errors.",
  }),
  policy({
    concept: "standard_project_authorization",
    label: "STANDARD decision issuer authorization",
    required: ["contract_version", "project_id", "runtime_scope_id", "revision", "previous_sha256", "principals", "signature"],
    sourceOfTruthConcept: "standard_project_authorization",
    evidenceTargets: ["src/adapters/runtime/standard-project-authorization-store.mjs", "src/core/contracts/workflow-definition/standard-project-authorization.v1.schema.json"],
    lifecycle: "anchored -> enrolled -> replaced or revoked by a signed successor",
    notes: "Approved public keys authorize only listed question contracts and choices. Each answer requires the issuer signature and a Codex message reference. Project identity and the predecessor digest bind admission and replacement.",
  }),
  policy({
    concept: "install_assets",
    label: "Local installation ownership",
    required: ["schema_version", "scope", "root_id", "package", "assets", "last_transaction", "last_action"],
    sourceOfTruthConcept: "install_assets",
    evidenceTargets: ["src/application/install/codex-assets-service.mjs", "src/application/install/installation-ownership-service.mjs", "tools/setup/global-project-provision.mjs"],
    recommended: ["installation", "installation_last_transaction", "installation_last_action", "global_skills_migration", "global_runtime"],
    lifecycle: "planned -> applying -> installed|interrupted -> repaired|rolled_back|uninstalled",
    notes: "Receipt carries package binding, owned object hashes and optional installation completion metadata; legacy Codex-only receipts remain valid. install.aidnVersion in config is a projection of the last complete successful installation, never native trust or current asset integrity. Transaction pre-images stay local and are omitted from public plans. Explicit global_skills_migration binds an absolute host and config pre/post-images in the same receipt; restoration requires unchanged post-image. Optional global_runtime records schema_version, home, installation_id and integration_revision; host state owns active/previous generation pointers, verified file manifests and Codex asset hashes, separately from the project's historical installation version.",
  }),
  policy({
    concept: "workflow_rules",
    label: "Workflow rules",
    required: ["contract_version", "owner", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "workflow_rules",
    evidenceTargets: ["docs/agents/01-architecture-executable.md"],
    recommended: ["steward", "retention_policy"],
    lifecycle: "authored -> active -> superseded -> archived",
  }),
  policy({
    concept: "project",
    label: "Project",
    required: ["project_id", "owner", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "project_policy",
    evidenceTargets: ["src/lib/config/workflow-adapter-config-lib.mjs", "src/core/governance/adoption-policy.mjs", "package/governance/gfd-adoption.v1.json"],
    recommended: ["steward", "privacy_classification", "retention_policy", "governance_adoption"],
    lifecycle: "draft -> active -> archived",
    notes: "Optional governanceAdoption has an explicit owner, scope, pinned method, proposed/accepted/deprecated/superseded/revoked lifecycle, acceptance decision, section dispositions and review triggers. Its versioned validator preserves extensions and history references; unknown versions or malformed records fail before writing. Source adoption and installed-project acceptance remain distinct; gate_result stays CI telemetry. Optional controlCoverage classifies bound references as automatic, human or native declarations; diagnostics retain unclassified, deferred and omitted scope with execution and conformance not evaluated.",
  }),
  policy({
    concept: "workspace",
    label: "Workspace",
    required: ["workspace_id", "worktree_id", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "workspace_identity",
    evidenceTargets: ["src/application/runtime/workspace-resolution-service.mjs"],
    recommended: ["owner", "shared_runtime_mode", "privacy_classification"],
    lifecycle: "discovered -> active -> archived",
  }),
  policy({
    concept: "runtime_project_context",
    label: "Runtime project context",
    required: ["project_id", "workspace_id", "worktree_id", "runtime_scope_id", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "runtime_project_context",
    evidenceTargets: ["src/application/runtime/runtime-project-context-service.mjs"],
    recommended: ["identity_source", "legacy_scope_key", "privacy_classification"],
    lifecycle: "resolved -> active -> migrated -> archived",
  }),
  policy({
    concept: "session",
    label: "Session",
    required: ["session_id", "contract_version", "owner", "state", "updated_at", "source_of_truth", "lifecycle_status"],
    sourceOfTruthConcept: "session_state",
    evidenceTargets: ["tools/perf/start-session-hook.mjs", "src/core/workflow/standard-session-closure-history.mjs", "src/core/contracts/workflow-definition/standard-session-closure-record.v2.schema.json", "src/core/contracts/workflow-definition/standard-session-closure-completion.v2.schema.json", "src/application/runtime/standard-cycle-entry-choice-record.mjs", "tools/perf/verify-standard-cycle-choice-record-fixtures.mjs", "src/application/runtime/standard-cycle-entry-choice-checkpoint.mjs", "tools/perf/verify-standard-cycle-choice-checkpoint-fixtures.mjs"],
    recommended: ["steward", "privacy_classification", "retention_policy", "session_closure_status", "reported_from_previous_session", "carry_over_pending", "primary_focus_cycle", "attached_cycles", "integration_target_cycles"],
    legacyTolerated: ["owner", "source_of_truth", "lifecycle_status", "privacy_classification", "retention_policy"],
    lifecycle: "draft -> active -> closing -> closed -> archived; explicit correction may reopen while retaining prior closure bodies and requiring fresh closure authority",
  }),
  policy({
    concept: "cycle_status",
    label: "Cycle status",
    required: ["cycle_id", "contract_version", "owner", "state", "branch_name", "dor_state", "updated_at", "source_of_truth", "lifecycle_status"],
    sourceOfTruthConcept: "cycle_state",
    evidenceTargets: ["tools/perf/cycle-create-hook.mjs", "src/application/runtime/standard-cycle-entry-choice-record.mjs", "src/core/workflow/standard-cycle-entry-choice-record.mjs", "tools/perf/verify-standard-cycle-choice-record-fixtures.mjs", "src/application/runtime/standard-cycle-entry-choice-checkpoint.mjs", "tools/perf/verify-standard-cycle-choice-checkpoint-fixtures.mjs"],
    recommended: ["steward", "privacy_classification", "retention_policy", "session_owner", "reported_to_session", "outcome", "scope_frozen"],
    legacyTolerated: ["cycle_id", "owner", "updated_at", "source_of_truth", "lifecycle_status", "privacy_classification", "retention_policy"],
    lifecycle: "open -> implementing -> verifying -> done -> promoted|archived; explicit no_go|dropped carryover retains history without claiming cycle-close completion",
  }),
  policy({
    concept: "artifact",
    label: "Artifact",
    required: [...COMMON_OPERATIONAL_FIELDS, "sha256", "scope"],
    sourceOfTruthConcept: "artifact_inventory",
    evidenceTargets: ["src/adapters/runtime/artifact-store.mjs"],
    recommended: [...GOVERNED_CONTENT_FIELDS, "confidence"],
    notes: "A canonical cycle plan may contain Native write scope version 1: tasks bind exact task text, implementation/exploration intent and explicit paths/operations. It is plan content in the existing artifact store, not a second authority or authorization cache. Contract-bound artifact queries are derived consultative views of existing artifacts, with scope, source hashes, contract and extraction versions; they create no new authority or persistent concept.",
    legacyTolerated: ["owner", "steward", "privacy_classification", "retention_policy"],
    lifecycle: "draft -> active -> verified -> promoted|archived -> superseded",
  }),
  policy({
    concept: "current_state",
    label: "Current state digest",
    required: ["contract_version", "updated_at", "runtime_state_mode", "active_session", "active_cycle", "source_of_truth", "source_mode", "lifecycle_status"],
    sourceOfTruthConcept: "runtime_digests",
    evidenceTargets: ["tools/runtime/state-reanchor.mjs"],
    recommended: ["owner", "steward", "privacy_classification", "retention_policy"],
    legacyTolerated: ["source_of_truth", "source_mode", "lifecycle_status", "owner", "steward", "privacy_classification", "retention_policy"],
    lifecycle: "refreshed -> stale -> superseded",
  }),
  policy({
    concept: "runtime_state",
    label: "Runtime state digest",
    required: ["contract_version", "updated_at", "runtime_state_mode", "repair_layer_status", "source_of_truth", "source_mode", "lifecycle_status"],
    sourceOfTruthConcept: "runtime_digests",
    evidenceTargets: ["tools/runtime/project-runtime-state.mjs"],
    recommended: ["owner", "steward", "privacy_classification", "retention_policy"],
    legacyTolerated: ["source_of_truth", "source_mode", "lifecycle_status", "owner", "steward", "privacy_classification", "retention_policy"],
    lifecycle: "refreshed -> stale -> superseded",
  }),
  policy({
    concept: "handoff_packet",
    label: "Handoff packet",
    required: ["contract_version", "updated_at", "handoff_status", "active_session", "active_cycle", "source_of_truth", "source_mode", "lifecycle_status"],
    sourceOfTruthConcept: "runtime_digests",
    evidenceTargets: ["tools/runtime/project-handoff-packet.mjs", "src/application/runtime/canonical-handoff-projection.mjs", "src/application/runtime/standard-handoff-publication.mjs", "src/application/runtime/standard-handoff-operation.mjs", "src/core/workflow/standard-handoff-operation.mjs", "src/core/workflow/standard-handoff-resource-operation.mjs", "src/application/runtime/standard-handoff-resource-operation.mjs", "src/application/runtime/standard-handoff-preparation.mjs", "src/core/workflow/standard-handoff-preparation.mjs", "src/core/contracts/workflow-definition/standard-handoff-summary-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-summary-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-summary-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-prepare-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-prepare-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-prepare-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-admission-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-admission-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-git-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-git-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-git-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-resource-operation-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-resource-operation-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-resource-operation-output.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-operation-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-operation-output.v1.schema.json", "src/core/workflow/standard-handoff-publication.mjs", "src/core/contracts/workflow-definition/standard-handoff-publication-input.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-publication-plan.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-publication-output.v1.schema.json", "src/application/runtime/standard-handoff-context.mjs", "src/core/workflow/standard-handoff-context.mjs", "src/core/contracts/workflow-definition/standard-handoff-context.v1.schema.json", "src/application/runtime/standard-handoff-resources.mjs", "src/adapters/runtime/standard-host-resource-source.mjs", "tools/perf/standard-host-resource-source-fixture-lib.mjs", "src/core/workflow/standard-handoff-resources.mjs", "src/core/contracts/workflow-definition/standard-handoff-resource-request.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-resource-observation.v1.schema.json", "src/core/contracts/workflow-definition/standard-handoff-resource-result.v1.schema.json", "src/adapters/runtime/local-handoff-process-discovery.mjs", "src/adapters/runtime/local-handoff-process-discovery.ps1", "src/core/workflow/handoff-process-observation.mjs", "src/core/contracts/workflow-definition/handoff-process-observation.v1.schema.json", "src/core/contracts/workflow-definition/handoff-process-observation.v2.schema.json", "tools/perf/verify-handoff-process-discovery-fixtures.mjs"],
    recommended: ["owner", "steward", "privacy_classification", "retention_policy"],
    legacyTolerated: ["source_of_truth", "source_mode", "lifecycle_status", "owner", "steward", "privacy_classification", "retention_policy"],
    lifecycle: "draft -> ready -> consumed -> archived",
  }),
  policy({
    concept: "artifact_contract",
    label: "Artifact contract",
    required: ["artifact_type", "contract_version", "required_fields", "owner", "source_of_truth", "lifecycle_status"],
    sourceOfTruthConcept: "cli_output_contracts",
    evidenceTargets: ["src/core/contracts/cli-output"],
    recommended: ["steward", "deprecation_policy"],
    lifecycle: "proposed -> active -> deprecated -> retired",
  }),
  policy({
    concept: "decision",
    label: "Decision",
    required: ["decision_id", "type", "owner", "decided_at", "source_of_truth", "lifecycle_status"],
    sourceOfTruthConcept: "decision",
    evidenceTargets: ["tools/runtime/coordinator-record-arbitration.mjs"],
    recommended: ["steward", "linked_session", "linked_cycle", "traceability_links"],
    legacyTolerated: ["owner", "source_of_truth", "lifecycle_status"],
    lifecycle: "proposed -> accepted|rejected -> superseded",
  }),
  policy({
    concept: "incident",
    label: "Incident",
    required: ["incident_id", "severity", "owner", "status", "created_at", "updated_at", "source_of_truth", "lifecycle_status"],
    sourceOfTruthConcept: "incident",
    evidenceTargets: ["docs/SPEC.md", "scaffold/docs_audit/incidents/TEMPLATE_INC_TMP.md", "src/application/runtime/standard-pr-incident-tracking.mjs", "src/application/runtime/standard-pr-incident-close.mjs"],
    recommended: ["steward", "resolution", "privacy_classification", "retention_policy"],
    legacyTolerated: ["source_of_truth", "lifecycle_status", "privacy_classification", "retention_policy"],
    lifecycle: "opened -> triaged -> mitigated -> closed -> archived",
    notes: "Temporary tracking is removed only after verified resolution and confirmed resume. Archived history is the concise session/snapshot trace required by SPEC-R10; repair findings have their own lifecycle and retention.",
  }),
  policy({
    concept: "repair_finding",
    label: "Repair finding",
    required: ["finding_id", "finding_type", "severity", "status", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "repair_findings",
    evidenceTargets: ["src/application/runtime/repair-layer-use-case.mjs"],
    recommended: ["owner", "steward", "repair_action", "traceability_links"],
    lifecycle: "open -> triaged -> resolved|waived -> archived",
  }),
  policy({
    concept: "coordination_record",
    label: "Coordination record",
    required: ["record_id", "agent_id", "action", "status", "created_at", "source_of_truth", "lifecycle_status"],
    sourceOfTruthConcept: "coordination_records",
    evidenceTargets: ["src/core/ports/shared-coordination-store-port.mjs"],
    recommended: ["session_id", "cycle_id", "result_ref", "privacy_classification", "retention_policy", "execution_assignment", "assignment_checks"],
    lifecycle: "created -> processed -> archived",
  }),
  policy({
    concept: "coordination_summary",
    label: "Coordination summary",
    required: ["contract_version", "updated_at", "history_status", "source_of_truth", "source_mode", "lifecycle_status"],
    sourceOfTruthConcept: "coordination_summary",
    evidenceTargets: ["tools/runtime/project-coordination-summary.mjs"],
    recommended: ["owner", "steward", "privacy_classification", "retention_policy"],
    legacyTolerated: ["source_of_truth", "source_mode", "lifecycle_status", "owner", "steward", "privacy_classification", "retention_policy"],
    lifecycle: "refreshed -> stale -> superseded",
  }),
  policy({
    concept: "coordination_log",
    label: "Coordination log",
    required: ["contract_version", "updated_at", "source_of_truth", "source_mode", "lifecycle_status"],
    sourceOfTruthConcept: "coordination_log",
    evidenceTargets: ["scaffold/docs_audit/COORDINATION-LOG.md"],
    recommended: ["owner", "steward", "privacy_classification", "retention_policy"],
    legacyTolerated: ["source_of_truth", "source_mode", "lifecycle_status", "owner", "steward", "privacy_classification", "retention_policy"],
    lifecycle: "refreshed -> stale -> superseded",
  }),
  policy({
    concept: "user_arbitration",
    label: "User arbitration log",
    required: ["contract_version", "updated_at", "source_of_truth", "source_mode", "lifecycle_status"],
    sourceOfTruthConcept: "user_arbitration",
    evidenceTargets: ["scaffold/docs_audit/USER-ARBITRATION.md"],
    recommended: ["owner", "steward", "privacy_classification", "retention_policy"],
    legacyTolerated: ["source_of_truth", "source_mode", "lifecycle_status", "owner", "steward", "privacy_classification", "retention_policy"],
    lifecycle: "refreshed -> stale -> superseded",
  }),
  policy({
    concept: "runtime_defaults",
    label: "Runtime defaults",
    required: ["contract_version", "owner", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "runtime_defaults",
    evidenceTargets: ["src/lib/config/aidn-config-lib.mjs"],
    recommended: ["steward", "retention_policy"],
    lifecycle: "initialized -> active -> revised -> retired",
    notes: "Root version is config schema 1, not product SemVer; absent version or install sections remain legacy-compatible. Optional install.aidnVersion is a semantic product version supplied from the executing package VERSION only after complete successful installation and bound to the local receipt.",
  }),
  policy({
    concept: "baseline",
    label: "Baseline",
    required: ["contract_version", "owner", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "baseline",
    evidenceTargets: ["tools/perf/promote-baseline-hook.mjs"],
    recommended: ["steward", "retention_policy"],
    lifecycle: "candidate -> current -> superseded -> archived",
  }),
  policy({
    concept: "snapshot",
    label: "Snapshot",
    required: ["contract_version", "owner", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "snapshot",
    evidenceTargets: ["tools/perf/reload-check.mjs"],
    recommended: ["steward", "retention_policy"],
    lifecycle: "captured -> current -> stale -> archived",
  }),
  policy({
    concept: "agent_roster",
    label: "Agent roster",
    required: ["contract_version", "owner", "source_of_truth", "updated_at", "lifecycle_status"],
    sourceOfTruthConcept: "agent_roster",
    evidenceTargets: ["tools/runtime/verify-agent-roster.mjs"],
    recommended: ["steward", "retention_policy"],
    lifecycle: "declared -> verified -> unavailable|retired",
  }),
]);

export function listMetadataPolicies() {
  return METADATA_POLICIES.map((item) => ({
    ...item,
    required_fields: [...item.required_fields],
    recommended_fields: [...item.recommended_fields],
    legacy_tolerated_missing_fields: [...item.legacy_tolerated_missing_fields],
    evidence_targets: [...item.evidence_targets],
  }));
}

export function getMetadataPolicy(concept) {
  const normalized = normalizeKey(concept);
  const item = METADATA_POLICIES.find((candidate) => candidate.concept === normalized) ?? null;
  if (!item) {
    return null;
  }
  return {
    ...item,
    required_fields: [...item.required_fields],
    recommended_fields: [...item.recommended_fields],
    legacy_tolerated_missing_fields: [...item.legacy_tolerated_missing_fields],
    evidence_targets: [...item.evidence_targets],
  };
}

export function listRequiredMetadataFields(concept) {
  return getMetadataPolicy(concept)?.required_fields ?? [];
}

function hasGovernedValue(value) {
  if (value == null) {
    return false;
  }
  if (typeof value === "string") {
    return value.trim().length > 0;
  }
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return true;
}

export function evaluateMetadataPolicy(concept, subject = {}) {
  const policy = getMetadataPolicy(concept);
  if (!policy) {
    return {
      concept: normalizeKey(concept),
      metadata_status: "not_governed",
      metadata_findings: [],
      required_fields: [],
      recommended_fields: [],
      legacy_tolerated_missing_fields: [],
      surfaced_fields: {},
    };
  }

  const missingRequiredFields = [];
  const missingRecommendedFields = [];
  const metadataFindings = [];
  const surfacedFields = {};

  for (const fieldName of policy.required_fields) {
    if (hasGovernedValue(subject[fieldName])) {
      surfacedFields[fieldName] = subject[fieldName];
      continue;
    }
    missingRequiredFields.push(fieldName);
    metadataFindings.push({
      severity: policy.legacy_tolerated_missing_fields.includes(fieldName) ? "warn" : "error",
      code: policy.legacy_tolerated_missing_fields.includes(fieldName)
        ? "MISSING_GOVERNED_METADATA_LEGACY_TOLERATED"
        : "MISSING_GOVERNED_METADATA",
      field: fieldName,
    });
  }

  for (const fieldName of policy.recommended_fields) {
    if (hasGovernedValue(subject[fieldName])) {
      surfacedFields[fieldName] = subject[fieldName];
      continue;
    }
    missingRecommendedFields.push(fieldName);
  }

  const metadataStatus = missingRequiredFields.length === 0
    ? "complete"
    : missingRequiredFields.every((fieldName) => policy.legacy_tolerated_missing_fields.includes(fieldName))
      ? "legacy_tolerated"
      : "missing";

  return {
    concept: policy.concept,
    label: policy.label,
    policy_version: policy.policy_version,
    metadata_status: metadataStatus,
    metadata_findings: metadataFindings,
    required_fields: [...policy.required_fields],
    recommended_fields: [...policy.recommended_fields],
    legacy_tolerated_missing_fields: [...policy.legacy_tolerated_missing_fields],
    missing_required_fields: missingRequiredFields,
    missing_recommended_fields: missingRecommendedFields,
    surfaced_fields: surfacedFields,
    lifecycle: policy.lifecycle,
    source_of_truth_concept: policy.source_of_truth_concept,
    owner: policy.owner,
    scope: policy.scope,
    retention: policy.retention,
    migration: policy.migration,
    replacement: policy.replacement,
    evidence_targets: [...policy.evidence_targets],
    notes: policy.notes,
  };
}

export function validateMetadataPolicies() {
  const issues = [];
  const seen = new Set();
  for (const item of METADATA_POLICIES) {
    if (!item.concept) {
      issues.push("policy missing concept");
    }
    if (seen.has(item.concept)) {
      issues.push(`duplicate concept: ${item.concept}`);
    }
    seen.add(item.concept);
    for (const fieldName of [
      "policy_version",
      "required_fields",
      "lifecycle",
      "source_of_truth_concept",
      "owner",
      "scope",
      "retention",
      "migration",
      "replacement",
      "evidence_targets",
    ]) {
      if (!item[fieldName] || (Array.isArray(item[fieldName]) && item[fieldName].length === 0)) {
        issues.push(`${item.concept}: missing ${fieldName}`);
      }
    }
  }
  return {
    ok: issues.length === 0,
    policy_version: METADATA_POLICY_VERSION,
    policy_count: METADATA_POLICIES.length,
    issues,
  };
}

export { listGovernanceCoverageExceptions };
