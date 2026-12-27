import catalogSchemaV8 from "../../src/core/contracts/workflow-definition/standard-workflow-catalog.v8.schema.json" with { type: "json" };
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { loadStandardWorkflowAssets, STANDARD_WORKFLOW_MODEL_PATH, STANDARD_WORKFLOW_CATALOG_PATH } from "../../src/application/runtime/standard-workflow-composition.mjs";
import { loadStandardWorkflowStartupAssets } from "../../src/application/runtime/standard-workflow-startup-composition.mjs";
import { standardWorkflowOperationBindings } from "../../src/application/runtime/standard-workflow-operations.mjs";
import { verifyStandardWorkflowComponentAssets, assertStandardWorkflowActivityOutputs, refreshStandardWorkflowComponentBindings } from "../../src/core/workflow/standard-workflow-model-catalog.mjs";
import { validateJsonSchemaDefinition, validateJsonSchema } from "../../src/core/contracts/json-schema-validator.mjs";
import catalogSchemaV3 from "../../src/core/contracts/workflow-definition/standard-workflow-catalog.v3.schema.json" with { type: "json" };
import catalogSchemaV4 from "../../src/core/contracts/workflow-definition/standard-workflow-catalog.v4.schema.json" with { type: "json" };
import catalogSchemaV5 from "../../src/core/contracts/workflow-definition/standard-workflow-catalog.v5.schema.json" with { type: "json" };
import catalogSchemaV6 from "../../src/core/contracts/workflow-definition/standard-workflow-catalog.v6.schema.json" with { type: "json" };
import catalogSchemaV7 from "../../src/core/contracts/workflow-definition/standard-workflow-catalog.v7.schema.json" with { type: "json" };
import { processModelIdentity } from "../../src/core/workflow/process-call-model.mjs";
import { advanceAgenticProcess, createAgenticProcess, inspectAgenticProcess } from "../../src/core/workflow/agentic-process.mjs";
import { resolveProcessFrameInput } from "../../src/core/workflow/process-frame-input.mjs";
import { agenticPolicyPins } from "../../src/core/workflow/agentic-process-model.mjs";
import { simulateAgenticProcess } from "../../src/core/workflow/agentic-process-simulation.mjs";
import { assertStandardOperationInput, assertStandardOperationOutput } from "../../src/core/workflow/standard-operation-contracts.mjs";
import { assertDecisionInbox, decisionInboxId } from "../../src/core/workflow/process-decision-inbox.mjs";
import { assertHumanResolutionException, assertResolutionExceptionSubject, resolutionExceptionQuestion, resolutionExceptionOutput } from "../../src/core/workflow/standard-pr-resolution-exception.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";
import { resolveStandardWorkflowConfiguration, standardWorkflowControlOccurrence } from "../../src/application/runtime/standard-workflow-entry.mjs";
import { createProjectAgenticProcessExecution } from "../../src/application/runtime/agentic-process-execution-composition.mjs";
import { CODEX_STARTUP_ENVIRONMENT_PROFILES } from "../../src/core/agents/codex-startup-arguments.mjs";
import { PR_TRIAGE_CONTRACT } from "../../src/core/workflow/standard-pr-triage.mjs";
import { CYCLE_WORK_CONTRACT } from "../../src/core/workflow/standard-cycle-work.mjs";
import { verifyStandardRecoveryCallFixture } from "./standard-composed-recovery-call-fixture-lib.mjs";
import { verifyStandardCheckpointEntryRouting } from "./standard-checkpoint-entry-routing-fixture-lib.mjs";
import { retainedReopenSubject } from "../../src/application/runtime/standard-retained-reopen-acceptance.mjs";
import executionSchema from "../../src/core/contracts/workflow-definition/standard-workflow-execution.v1.schema.json" with { type: "json" };

const root = new URL("../../", import.meta.url), read = name => fs.readFileSync(new URL(name, root));
const assets = loadStandardWorkflowAssets();
const fresh = () => ({ catalog: structuredClone(assets.catalog), model: structuredClone(assets.model),
  bindings: standardWorkflowOperationBindings(), specification: read("docs/SPEC.md"),
  skills: Object.fromEntries([...new Set(assets.catalog.bindings.map(row => row.skill_source.path))].map(name => [name, read(name)])) });
let checks = 0;
const test = (name, run) => { run(); checks++; console.log("PASS " + name); };
test("retained reopening selects exactly the second receipt and rejects a different effect, operation or order", () => {
  const operation_id = "op_" + "a".repeat(40);
  const intent = { operation_id, binding_ref: "session_pr_correction_reopen" };
  const result = (outcome, effect_status, facts) => {
    const output = { outcome, effect_status, facts };
    return { output, receipt: { operation_id, intent_sha256: shadowHash(intent), output_sha256: shadowHash(output), outcome, effect_status } };
  };
  const first = result("reconciliation_required", "unknown", {});
  const last = result("completed", "confirmed", { session_pr_correction_context_open: true, session_pr_correction_cycle_required: true });
  const record = { operation_id, intent, phase: "receipted", results: [first, last] };
  const ref = { operation_id, receipt_sha256: shadowHash(last.receipt), instance_sha256: "b".repeat(64),
    original_execution: { path: "original.json", sha256: "c".repeat(64) } };
  const errors = value => validateJsonSchema(value, { $schema: executionSchema.$schema,
    $id: executionSchema.$id + "/retained_reopen_acceptance", ...executionSchema.properties.retained_reopen_acceptance },
    "$", { contractKind: "workflow-definition" });
  assert.deepEqual(errors(ref), []);
  for (const changed of [{ ...ref, authority: {} }, { ...ref, receipt_sha256: "short" },
    { ...ref, original_execution: { path: "other" } }]) assert(errors(changed).length);
  assert.deepEqual(retainedReopenSubject(ref, record), { operation_id, journal_sha256: shadowHash(record), receipt_sha256: ref.receipt_sha256 });
  for (const change of [row => row.results.reverse(), row => row.results.pop(), row => row.results.push(last),
    row => { row.intent.binding_ref = "session_pr_correction_checkpoint"; }, row => { row.results[0].receipt.effect_status = "confirmed"; },
    row => { row.results[1].output.facts.session_pr_correction_cycle_required = false; },
    row => { row.results[1].receipt.intent_sha256 = "f".repeat(64); }]) {
    const copy = structuredClone(record);
    change(copy);
    assert.throws(() => retainedReopenSubject(ref, copy), { code: "STANDARD_RETAINED_REOPEN_CHANGED" });
  }
  assert.throws(() => retainedReopenSubject({ ...ref, receipt_sha256: shadowHash(first.receipt) }, record),
    { code: "STANDARD_RETAINED_REOPEN_CHANGED" });
});
const reject = (name, change, code) => test(name, () => {
  const input = fresh(); change(input); assert.throws(() => verifyStandardWorkflowComponentAssets(input), { code });
});

test("the published activity outputs pass project composition, which refuses mismatched bindings", () => {
  const physical = name => fs.realpathSync(new URL(name, root));
  const criteria = { path: physical("AGENTS.md"), sha256: createHash("sha256").update(read("AGENTS.md")).digest("hex") };
  const home = physical("scaffold"), hook = "sha256:" + "0".repeat(64);
  const { configuration } = resolveStandardWorkflowConfiguration({
    contract_version: "standard-workflow-execution.v1", parameters: {},
    execution: { instance_id: "standard-activity-output-fixture", target_root: physical("tests/fixtures"),
      product_root: physical("tests/fixtures/standard-workflow"), control_root: physical("tools"), review_root: physical("docs"),
      product_files: ["composed-positive.v1.json"], criteria, authorities: {}, controller: {},
      native: { executable: process.execPath, sha256: "0".repeat(64), home, tool_roots: [], model: "unused", effort: "low",
        hook_hashes: { work: [hook, hook], review: [] }, startup: { mcp_server_ids: [], plugin_ids: [], app_ids: [],
          environment_names: CODEX_STARTUP_ENVIRONMENT_PROFILES.worker, environment_override_names: [], log_dir: home, sqlite_home: home } } },
  });
  const compose = config => createProjectAgenticProcessExecution(config, {
    processAuthority: { profile: "standard-mixed.v1", read() { assert.fail("Unexpected authority read"); } },
  });
  // Stop at the project authority precondition after validating every published
  // output. The fixture needs neither project activation nor an executor.
  assert.throws(() => compose(configuration), { code: "PROCESS_EXECUTION_PROJECT_AUTHORITY_REQUIRED" });
  for (const [node, contract] of [["audit_review", PR_TRIAGE_CONTRACT], ["implement", CYCLE_WORK_CONTRACT]]) {
    const mismatched = { ...configuration, activity_outputs: { ...configuration.activity_outputs, [node]: contract } };
    assert.throws(() => compose(mismatched), { code: "PROCESS_ACTIVITY_OUTPUT_BINDING_INVALID" });
  }
});

test("ordinary entry selects the common reducer's event wait and refuses absent or ambiguous waits", () => {
  const model = { contract_version: "agentic-process-model.v2", model_id: "control-fixture", revision: 1,
    participants: [{ id: "project" }], roles: [], policies: [], operation_pins: {}, entry: "wait_review",
    nodes: [{ id: "wait_review", kind: "event", participant_ref: "project", branches: [
      { flow_id: "review", node_id: "reviewed", event_key: "review_snapshot" }, { flow_id: "checks", node_id: "checked", event_key: "checks_snapshot" }] },
      ...["reviewed", "checked"].map(id => ({ id, kind: "sequence", participant_ref: "project", children: [] }))] };
  const record = createAgenticProcess({ instanceId: "control-fixture", scopeId: "fixture", model, policyPins: agenticPolicyPins(model) });
  const state = { record, cursor: inspectAgenticProcess(record) };
  assert.equal(standardWorkflowControlOccurrence(state), "root");
  const rejected = { code: "STANDARD_ENTRY_CONTROL_WAIT_REQUIRED" };
  assert.throws(() => standardWorkflowControlOccurrence({ ...state, cursor: { occurrences: [] } }), rejected);
  assert.throws(() => standardWorkflowControlOccurrence({ ...state, cursor: { occurrences: [...state.cursor.occurrences, ...state.cursor.occurrences] } }), rejected);
  for (const field of [{ status: "READY" }, { wait_reason: "deferred" }])
    assert.throws(() => standardWorkflowControlOccurrence({ ...state, cursor: { occurrences: [{ ...state.cursor.occurrences[0], ...field }] } }), rejected);
  assert.throws(() => standardWorkflowControlOccurrence({ ...state, record: { model: { nodes: [{ id: "wait_review", kind: "operation" }] } } }), rejected);
});
test("the published JSON is loaded as the exact common IR with fixed real operation bindings", () => {
  assert.equal(assets.model.model_id, "aidn-standard"); assert.equal(assets.model.contract_version, "agentic-process-model.v2");
  assert.deepEqual(verifyStandardWorkflowComponentAssets(fresh()), assets.source);
  const correctionSequence = correctionSteps();
  assert.deepEqual(correctionSequence, ["correction_initialize", "correction_branch_audit", "correction_cycle_drift_report", "correction_cycle_drift_evaluate", "correction_cycle_drift_finalize", "correction_cycle_checkpoint", "correction_session_start_finalize", "correction_plan", "correction_plan_evaluate", "correction_plan_record", "correction_readiness", "correction_implementation_enter",
    "correction_task_loop", "correction_audit_select", "correction_audit_review", "correction_audit_evaluate", "correction_closure_decide", "correction_close_record", "correction_cycle_terminal_checkpoint", "correction_closure_drift_report", "correction_closure_drift_evaluate", "correction_closure_drift_finalize", "correction_close_finalize",
    "correction_promotion_eligibility", "correction_session_preclose_checkpoint", "correction_session_close_admit", "correction_session_closure_drift_report", "correction_session_closure_drift_evaluate", "correction_session_closure_drift_finalize", "correction_session_closure_decide", "session_close_record", "session_close_checkpoint", "session_close_finalize", "correction_session_delivery_checkpoint", "correction_session_branch_integration_decide", "correction_session_branch_integrate", "correction_pr_redelivery_push", "correction_pr_review_observe", "correction_pr_review_capture", "correction_pr_review_event_route", "correction_pr_pretriage_route"]);
  assert.equal(assets.model.nodes.find(row => row.id === "correction_initialize").binding_ref, "session_pr_correction_cycle_initialize");
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "correction_initialize").fields.decision_operation_id, { source: "operation_id", node_id: "session_pr_correction_decide" });
  for (const key of ["cycle_id", "title", "objective"]) assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "correction_initialize").fields[key],
    { source: "operation_output", node_id: "session_pr_correction_decide", path: ["observations", "candidate_cycle", key] });
  // Fresh and corrective R05 share the target's finalizer binding.
  assert.equal(assets.catalog.bindings.length, 261); assert.equal(assets.catalog.activities.length, 24);
  assert.deepEqual(assets.catalog.bindings.filter(row => row.model_ref?.model_id === "aidn-standard-mode-handoff")
    .map(row => [row.node_id, row.binding.id]).sort(), [
      ["mode_handoff_decide", "mode_work_continue_decision"], ["mode_handoff_summary", "handoff_summary_prepare"],
      ["mode_handoff_git", "handoff_git_checkpoint"], ["mode_handoff_prepare", "handoff_prepare"],
      ["mode_handoff_admit", "handoff_admit"], ["mode_handoff_publish", "handoff_packet_publish"],
      ["mode_handoff_resources", "handoff_resources_observe"], ["mode_handoff_reload", "context_reload"],
      ["mode_handoff_readmit", "session_entry_admit"],
    ].sort());
  assert.equal(assets.catalog.bindings.some(row => !row.model_ref
    && ["thinking_continue_decide", "exploring_continue_decide"].includes(row.node_id)), false);
  const handoff = assets.model.call_targets.find(row => row.model_id === "aidn-standard-mode-handoff");
  for (const id of ["thinking_continue_decide", "exploring_continue_decide"]) {
    const call = assets.model.nodes.find(row => row.id === id);
    assert.equal(call.kind, "call"); assert.deepEqual(call.target, processModelIdentity(handoff.model));
  }
});
test("all corrective R05 sites bind their own evaluation and consume the shared finalizer return", () => {
  const target = assets.model.call_targets.find(row => row.model_id === "aidn-standard-corrective-drift"),
    { model, ...identity } = target;
  assert.deepEqual(processModelIdentity(model), identity);
  assert.deepEqual(model.call_interface.parameters, { evaluation_operation_id: "string" });
  assert.deepEqual(model.call_interface.returns.finalization_operation_id,
    { type: "string", node_id: "finalize", path: ["observations", "operation_id"] });
  assert.equal(model.nodes.find(row => row.id === "finalize").binding_ref, "drift_check_finalize");
  for (const phase of ["cycle", "closure", "promotion", "session_closure"]) {
    const nodeId = "correction_" + phase + "_drift_finalize", node = assets.model.nodes.find(row => row.id === nodeId);
    assert.equal(node.kind, "call"); assert.deepEqual(node.target, identity);
    assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === nodeId).fields,
      { evaluation_operation_id: { source: "operation_id", node_id: "correction_" + phase + "_drift_evaluate" } });
    assert.equal(assets.catalog.bindings.some(row => !row.model_ref && row.node_id === nodeId), false);
  }
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "correction_session_closure_decide").fields.drift_finalization_operation_id,
    { source: "call_output", node_id: "correction_session_closure_drift_finalize", path: ["finalization_operation_id"] });
});
test("correction work and closure consume the new implementation and new validation authorities", () => {
  const fields = id => assets.model.data_bindings.inputs.find(row => row.node_id === id).fields;
  assert.deepEqual(fields("correction_task_select").implementation_operation_id, { source: "operation_id", node_id: "correction_implementation_enter" });
  assert.deepEqual(fields("correction_audit_select").implementation_operation_id, { source: "operation_id", node_id: "correction_implementation_enter" });
  assert.deepEqual(fields("correction_validate").work_operation_id, { source: "operation_id", node_id: "correction_work_evaluate" });
  assert.deepEqual(fields("correction_final_verification"), {
    validation_operation_id: { source: "operation_id", node_id: "correction_validate" },
    progress_operation_id: { source: "operation_id", node_id: "correction_task_advance" },
  });
  assert.deepEqual(fields("correction_close_record"), {});
  assert.deepEqual(fields("correction_cycle_terminal_checkpoint").closure_operation_id, { source: "operation_id", node_id: "correction_close_record" });
  assert.deepEqual(fields("correction_close_finalize").closure_operation_id, { source: "operation_id", node_id: "correction_close_record" });
  const operations = assets.catalog.bindings.filter(row => row.node_id.startsWith("correction_") && !["correction_initialize", "correction_branch_audit", "correction_cycle_checkpoint", "correction_cycle_drift_evaluate", "correction_cycle_drift_finalize", "correction_plan_evaluate", "correction_plan_record", "correction_readiness", "correction_implementation_enter"].includes(row.node_id));
  assert.equal(operations.length, 31);
  assert.ok(operations.every(row => row.binding.id !== "session_pr_open" && row.binding.id !== "session_push"));
  const audit = assets.model.nodes.find(row => row.id === "correction_audit_review"); assert.equal(audit.policy_ref, "audit");
  const sequence = correctionSteps();
  assert.ok(sequence.indexOf("correction_task_loop") > sequence.indexOf("correction_implementation_enter"));
  assert.equal(sequence.at(-1), "correction_pr_pretriage_route");
});
test("correction promotion and session reclosure use new cycle, R05, human and delivery identities", () => {
  const fields = id => assets.model.data_bindings.inputs.find(row => row.node_id === id).fields;
  for (const [node, field, source] of [
    ["promotion_decide", "closure_operation_id", "close_finalize"], ["session_preclose_checkpoint", "closure_operation_id", "close_finalize"],
    ["session_closure_decide", "admission_operation_id", "session_close_admit"], ["session_closure_decide", "drift_evaluation_operation_id", "session_closure_drift_evaluate"],
    ["session_branch_integration_decide", "closure_operation_id", "close_finalize"], ["session_branch_integration_decide", "delivery_operation_id", "session_delivery_checkpoint"]]) {
    assert.deepEqual(fields("correction_" + node)[field], { source: "operation_id", node_id: "correction_" + source });
  }
  assert.deepEqual(fields("correction_session_branch_integrate"), {});
  assert.deepEqual(assets.model.call_targets.find(row => row.model_id === 'aidn-standard-session-close-preparation').model.data_bindings.inputs.find(row => row.node_id === 'session_close_finalize').fields, {});
  assert.deepEqual(fields("correction_session_delivery_checkpoint"), {});
  assert.equal(assets.model.nodes.find(row => row.id === "correction_session_start_finalize").binding_ref, "session_start_finalize");
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
});
test("authored literal/operation-only inputs satisfy their actual closed operation contracts", () => {
  for (const spec of assets.model.data_bindings.inputs) {
    if (Object.values(spec.fields).some(row => !["literal", "operation_id"].includes(row.source))) continue;
    const node = assets.model.nodes.find(row => row.id === spec.node_id);
    if (node.kind !== "operation") continue;
    const input = Object.fromEntries(Object.entries(spec.fields).map(([name, row]) => [name, row.source === "literal" ? row.value : "op_" + "a".repeat(40)]));
    assertStandardOperationInput(node.binding_ref, input);
  }
});
function correctionSteps() {
  return assets.model.nodes.find(row => row.id === 'correction_cycle').children.flatMap(id =>
    id === 'correction_tail' ? assets.model.nodes.find(row => row.id === id).children : [id]).flatMap(id => {
      if (id !== 'correction_session_close_record') return [id];
      const called = assets.model.call_targets.find(row => row.model_id === 'aidn-standard-session-close-preparation').model;
      return called.nodes.find(row => row.id === called.entry).children;
    });
}
function committingSteps() {
  const node = assets.model.nodes.find(row => row.id === "cycle_work"), delivery = assets.model.nodes.find(row => row.id === "session_pr_delivery");
  const review = assets.model.nodes.find(row => row.id === "session_pr_nominal_review");
  const children = node.children.flatMap(id => id === 'cycle_completion_route' ? assets.model.nodes.find(row => row.id === 'cycle_completion_work').children : [id]);
  if (delivery) { assert.equal(delivery.kind, 'sequence'); assert.equal(children.at(-1), delivery.id); children.splice(-1, 1, ...delivery.children); }
  const sessionDelivery = assets.model.nodes.find(row => row.id === 'session_delivery_work');
  const preparation = assets.model.call_targets.find(row => row.model_id === 'aidn-standard-integration-preparation').model;
  const prepared = ['session_integration_preparation_route', ...preparation.nodes.find(row => row.id === preparation.entry).children];
  const opening = assets.model.call_targets.find(row => row.model_id === 'aidn-standard-session-pr-opening').model;
  return [...children, ...(sessionDelivery?.children ?? []).flatMap(id => id === 'session_integration_preparation_route' ? prepared : id === 'session_pr_open_route' ? opening.nodes.find(row => row.id === opening.entry).children : [id]), ...review.children];
}
test("review evidence is a deterministic observation after confirmed update, with no merge or triage success", () => {
  const children = committingSteps(), binding = assets.catalog.bindings.find(row => row.node_id === "session_pr_review_observe").binding;
  assert.equal(children.indexOf("session_pr_review_observe"), children.indexOf("session_pr_update_push") + 1);
  assert.equal(binding.id, "session_pr_review_content_observe"); assert.equal(binding.effect_class, "read-only"); assert.equal(binding.executor_kind, "deterministic"); assert.deepEqual(binding.allowed_modes, ["COMMITTING"]);
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_review_observe").fields.update_operation_id,
    { source: "operation_id", node_id: "session_pr_update_push" });
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
});
test("published standard selects an external PR wait before the deterministic signed-content consumer", () => {
  const children = committingSteps(), capture = assets.model.call_targets.find(row => row.model_id === "aidn-standard-pr-review-capture");
  const wait = capture.model.nodes.find(row => row.id === capture.model.entry);
  assert.equal(children.indexOf("session_pr_review_capture"), children.indexOf("session_pr_review_observe") + 1);
  assert.equal(children.indexOf("session_pr_review_event_route"), children.indexOf("session_pr_review_capture") + 1);
  assert.equal(wait.kind, "event");
  assert.deepEqual(wait.branches.map(row => row.event_key), ["review_snapshot", "checks_snapshot", "external_merge_observed"]);
  for (const [prefix, delivery] of [["session", "session_pr_update_push"], ["correction", "correction_pr_redelivery_push"]]) {
    const site = id => assets.model.nodes.find(row => row.id === prefix + "_pr_" + id);
    assert.equal(site("review_capture").target.model_sha256, capture.model_sha256);
    assert.equal(site("pretriage_route").branches[0].node_id, site("pretriage_completion").id);
    assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === site("pretriage_completion").id).fields,
      { update_operation_id: { source: "operation_id", node_id: delivery } });
  }
  const continuation = name => assets.model.call_targets.find(row => row.model_id === name).model;
  const existing = continuation("aidn-standard-pr-review-completion"), external = continuation("aidn-standard-pr-pretriage-completion");
  const suffix = model => model.nodes.slice(model.nodes.findIndex(row => row.id === "pr_merge_basis"));
  assert.deepEqual(suffix(external), suffix(existing));
  const downstreamInputs = model => model.data_bindings.inputs.filter(row => row.node_id.startsWith("pr_post_merge_"));
  assert.deepEqual(downstreamInputs(external), downstreamInputs(existing));
  const consumer = assets.catalog.bindings.find(row => row.node_id === "session_pr_review_receive").binding;
  assert.equal(consumer.effect_class, "read-only"); assert.equal(consumer.executor_kind, "deterministic");
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_review_receive").fields.update_operation_id,
    { source: "operation_id", node_id: "session_pr_update_push" });
});

test("published PR completion selects exact L2 origin and separately granted record, resolution and cleanup", () => {
  for (const id of ['aidn-standard-pr-review-completion', 'aidn-standard-pr-pretriage-completion']) {
    const target = assets.model.call_targets.find(row => row.model_id === id), child = target.model;
    const node = name => child.nodes.find(row => row.id === name), sequence = node(child.entry).children;
    assert.ok(sequence.indexOf('pr_incident_record_route') < sequence.indexOf('pr_post_merge_fetch'));
    assert.ok(sequence.indexOf('pr_incident_close_route') > sequence.indexOf('pr_post_merge_route'));
    for (const [route, selected, skipped] of [
      ['pr_incident_record_route', 'pr_incident_record', 'pr_incident_record_inapplicable'],
      ['pr_incident_close_route', 'pr_incident_complete', 'pr_incident_close_inapplicable']]) {
      assert.deepEqual(node(route).branches, [
        { flow_id: 'required', node_id: selected, condition: 'session_pr_incident_tracking_required' },
        { flow_id: 'inapplicable', node_id: skipped, condition: null }]);
      assert.deepEqual(node(skipped).children, []);
    }
    assert.deepEqual(node('pr_incident_complete').children, ['pr_incident_resolve', 'pr_incident_close']);
    for (const name of ['record', 'resolve', 'close']) {
      const nodeId = 'pr_incident_' + name, binding = assets.catalog.bindings.find(row => row.node_id === nodeId && row.model_ref?.model_id === id).binding;
      assert.equal(binding.id, 'session_pr_incident_' + name);
      assert.equal(binding.executor_kind, 'deterministic'); assert.equal(binding.effect_class, 'mutating');
      assert.deepEqual(binding.allowed_modes, ['COMMITTING']);
      assert.equal(child.operation_pins[binding.id], shadowHash(binding));
      assert.deepEqual(child.data_bindings.inputs.find(row => row.node_id === nodeId).fields, {
        contract_version: { source: 'literal', value: binding.input_contract },
        origin_operation_id: { source: 'operation_output', node_id: 'pr_merge_basis', path: ['observations', 'merge_operation_id'] } });
    }
    const basis = assets.catalog.bindings.find(row => row.node_id === 'pr_merge_basis' && row.model_ref?.model_id === id).binding;
    assert.equal(basis.output_contract, 'standard-pr-merge-basis-output.v2');
    assert.equal(basis.effect_class, 'read-only'); assert.deepEqual(basis.rule_refs, ['SPEC-R09', 'SPEC-R10']);
  }
});

test("native PR triage consumes a selected accepted source before host evaluation", () => {
  const children = committingSteps(), ids = ["session_pr_review_receive", "session_pr_triage_select", "session_pr_triage", "session_pr_triage_evaluate"];
  for (let i = 1; i < ids.length; i++) assert.equal(children.indexOf(ids[i]), children.indexOf(ids[i - 1]) + 1);
  const activity = assets.model.nodes.find(row => row.id === "session_pr_triage"), policy = assets.model.policies.find(row => row.id === activity.policy_ref);
  assert.equal(activity.kind, "activity"); assert.equal(policy.independent_review, true); assert.deepEqual(policy.allowed_permissions, ["read:product"]);
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === activity.id).fields,
    { selection_operation_id: { source: "operation_id", node_id: "session_pr_triage_select" } });
  assert.equal(assets.catalog.activities.find(row => row.node_id === activity.id).output_contract, "standard-pr-triage-report.v1");
  for (const id of ["session_pr_triage_select", "session_pr_triage_evaluate"]) {
    const binding = assets.catalog.bindings.find(row => row.node_id === id).binding;
    assert.equal(binding.executor_kind, "deterministic"); assert.equal(binding.effect_class, "read-only"); assert.deepEqual(binding.allowed_modes, ["COMMITTING"]);
  }
});
test("valid findings select an explicit granted canonical reopen with an accepted triage identity only", () => {
  const route = assets.model.nodes.find(row => row.id === "session_pr_after_triage");
  assert.deepEqual(route.branches, [
    { flow_id: "corrections", node_id: "session_pr_correction", condition: "session_pr_corrections_required" },
    { flow_id: "effects_pending", node_id: "session_pr_effects_pending", condition: null }]);
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_pr_correction_reopen").binding;
  assert.equal(binding.effect_class, "mutating"); assert.equal(binding.executor_kind, "deterministic");
  assert.deepEqual(binding.allowed_modes, ["COMMITTING"]);
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_correction_reopen").fields,
    { contract_version: { source: "literal", value: "standard-pr-correction-reopen-input.v1" }, triage_operation_id: { source: "operation_id", node_id: "session_pr_triage_evaluate" } });
  assert.deepEqual(assets.model.nodes.find(row => row.id === "session_pr_correction").children, ["session_pr_correction_reopen", "session_pr_correction_checkpoint", "session_pr_correction_decide", "session_pr_correction_requested"]);
  const checkpoint = assets.catalog.bindings.find(row => row.node_id === "session_pr_correction_checkpoint").binding;
  assert.equal(checkpoint.effect_class, "mutating"); assert.equal(checkpoint.executor_kind, "deterministic"); assert.deepEqual(checkpoint.allowed_modes, ["COMMITTING"]);
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_correction_checkpoint").fields,
    { contract_version: { source: "literal", value: "standard-pr-correction-checkpoint-input.v1" }, reopen_operation_id: { source: "operation_id", node_id: "session_pr_correction_reopen" } });
});
test("R08 exception contracts bind the exact question, signed capture shape and outcome", () => {
  for (const name of ["standard-pr-review-resolution-select-output.v2", "standard-pr-review-resolution-exception-input.v1",
    "standard-pr-review-resolution-exception-question.v1", "standard-pr-review-resolution-exception-output.v1",
    "human-pr-review-resolution-exception.v1", "process-decision-inbox.v13"]) {
    const schema = JSON.parse(read(`src/core/contracts/workflow-definition/${name}.schema.json`));
    assert.deepEqual(validateJsonSchemaDefinition(schema, "#", { contractKind: "workflow-definition" }), []);
  }
  const hash = "a".repeat(64), oid = "b".repeat(40), op = "op_" + oid;
  const input = { triage_operation_id: op, selection_operation_id: op };
  const subject = { triage_operation_id: op, update_operation_id: op, source_sha256: hash, repository_id: "R_1",
    pull_request_id: "PR_1", pull_request_number: 7, head_oid: oid, base_oid: oid, head_ref: "session", base_ref: "dev",
    unresolved_thread_ids: ["T_1", "T_2"], thread_observation_sha256: hash, review_evidence_sha256: hash, reply_proof_sha256: hash, actor_id: "U_1" };
  const intent = { instance_id: "fixture", scope_id: "fixture", occurrence_id: "call/0" };
  const prepared = { subject, prepared_at_ms: 1000 };
  const question = resolutionExceptionQuestion({ intent, operation_id: op, preview: { input, prepared } });
  for (const unresolved_thread_ids of [[], ["T_1", "T_1"], ["T_2", "T_1"], Array.from({ length: 32 }, (_, i) => "T_" + i)]) {
    assert.throws(() => assertResolutionExceptionSubject({ ...subject, unresolved_thread_ids }),
    { code: "STANDARD_PR_RESOLUTION_EXCEPTION_SUBJECT_INVALID" });
  }
  for (const [choice, outcome] of [["accept_resolution_exception", "completed"], ["refused", "rejected"], ["deferred", "deferred"], ["cancelled", "cancelled"]]) {
    const source = { contract_version: "human-pr-review-resolution-exception.v1", source_kind: "human", authority_id: "fixture_human",
      source_event_id: "decision_" + choice, choice, rationale: "The note repeats the accepted triage.",
      question_sha256: shadowHash(question), subject_sha256: shadowHash(question.subject), evidence_refs: [{ ref: "github:thread/T_1", sha256: hash }] };
    const capture = { contract_version: "process-decision-inbox.v13", inbox_id: decisionInboxId(source), operation_id: op,
      source_ref: "fixture", source, phase: "reserved", receipt_sha256: null, key_id: hash, authentication: hash };
    assert.deepEqual(assertDecisionInbox(capture), capture);
    const output = resolutionExceptionOutput(question, capture);
    assert.equal(assertStandardOperationOutput(output).outcome, outcome);
    assert.throws(() => assertStandardOperationOutput({ ...output, facts: { session_pr_threads_observed_resolved: true } }),
      { code: "STANDARD_OPERATION_OUTPUT_INVALID" });
    assert.throws(() => assertHumanResolutionException({ ...source, rationale: "\t " }, question),
      { code: "STANDARD_PR_RESOLUTION_EXCEPTION_DECISION_INVALID" });
    assert.throws(() => assertHumanResolutionException(source, { ...question, subject: { ...subject, unresolved_thread_ids: ["T_2"] } }),
      { code: "PROCESS_HUMAN_QUESTION_CHANGED" });
  }
});
test("both PR effects boundaries pass their own accepted triage to the same pinned continuation", () => {
  for (const kind of ["fetch-input", "fetch-output", "alignment-input", "alignment-output",
    "measure-output", "decision-input", "decision-question", "decision-output", "fast-forward-input", "fast-forward-plan", "fast-forward-output"]) {
    const contract = JSON.parse(read("src/core/contracts/workflow-definition/standard-pr-post-merge-" + kind + ".v1.schema.json"));
    assert.deepEqual(validateJsonSchemaDefinition(contract, "#", { contractKind: "workflow-definition" }), []);
  }
  for (const name of ["human-pr-post-merge-decision.v1", "process-decision-inbox.v15"]) {
    const schema = JSON.parse(read("src/core/contracts/workflow-definition/" + name + ".schema.json"));
    assert.deepEqual(validateJsonSchemaDefinition(schema, "#", { contractKind: "workflow-definition" }), []);
  }
  const target = assets.model.call_targets.find(row => row.model_id === "aidn-standard-pr-review-completion");
  const { model: child, ...identity } = target;
  assert.deepEqual(identity, processModelIdentity(child));
  assert.deepEqual(child.call_interface, { parameters: { triage_operation_id: "string" }, returns: {} });
  assert.deepEqual(child.nodes.find(row => row.id === child.entry).children, ["pr_premerge_observe", "pr_review_route", "pr_merge_basis", "pr_incident_record_route", "pr_post_merge_checkout", "pr_post_merge_fetch", "pr_post_merge_measure", "pr_post_merge_route", "pr_incident_close_route"]);
  assert.deepEqual(child.nodes.find(row => row.id === "pr_post_merge_route").branches, [
    { flow_id: "diverged", node_id: "pr_post_merge_reconcile", condition: "session_pr_post_merge_diverged" },
    { flow_id: "aligned", node_id: "pr_post_merge_complete", condition: null },
  ]);
  assert.deepEqual(child.nodes.find(row => row.id === "pr_post_merge_reconcile").children,
    ["pr_post_merge_decision", "pr_post_merge_strategy", "pr_post_merge_alignment", "pr_post_merge_reconciled_complete"]);
  assert.deepEqual(child.nodes.find(row => row.id === "pr_post_merge_strategy").branches, [
    { flow_id: "fast_forward", node_id: "pr_post_merge_fast_forward", condition: "session_pr_post_merge_fast_forward" },
    { flow_id: "manual", node_id: "pr_post_merge_manual", condition: null },
  ]);
  for (const prefix of ["session", "correction"]) {
    const id = prefix + "_pr_effects_pending";
    const call = assets.model.nodes.find(row => row.id === id);
    assert.equal(call.kind, "call");
    assert.deepEqual(call.target, identity);
    assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === id).fields, {
      triage_operation_id: { source: "operation_id", node_id: prefix + "_pr_triage_evaluate" },
    });
  }
  for (const [id, effect, rules, fields] of [
    ["pr_merge_execute", "executor", ["SPEC-R08", "SPEC-R11"], {
      triage_operation_id: { source: "parameter", key: "triage_operation_id", path: [] },
      checks_operation_id: { source: "operation_id", node_id: "pr_checks_accept" },
      consent_operation_id: { source: "operation_id", node_id: "pr_merge_consent" },
    }],
    ["pr_post_merge_fetch", "executor", ["SPEC-R09", "SPEC-R11"], {
      merge_operation_id: { source: "operation_output", node_id: "pr_merge_basis", path: ["observations", "merge_operation_id"] },
    }],
    ["pr_post_merge_measure", "read-only", ["SPEC-R09"], {
      fetch_operation_id: { source: "operation_id", node_id: "pr_post_merge_fetch" },
    }],
    ["pr_post_merge_decision", "read-only", ["SPEC-R09", "SPEC-R11"], {
      measurement_operation_id: { source: "operation_id", node_id: "pr_post_merge_measure" },
      allow_fast_forward: { source: "literal", value: true },
    }],
    ["pr_post_merge_fast_forward", "executor", ["SPEC-R09", "SPEC-R11"], {
      decision_operation_id: { source: "operation_id", node_id: "pr_post_merge_decision" },
    }],
    ["pr_post_merge_alignment", "read-only", ["SPEC-R09"], {
      fetch_operation_id: { source: "operation_id", node_id: "pr_post_merge_fetch" },
    }],
    ["pr_post_merge_complete", "mutating", ["SPEC-R09"], {
      alignment_operation_id: { source: "operation_id", node_id: "pr_post_merge_measure" },
    }],
    ["pr_post_merge_reconciled_complete", "mutating", ["SPEC-R09"], {
      alignment_operation_id: { source: "operation_id", node_id: "pr_post_merge_alignment" },
    }],
  ]) {
    const row = assets.catalog.bindings.find(row => row.node_id === id), { binding } = row;
    assert.deepEqual(row.model_ref, identity);
    assert.equal(binding.effect_class, effect);
    assert.deepEqual(binding.rule_refs, rules);
    assert.equal(child.operation_pins[binding.id], shadowHash(binding));
    assert.deepEqual(child.data_bindings.inputs.find(row => row.node_id === id).fields, {
      contract_version: { source: "literal", value: binding.input_contract }, ...fields,
    });
  }
  assert.equal(assets.catalog.bindings.find(row => row.node_id === "pr_post_merge_decision").binding.executor_kind, "human");
  const loop = child.nodes.find(row => row.id === "pr_reply_loop");
  assert.equal(loop.max_iterations, 32);
  assert.equal(loop.until, "session_pr_replies_observed");
  const publish = assets.catalog.bindings.find(row => row.node_id === "pr_reply_publish");
  assert.equal(publish.binding.effect_class, "executor");
  assert.deepEqual(publish.binding.allowed_modes, ["COMMITTING"]);
  assert.equal(child.operation_pins[publish.binding.id], shadowHash(publish.binding));
  assert.deepEqual(child.data_bindings.inputs.find(row => row.node_id === "pr_reply_publish").fields, {
    contract_version: { source: "literal", value: "standard-pr-review-reply-publish-input.v1" },
    triage_operation_id: { source: "parameter", key: "triage_operation_id", path: [] },
    selection_operation_id: { source: "operation_id", node_id: "pr_reply_select" },
  });
  const resolutionLoop = child.nodes.find(row => row.id === "pr_resolution_loop");
  assert.equal(resolutionLoop.max_iterations, 32);
  assert.equal(resolutionLoop.until, "session_pr_resolution_gate_met");
  const route = child.nodes.find(row => row.id === "pr_resolution_route");
  assert.equal(route.branches.find(row => row.flow_id === "observed").node_id, "pr_review_effects_verify");
  assert.equal(route.branches.find(row => row.flow_id === "exception").node_id, "pr_resolution_exception");
  const exception = assets.catalog.bindings.find(row => row.node_id === "pr_resolution_exception");
  assert.deepEqual(exception.model_ref, identity);
  assert.equal(exception.binding.id, "session_pr_review_resolution_exception");
  assert.equal(exception.binding.effect_class, "read-only");
  assert.equal(exception.binding.executor_kind, "human");
  assert.deepEqual(exception.binding.allowed_modes, ["COMMITTING"]);
  assert.deepEqual(child.data_bindings.inputs.find(row => row.node_id === "pr_resolution_exception").fields, {
    contract_version: { source: "literal", value: "standard-pr-review-resolution-exception-input.v1" },
    triage_operation_id: { source: "parameter", key: "triage_operation_id", path: [] },
    selection_operation_id: { source: "operation_id", node_id: "pr_resolution_select" },
  });
  const resolve = assets.catalog.bindings.find(row => row.node_id === "pr_thread_resolve");
  assert.deepEqual(resolve.model_ref, identity);
  assert.equal(resolve.binding.id, "session_pr_review_thread_resolve");
  assert.equal(resolve.binding.effect_class, "executor");
  assert.equal(resolve.binding.executor_kind, "deterministic");
  assert.deepEqual(resolve.binding.allowed_modes, ["COMMITTING"]);
  assert.deepEqual(resolve.binding.rule_refs, ["SPEC-R08", "SPEC-R11"]);
  assert.equal(child.operation_pins[resolve.binding.id], shadowHash(resolve.binding));
  assert.deepEqual(child.data_bindings.inputs.find(row => row.node_id === "pr_thread_resolve").fields, {
    contract_version: { source: "literal", value: "standard-pr-review-thread-resolve-input.v1" },
    triage_operation_id: { source: "parameter", key: "triage_operation_id", path: [] },
    selection_operation_id: { source: "operation_id", node_id: "pr_resolution_select" },
  });
  for (const [node_id, id, contract, rule_refs] of [
    ["pr_resolution_select", "session_pr_review_resolution_select", "standard-pr-review-resolution-select-input.v1", ["SPEC-R08", "SPEC-R11"]],
    ["pr_reply_select", "session_pr_review_reply_select", "standard-pr-review-reply-select-input.v1", ["SPEC-R08", "SPEC-R11"]],
    ["pr_review_effects_verify", "session_pr_review_effects_verify", "standard-session-pr-review-effects-input.v1", ["SPEC-R08", "SPEC-R11"]],
    ["pr_premerge_observe", "session_pr_premerge_observe", "standard-session-pr-merge-observe-input.v2", ["SPEC-R08", "SPEC-R09"]],
    ["pr_checks_accept", "session_pr_checks_accept", "standard-pr-checks-accept-input.v2", ["SPEC-R08", "SPEC-R11"]],
  ]) {
    const row = assets.catalog.bindings.find(row => row.node_id === node_id);
    assert.deepEqual(row.model_ref, identity);
    assert.equal(row.binding.id, id);
    assert.equal(row.binding.effect_class, "read-only");
    assert.equal(row.binding.executor_kind, "deterministic");
    assert.deepEqual(row.binding.rule_refs, rule_refs);
    assert.equal(child.operation_pins[id], shadowHash(row.binding));
    assert.deepEqual(child.data_bindings.inputs.find(row => row.node_id === node_id).fields, {
      contract_version: { source: "literal", value: contract },
      triage_operation_id: { source: "parameter", key: "triage_operation_id", path: [] },
    });
  }
  for (const id of ["pr_premerge_external_delivery", "pr_external_delivery"]) {
    const disposition = assets.catalog.bindings.find(row => row.node_id === id);
    assert.equal(disposition.binding.id, "session_pr_external_merge_disposition");
    assert.equal(disposition.binding.executor_kind, "human");
    assert.equal(disposition.binding.effect_class, "read-only");
    assert.deepEqual(disposition.binding.rule_refs, ["SPEC-R08", "SPEC-R09", "SPEC-R10"]);
  }
  const consent = assets.catalog.bindings.find(row => row.node_id === "pr_merge_consent");
  assert.equal(consent.binding.id, "session_pr_merge_consent");
  assert.equal(consent.binding.effect_class, "read-only");
  assert.equal(consent.binding.executor_kind, "human");
  assert.equal(child.operation_pins[consent.binding.id], shadowHash(consent.binding));
  assert.deepEqual(child.data_bindings.inputs.find(row => row.node_id === "pr_merge_consent").fields, {
    contract_version: { source: "literal", value: "standard-pr-merge-consent-input.v1" },
    triage_operation_id: { source: "parameter", key: "triage_operation_id", path: [] },
    checks_operation_id: { source: "operation_id", node_id: "pr_checks_accept" },
  });
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
});

test("ordinary correction request uses the human executor after its accepted checkpoint", () => {
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_pr_correction_decide").binding;
  assert.equal(binding.executor_kind, "human"); assert.equal(binding.effect_class, "read-only"); assert.deepEqual(binding.allowed_modes, ["COMMITTING"]);
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_correction_decide").fields,
    { contract_version: { source: "literal", value: "standard-pr-correction-review-input.v3" }, checkpoint_operation_id: { source: "operation_id", node_id: "session_pr_correction_checkpoint" } });
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
});

test("successor checkpoint and update follow the accepted canonical PR record with explicit inputs", () => {
  const children = committingSteps();
  assert.equal(children.indexOf("session_pr_checkpoint"), children.indexOf("session_pr_record") + 1);
  assert.equal(children.indexOf("session_pr_update_push"), children.indexOf("session_pr_checkpoint") + 1);
  for (const id of ["session_pr_checkpoint", "session_pr_update_push"]) assert.equal(assets.catalog.bindings.find(row => row.node_id === id).binding.executor_kind, "deterministic");
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_checkpoint").fields.record_operation_id, { source: "operation_id", node_id: "session_pr_record" });
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_update_push").fields.checkpoint_operation_id, { source: "operation_id", node_id: "session_pr_checkpoint" });
});
test("canonical PR lifecycle recording follows its authenticated open receipt and leaves checkpoint separate", () => {
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_pr_record").binding;
  assert.equal(binding.executor_kind, "deterministic"); assert.equal(binding.effect_class, "mutating");
  const children = committingSteps();
  assert.equal(children.indexOf("session_pr_record"), children.indexOf("session_pr_open") + 1);
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === "session_pr_record").fields, {});
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
});

test("PR creation/recovery follows confirmed push through an independent host transport", () => {
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_pr_open").binding;
  assert.equal(binding.executor_kind, "deterministic"); assert.equal(binding.effect_class, "executor");
  assert.deepEqual(binding.allowed_modes, ["COMMITTING"]);
  const children = committingSteps();
  assert.equal(children.indexOf("session_pr_open"), children.indexOf("session_push") + 1);
  assert.deepEqual(assets.model.call_targets.find(row => row.model_id === 'aidn-standard-session-pr-opening').model.data_bindings.inputs.find(row => row.node_id === "session_pr_open").fields.push_operation_id,
    { source: "operation_id", node_id: "session_push" });
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
});

test("session push is a separate exact-plan effect after read-only admission, with host-owned transport", () => {
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_push").binding;
  assert.equal(binding.executor_kind, "deterministic"); assert.equal(binding.effect_class, "executor");
  assert.deepEqual(binding.allowed_modes, ["COMMITTING"]);
  const children = committingSteps();
  assert.equal(children.indexOf("session_push"), children.indexOf("session_pr_admit") + 1);
  assert.deepEqual(assets.model.call_targets.find(row => row.model_id === 'aidn-standard-session-pr-opening').model.data_bindings.inputs.find(row => row.node_id === "session_push").fields.admission_operation_id,
    { source: "operation_id", node_id: "session_pr_admit" });
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
});

test("session close admission is a deterministic read-only continuation, separate from closure", () => {
  const node = assets.model.nodes.find(row => row.id === "session_close_admit");
  const binding = assets.catalog.bindings.find(row => row.node_id === node.id).binding;
  assert.equal(node.kind, "operation"); assert.equal(binding.skill_id, "close-session"); assert.equal(binding.effect_class, "read-only");
  assert.equal(binding.input_contract, "standard-session-reference-input.v1"); assert.equal(binding.output_contract, "standard-session-close-admission-output.v1");
  const children = committingSteps();
  assert.equal(children.indexOf("session_preclose_checkpoint"), children.indexOf("promotion_eligibility") + 1);
  assert.equal(children.indexOf("session_close_admit"), children.indexOf("session_preclose_checkpoint") + 1);
  assert.ok(assets.catalog.scope.remaining_activities.includes("session_close"));
});
test("preclose checkpoint is a granted deterministic Git effect before session admission and R05", () => {
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_preclose_checkpoint").binding;
  assert.equal(binding.effect_class, "mutating"); assert.equal(binding.executor_kind, "deterministic");
  assert.deepEqual(binding.allowed_modes, ["COMMITTING"]);
  assert.equal(binding.input_contract, "standard-session-preclose-checkpoint-input.v1");
  assert.equal(binding.output_contract, "standard-session-preclose-checkpoint-output.v1");
  const fields = assets.model.data_bindings.inputs.find(row => row.node_id === "session_preclose_checkpoint").fields;
  assert.deepEqual(fields.closure_operation_id, { source: "operation_output", node_id: "close_completed_select", path: ["observations", "closure_operation_id"] });
});
test("delivery checkpoint follows confirmed session finalization with no implied integration or PR", () => {
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_delivery_checkpoint").binding;
  assert.equal(binding.executor_kind, "deterministic"); assert.equal(binding.effect_class, "mutating");
  assert.equal(binding.input_contract, "standard-session-delivery-checkpoint-input.v2");
  const children = committingSteps();
  assert.equal(children.indexOf("session_delivery_checkpoint"), children.indexOf("session_integration_preparation_route") + 1);
  assert.deepEqual(assets.model.call_targets.find(row => row.model_id === "aidn-standard-integration-preparation").model.data_bindings.inputs.find(row => row.node_id === "session_delivery_checkpoint").fields, {});
});
test("routine local integration follows the accepted close chain without a repeated Human question", () => {
  const children = committingSteps();
  assert.equal(children.indexOf('session_completion_select'), children.indexOf('session_delivery_checkpoint') + 1);
  assert.equal(children.includes("session_branch_integration_decide"), false);
  assert.equal(children.indexOf("session_branch_integrate"), children.indexOf("session_completion_select") + 1);
  assert.equal(assets.catalog.bindings.some(row => row.node_id === "session_branch_integration_decide"), false);
  const effect = assets.catalog.bindings.find(row => row.node_id === "session_branch_integrate").binding;
  assert.equal(effect.executor_kind, "deterministic"); assert.equal(effect.effect_class, "mutating");
  assert.equal(effect.skill_id, "pr-orchestrate");
  assert.deepEqual(effect.allowed_modes, ["COMMITTING"]);
  assert.deepEqual(assets.model.call_targets.find(row => row.model_id === 'aidn-standard-session-pr-opening').model.data_bindings.inputs.find(row => row.node_id === "session_branch_integrate").fields, {});
  assert.equal(effect.input_contract, "standard-session-branch-integrate-input.v2");
  assert.equal(effect.output_contract, "standard-session-branch-integrate-output.v2");
});
test("PR admission is a read-only re-anchor after the separately confirmed Git integration", () => {
  const children = committingSteps();
  assert.equal(children.indexOf("session_pr_admit"), children.indexOf("session_branch_integrate") + 1);
  const binding = assets.catalog.bindings.find(row => row.node_id === "session_pr_admit").binding;
  assert.equal(binding.effect_class, "read-only"); assert.equal(binding.executor_kind, "deterministic");
  assert.deepEqual(binding.allowed_modes, ["COMMITTING"]); assert.equal(binding.skill_id, "pr-orchestrate");
  assert.deepEqual(assets.model.call_targets.find(row => row.model_id === 'aidn-standard-session-pr-opening').model.data_bindings.inputs.find(row => row.node_id === "session_pr_admit").fields.integration_operation_id,
    { source: "operation_id", node_id: "session_branch_integrate" });
});

test("corrective redelivery and review select fresh integration, cycle and update occurrences", () => {
  const fields = id => assets.model.data_bindings.inputs.find(row => row.node_id === id).fields;
  assert.equal(assets.model.nodes.find(row => row.id === "correction_pr_redelivery_push").binding_ref, "session_pr_redelivery_push");
  assert.deepEqual(fields("correction_pr_redelivery_push").integration_operation_id, { source: "operation_id", node_id: "correction_session_branch_integrate" });
  assert.deepEqual(fields("correction_pr_redelivery_push").cycle_operation_id, { source: "operation_id", node_id: "correction_initialize" });
  for (const id of ["correction_pr_review_observe", "correction_pr_review_receive"])
    assert.deepEqual(fields(id).update_operation_id, { source: "operation_id", node_id: "correction_pr_redelivery_push" });
  assert.deepEqual(fields("correction_pr_triage_select").received_operation_id, { source: "operation_id", node_id: "correction_pr_review_receive" });
  assert.deepEqual(fields("correction_pr_triage").selection_operation_id, { source: "operation_id", node_id: "correction_pr_triage_select" });
  assert.deepEqual(fields("correction_pr_triage_evaluate").report_occurrence_id, { source: "occurrence_id", node_id: "correction_pr_triage" });
});
test("the published recovery call routes confirmed findings to the selected CR, checkpoint or rollback port", () => {
  for (const contract of ["standard-drift-recovery-cycle-selection-input.v1", "standard-drift-recovery-cycle-subject.v1",
    "standard-drift-recovery-cycle-question.v1", "standard-drift-recovery-cycle-question.v2", "human-drift-recovery-cycle-decision.v1",
    "standard-drift-recovery-cycle-selection-output.v1", "process-decision-inbox.v17",
    "standard-drift-rollback-input.v1", "standard-drift-rollback-plan.v1", "standard-drift-rollback-output.v1"]) {
    const schema = JSON.parse(read(`src/core/contracts/workflow-definition/${contract}.schema.json`));
    assert.deepEqual(validateJsonSchemaDefinition(schema, "#", { contractKind: "workflow-definition" }), []);
  }
  const site = assets.model.nodes.find(node => node.id === "closure_drift_recovery_execution");
  const { model, ...identity } = assets.model.call_targets.find(row => row.model_id === "aidn-standard-drift-recovery");
  assert.deepEqual(site.target, identity);
  assert.deepEqual(assets.model.nodes.find(node => node.id === "closure_drift_recovery_route").branches[0],
    { flow_id: "recovery", node_id: site.id, condition: "drift_recovery_chosen" });
  assert.deepEqual(assets.model.data_bindings.inputs.find(row => row.node_id === site.id).fields,
    { decision_operation_id: { source: "operation_id", node_id: "closure_drift_review" } });
  const H = "a".repeat(64), decision = "decision-fixture";
  for (const choice of ["requirements_delta", "new_cycle", "rollback"]) {
    const instance = createAgenticProcess({ instanceId: "drift-recovery-fixture", scopeId: "fixture", model,
      policyPins: agenticPolicyPins(model), parameters: { decision_operation_id: decision } });
    const cursor = inspectAgenticProcess(instance);
    const recovery = cursor.occurrences.find(row => row.node_id === "recovery_record");
    assert.equal(resolveProcessFrameInput({ instance, cursor, occurrenceId: recovery.occurrence_id }).input.decision_operation_id, decision);
    const intent = { contract_version: "process-operation-intent.v1", operation_id: "recovery-fixture",
      binding_ref: "drift_recovery_record", binding_sha256: model.operation_pins.drift_recovery_record,
      input_sha256: H, preconditions_sha256: H, authorization_sha256: null, authority_id: "fixture",
      scope_id: instance.scope_id, instance_id: instance.instance_id, instance_sha256: instance.instance_sha256,
      model_sha256: instance.model_sha256, occurrence_id: recovery.occurrence_id, instance_revision: instance.revision };
    const staged = advanceAgenticProcess(instance, { event_id: "intent", kind: "operation_intent", occurrence_id: recovery.occurrence_id, intent });
    const facts = { drift_recovery_recorded: true, drift_recovery_requirements_delta: choice === "requirements_delta",
      drift_recovery_new_cycle: choice === "new_cycle", drift_recovery_rollback: choice === "rollback",
      drift_recovery_required: true, drift_check_completed: false };
    const accepted = advanceAgenticProcess(staged, { event_id: "result", kind: "operation_result", occurrence_id: recovery.occurrence_id,
      receipt: { contract_version: "process-operation-receipt.v1", receipt_id: "recovery-receipt", operation_id: intent.operation_id,
        intent_sha256: shadowHash(intent), authority_id: intent.authority_id, outcome: "completed", effect_status: "confirmed",
        output_sha256: H, facts, evidence_refs: [{ ref: "fixture/recovery", sha256: H }] } });
    const after = inspectAgenticProcess(accepted), cr = after.occurrences.find(row => row.node_id === "change_request_record");
    if (choice === "requirements_delta") {
      assert.equal(cr.status, "READY");
      assert.equal(resolveProcessFrameInput({ instance: accepted, cursor: after, occurrenceId: cr.occurrence_id }).input.recovery_record_operation_id,
        intent.operation_id);
    } else if (choice === "new_cycle") {
      assert.equal(cr, undefined);
      const refresh = after.occurrences.find(row => row.node_id === "recovery_context_refresh");
      assert.equal(refresh.status, "READY");
      assert.equal(resolveProcessFrameInput({ instance: accepted, cursor: after, occurrenceId: refresh.occurrence_id }).input.recovery_operation_id,
        intent.operation_id);
      assert.deepEqual(model.data_bindings.inputs.find(row => row.node_id === "recovery_checkpoint_observe").fields.context_operation_id,
        { source: "operation_id", node_id: "recovery_context_refresh" });
      assert.equal(model.nodes.find(row => row.id === "recovery_cycle_decide").binding_ref, "drift_recovery_cycle_decision");
      assert.deepEqual(model.data_bindings.inputs.find(row => row.node_id === "recovery_cycle_decide").fields.checkpoint_operation_id,
        { source: "operation_id", node_id: "recovery_checkpoint_observe" });
      const fields = model.data_bindings.inputs.find(row => row.node_id === "recovery_cycle_initialize").fields;
      assert.deepEqual(fields.checkpoint_operation_id, { source: "operation_id", node_id: "recovery_checkpoint_observe" });
      for (const key of ["cycle_id", "cycle_type", "title"]) assert.deepEqual(fields[key],
        { source: "operation_output", node_id: "recovery_cycle_decide", path: ["observations", "selected_cycle", key] });
    } else {
      assert.equal(cr, undefined);
      const rollback = after.occurrences.find(row => row.node_id === "scope_rollback");
      assert.equal(rollback.status, "READY");
      assert.equal(resolveProcessFrameInput({ instance: accepted, cursor: after, occurrenceId: rollback.occurrence_id }).input.recovery_record_operation_id,
        intent.operation_id);
    }
  }
});
test("published cycle entry preserves creation preconditions and separates owned progress from explicit selection", () => {
  assert.equal(assets.catalog.contract_version, "standard-workflow-catalog.v8");
  assert.deepEqual(assets.catalog.scope.entry_conditions, ["fresh_or_existing_session_admission", "fresh_owned_or_explicitly_selected_active_cycle"]);
  const node = id => assets.model.nodes.find(row => row.id === id);
  assert.deepEqual(node("committing").children, ["cycle_refresh_before", "cycle_entry_observe", "cycle_entry_route", "prework_select", "prework_route"]);
  assert.deepEqual(node("cycle_entry_route").branches, [
    { flow_id: "fresh", node_id: "fresh_cycle", condition: "cycle_entry_fresh_context" },
    { flow_id: "owned", node_id: "owned_cycle", condition: "cycle_entry_owned_context" },
    { flow_id: "choice", node_id: "selected_cycle", condition: "cycle_entry_choice_required" }
  ]);
  assert.equal(node("cycle_entry_observe").binding_ref, "cycle_entry_observe");
  const freshEntry = assets.model.call_targets.find(row => row.model_id === "aidn-standard-fresh-cycle-entry");
  assert.equal(freshEntry.model.nodes.find(row => row.id === "cycle_entry").binding_ref, "cycle_entry_admit");
  assert.equal(node("plan_adopt"), undefined);
  const owned = assets.model.call_targets.find(row => row.model_id === "aidn-standard-owned-entry");
  assert.deepEqual(node("owned_cycle").target, processModelIdentity(owned.model));
  assert.deepEqual(owned.model.nodes.find(row => row.id === "owned_entry").children, ["entry", "planning_select", "planning_route"]);
  assert.equal(owned.model.nodes.find(row => row.id === "entry").binding_ref, "cycle_entry_admit");
  assert.equal(owned.model.nodes.find(row => row.id === "planning_select").binding_ref, "cycle_owned_planning_select");
  assert.deepEqual(owned.model.nodes.find(row => row.id === "planning_route").branches, [
    { flow_id: "unplanned", node_id: "planning_pending", condition: "owned_cycle_planning_required" },
    { flow_id: "canonical", node_id: "resume", condition: null }]);
  assert.deepEqual(owned.model.nodes.find(row => row.id === "planning_pending").children, []);
  assert.equal(owned.model.nodes.find(row => row.id === "resume").binding_ref, "cycle_owned_resume_admit");
  assert.equal(assets.catalog.bindings.find(row => row.node_id === "resume" && row.model_ref?.model_id === owned.model_id).binding.effect_class, "read-only");
  assert.deepEqual(node("fresh_cycle").children, ["fresh_entry", "cycle_drift_loop"]);
  assert.equal(node("cycle_drift_loop").until, "drift_check_completed");
  assert.equal(node("cycle_drift_loop").max_iterations, 32);
  assert.deepEqual(node("cycle_drift_iteration").children, ["cycle_drift_report", "cycle_drift_evaluate", "cycle_drift_select", "cycle_drift_objective_route", "cycle_drift_outcome"]);
  assert.deepEqual(node("cycle_drift_checkpoint_ready").children, ["cycle_drift_finalize", "fresh_checkpoint"]);
  assert.deepEqual(node("cycle_drift_outcome").branches, [
    { flow_id: "ready", node_id: "cycle_drift_checkpoint_ready", condition: "drift_route_ready" },
    { flow_id: "diagnose", node_id: "cycle_drift_diagnosis_requested", condition: "drift_diagnosis_requested" },
    { flow_id: "unresolved", node_id: "cycle_drift_unresolved", condition: null }]);
  assert.equal(node("cycle_drift_unresolved").binding_ref, "drift_check_finalize");
  assert.deepEqual(freshEntry.model.nodes.find(row => row.id === "fresh_entry").children,
    ["session_git_checkpoint", "cycle_entry", "cycle_admit", "cycle_initialize", "cycle_audit"]);
  const checkpoint = assets.model.call_targets.find(row => row.model_id === "aidn-standard-fresh-cycle-checkpoint");
  const evaluated = { source: "operation_id", node_id: "cycle_drift_evaluate" };
  assert.equal(node("cycle_drift_finalize").binding_ref, "drift_check_finalize");
  for (const id of ["cycle_drift_select", "cycle_drift_decide", "cycle_drift_finalize", "fresh_checkpoint"]) {
    const input = assets.model.data_bindings.inputs.find(row => row.node_id === id);
    assert.deepEqual(input.fields.evaluation_operation_id, evaluated);
  }
  assert.equal(checkpoint.model.call_interface.parameters.evaluation_operation_id, "string");
  assert.deepEqual(checkpoint.model.data_bindings.inputs.find(row => row.node_id === "cycle_checkpoint").fields.evaluation_operation_id,
    { source: "parameter", key: "evaluation_operation_id", path: [] });
  assert.deepEqual(checkpoint.model.nodes.find(row => row.id === "fresh_checkpoint").children, ["cycle_checkpoint", "cycle_refresh_after"]);
  for (const target of [freshEntry, checkpoint]) {
    assert.equal(target.model.nodes.some(row => row.kind === "activity"), false);
    assert.deepEqual(target.model.call_interface.returns, {});
  }
  assert.deepEqual(node("prework_assess").children, ["plan", "plan_evaluate", "plan_record_route"]);
  assert.equal(node("prework_select").binding_ref, "cycle_prework_select");
  assert.equal(node("plan_evaluate").binding_ref, "cycle_prework_evaluate");
  assert.deepEqual(node("plan_record_route").branches, [
    { flow_id: "fresh", node_id: "plan_record", condition: "cycle_plan_record_required" },
    { flow_id: "canonical", node_id: "prework_record_inapplicable", condition: null }]);
  assert.equal(node("cycle_drift_report").kind, "activity");
  assert.equal(assets.model.nodes.filter(row => row.kind === "activity").length, 24);
  assert.equal(assets.model.nodes.length, 288); assert.ok(assets.model.nodes.length <= 288);
});
test("catalog v8 admits the bounded continuation while closed v4-v7 formats retain their scopes", () => {
  assert.deepEqual(validateJsonSchema(assets.catalog, catalogSchemaV8, "$", { contractKind: "workflow-definition" }), []);
  assert.ok(validateJsonSchema(assets.catalog, catalogSchemaV5, "$", { contractKind: "workflow-definition" }).length > 0);
  assert.ok(validateJsonSchema(assets.catalog, catalogSchemaV4, "$", { contractKind: "workflow-definition" }).length > 0);
  // Schema-only legacy DATA fixtures; no historical record or model identity is converted.
  const legacy = structuredClone(assets.catalog);
  legacy.contract_version = "standard-workflow-catalog.v7";
  // Schema-only legacy DATA must stay within its original 256-binding bound.
  legacy.bindings = legacy.bindings.slice(0, 256);
  assert.deepEqual(validateJsonSchema(legacy, catalogSchemaV7, "$", { contractKind: "workflow-definition" }), []);
  const oversized = structuredClone(legacy);
  while (oversized.bindings.length <= 256) oversized.bindings.push(structuredClone(legacy.bindings[0]));
  assert.ok(validateJsonSchema(oversized, catalogSchemaV7, "$", { contractKind: "workflow-definition" }).length > 0);
  for (const activity of legacy.activities) if (activity.output_contract === "standard-cycle-prework-report.v1") activity.output_contract = "standard-cycle-plan-proposal.v1";
  legacy.contract_version = "standard-workflow-catalog.v6";
  assert.deepEqual(validateJsonSchema(legacy, catalogSchemaV6, "$", { contractKind: "workflow-definition" }), []);
  legacy.contract_version = "standard-workflow-catalog.v4";
  legacy.scope.entry_conditions = ["fresh_or_existing_session_admission", "single_new_cycle"];
  assert.deepEqual(validateJsonSchema(legacy, catalogSchemaV4, "$", { contractKind: "workflow-definition" }), []);
  assert.ok(validateJsonSchema(legacy, catalogSchemaV5, "$", { contractKind: "workflow-definition" }).length > 0);
  legacy.contract_version = "standard-workflow-catalog.v5";
  legacy.scope.entry_conditions = ["fresh_or_existing_session_admission", "fresh_or_owned_open_cycle"];
  assert.deepEqual(validateJsonSchema(legacy, catalogSchemaV5, "$", { contractKind: "workflow-definition" }), []);
  assert.ok(validateJsonSchema(legacy, catalogSchemaV6, "$", { contractKind: "workflow-definition" }).length > 0);
});
test("completion of this component cannot claim completion of the standard workflow", () => {
  assert.equal(assets.catalog.scope.complete_standard_workflow, false);
  assert.ok(assets.catalog.scope.entry_conditions.includes("fresh_or_existing_session_admission"));
  assert.equal(assets.catalog.scope.remaining_activities.includes("existing_session_resume"), false);
  for (const id of ["thinking_session_closure", "exploring_experiments_and_spike_conversion", "cycle_choice_and_carryover",
    "startup_and_work_drift_routes", "incidents_and_recovery", "session_close", "pr_review_and_merge", "post_merge_sync", "full_mixed_resume"])
    assert.ok(assets.catalog.scope.remaining_activities.includes(id));
});
reject("changing the graph order cannot retain its source identity", x => x.model.nodes.find(row => row.id === "committing").children.reverse(), "PROCESS_INPUT_SOURCE_NOT_ORDERED");
reject("the partial catalog cannot be relabeled as complete", x => { x.catalog.scope.complete_standard_workflow = true; }, "STANDARD_STARTUP_CATALOG_INVALID");
reject("native activities cannot disappear from the provenance catalog", x => { x.catalog.activities.pop(); }, "STANDARD_ACTIVITY_COVERAGE_INVALID");
reject("duplicate native activity identities are rejected", x => { x.catalog.activities[1].node_id = x.catalog.activities[0].node_id; }, "STANDARD_ACTIVITY_COVERAGE_INVALID");
reject("a domain implementation activity cannot acquire an invented governance skill", x => { x.catalog.activities[1].skill_sources.push(x.catalog.activities[0].skill_sources[0]); }, "STANDARD_ACTIVITY_BINDING_INVALID");
reject("a native activity must reference actual current SPEC rules", x => { x.catalog.activities[0].rule_refs = ["SPEC-R99"]; }, "STANDARD_STARTUP_CATALOG_INVALID");
reject("native skill bytes cannot be changed behind the source descriptor", x => { x.catalog.activities[0].skill_sources[0].sha256 = "0".repeat(64); }, "STANDARD_ACTIVITY_SKILL_CHANGED");
reject("an operation's changed implementation is rejected rather than repaired", x => {
  const selected = x.bindings.find(binding => binding.id === x.catalog.bindings[0].binding.id);
  assert.ok(selected); selected.implementation_sha256 = "0".repeat(64);
}, "STANDARD_STARTUP_IMPLEMENTATION_CHANGED");
test("native configuration must use exactly the declared typed activity reports", () => {
  const outputs = Object.fromEntries(assets.catalog.activities.map(row => [row.node_id, row.output_contract]));
  assertStandardWorkflowActivityOutputs(assets.source, assets.model, outputs);
  assert.throws(() => assertStandardWorkflowActivityOutputs(assets.source, assets.model, { ...outputs, implement: outputs.plan }), { code: "STANDARD_ACTIVITY_OUTPUT_CONTRACT_CHANGED" });
  assert.throws(() => assertStandardWorkflowActivityOutputs(assets.source, assets.model, { ...outputs, extra: outputs.plan }), { code: "STANDARD_ACTIVITY_OUTPUT_CONTRACT_CHANGED" });
});
// Substitute only the fixed package reads when exercising adversarial assets.
function loadFixture({ catalog, model }) {
  const original = fs.readFileSync;
  const overrides = new Map([[STANDARD_WORKFLOW_CATALOG_PATH, catalog], [STANDARD_WORKFLOW_MODEL_PATH, model]]
    .map(([name, value]) => [new URL(name, root).href, Buffer.from(JSON.stringify(value))]));
  fs.readFileSync = (file, ...args) => overrides.get(String(file)) ?? Reflect.apply(original, fs, [file, ...args]);
  try { return loadStandardWorkflowAssets(); }
  finally { fs.readFileSync = original; }
}
function reauthorTarget({ catalog, model }, change) {
  const index = model.call_targets.findIndex(row => row.model_id === 'aidn-standard-final-verification'), previous = model.call_targets[index], target = previous.model;
  change(target);
  const identity = processModelIdentity(target);
  model.call_targets[index] = { ...identity, model: target };
  // Fixture authoring must also repin enclosing calls after a nested target
  // changes. The production loader still refuses stale identities.
  const changed = [identity];
  while (changed.length) {
    const current = changed.shift();
    for (const node of model.nodes) if (node.target?.model_id === current.model_id) node.target = current;
    for (const row of catalog.bindings) if (row.model_ref?.model_id === current.model_id) row.model_ref = current;
    for (const parent of model.call_targets) {
      const sites = parent.model.nodes.filter(node => node.target?.model_id === current.model_id);
      if (!sites.length) continue;
      for (const site of sites) site.target = current;
      const updated = processModelIdentity(parent.model); Object.assign(parent, updated); changed.push(updated);
    }
  }
  catalog.model.sha256 = shadowHash(model);
}
const targetRow = input => input.catalog.bindings.find(row => row.model_ref?.model_id === 'aidn-standard-final-verification');
test("the composed entry reuses authored session setup and rereads canonical mode in the root", () => {
  const startup = loadStandardWorkflowStartupAssets().model;
  const setup = assets.model.call_targets.find(target => target.model_id === "aidn-standard-session-setup");
  assert.ok(setup); assert.deepEqual(assets.model.nodes.find(node => node.id === "session_startup").children,
    ["context_reload", "session_setup", "session_admit", "mode_preflight", "session_start_finalize"]);
  assert.deepEqual(assets.model.nodes.find(node => node.id === assets.model.entry).children,
    ["entry_select", "startup_route", "mode_preparation_route", "cycle_work_route", "session_delivery_route"]);
  assert.equal(assets.model.nodes.find(node => node.id === "entry_select").binding_ref, "workflow_entry_select");
  assert.deepEqual(assets.model.nodes.find(node => node.id === "startup_route").branches,
    [{flow_id:"owned",node_id:"owned_startup_inapplicable",condition:"owned_cycle_continuation_requested"},
      {flow_id:"session",node_id:"session_startup",condition:null}]);
  assert.deepEqual(assets.model.nodes.find(node => node.id === "owned_startup_inapplicable").children, []);
  const expected = structuredClone(startup.nodes).filter(node => !["context_reload", "session_start_finalize"].includes(node.id));
  const entry = expected.find(node => node.id === "startup"); entry.id = "session_setup";
  entry.children = entry.children.filter(id => !["context_reload", "session_start_finalize"].includes(id));
  assert.deepEqual(setup.model.nodes, expected);
  assert.equal(assets.model.nodes.find(node => node.id === "session_admit").binding_ref, "session_entry_admit");
  assert.equal(assets.model.nodes.some(node => node.id === "session_initialize"), false);
  assert.equal(assets.model.data_bindings.inputs.some(input => Object.values(input.fields).some(field =>
    field.source === "operation_input" && field.node_id === "session_initialize")), false);
});
const legacyCatalogScope = ({ catalog, model }, version) => {
  // Build small closed reader DATA instead of relabeling the growing current graph.
  // No retained model is migrated and this fixture never executes its call.
  if (model.call_targets?.length) {
    const target = model.call_targets.find(row => row.model_id === 'aidn-standard-final-verification');
    const operation = catalog.bindings.find(row => !row.model_ref), activity = catalog.activities[0];
    const call = model.nodes.find(row => row.kind === 'call' && row.target.model_id === target.model_id);
    const root = model.nodes.find(row => row.id === model.entry);
    model.nodes = [{ ...root, children: [operation.node_id, call.id, activity.node_id] },
      ...model.nodes.filter(row => [operation.node_id, call.id, activity.node_id].includes(row.id))];
    model.operation_pins = { [operation.binding.id]: model.operation_pins[operation.binding.id] };
    model.call_targets = [target];
    const originalInputs = model.data_bindings.inputs.find(row => row.node_id === call.id).fields;
    model.data_bindings = { contract_version: "process-data-bindings.v4", parameter_keys: Object.keys(originalInputs), inputs: [{ node_id: operation.node_id, fields: {} }, { node_id: call.id,
      fields: Object.fromEntries(Object.keys(originalInputs).map(key => [key, { source: "parameter", key, path: [] }])) }] };
    catalog.bindings = [operation, ...catalog.bindings.filter(row => row.model_ref?.model_id === target.model_id)];
    catalog.activities = [activity];
  }
  catalog.model.sha256 = shadowHash(model);
  // Synthetic closed-reader fixtures only; never convert retained history or claim execution.
  for (const activity of catalog.activities) if (activity.output_contract === "standard-cycle-prework-report.v1")
    activity.output_contract = "standard-cycle-plan-proposal.v1";
  catalog.contract_version = "standard-workflow-catalog.v" + version;
  catalog.scope.entry_conditions = ["fresh_session_admission", "single_new_cycle"];
};
const rejectFixture = (name, change, code) => test(name, () => {
  const input = fresh();
  change(input);
  const before = shadowHash({ catalog: input.catalog, model: input.model });
  assert.throws(() => loadFixture(input), { code });
  assert.equal(shadowHash({ catalog: input.catalog, model: input.model }), before);
});
test("both analysis modes call the same closure suffix after their own R05 observations", () => {
  const target = assets.model.call_targets.find(row => row.model_id === "aidn-standard-mode-session-closure");
  assert.ok(target);
  assert.deepEqual(target.model.nodes.map(row => row.kind === "operation" ? row.binding_ref : row.kind),
    ["sequence", "session_closure_decision", "session_close_record", "session_close_checkpoint", "session_close_finalize"]);
  assert.deepEqual(target.model.call_interface.returns, {});
  const parameters = ["admission_operation_id", "drift_evaluation_operation_id", "drift_finalization_operation_id"];
  assert.deepEqual(target.model.call_interface.parameters, Object.fromEntries(parameters.map(key => [key, "string"])));
  for (const prefix of ["thinking", "exploring"]) {
    const call = assets.model.nodes.find(row => row.id === prefix + "_session_closure");
    assert.equal(call.kind, "call"); assert.deepEqual(call.target, processModelIdentity(target.model));
    const fields = assets.model.data_bindings.inputs.find(row => row.node_id === call.id).fields;
    for (const [key, source] of [["admission_operation_id", "session_close_admit"], ["drift_evaluation_operation_id", "session_closure_drift_evaluate"], ["drift_finalization_operation_id", "session_closure_drift_finalize"]])
      assert.deepEqual(fields[key], { source: "operation_id", node_id: prefix + "_" + source });
    assert.equal(assets.model.nodes.find(row => row.id === prefix + "_session_closure_drift_report").kind, "activity");
  }
});

test("the ordinary loader authenticates the two final-verification operations for both calls", () => {
  assert.deepEqual(validateJsonSchemaDefinition(catalogSchemaV3, "#", { contractKind: "workflow-definition" }), []);
  assert.deepEqual(validateJsonSchemaDefinition(catalogSchemaV4, "#", { contractKind: "workflow-definition" }), []);
  assert.deepEqual(validateJsonSchemaDefinition(catalogSchemaV5, "#", { contractKind: "workflow-definition" }), []);
  assert.deepEqual(validateJsonSchemaDefinition(catalogSchemaV6, "#", { contractKind: "workflow-definition" }), []);
  assert.deepEqual(validateJsonSchemaDefinition(catalogSchemaV7, "#", { contractKind: "workflow-definition" }), []);
  assert.deepEqual(validateJsonSchemaDefinition(catalogSchemaV8, "#", { contractKind: "workflow-definition" }), []);
  const input = fresh(), loaded = assets;
  assert.equal(loaded.model.nodes.length, 288);
  assert.equal(loaded.catalog.bindings.filter(row => !row.model_ref).length, 123);
  assert.equal(loaded.catalog.bindings.filter(row => row.model_ref).length, 138);
  assert.ok(read('package/catalogs/process-models/aidn-standard.v1.json').length <= 262144);
  const target = loaded.model.call_targets.find(row => row.model_id === 'aidn-standard-final-verification'), { model: child, ...identity } = target;
  assert.equal(loaded.model.call_targets.length, 29);
  assert.equal(child.model_id, "aidn-standard-final-verification");
  assert.deepEqual(identity, processModelIdentity(child));
  const retainedValidation = loaded.model.call_targets.find(row => row.model_id === 'aidn-standard-retained-validation').model;
  assert.deepEqual(retainedValidation.call_interface.parameters, {});
  assert.equal(retainedValidation.nodes.find(node => node.id === "retained_admit").binding_ref, "cycle_retained_validation_admit");
  assert.deepEqual(retainedValidation.nodes.find(node => node.id === "retained_progress_route").branches, [
    { flow_id: "finished", node_id: "retained_verify", condition: "cycle_tasks_finished" },
    { flow_id: "pending", node_id: "retained_pending", condition: null },
  ]);
  const sites = [...loaded.model.nodes, ...retainedValidation.nodes].filter(node => node.target?.model_id === child.model_id);
  assert.deepEqual(sites.map(node => node.id), ["final_verification", "correction_final_verification", 'retained_verify']);
  for (const site of sites) assert.deepEqual(site.target, identity);
  assert.deepEqual(child.nodes.map(node => node.id), ["final_verification", "final_validation", "verification_enter"]);
  assert.deepEqual(child.call_interface.returns, {});
  assert.deepEqual(loaded.model, input.model); assert.deepEqual(loaded.catalog, input.catalog);
  assert.ok(Object.isFrozen(loaded.model.call_targets[0].model.operation_pins));
  assert.deepEqual(loaded.catalog.activities, assets.catalog.activities);
  const outputs = Object.fromEntries(assets.catalog.activities.map(row => [row.node_id, row.output_contract]));
  assertStandardWorkflowActivityOutputs(loaded.source, loaded.model, outputs);
  assert.throws(() => assertStandardWorkflowActivityOutputs(loaded.source, loaded.model, {}), { code: "STANDARD_ACTIVITY_OUTPUT_CONTRACT_CHANGED" });
  assert.deepEqual(refreshStandardWorkflowComponentBindings(input).changed, []);
  const binding = input.bindings.find(row => row.id === targetRow(input).binding.id);
  binding.implementation_sha256 = "f".repeat(64);
  assert.throws(() => refreshStandardWorkflowComponentBindings(input), { code: "STANDARD_EMBEDDED_PIN_REAUTHOR_REQUIRED" });
  assert.deepEqual(loaded.model, input.model); assert.deepEqual(loaded.catalog, input.catalog);
});
test("distinct pinned targets may share both local operation IDs", () => {
  const input = fresh(), { catalog, model } = input;
  // Catalog v8 admits the alternate target within its current 264-row bound.
  // Retain the complete dependency graph, including continuation callers.
  const sourceTarget = model.call_targets.find(row => row.model_id === 'aidn-standard-final-verification');
  const second = structuredClone(sourceTarget.model);
  second.model_id += "-alternate";
  const identity = processModelIdentity(second);
  model.call_targets.push({ ...identity, model: second });
  model.nodes.find(node => node.id === "correction_final_verification").target = identity;
  catalog.bindings.push(...catalog.bindings.filter(row => row.model_ref?.model_id === sourceTarget.model_id).map(row => ({ ...row, model_ref: identity })));
  catalog.model.sha256 = shadowHash(model);
  assert.equal(loadFixture(input).catalog.bindings.filter(row => row.model_ref && row.node_id === "final_validation").length, 2);
});
test("a target operation may share a root node ID while pinning a different binding", () => {
  const input = fresh(), row = targetRow(input);
  const localId = row.node_id, rootRow = input.catalog.bindings.find(row => !row.model_ref && row.node_id === "validate");
  const unrelated = input.catalog.bindings.filter(candidate => candidate.node_id === rootRow.node_id && candidate.model_ref
    && shadowHash(candidate.model_ref) !== shadowHash(row.model_ref));
  assert.notEqual(row.binding.id, rootRow.binding.id);
  reauthorTarget(input, target => {
    target.nodes.find(node => node.id === localId).id = rootRow.node_id;
    target.nodes[0].children[0] = rootRow.node_id;
    target.data_bindings.inputs[0].node_id = rootRow.node_id;
    target.data_bindings.inputs[1].fields.evaluation_operation_id.node_id = rootRow.node_id;
  });
  row.node_id = rootRow.node_id;
  const matches = loadFixture(input).catalog.bindings.filter(candidate => candidate.node_id === rootRow.node_id);
  const qualified = matches.filter(candidate => !candidate.model_ref || shadowHash(candidate.model_ref) === shadowHash(row.model_ref));
  assert.deepEqual(qualified.map(candidate => candidate.binding.id), [rootRow.binding.id, row.binding.id]);
  assert.equal(matches.length, 2 + unrelated.length);
  for (const candidate of unrelated) assert.deepEqual(matches.find(loaded => loaded.model_ref
    && shadowHash(loaded.model_ref) === shadowHash(candidate.model_ref)), candidate);
});
for (const version of [1, 2]) test("catalog v" + version + " still retains exact root rows and activity contracts", () => {
  const input = fresh(), { catalog, model } = input;
  const [operation] = catalog.bindings, [activity] = catalog.activities;
  const children = [operation.node_id, activity.node_id];
  model.nodes = [{ id: model.entry, kind: "sequence", participant_ref: "project", children },
    ...model.nodes.filter(node => children.includes(node.id))];
  model.operation_pins = { [operation.binding.id]: model.operation_pins[operation.binding.id] };
  delete model.data_bindings;
  delete model.call_targets;
  legacyCatalogScope(input, version);
  catalog.bindings = [operation];
  catalog.activities = [activity];
  catalog.model.sha256 = shadowHash(model);
  const loaded = loadFixture(input);
  assert.deepEqual(loaded.source.catalog, catalog);
  assertStandardWorkflowActivityOutputs(loaded.source, loaded.model, { [activity.node_id]: activity.output_contract });
});
test("catalog v3 keeps its original fresh-only scope and embedded rows", () => {
  const input = fresh(); legacyCatalogScope(input, 3);
  assert.deepEqual(loadFixture(input).source.catalog, input.catalog);
});
rejectFixture("catalog v2 keeps its closed rows", x => { legacyCatalogScope(x, 2); }, "STANDARD_STARTUP_CATALOG_INVALID");
rejectFixture("legacy catalog rows cannot cover the embedded operations", x => {
  legacyCatalogScope(x, 2);
  for (const row of x.catalog.bindings) delete row.model_ref;
}, "STANDARD_STARTUP_COVERAGE_INVALID");
rejectFixture("historical rows do not cover the moved operations", x => {
  legacyCatalogScope(x, 2);
  const formerTargets = x.catalog.bindings.filter(row => row.model_ref);
  // Keep the historical schema bound: replace the moved identities with their
  // former root convention instead of appending a second full set of rows.
  for (const row of formerTargets) { delete row.model_ref; row.node_id = "correction_" + row.node_id; }
}, "STANDARD_STARTUP_COVERAGE_INVALID");
rejectFixture("a missing embedded row fails coverage", x => x.catalog.bindings.pop(), "STANDARD_STARTUP_COVERAGE_INVALID");
rejectFixture("an embedded row cannot replace a different row with a duplicate", x => {
  x.catalog.bindings[x.catalog.bindings.length - 1] = structuredClone(targetRow(x));
}, "STANDARD_STARTUP_COVERAGE_INVALID");
rejectFixture("an unqualified v3 row only addresses a root operation", x => { delete targetRow(x).model_ref; }, "STANDARD_STARTUP_BINDING_CHANGED");
for (const [field, value] of [["model_id", "unknown"], ["revision", assets.model.call_targets.find(row => row.model_id === 'aidn-standard-final-verification').revision + 1], ["model_sha256", "f".repeat(64)]])
  rejectFixture("an incorrect target " + field + " fails identity", x => {
    const row = targetRow(x); row.model_ref = { ...row.model_ref, [field]: value };
  }, "STANDARD_STARTUP_TARGET_CHANGED");
rejectFixture("a target reference cannot inject a path", x => {
  const row = targetRow(x); row.model_ref = { ...row.model_ref, path: "other.json" };
}, "STANDARD_STARTUP_CATALOG_INVALID");
rejectFixture("changed target bytes with a stale embedded reference are never repaired", x => {
  x.model.call_targets[0].model.revision++;
  x.catalog.model.sha256 = shadowHash(x.model);
}, "PROCESS_CALL_TARGET_CHANGED");
rejectFixture("a target operation must use its exact binding pin", x => {
  targetRow(x).binding.implementation_sha256 = "f".repeat(64);
}, "STANDARD_STARTUP_BINDING_CHANGED");
rejectFixture("a repinned target cannot override the implementation registry", x => {
  const binding = targetRow(x).binding;
  binding.implementation_sha256 = "f".repeat(64);
  reauthorTarget(x, target => { target.operation_pins[binding.id] = shadowHash(binding); });
}, "STANDARD_STARTUP_IMPLEMENTATION_CHANGED");
rejectFixture("an embedded operation must pin actual skill bytes", x => {
  targetRow(x).skill_source.sha256 = "f".repeat(64);
}, "STANDARD_STARTUP_SKILL_CHANGED");
rejectFixture("an embedded operation cannot redirect to a different skill", x => {
  targetRow(x).skill_source.path = "scaffold/codex/aidn-start-session/SKILL.md";
}, "STANDARD_STARTUP_BINDING_CHANGED");
rejectFixture("even a repinned target must cite an existing SPEC rule", x => {
  const binding = targetRow(x).binding;
  binding.rule_refs = ["SPEC-R99"];
  reauthorTarget(x, target => { target.operation_pins[binding.id] = shadowHash(binding); });
}, "STANDARD_STARTUP_RULE_MISSING");
rejectFixture("STANDARD refuses an embedded activity before resolving its output contract", x => {
  reauthorTarget(x, target => {
    const activity = structuredClone(x.model.nodes.find(node => node.kind === "activity"));
    target.roles = structuredClone(x.model.roles);
    target.policies = structuredClone(x.model.policies);
    target.nodes.push(activity);
    target.nodes[0].children.push(activity.id);
  });
}, "STANDARD_EMBEDDED_ACTIVITY_UNSUPPORTED");
rejectFixture("STANDARD v3 refuses a repinned embedded event before it can reach a control wait", x => {
  reauthorTarget(x, target => {
    const entry = target.nodes[0], participant_ref = entry.participant_ref;
    const id = "embedded_review_wait";
    const branches = [
      { flow_id: "review", node_id: "embedded_reviewed", event_key: "review_snapshot" },
      { flow_id: "checks", node_id: "embedded_checked", event_key: "checks_snapshot" },
    ];
    entry.children.push(id);
    target.nodes.push({ id, kind: "event", participant_ref, branches },
      ...branches.map(branch => ({ id: branch.node_id, kind: "sequence", participant_ref, children: [] })));
  });
}, "STANDARD_EMBEDDED_EVENT_UNSUPPORTED");
test("execution and simulation start the same model and reducer with the same durable identity", () => {
  const options = { instanceId: "standard-composition-fixture", model: assets.model, scopeId: "offline-composition", policyPins: agenticPolicyPins(assets.model), facts: {},
    parameters: { entry_point: "session", session: { session_id: "S900", session_branch: "session/example", objective: "Disposable composition qualification" },
      cycle: { cycle_id: "C900", cycle_type: "FEATURE", title: "Example", objective: "Example" } } };
  const instance = createAgenticProcess(options), cursor = inspectAgenticProcess(instance);
  const simulation = simulateAgenticProcess({ ...options, events: [] });
  assert.equal(simulation.trace.at(-1).instance_sha256, instance.instance_sha256);
  assert.equal(cursor.occurrences.find(row => row.status === "READY").node_id, "entry_select");
  assert.equal(instance.events.length, 0);
});
test("optional continuation is structural and requests no dummy context operation or native activity", () => {
  for (const id of ["task_continue", "promotion_not_requested"])
    assert.deepEqual(assets.model.nodes.find(row => row.id === id).children, []);
});
test("recovery call fixtures follow the actual reducer-selected branch and reject missing or foreign journals", () => {
  const result = verifyStandardRecoveryCallFixture();
  assert.equal(result.checks, 16); assert.equal(result.observations.length, 4);
  assert.deepEqual(result.observations.map(row => row.branch), ["record", "new_cycle", "rollback", "pending"]);
  assert.equal(result.Native_calls, 0); assert.equal(result.full_standard, false);
});

test("source authoring preview leaves the exact published JSON bytes unchanged", () => {
  const names = [STANDARD_WORKFLOW_MODEL_PATH, STANDARD_WORKFLOW_CATALOG_PATH], before = names.map(name => shadowHash([...read(name)]));
  const result = JSON.parse(execFileSync(process.execPath, [fileURLToPath(new URL("tools/author/build-standard-workflow-model.mjs", root))], { encoding: "utf8", windowsHide: true }));
  assert.equal(result.write, false); assert.deepEqual(names.map(name => shadowHash([...read(name)])), before);
  assert.equal(result.model_sha256, assets.source.model_sha256);
});
const checkpointRouting = await verifyStandardCheckpointEntryRouting();
test("corrective checkpoint entry preserves exact consent, owner observation and no business retry", () => {
  assert.equal(checkpointRouting.checks, 12);
  assert.equal(checkpointRouting.actual_Git_witness, "NOT_RUN");
  assert.equal(checkpointRouting.full_standard, false);
});
console.log(JSON.stringify({ status: "PASS", checks, scope: "offline-source-composition", application_ports: "NOT_RUN",
  entry_routing: "CONSTRUCTOR_PORT_DOUBLES_ONLY", entry_routing_checks: checkpointRouting.checks,
  native: "NOT_RUN", installed_archive: "NOT_RUN", full_standard_workflow: "NOT_COMPLETE" }));
