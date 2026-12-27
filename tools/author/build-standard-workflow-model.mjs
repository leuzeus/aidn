// Explicit source authoring, never a runtime pin repair or model generator.
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { standardWorkflowOperationBindings } from "../../src/application/runtime/standard-workflow-operations.mjs";
import { assertAgenticProcessModel } from "../../src/core/workflow/agentic-process-model.mjs";
import { processModelIdentity, processModels } from "../../src/core/workflow/process-call-model.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";
import { standardAssetHash, verifyStandardWorkflowComponentAssets } from "../../src/core/workflow/standard-workflow-model-catalog.mjs";

const root = new URL("../../", import.meta.url);
const read = name => fs.readFileSync(new URL(name, root));
const json = name => JSON.parse(read(name));
const startup = json("package/catalogs/process-models/aidn-standard-startup.v1.json");
const cycle = json("package/catalogs/process-models/aidn-standard-cycle-create.v1.json");
const modelPath = "package/catalogs/process-models/aidn-standard.v1.json";
const existing = fs.existsSync(new URL(modelPath, root)) ? assertAgenticProcessModel(json(modelPath)) : null;
const bindings = standardWorkflowOperationBindings();
const pinsFor = nodes => Object.fromEntries(bindings.filter(binding => nodes.some(row => row.binding_ref === binding.id))
  .map(binding => [binding.id, shadowHash(binding)]));
const nodes = [], inputs = [], activities = [];
const node = (id, kind, body = {}) => (nodes.push({ id, kind, participant_ref: "project", ...body }), id);
const seq = (id, children) => node(id, "sequence", { children });
const op = (id, binding_ref, fields = {}) => {
  const binding = bindings.find(row => row.id === binding_ref);
  const schema = json(`src/core/contracts/workflow-definition/${binding.input_contract}.schema.json`);
  if (schema.required?.includes('contract_version')) fields = {
    contract_version: { source: 'literal', value: schema.properties.contract_version.const }, ...fields };
  node(id, "operation", { binding_ref }); inputs.push({ node_id: id, fields }); return id;
};
const operation = (node_id, field, source) => ({ [field]: { source: "operation_id", node_id: source } });
function pinTarget(model) {
  const previous = existing?.call_targets?.find(row => row.model_id === model.model_id);
  if (previous) {
    model.revision = previous.revision;
    if (shadowHash(model) !== previous.model_sha256) model.revision++;
  }
  return processModelIdentity(model);
}
const occurrence = source => ({ report_occurrence_id: { source: "occurrence_id", node_id: source } });
const native = (id, role_ref, policy_ref, output_contract, skill_ids, rule_refs) => {
  node(id, "activity", { role_ref, policy_ref });
  activities.push({ node_id: id, output_contract, rule_refs, skill_sources: skill_ids.map(skill => {
    const path = `scaffold/codex/aidn-${skill}/SKILL.md`; return { path, sha256: standardAssetHash(read(path)) };
  }) });
  return id;
};
const xor = (id, choices) => node(id, "xor", { branches: choices.map(([flow_id, node_id, condition]) => ({ flow_id, node_id, condition })) });

seq("standard", ["entry_select", "startup_route", "mode_preparation_route", "cycle_work_route"]);
op("entry_select", "workflow_entry_select");
xor("mode_preparation_route", [["retained", "retained_preparation_inapplicable", "retained_preparation_requested"], ["ordinary", "mode_route", null]]);
seq("retained_preparation_inapplicable", []);
xor("startup_route", [["owned", "owned_startup_inapplicable", "owned_cycle_continuation_requested"], ["session", "session_startup", null]]);
seq("owned_startup_inapplicable", []);
seq("session_startup", ["startup", "mode_preflight", "session_start_finalize"]);
xor("cycle_work_route", [["requested", "cycle_work", "cycle_work_requested"], ["analysis", "cycle_work_inapplicable", null]]);
seq("cycle_work_inapplicable", []);
// Reuse the authored session setup through the common call engine. Native
// activities remain in the root; this target contains deterministic/H ports.
const sessionSetup = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-session-setup", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "session_setup",
  nodes: structuredClone(startup.nodes).filter(node => !["context_reload", "session_start_finalize"].includes(node.id)),
  operation_pins: {}, call_interface: { parameters: { session_id: "string", session_branch: "string", objective: "string" }, returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["session_id", "session_branch", "objective"],
    inputs: structuredClone(startup.data_bindings.inputs).filter(input => !["context_reload", "session_start_finalize"].includes(input.node_id)) } };
const setupEntry = sessionSetup.nodes.find(node => node.id === "startup"); setupEntry.id = "session_setup";
setupEntry.children = setupEntry.children.filter(id => !["context_reload", "session_start_finalize"].includes(id));
for (const input of sessionSetup.data_bindings.inputs) for (const field of Object.values(input.fields)) {
  if (field.source === "parameter" && field.key === "session" && field.path.length === 1) { field.key = field.path[0]; field.path = []; }
}
sessionSetup.operation_pins = pinsFor(sessionSetup.nodes);
const sessionSetupRef = pinTarget(sessionSetup);
seq("startup", ["context_reload", "session_setup", "session_admit"]);
node("session_setup", "call", { target: sessionSetupRef });
inputs.push({ node_id: "session_setup", fields: Object.fromEntries(["session_id", "session_branch", "objective"].map(key => [key, { source: "parameter", key: "session", path: [key] }])) });
nodes.push(...structuredClone(startup.nodes).filter(node => ["context_reload", "session_admit", "session_start_finalize"].includes(node.id)));
inputs.push(...structuredClone(startup.data_bindings.inputs).filter(input => ["context_reload", "session_admit", "session_start_finalize"].includes(input.node_id)));
xor("mode_route", [["committing", "committing", "mode_committing"], ["thinking", "thinking_handoff", "mode_thinking"], ["exploring", "exploring_handoff", "mode_exploring"]]);
// A call keeps each waiting-report decision local to that occurrence. Its loop
// always asks first; only explicit handoff enters publication and post-release
// discovery. Continue returns to the original Native analysis loop.
const handoffNodeStart = nodes.length, handoffInputStart = inputs.length;
node('mode_handoff_review', 'loop', { child: 'mode_handoff_iteration', until: 'mode_work_continue_requested', max_iterations: 32 });
seq('mode_handoff_iteration', ['mode_handoff_decide', 'mode_handoff_route']);
op('mode_handoff_decide', 'mode_work_continue_decision', { review_operation_id: { source: 'parameter', key: 'review_operation_id', path: [] } });
xor('mode_handoff_route', [['handoff', 'mode_handoff_publish_and_close', 'mode_work_handoff_requested'], ['continue', 'mode_handoff_continue', null]]);
seq('mode_handoff_continue', []);
seq('mode_handoff_publish_and_close', ['mode_handoff_summary', 'mode_handoff_git', 'mode_handoff_prepare', 'mode_handoff_publish', 'mode_handoff_resources', 'mode_handoff_admit', 'mode_handoff_reload', 'mode_handoff_readmit']);
op('mode_handoff_summary', 'handoff_summary_prepare', { session_id: { source: 'parameter', key: 'session_id', path: [] }, decision_operation_id: { source: 'operation_id', node_id: 'mode_handoff_decide' } });
op('mode_handoff_git', 'handoff_git_checkpoint', operation(null, 'summary_operation_id', 'mode_handoff_summary'));
op('mode_handoff_prepare', 'handoff_prepare', { summary_operation_id: { source: 'operation_id', node_id: 'mode_handoff_summary' }, git_operation_id: { source: 'operation_id', node_id: 'mode_handoff_git' } });
op('mode_handoff_admit', 'handoff_admit', { publication_operation_id: { source: 'operation_id', node_id: 'mode_handoff_publish' }, resource_operation_id: { source: 'operation_id', node_id: 'mode_handoff_resources' } });
op('mode_handoff_publish', 'handoff_packet_publish', Object.fromEntries(['next_agent_role', 'next_agent_action', 'next_agent_goal', 'handoff_note', 'from_agent_role', 'from_agent_action']
  .map(key => [key, { source: 'operation_output', node_id: 'mode_handoff_decide', path: ['observations', 'handoff', key] }])));
op('mode_handoff_resources', 'handoff_resources_observe', operation(null, 'publication_operation_id', 'mode_handoff_publish'));
op('mode_handoff_reload', 'context_reload');
op('mode_handoff_readmit', 'session_entry_admit', Object.fromEntries(['session_id', 'session_branch', 'objective'].map(key => [key, { source: 'parameter', key, path: [] }])));
const handoffNodes = nodes.splice(handoffNodeStart), handoffTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-mode-handoff', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'mode_handoff_review', nodes: handoffNodes, operation_pins: pinsFor(handoffNodes),
  call_interface: { parameters: Object.fromEntries(['review_operation_id', 'session_id', 'session_branch', 'objective'].map(key => [key, 'string'])), returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['review_operation_id', 'session_id', 'session_branch', 'objective'], inputs: inputs.splice(handoffInputStart) } };
const handoffRef = pinTarget(handoffTarget);

// Analysis reports retain their original outcomes. A received waiting report
// reaches a durable human operation; continuation creates a new loop occurrence.
// Retention still requires a separately admitted SPIKE conversion.
for (const [prefix, mode] of [["thinking", "THINKING"], ["exploring", "EXPLORING"]]) {
  seq(`${prefix}_handoff`, [...(prefix === "exploring" ? ["exploring_context_refresh", "exploring_git_checkpoint"] : []), `${prefix}_analysis_loop`, prefix === "exploring" ? "exploring_after_analysis" : `${prefix}_session_close`]);
  if (prefix === "exploring") op("exploring_git_checkpoint", "session_git_checkpoint", operation(null, "context_operation_id", "exploring_context_refresh"));
  node(`${prefix}_analysis_loop`, "loop", { child: `${prefix}_analysis_iteration`, until: prefix === "exploring" ? "mode_analysis_loop_complete" : "mode_analysis_completed", max_iterations: 32 });
  seq(`${prefix}_analysis_iteration`, [`${prefix}_analysis`, `${prefix}_observe`, ...(prefix === "exploring" ? ["spike_admit"] : []), `${prefix}_after_report`]);
  op(`${prefix}_observe`, "mode_work_observe", occurrence(`${prefix}_analysis`));
  xor(`${prefix}_after_report`, [["complete", `${prefix}_evaluate`, "mode_work_report_complete"], ...(prefix === "exploring" ? [["spike", "spike_decide", "mode_work_spike_requested"]] : []), ["waiting", `${prefix}_continue_decide`, null]]);
  node(`${prefix}_continue_decide`, "call", { target: handoffRef });
  inputs.push({ node_id: `${prefix}_continue_decide`, fields: { review_operation_id: { source: "operation_id", node_id: `${prefix}_observe` },
    ...Object.fromEntries(["session_id", "session_branch", "objective"].map(key => [key, { source: "parameter", key: "session", path: [key] }])) } });
  native(`${prefix}_analysis`, "mode_analyst", `${prefix}_analysis_policy`, "standard-mode-work-report.v1", ["context-reload"], ["SPEC-R01", "SPEC-R02"]);
  op(`${prefix}_evaluate`, "mode_work_evaluate", occurrence(`${prefix}_analysis`));
}
// The authenticated intent ends the analysis loop; actual conversion follows
// outside it. Analysis-only continuation keeps the loop open. No extra question
// or successful-analysis fact is manufactured by the conversion intent.
xor("exploring_after_analysis", [["spike", "spike_conversion", "mode_work_spike_requested"], ["analysis", "exploring_session_close", null]]);
op("spike_admit", "spike_conversion_admit", operation(null, "review_operation_id", "exploring_observe"));
seq("spike_conversion", ["spike_selected", "spike_initialize", "spike_finalize", "spike_experiment_admit", "spike_planning_route"]);
op("spike_selected", "spike_conversion_select");
op("spike_decide", "spike_conversion_decision", operation(null, "review_operation_id", "exploring_observe"));
op("spike_initialize", "spike_cycle_initialize", { decision_operation_id: { source: "operation_output", node_id: "spike_selected", path: ["observations", "decision_operation_id"] } });
op("spike_finalize", "spike_conversion_finalize", operation(null, "initialize_operation_id", "spike_initialize"));
op("spike_experiment_admit", "spike_experiment_admit", operation(null, "initialize_operation_id", "spike_finalize"));
xor("spike_planning_route", [["committing", "spike_committing_planning", "spike_experiment_committing"], ["exploring", "spike_exploring_planning", null]]);
for (const prefix of ["spike_committing", "spike_exploring"]) {
  seq(`${prefix}_planning`, ["plan", "evaluate", "record", "execution_admit"].map(id => `${prefix}_${id}`));
  native(`${prefix}_plan`, "planner", prefix === "spike_committing" ? "planning" : "exploring_planning", "standard-cycle-prework-report.v1", ["cycle-create"], ["SPEC-R02", "SPEC-R03", "SPEC-R04"]);
  op(`${prefix}_evaluate`, "cycle_prework_evaluate", occurrence(`${prefix}_plan`));
  op(`${prefix}_record`, "cycle_plan_record", operation(null, "evaluation_operation_id", `${prefix}_evaluate`));
  op(`${prefix}_execution_admit`, "spike_experiment_execution_admit", { ...operation(null, "conversion_operation_id", "spike_finalize"),
    ...operation(null, "record_operation_id", `${prefix}_record`) });
}
xor("mode_preflight", [["committing", "startup_drift", "mode_committing"], ["thinking", "thinking_preflight", "mode_thinking"], ["exploring", "exploring_preflight", "mode_exploring"]]);
for (const [prefix, mode] of [["thinking", "THINKING"], ["exploring", "EXPLORING"]]) {
  seq(`${prefix}_preflight`, [`${prefix}_admit`]);
  if (prefix === "exploring") op("exploring_context_refresh", "cycle_context_refresh", { session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] } });
  op(`${prefix}_admit`, "mode_work_preflight", { session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] }, mode: { source: "literal", value: mode } });
}
seq("committing", ["cycle_entry_observe", "cycle_entry_route", "prework_select", "prework_route"]);
op("prework_select", "cycle_prework_select");
xor("prework_route", [["assess", "prework_assess", "cycle_prework_required"], ["complete_data", "prework_skipped", null]]);
seq("prework_assess", ["plan", "plan_evaluate", "plan_record_route"]);
xor("plan_record_route", [["fresh", "plan_record", "cycle_plan_record_required"], ["canonical", "prework_record_inapplicable", null]]);
seq("prework_skipped", []);
seq("prework_record_inapplicable", []);
op("cycle_entry_observe", "cycle_entry_observe", { session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] }, cycle_id: { source: "literal", value: null } });
xor("cycle_entry_route", [["fresh", "fresh_cycle", "cycle_entry_fresh_context"], ["owned", "owned_cycle", "cycle_entry_owned_context"],
  ["choice", "selected_cycle", "cycle_entry_choice_required"]]);
seq("fresh_cycle", ["cycle_create"]);
op("cycle_entry", "cycle_entry_admit", { session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] }, cycle_id: { source: "literal", value: null } });
// An ordinary owned cycle needs no carryover H/checkpoint chain. The root's
// existing cycle_refresh_before already derives its active-cycle digest.
const ownedNodeStart = nodes.length, ownedInputStart = inputs.length;
seq("owned_entry", ["entry", "planning_select", "planning_route"]);
const ownedSession = { session_id: { source: "parameter", key: "session_id", path: [] } };
op("entry", "cycle_entry_admit", { ...ownedSession, cycle_id: { source: "literal", value: null } });
op("planning_select", "cycle_owned_planning_select", operation(null, "entry_operation_id", "entry"));
xor("planning_route", [["unplanned", "planning_pending", "owned_cycle_planning_required"], ["canonical", "resume", null]]);
seq("planning_pending", []);
op("resume", "cycle_owned_resume_admit", operation(null, "entry_operation_id", "entry"));
const ownedNodes = nodes.splice(ownedNodeStart), ownedTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-owned-entry", revision: 2,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "owned_entry", nodes: ownedNodes, operation_pins: pinsFor(ownedNodes),
  call_interface: { parameters: { session_id: "string" }, returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["session_id"], inputs: inputs.splice(ownedInputStart) } };
const ownedRef = pinTarget(ownedTarget);
node("owned_cycle", "call", { target: ownedRef });
inputs.push({ node_id: "owned_cycle", fields: { session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] } } });
// Non-completed H outcomes retain the reducer's original wait/stop behavior.
// Only the accepted selection can reach the existing physical/canonical ports.
const choiceNodeStart = nodes.length, choiceInputStart = inputs.length;
seq("selected_entry", ["choose", "record", "checkpoint", "activate", "selected_checkpoint", "focus", "focus_checkpoint", "resume"]);
op("choose", "cycle_entry_choice_decision", { entry_operation_id: { source: "parameter", key: "entry_operation_id", path: [] } });
op("record", "cycle_entry_choice_record", operation(null, "decision_operation_id", "choose"));
op("checkpoint", "cycle_entry_choice_checkpoint", operation(null, "record_operation_id", "record"));
op("activate", "cycle_entry_choice_activate", operation(null, "checkpoint_operation_id", "checkpoint"));
op("selected_checkpoint", "cycle_entry_selected_checkpoint", operation(null, "activation_operation_id", "activate"));
op("focus", "cycle_entry_selected_focus", operation(null, "checkpoint_operation_id", "selected_checkpoint"));
op("focus_checkpoint", "cycle_entry_focus_checkpoint", operation(null, "focus_operation_id", "focus"));
op("resume", "cycle_canonical_resume_admit", operation(null, "focus_checkpoint_operation_id", "focus_checkpoint"));
const choiceNodes = nodes.splice(choiceNodeStart), choiceTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-selected-entry", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "selected_entry", nodes: choiceNodes, operation_pins: pinsFor(choiceNodes),
  call_interface: { parameters: { entry_operation_id: "string" }, returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["entry_operation_id"], inputs: inputs.splice(choiceInputStart) } };
const choiceRef = pinTarget(choiceTarget);
node("selected_cycle", "call", { target: choiceRef });
inputs.push({ node_id: "selected_cycle", fields: operation(null, "entry_operation_id", "cycle_entry_observe") });
seq("cycle_work", ["audit_preparation_route", "audit_evaluate", "closure_decide", "close_record", "cycle_terminal_checkpoint", "close_finalize", "promotion_eligibility", "session_preclose_checkpoint", "session_close_admit", "session_closure_drift", "session_closure_decide", "session_close_record", "session_close_checkpoint", "session_close_finalize", "session_delivery_checkpoint", "session_branch_integration_decide", "session_branch_integrate", "session_pr_delivery"]);
xor("audit_preparation_route", [["retained", "retained_audit_ready", "retained_audit_requested"], ["fresh", "audit_produce", null]]);
seq("retained_audit_ready", []);
seq("audit_produce", ["work_preparation_route", "work_phase_select", "initial_task_route", "audit_select", "audit_review"]);
seq("session_pr_delivery", ["session_pr_admit", "session_push", "session_pr_open", "session_pr_record", "session_pr_checkpoint", "session_pr_update_push", "session_pr_review_observe", "session_pr_review_capture", "session_pr_review_event_route", "session_pr_pretriage_route"]);
op("session_pr_review_observe", "session_pr_review_content_observe", operation("session_pr_review_observe", "update_operation_id", "session_pr_update_push"));
const firstCaptureNode = nodes.length;
node("session_pr_review_wait", "event", { branches: [
  { flow_id: "review", node_id: "session_pr_review_arrived", event_key: "review_snapshot" },
  { flow_id: "checks", node_id: "session_pr_checks_arrived", event_key: "checks_snapshot" },
  { flow_id: "external", node_id: "session_pr_external_arrived", event_key: "external_merge_observed" },
] });
seq("session_pr_review_arrived", []); seq("session_pr_checks_arrived", []); seq("session_pr_external_arrived", []);
const captureTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-pr-review-capture", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "session_pr_review_wait",
  nodes: nodes.splice(firstCaptureNode), operation_pins: {}, call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: [], inputs: [] } };
const captureRef = pinTarget(captureTarget);
node("session_pr_review_capture", "call", { target: captureRef });
inputs.push({ node_id: "session_pr_review_capture", fields: {} });
op("session_pr_review_event_route", "session_pr_review_event_route");
const reviewSteps = ["session_pr_review_receive", "session_pr_triage_select", "session_pr_triage", "session_pr_triage_evaluate"];
xor("session_pr_pretriage_route", [["external", "session_pr_pretriage_completion", "session_pr_pretriage_external"], ["review", "session_pr_nominal_review", null]]);
seq("session_pr_nominal_review", [...reviewSteps, "session_pr_after_triage"]);
op("session_pr_review_receive", "session_pr_review_receive", operation("session_pr_review_receive", "update_operation_id", "session_pr_update_push"));
op("session_pr_triage_select", "session_pr_triage_select", operation("session_pr_triage_select", "received_operation_id", "session_pr_review_receive"));
native("session_pr_triage", "pr_reviewer", "audit", "standard-pr-triage-report.v1", ["pr-orchestrate"], ["SPEC-R08", "SPEC-R11"]);
inputs.push({ node_id: "session_pr_triage", fields: operation("session_pr_triage", "selection_operation_id", "session_pr_triage_select") });
op("session_pr_triage_evaluate", "session_pr_triage_evaluate", occurrence("session_pr_triage"));
// A classified finding selects only the explicit canonical owner transition.
// Human continuation is bound to the accepted checkpoint. The subsequent
// admission and initial implementation entry are connected below; fresh
// physical work, promotion and fresh session closure/delivery use ordinary
// ports below. Causal redelivery and repeated correction choice remain due.
xor("session_pr_after_triage", [["corrections", "session_pr_correction", "session_pr_corrections_required"],
  ["effects_pending", "session_pr_effects_pending", null]]);
seq("session_pr_correction", ["session_pr_correction_reopen", "session_pr_correction_checkpoint", "session_pr_correction_decide", "session_pr_correction_requested"]);
xor("session_pr_correction_requested", [["requested", "correction_cycle", "session_pr_correction_cycle_requested"], ["not_requested", "correction_not_requested", null]]);
seq("correction_not_requested", []);
seq("correction_cycle", ["correction_initialize", "correction_branch_audit", "correction_cycle_checkpoint", "correction_plan", "correction_plan_evaluate", "correction_plan_record", "correction_readiness", "correction_implementation_enter"]);
// The first final hook consumed its start run. A new admitted occurrence must
// establish a fresh physical run; no old start receipt authorizes reclosure.
nodes.find(row => row.id === "correction_cycle").children.splice(3, 0, "correction_session_start_finalize");
op("correction_session_start_finalize", "session_start_finalize", {
  session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] } });
op("correction_initialize", "session_pr_correction_cycle_initialize", {
  ...operation("correction_initialize", "decision_operation_id", "session_pr_correction_decide"),
  ...Object.fromEntries(["cycle_id", "title", "objective"].map(key => [key, { source: "operation_output", node_id: "session_pr_correction_decide", path: ["observations", "candidate_cycle", key] }])) });
const correctionRef = { session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] },
  cycle_id: { source: "operation_input", node_id: "correction_initialize", path: ["cycle_id"] } };
op("correction_branch_audit", "branch_cycle_audit", correctionRef);
op("correction_cycle_checkpoint", "cycle_checkpoint_finalize", correctionRef);
native("correction_plan", "planner", "planning", "standard-cycle-prework-report.v1", ["cycle-create"], ["SPEC-R03", "SPEC-R04"]);
op("correction_plan_evaluate", "cycle_prework_evaluate", occurrence("correction_plan"));
op("correction_plan_record", "cycle_plan_record", operation("correction_plan_record", "evaluation_operation_id", "correction_plan_evaluate"));
op("correction_readiness", "cycle_readiness_evaluate", operation("correction_readiness", "record_operation_id", "correction_plan_record"));
op("correction_implementation_enter", "cycle_implementation_enter", operation("correction_implementation_enter", "evaluation_operation_id", "correction_readiness"));
op("session_pr_correction_decide", "session_pr_correction_decision", {
  ...operation("session_pr_correction_decide", "checkpoint_operation_id", "session_pr_correction_checkpoint") });
op("session_pr_correction_checkpoint", "session_pr_correction_checkpoint", operation("session_pr_correction_checkpoint", "reopen_operation_id", "session_pr_correction_reopen"));
op("session_pr_correction_reopen", "session_pr_correction_reopen", operation("session_pr_correction_reopen", "triage_operation_id", "session_pr_triage_evaluate"));
// The two deliveries pass their own accepted triage operation into the same
// pinned continuation. A deferred child operation keeps its call open.
const firstPrNode = nodes.length, firstPrInput = inputs.length;
const triageId = { triage_operation_id: { source: "parameter", key: "triage_operation_id", path: [] } };
seq("pr_review_completion", ["pr_premerge_observe", "pr_review_route", "pr_merge_basis", "pr_incident_record_route",
  "pr_post_merge_checkout", "pr_post_merge_fetch", "pr_post_merge_measure", "pr_post_merge_route", "pr_incident_close_route"]);
op("pr_premerge_observe", "session_pr_premerge_observe", triageId);
xor("pr_review_route", [["incident", "pr_premerge_external_delivery", "session_pr_external_merge_observed"], ["review", "pr_remaining_review", null]]);
seq("pr_remaining_review", ["pr_reply_loop", "pr_resolution_loop", "pr_checks_accept", "pr_merge_route"]);
node("pr_reply_loop", "loop", { child: "pr_reply_iteration", until: "session_pr_replies_observed", max_iterations: 32 });
seq("pr_reply_iteration", ["pr_reply_select", "pr_reply_route"]);
op("pr_reply_select", "session_pr_review_reply_select", triageId);
xor("pr_reply_route", [["observed", "pr_replies_observed", "session_pr_replies_observed"], ["publish", "pr_reply_publish", null]]);
seq("pr_replies_observed", []);
op("pr_reply_publish", "session_pr_review_reply_publish", { ...triageId,
  ...operation(null, "selection_operation_id", "pr_reply_select") });
node("pr_resolution_loop", "loop", { child: "pr_resolution_iteration", until: "session_pr_resolution_gate_met", max_iterations: 32 });
seq("pr_resolution_iteration", ["pr_resolution_select", "pr_resolution_route"]);
op("pr_resolution_select", "session_pr_review_resolution_select", triageId);
xor("pr_resolution_route", [["observed", "pr_review_effects_verify", "session_pr_threads_observed_resolved"],
  ["exception", "pr_resolution_exception", "session_pr_resolution_exception_required"], ["resolve", "pr_thread_resolve", null]]);
op("pr_thread_resolve", "session_pr_review_thread_resolve", { ...triageId,
  ...operation(null, "selection_operation_id", "pr_resolution_select") });
op("pr_resolution_exception", "session_pr_review_resolution_exception", { ...triageId,
  ...operation(null, "selection_operation_id", "pr_resolution_select") });
op("pr_review_effects_verify", "session_pr_review_effects_verify", triageId);
op("pr_checks_accept", "session_pr_checks_accept", triageId);
xor("pr_merge_route", [["external", "pr_external_delivery", "session_pr_external_merge_observed"], ["authorized", "pr_authorized_delivery", null]]);
for (const prefix of ["pr_external", "pr_premerge_external"]) {
  op(prefix + "_delivery", "session_pr_external_merge_disposition", triageId);
}
node("pr_authorized_delivery", "loop", { child: "pr_authorized_attempt", until: "session_pr_merge_completed", max_iterations: 2 });
seq("pr_authorized_attempt", ["pr_merge_consent", "pr_merge_execute"]);
op("pr_merge_consent", "session_pr_merge_consent", { ...triageId, ...operation(null, "checks_operation_id", "pr_checks_accept") });
op("pr_merge_execute", "session_pr_merge_execute", { ...triageId, ...operation(null, "checks_operation_id", "pr_checks_accept"),
  ...operation(null, "consent_operation_id", "pr_merge_consent") });
op("pr_merge_basis", "session_pr_merge_basis", triageId);
const incidentOrigin = { origin_operation_id: { source: "operation_output", node_id: "pr_merge_basis", path: ["observations", "merge_operation_id"] } };
xor("pr_incident_record_route", [["required", "pr_incident_record", "session_pr_incident_tracking_required"], ["inapplicable", "pr_incident_record_inapplicable", null]]);
op("pr_incident_record", "session_pr_incident_record", incidentOrigin);
seq("pr_incident_record_inapplicable", []);
xor("pr_incident_close_route", [["required", "pr_incident_complete", "session_pr_incident_tracking_required"], ["inapplicable", "pr_incident_close_inapplicable", null]]);
seq("pr_incident_complete", ["pr_incident_resolve", "pr_incident_close"]);
op("pr_incident_resolve", "session_pr_incident_resolve", incidentOrigin);
op("pr_incident_close", "session_pr_incident_close", incidentOrigin);
seq("pr_incident_close_inapplicable", []);
op("pr_post_merge_checkout", "session_pr_post_merge_checkout", {
  merge_operation_id: { source: "operation_output", node_id: "pr_merge_basis", path: ["observations", "merge_operation_id"] },
});
op("pr_post_merge_fetch", "session_pr_post_merge_fetch", {
  merge_operation_id: { source: "operation_output", node_id: "pr_merge_basis", path: ["observations", "merge_operation_id"] },
});
op("pr_post_merge_measure", "session_pr_post_merge_measure", operation(null, "fetch_operation_id", "pr_post_merge_fetch"));
xor("pr_post_merge_route", [["diverged", "pr_post_merge_reconcile", "session_pr_post_merge_diverged"],
  ["aligned", "pr_post_merge_complete", null]]);
op("pr_post_merge_complete", "session_pr_post_merge_complete", operation(null, "alignment_operation_id", "pr_post_merge_measure"));
seq("pr_post_merge_reconcile", ["pr_post_merge_decision", "pr_post_merge_strategy", "pr_post_merge_alignment", "pr_post_merge_reconciled_complete"]);
op("pr_post_merge_decision", "session_pr_post_merge_decision", {
  ...operation(null, "measurement_operation_id", "pr_post_merge_measure"),
  allow_fast_forward: { source: "literal", value: true },
});
xor("pr_post_merge_strategy", [["fast_forward", "pr_post_merge_fast_forward", "session_pr_post_merge_fast_forward"],
  ["manual", "pr_post_merge_manual", null]]);
seq("pr_post_merge_manual", []);
op("pr_post_merge_fast_forward", "session_pr_post_merge_fast_forward", operation(null, "decision_operation_id", "pr_post_merge_decision"));
op("pr_post_merge_alignment", "session_pr_post_merge_alignment", operation(null, "fetch_operation_id", "pr_post_merge_fetch"));
op("pr_post_merge_reconciled_complete", "session_pr_post_merge_complete", operation(null, "alignment_operation_id", "pr_post_merge_alignment"));
const prReviewNodes = nodes.splice(firstPrNode);
const prReviewTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-pr-review-completion", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "pr_review_completion", nodes: prReviewNodes,
  operation_pins: pinsFor(prReviewNodes), call_interface: { parameters: { triage_operation_id: "string" }, returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["triage_operation_id"], inputs: inputs.splice(firstPrInput) } };
const prReviewRef = pinTarget(prReviewTarget);
// The recovery entry uses the same disposition binding and exact R09 suffix.
// No review receipt or triage parameter is available at this entry.
const postMerge = prReviewNodes.slice(prReviewNodes.findIndex(row => row.id === "pr_merge_basis"));
const pretriageNodes = [
  { ...prReviewNodes[0], children: ["pr_pretriage_external_disposition", ...prReviewNodes[0].children.slice(2)] },
  { id: "pr_pretriage_external_disposition", kind: "operation", participant_ref: "project", binding_ref: "session_pr_external_merge_disposition" },
  ...postMerge,
];
const deliveryId = { source: "parameter", key: "update_operation_id", path: [] };
const dispositionFields = { contract_version: { source: "literal", value: "standard-pr-external-merge-disposition-input.v2" },
  update_operation_id: deliveryId };
const pretriageTarget = { ...prReviewTarget, model_id: "aidn-standard-pr-pretriage-completion", revision: 1,
  nodes: pretriageNodes, operation_pins: pinsFor(pretriageNodes), call_interface: { parameters: { update_operation_id: "string" }, returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["update_operation_id"], inputs: [
    { node_id: "pr_pretriage_external_disposition", fields: dispositionFields },
    { node_id: "pr_merge_basis", fields: dispositionFields },
    ...prReviewTarget.data_bindings.inputs.filter(row => row.node_id !== "pr_merge_basis" && postMerge.some(node => node.id === row.node_id)),
  ] } };
const pretriageRef = pinTarget(pretriageTarget);
const capturedPretriageTarget = { ...pretriageTarget, model_id: 'aidn-standard-pr-captured-merge-completion', revision: 1,
  call_interface: { parameters: { update_operation_id: 'string', entry_operation_id: 'string' }, returns: {} },
  data_bindings: { ...pretriageTarget.data_bindings, parameter_keys: ['update_operation_id', 'entry_operation_id'],
    inputs: pretriageTarget.data_bindings.inputs.map(row => row.node_id === 'pr_pretriage_external_disposition'
      ? { node_id: row.node_id, fields: { contract_version: { source: 'literal', value: 'standard-pr-external-merge-disposition-input.v3' },
        entry_operation_id: { source: 'parameter', key: 'entry_operation_id', path: [] } } } : row) } };
const capturedPretriageRef = pinTarget(capturedPretriageTarget);
// Resume only the already fetched R09 suffix; disposition and fetch stay in
// their authenticated original instance. A fresh measurement governs the next action.
const retainedPostNodes = structuredClone(postMerge.slice(postMerge.findIndex(row => row.id === 'pr_post_merge_measure')));
retainedPostNodes.unshift({ id: 'retained_post_merge', kind: 'sequence', participant_ref: 'project', children: ['pr_post_merge_measure', 'pr_post_merge_route'] });
const retainedPostInputs = prReviewTarget.data_bindings.inputs.filter(row => retainedPostNodes.some(node => node.id === row.node_id))
  .map(row => ['pr_post_merge_measure', 'pr_post_merge_alignment'].includes(row.node_id)
    ? { ...row, fields: { ...row.fields, fetch_operation_id: { source: 'parameter', key: 'fetch_operation_id', path: [] } } } : row);
const retainedPostTarget = { ...prReviewTarget, model_id: 'aidn-standard-retained-post-merge', revision: 1,
  entry: 'retained_post_merge', nodes: retainedPostNodes, operation_pins: pinsFor(retainedPostNodes),
  call_interface: { parameters: { fetch_operation_id: 'string' }, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['fetch_operation_id'], inputs: retainedPostInputs } };
const retainedPostRef = pinTarget(retainedPostTarget);
// A recorded exact Human choice enters only the local fast-forward. The same
// R09 measurement/alignment/completion call then verifies the physical result.
const recordedPostNodes = [
  { id: 'recorded_post_merge', kind: 'sequence', participant_ref: 'project', children: ['recorded_post_merge_fast_forward', 'recorded_post_merge_finish'] },
  { id: 'recorded_post_merge_fast_forward', kind: 'operation', participant_ref: 'project', binding_ref: 'session_pr_post_merge_fast_forward' },
  { id: 'recorded_post_merge_finish', kind: 'call', participant_ref: 'project', target: retainedPostRef }
];
const recordedPostTarget = { ...retainedPostTarget, model_id: 'aidn-standard-recorded-post-merge', revision: 1, entry: 'recorded_post_merge',
  nodes: recordedPostNodes, operation_pins: pinsFor(recordedPostNodes),
  call_interface: { parameters: { fetch_operation_id: 'string', decision_operation_id: 'string' }, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['fetch_operation_id','decision_operation_id'], inputs: [
    { node_id: 'recorded_post_merge_fast_forward', fields: { contract_version: { source: 'literal', value: 'standard-pr-post-merge-fast-forward-input.v1' }, decision_operation_id: { source: 'parameter', key: 'decision_operation_id', path: [] } } },
    { node_id: 'recorded_post_merge_finish', fields: { fetch_operation_id: { source: 'parameter', key: 'fetch_operation_id', path: [] } } }
  ] } };
const recordedPostRef = pinTarget(recordedPostTarget);
// Explicit recovery from an authenticated, settled external review wait.
// This route neither repeats delivery nor fabricates review/merge consent.
// An accepted ordinary consent enters the existing merge and R09 bindings.
// Clone only their reachable nodes; review, Human consent and incidents stay
// in the immutable source. The ordinary path remains the single authoring source.
const retainedConsentSequence = ['pr_merge_execute','pr_merge_basis','pr_post_merge_checkout','pr_post_merge_fetch'];
const retainedConsentNodes = [{id:'retained_merge_consent',kind:'sequence',participant_ref:'project',
    children:[...retainedConsentSequence,'retained_merge_finish']},
  ...structuredClone(prReviewNodes.filter(row => retainedConsentSequence.includes(row.id))),
  {id:'retained_merge_finish',kind:'call',participant_ref:'project',target:retainedPostRef}];
const retainedConsentKeys = ['triage_operation_id','checks_operation_id','consent_operation_id'];
const retainedConsentTarget = { ...prReviewTarget, model_id:'aidn-standard-retained-merge-consent', revision:1,
  entry:'retained_merge_consent', nodes:retainedConsentNodes, operation_pins:pinsFor(retainedConsentNodes),
  call_interface:{parameters:Object.fromEntries(retainedConsentKeys.map(key=>[key,'string'])),returns:{}},
  data_bindings:{contract_version:'process-data-bindings.v4',parameter_keys:retainedConsentKeys,
    inputs:[...prReviewTarget.data_bindings.inputs.filter(row=>retainedConsentSequence.includes(row.node_id)).map(row=>row.node_id==='pr_merge_execute'
      ? {node_id:row.node_id,fields:{contract_version:row.fields.contract_version,
          ...Object.fromEntries(retainedConsentKeys.map(key=>[key,{source:'parameter',key,path:[]}]))}} : row),
      {node_id:'retained_merge_finish',fields:{fetch_operation_id:{source:'operation_id',node_id:'pr_post_merge_fetch'}}}] } };
const retainedConsentRef = pinTarget(retainedConsentTarget);
const retainedMergeNodeStart = nodes.length, retainedMergeInputStart = inputs.length;
seq('retained_pr_merge_entry', ['retained_pr_merge_select', 'retained_pr_merge_kind']);
op('retained_pr_merge_select', 'session_pr_retained_merge_select');
xor('retained_pr_merge_kind', [['consent', 'retained_pr_approved_merge', 'retained_merge_consent_requested'], ['recorded_decision', 'retained_pr_recorded_post_merge', 'retained_post_merge_decision_requested'], ['post_merge', 'retained_pr_post_merge', 'retained_post_merge_requested'],
  ['capture', 'retained_pr_captured_completion', 'retained_external_merge_capture_requested'],
  ['wait', 'retained_external_merge', null]]);
node('retained_pr_approved_merge', 'call', { target: retainedConsentRef });
inputs.push({node_id:'retained_pr_approved_merge', fields:Object.fromEntries(retainedConsentKeys.map(key=>[key,
  {source:'operation_output',node_id:'retained_pr_merge_select',path:['observations','merge_consent',key]}]))});
node('retained_pr_recorded_post_merge', 'call', { target: recordedPostRef });
inputs.push({ node_id: 'retained_pr_recorded_post_merge', fields: Object.fromEntries(['fetch_operation_id','decision_operation_id'].map(key => [key, { source: 'operation_output', node_id: 'retained_pr_merge_select', path: ['observations', key] }])) });
node('retained_pr_post_merge', 'call', { target: retainedPostRef });
inputs.push({ node_id: 'retained_pr_post_merge', fields: {
  fetch_operation_id: { source: 'operation_output', node_id: 'retained_pr_merge_select', path: ['observations', 'fetch_operation_id'] } } });
node('retained_pr_captured_completion', 'call', { target: capturedPretriageRef });
inputs.push({ node_id: 'retained_pr_captured_completion', fields: {
  update_operation_id: { source: 'parameter', key: 'update_operation_id', path: [] },
  entry_operation_id: { source: 'parameter', key: 'entry_operation_id', path: [] } } });
seq('retained_external_merge', ['retained_pr_merge_capture', 'retained_pr_merge_event_route', 'retained_pr_external_route']);
node('retained_pr_merge_capture', 'call', { target: captureRef });
inputs.push({ node_id: 'retained_pr_merge_capture', fields: {} });
op('retained_pr_merge_event_route', 'session_pr_review_event_route');
xor('retained_pr_external_route', [['external', 'retained_pr_external_completion', 'session_pr_pretriage_external'], ['refused', 'retained_pr_external_refused', null]]);
seq('retained_pr_external_refused', []);
node('retained_pr_external_completion', 'call', { target: pretriageRef });
inputs.push({ node_id: 'retained_pr_external_completion', fields: { update_operation_id: { source: 'parameter', key: 'update_operation_id', path: [] } } });
const retainedMergeNodes = nodes.splice(retainedMergeNodeStart);
const retainedMergeTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-retained-external-merge', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'retained_pr_merge_entry', nodes: retainedMergeNodes,
  operation_pins: pinsFor(retainedMergeNodes), call_interface: { parameters: { update_operation_id: 'string', entry_operation_id: 'string' }, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['update_operation_id', 'entry_operation_id'], inputs: inputs.splice(retainedMergeInputStart) } };
const retainedMergeRef = pinTarget(retainedMergeTarget);
node('retained_external_merge', 'call', { target: retainedMergeRef });
inputs.push({ node_id: 'retained_external_merge', fields: { update_operation_id: { source: 'operation_output', node_id: 'entry_select', path: ['observations', 'continuation', 'update_operation_id'] },
  entry_operation_id: { source: 'operation_id', node_id: 'entry_select' } } });
function callPretriage(id, update) {
  node(id, "call", { target: pretriageRef });
  inputs.push({ node_id: id, fields: operation(null, "update_operation_id", update) });
}
callPretriage("session_pr_pretriage_completion", "session_pr_update_push");
function callPrReview(id, triage) {
  node(id, "call", { target: prReviewRef });
  inputs.push({ node_id: id, fields: operation(null, "triage_operation_id", triage) });
}
callPrReview("session_pr_effects_pending", "session_pr_triage_evaluate");
op("session_pr_checkpoint", "session_pr_checkpoint", operation("session_pr_checkpoint", "record_operation_id", "session_pr_record"));
op("session_pr_update_push", "session_pr_update_push", operation("session_pr_update_push", "checkpoint_operation_id", "session_pr_checkpoint"));
op("session_pr_record", "session_pr_record");
op("session_pr_open", "session_pr_open", operation("session_pr_open", "push_operation_id", "session_push"));
op("session_push", "session_push", operation("session_push", "admission_operation_id", "session_pr_admit"));
op("session_pr_admit", "session_pr_admit", operation("session_pr_admit", "integration_operation_id", "session_branch_integrate"));
op("session_branch_integration_decide", "session_branch_integration_decision", {
  ...operation("session_branch_integration_decide", "delivery_operation_id", "session_delivery_checkpoint"),
  ...operation("session_branch_integration_decide", "closure_operation_id", "close_finalize") });
op("session_branch_integrate", "session_branch_integrate");
op("session_delivery_checkpoint", "session_delivery_checkpoint");
op("session_preclose_checkpoint", "session_preclose_checkpoint", operation("session_preclose_checkpoint", "closure_operation_id", "close_finalize"));
op("session_close_finalize", "session_close_finalize");
op("session_close_checkpoint", "session_close_checkpoint", operation("session_close_checkpoint", "record_operation_id", "session_close_record"));
op("session_close_record", "session_close_record");
op("session_close_admit", "session_close_admit", { session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] } });
op("session_closure_decide", "session_closure_decision", { contract_version: { source: "literal", value: "standard-session-closure-review-input.v1" },
  ...operation("session_closure_decide", "admission_operation_id", "session_close_admit"),
  ...operation("session_closure_decide", "drift_evaluation_operation_id", "session_closure_drift_evaluate"),
  ...operation("session_closure_decide", "drift_finalization_operation_id", "session_closure_drift_finalize") });
const rename = id => `cycle_${id}`;
for (const original of cycle.nodes) {
  const copy = structuredClone(original);
  copy.id = copy.id === cycle.entry ? "cycle_create" : rename(copy.id);
  if (copy.children) copy.children = copy.children.map(rename);
  nodes.push(copy);
}
nodes.find(row => row.id === "cycle_create").children.splice(1, 0, "session_git_checkpoint", "cycle_entry");
// Context refresh applies to both paths. The session Git checkpoint requires
// an initial session branch without an active cycle, so it stays fresh-only.
// Constructor parameters grant no choice, checkout or replacement.
const commonCyclePrefix = nodes.find(row => row.id === "cycle_create").children.splice(0, 1);
if (commonCyclePrefix.join(",") !== "cycle_refresh_before") throw Error("STANDARD_CYCLE_ENTRY_PREFIX_CHANGED");
nodes.find(row => row.id === "committing").children.unshift(...commonCyclePrefix);
op("session_git_checkpoint", "session_git_checkpoint", operation("session_git_checkpoint", "context_operation_id", "cycle_refresh_before"));
for (const original of cycle.data_bindings.inputs) {
  const copy = structuredClone(original); copy.node_id = rename(copy.node_id);
  for (const field of Object.values(copy.fields)) {
    if (field.node_id) field.node_id = rename(field.node_id);
    if (field.source === "parameter" && field.key === "cycle" && field.path.join(".") === "session_id") {
      Object.assign(field, { source: "operation_input", node_id: "session_initialize", path: ["session_id"] }); delete field.key;
    }
  }
  inputs.push(copy);
}
native("plan", "planner", "planning", "standard-cycle-prework-report.v1", ["cycle-create"], ["SPEC-R03", "SPEC-R04"]);
inputs.push({ node_id: "plan", fields: operation(null, "selection_operation_id", "prework_select") });
op("plan_evaluate", "cycle_prework_evaluate", occurrence("plan"));
op("plan_record", "cycle_plan_record", operation("plan_record", "evaluation_operation_id", "plan_evaluate"));
const preparationNodeStart = nodes.length, preparationInputStart = inputs.length;
seq("prepare", ["plan_select", "entry_route"]);
op("plan_select", "cycle_plan_select");
xor("entry_route", [["required", "enter", "cycle_implementation_entry_required"], ["admitted", "existing_phase", null]]);
seq("enter", ["readiness", "implementation_enter"]);
seq("existing_phase", []);
op("readiness", "cycle_readiness_evaluate", { record_operation_id: { source: "operation_output", node_id: "plan_select", path: ["observations", "record_operation_id"] } });
op("implementation_enter", "cycle_implementation_enter", operation("implementation_enter", "evaluation_operation_id", "readiness"));
const preparationNodes = nodes.splice(preparationNodeStart), preparationTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-cycle-preparation", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "prepare", nodes: preparationNodes, operation_pins: pinsFor(preparationNodes),
  call_interface: { parameters: {}, returns: { record_operation_id: { type: "string", node_id: "plan_select", path: ["observations", "record_operation_id"] } } },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: [], inputs: inputs.splice(preparationInputStart) } };
const preparationRef = pinTarget(preparationTarget);
node("work_prepare", "call", { target: preparationRef }); inputs.push({ node_id: "work_prepare", fields: {} });
op("phase_select", "cycle_execution_source_select", { record_operation_id: { source: "call_output", node_id: "work_prepare", path: ["record_operation_id"] } });
xor("work_preparation_route", [["verified", "retained_verification_admit", "retained_verification_requested"], ["retained", "retained_validation", "retained_validation_requested"], ["ordinary", "ordinary_work_preparation", null]]);
seq("ordinary_work_preparation", ["work_prepare", "phase_select"]);
op("retained_admit", "cycle_retained_validation_admit");
op("retained_verification_admit", "cycle_retained_verification_admit");
seq("retained_verification_ready", []);
op("work_phase_select", "cycle_work_phase_select");
xor("initial_task_route", [["verified", "retained_verification_ready", "cycle_work_retained_verification"], ["retained", "retained_complete", "cycle_work_retained_validation"], ["pending", "task_loop", "cycle_work_tasks_pending"], ["complete", "canonical_verification", "cycle_work_product_ready"]]);
seq("retained_complete", []);
node("task_loop", "loop", { child: "task_iteration", until: "cycle_tasks_finished", max_iterations: 32 });
seq("task_iteration", ["task_select", "implement", "work_evaluate", "validate", "task_validation", "task_advance", "task_route"]);
const implementationSource = () => ({ implementation_operation_id: { source: "operation_output", node_id: "work_phase_select", path: ["observations", "implementation_operation_id"] } });
op("task_select", "cycle_task_select", implementationSource());
native("implement", "implementer", "implementation", "standard-cycle-task-work-report.v1", [], ["SPEC-R03", "SPEC-R04", "SPEC-R06"]);
inputs.push({ node_id: "implement", fields: operation("implement", "task_operation_id", "task_select") });
op("work_evaluate", "cycle_task_work_evaluate", occurrence("implement"));
op("validate", "cycle_validation_execute", operation("validate", "work_operation_id", "work_evaluate"));
op("task_validation", "cycle_validation_evaluate", operation("task_validation", "validation_operation_id", "validate"));
op("task_advance", "cycle_task_advance", operation("task_advance", "evaluation_operation_id", "task_validation"));
xor("task_route", [["finished", "final_verification", "cycle_tasks_finished"], ["continue", "task_continue", null]]);
seq("task_continue", []);
// Author the target once, before the correction graph clones the call site.
// The two cycle scopes provide their own validation and task progress IDs.
const firstTargetNode = nodes.length, firstTargetInput = inputs.length;
const verificationParameters = ["validation_operation_id", "progress_operation_id"];
seq("final_verification", ["final_validation", "verification_enter"]);
op("final_validation", "cycle_validation_evaluate", Object.fromEntries(verificationParameters.map(key => [key, { source: "parameter", key, path: [] }])));
op("verification_enter", "cycle_verification_enter", operation("verification_enter", "evaluation_operation_id", "final_validation"));
const verificationNodes = nodes.splice(firstTargetNode);
const verificationTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-final-verification", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "final_verification", nodes: verificationNodes,
  operation_pins: pinsFor(verificationNodes),
  call_interface: { parameters: Object.fromEntries(verificationParameters.map(key => [key, "string"])), returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: verificationParameters, inputs: inputs.splice(firstTargetInput) } };
const verificationRef = pinTarget(verificationTarget);
node("final_verification", "call", { target: verificationRef });
inputs.push({ node_id: "final_verification", fields: {
  ...operation(null, "validation_operation_id", "validate"), ...operation(null, "progress_operation_id", "task_advance"),
} });
// Only the first task can reuse authorship. Fresh progress determines whether
// this call verifies the whole product or returns to the ordinary task loop.
seq("retained_validation", ["retained_admit", "retained_task_select", "retained_work", "retained_validate", "retained_evaluate", "retained_advance", "retained_progress_route"]);
xor("retained_progress_route", [["finished", "retained_verify", "cycle_tasks_finished"], ["pending", "retained_pending", null]]);
seq("retained_pending", []);
op("retained_task_select", "cycle_task_select", operation(null, "implementation_operation_id", "retained_admit"));
op("retained_work", "cycle_retained_task_work_observe", { ...operation(null, "implementation_operation_id", "retained_admit"), ...operation(null, "task_operation_id", "retained_task_select") });
op("retained_validate", "cycle_validation_execute", operation(null, "work_operation_id", "retained_work"));
op("retained_evaluate", "cycle_validation_evaluate", operation(null, "validation_operation_id", "retained_validate"));
op("retained_advance", "cycle_task_advance", operation(null, "evaluation_operation_id", "retained_evaluate"));
node("retained_verify", "call", { target: verificationRef });
inputs.push({ node_id: "retained_verify", fields: { ...operation(null, "validation_operation_id", "retained_validate"), ...operation(null, "progress_operation_id", "retained_advance") } });
// Complete canonical DATA gets a trusted present-product observation and fresh
// checks, with no synthetic task advance, writer result or progress identity.
const completeNodeStart = nodes.length, completeInputStart = inputs.length;
seq("verify_complete", ["observe", "validate", "evaluate", "verify"]);
op("observe", "cycle_canonical_resume_observe", { implementation_operation_id: { source: "parameter", key: "implementation_operation_id", path: [] } });
op("validate", "cycle_validation_execute", operation(null, "work_operation_id", "observe"));
op("evaluate", "cycle_validation_evaluate", operation(null, "validation_operation_id", "validate"));
op("verify", "cycle_verification_enter", operation(null, "evaluation_operation_id", "evaluate"));
const completeNodes = nodes.splice(completeNodeStart), completeTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-canonical-verification", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "verify_complete", nodes: completeNodes, operation_pins: pinsFor(completeNodes),
  call_interface: { parameters: { implementation_operation_id: "string" }, returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["implementation_operation_id"], inputs: inputs.splice(completeInputStart) } };
const completeRef = pinTarget(completeTarget);
node("canonical_verification", "call", { target: completeRef }); inputs.push({ node_id: "canonical_verification", fields: implementationSource() });
op("audit_select", "cycle_audit_select", implementationSource());
native("audit_review", "auditor", "audit", "standard-cycle-audit-report.v1", ["cycle-close"], ["SPEC-R04", "SPEC-R06"]);
inputs.push({ node_id: "audit_review", fields: operation("audit_review", "audit_operation_id", "audit_select") });
op("audit_evaluate", "cycle_audit_evaluate");
op("closure_decide", "cycle_closure_decision", operation("closure_decide", "audit_operation_id", "audit_evaluate"));
op("close_record", "cycle_close_record");
op("cycle_terminal_checkpoint", "cycle_terminal_checkpoint", operation("cycle_terminal_checkpoint", "closure_operation_id", "close_record"));
op("close_finalize", "cycle_close_finalize", operation("close_finalize", "closure_operation_id", "close_record"));
xor("promotion_eligibility", [["retained", "promotion_choice", "cycle_retained"], ["not_retained", "promotion_inapplicable", null]]);
seq("promotion_choice", ["promotion_decide", "promotion_route"]);
seq("promotion_inapplicable", []);
op("promotion_decide", "baseline_promotion_decision", { contract_version: { source: "literal", value: "standard-baseline-promotion-review-input.v1" }, ...operation("promotion_decide", "closure_operation_id", "close_finalize") });
xor("promotion_route", [["requested", "promotion", "baseline_promotion_requested"], ["not_requested", "promotion_not_requested", "baseline_promotion_not_requested"]]);
seq("promotion", ["promotion_record", "promotion_checkpoint", "promotion_finalize"]);
seq("promotion_not_requested", []);
op("promotion_record", "baseline_promotion_record", operation("promotion_record", "decision_operation_id", "promotion_decide"));
op("promotion_checkpoint", "baseline_promotion_checkpoint", { ...operation("promotion_checkpoint", "record_operation_id", "promotion_record"),
  ...operation("promotion_checkpoint", "closure_operation_id", "close_finalize"), ...operation("promotion_checkpoint", "terminal_checkpoint_operation_id", "cycle_terminal_checkpoint") });
op("promotion_finalize", "baseline_promotion_finalize", operation("promotion_finalize", "record_operation_id", "promotion_record"));

// A diagnostic never acknowledges R05 by itself. The real finalizer checks the
// authenticated report and current scope before issuing the existing hook.
// Drift/incomplete context blocks here until its recovery route is integrated.
function checkpointDrift(id, parent, before) {
  if (parent !== null) {
    const sequence = nodes.find(row => row.id === parent);
    const index = sequence.children.indexOf(before);
    if (index < 0) throw Error("STANDARD_DRIFT_CHECKPOINT_POSITION_INVALID");
    sequence.children.splice(index, 0, id);
  }
  seq(id, [id + "_report", id + "_evaluate", id + "_finalize"]);
  native(id + "_report", "drift_auditor", "drift", "standard-drift-report.v1", ["drift-check"], ["SPEC-R05", "SPEC-R11"]);
  op(id + "_evaluate", "drift_report_evaluate", occurrence(id + "_report"));
  op(id + "_finalize", "drift_check_finalize", operation(id + "_finalize", "evaluation_operation_id", id + "_evaluate"));
}
checkpointDrift("startup_drift", null, null);
checkpointDrift("cycle_drift", "cycle_create", "cycle_checkpoint");
checkpointDrift("correction_cycle_drift", "correction_cycle", "correction_cycle_checkpoint");
checkpointDrift("closure_drift", "cycle_work", "close_finalize");
checkpointDrift("promotion_drift", "promotion", "promotion_finalize");
checkpointDrift("session_closure_drift", null, null);

// Each corrective R05 checkpoint arbitrates its own current evaluation. The
// finalizer still owns R05 and refuses unresolved drift.
const correctiveDriftNodeStart = nodes.length, correctiveDriftInputStart = inputs.length;
const correctiveEvaluation = { evaluation_operation_id: { source: "parameter", key: "evaluation_operation_id", path: [] } };
// The checkpoint reauthenticates the accepted alignment and physical completion.
// Finishing the finalizer adds evidence, not a second human choice of objectives.
seq("checkpoint_drift", ["select", "objective_route", "finalize"]);
op("select", "drift_followup_select", correctiveEvaluation);
xor("objective_route", [["review", "decide", "drift_objective_review_required"], ["other", "without_review", null]]);
op("decide", "drift_recovery_decision", correctiveEvaluation);
seq("without_review", []);
op("finalize", "drift_check_finalize", correctiveEvaluation);
const correctiveDriftNodes = nodes.splice(correctiveDriftNodeStart);
const correctiveDriftTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-corrective-drift", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "checkpoint_drift", nodes: correctiveDriftNodes,
  operation_pins: pinsFor(correctiveDriftNodes), call_interface: { parameters: { evaluation_operation_id: "string" },
    returns: { finalization_operation_id: { type: "string", node_id: "finalize", path: ["observations", "operation_id"] } } },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["evaluation_operation_id"], inputs: inputs.splice(correctiveDriftInputStart) } };
const correctiveDriftRef = pinTarget(correctiveDriftTarget);
inputs.find(row => row.node_id === "correction_cycle_checkpoint").fields = {
  ...correctionRef, ...operation(null, "evaluation_operation_id", "correction_cycle_drift_evaluate"),
};

// The correction is an ordinary new cycle. Reuse the governed task/validation
// and closure subgraph with distinct occurrences and the new implementation
// authority; never borrow the first cycle's accepted work or validation.
const correctionRoots = ["task_loop", "audit_select", "audit_review", "audit_evaluate", "closure_decide", "close_record",
  "cycle_terminal_checkpoint", "closure_drift", "close_finalize", "promotion_eligibility", "session_preclose_checkpoint", "session_close_admit",
  "session_closure_drift", "session_closure_decide", "session_close_record", "session_close_checkpoint", "session_close_finalize",
  "session_delivery_checkpoint", "session_branch_integration_decide", "session_branch_integrate"];
const correctionNodes = new Set();
function collectCorrection(id) {
  if (correctionNodes.has(id)) return;
  correctionNodes.add(id);
  const source = nodes.find(row => row.id === id);
  if (!source) throw Error("STANDARD_CORRECTION_SOURCE_NODE_MISSING");
  for (const child of [...(source.children ?? []), ...(source.child ? [source.child] : []), ...(source.branches ?? []).map(row => row.node_id)]) collectCorrection(child);
}
correctionRoots.forEach(collectCorrection);
const correctionName = id => correctionNodes.has(id) || id === "implementation_enter" ? "correction_" + id : id;
for (const id of correctionNodes) {
  const source = nodes.find(row => row.id === id), copy = structuredClone(source);
  copy.id = correctionName(id);
  if (copy.children) copy.children = copy.children.map(correctionName);
  if (copy.child) copy.child = correctionName(copy.child);
  if (copy.branches) copy.branches.forEach(row => { row.node_id = correctionName(row.node_id); });
  nodes.push(copy);
  const input = inputs.find(row => row.node_id === id);
  if (input) {
    const next = structuredClone(input); next.node_id = copy.id;
    for (const [key, field] of Object.entries(next.fields)) {
      if (field.source === "operation_output" && field.node_id === "work_phase_select")
        next.fields[key] = { source: "operation_id", node_id: "correction_implementation_enter" };
      else if (field.node_id) field.node_id = correctionName(field.node_id);
    }
    inputs.push(next);
  }
  const activity = activities.find(row => row.node_id === id);
  if (activity) activities.push({ ...structuredClone(activity), node_id: copy.id });
}
nodes.find(row => row.id === "correction_cycle").children.push(...correctionRoots.map(correctionName));

// Fresh and corrective checkpoints both need the objective review when their
// accepted Native diagnosis is clean but the gate detects differing goals.
for (const id of ["correction_cycle_drift_finalize", "correction_closure_drift_finalize",
  "correction_promotion_drift_finalize", "correction_session_closure_drift_finalize"]) {
  const call = nodes.find(row => row.id === id);
  if (call?.kind !== "operation" || call.binding_ref !== "drift_check_finalize") throw Error("STANDARD_CHECKPOINT_DRIFT_SITE_CHANGED");
  delete call.binding_ref;
  Object.assign(call, { kind: "call", target: correctiveDriftRef });
}
inputs.find(row => row.node_id === "correction_session_closure_decide").fields.drift_finalization_operation_id = {
  source: "call_output", node_id: "correction_session_closure_drift_finalize", path: ["finalization_operation_id"],
};

// Corrective delivery consumes the fresh integration and admitted cycle.
// Review/control/triage have their own occurrences and exact current HEAD.
op("correction_pr_redelivery_push", "session_pr_redelivery_push", {
  ...operation("correction_pr_redelivery_push", "integration_operation_id", "correction_session_branch_integrate"),
  ...operation("correction_pr_redelivery_push", "cycle_operation_id", "correction_initialize") });
const reviewRoots = ["session_pr_review_observe", "session_pr_review_capture", "session_pr_review_event_route", ...reviewSteps];
const reviewNodes = new Set();
function collectReview(id) {
  if (reviewNodes.has(id)) return;
  reviewNodes.add(id); const source = nodes.find(row => row.id === id);
  for (const child of [...(source.children ?? []), ...(source.branches ?? []).map(row => row.node_id)]) collectReview(child);
}
reviewRoots.forEach(collectReview);
const reviewName = id => id === "session_pr_update_push" ? "correction_pr_redelivery_push" : reviewNodes.has(id) ? id.replace("session_pr_", "correction_pr_") : id;
for (const id of reviewNodes) {
  const copy = structuredClone(nodes.find(row => row.id === id)); copy.id = reviewName(id);
  if (copy.children) copy.children = copy.children.map(reviewName);
  if (copy.branches) copy.branches.forEach(row => { row.node_id = reviewName(row.node_id); });
  nodes.push(copy);
  const input = inputs.find(row => row.node_id === id);
  if (input) {
    const next = structuredClone(input); next.node_id = copy.id;
    for (const field of Object.values(next.fields)) if (field.node_id) field.node_id = reviewName(field.node_id);
    inputs.push(next);
  }
  const activity = activities.find(row => row.node_id === id);
  if (activity) activities.push({ ...structuredClone(activity), node_id: copy.id });
}
callPrReview("correction_pr_effects_pending", "correction_pr_triage_evaluate");
callPretriage("correction_pr_pretriage_completion", "correction_pr_redelivery_push");
xor("correction_pr_pretriage_route", [["external", "correction_pr_pretriage_completion", "session_pr_pretriage_external"], ["review", "correction_pr_nominal_review", null]]);
seq("correction_pr_nominal_review", [...reviewSteps.map(reviewName), "correction_pr_effects_pending"]);
seq("correction_pr_redelivery", ["correction_pr_redelivery_push", "correction_pr_review_observe", "correction_pr_review_capture",
  "correction_pr_review_event_route", "correction_pr_pretriage_route"]);
nodes.find(row => row.id === "correction_cycle").children.push("correction_pr_redelivery");

// Analysis completion is only an input to closure. Keep Native R05 in the
// root and reuse the deterministic/H suffix through the ordinary call engine.
const modeClosureStart = nodes.length, modeClosureInputStart = inputs.length;
const modeClosureParameters = ["admission_operation_id", "drift_evaluation_operation_id", "drift_finalization_operation_id"];
seq("session_closure", ["session_closure_decide", "session_close_record", "session_close_checkpoint", "session_close_finalize"]);
op("session_closure_decide", "session_closure_decision", Object.fromEntries(modeClosureParameters.map(key => [key, { source: "parameter", key, path: [] }])));
op("session_close_record", "session_close_record");
op("session_close_checkpoint", "session_close_checkpoint", operation(null, "record_operation_id", "session_close_record"));
op("session_close_finalize", "session_close_finalize");
const modeClosureNodes = nodes.splice(modeClosureStart);
const modeClosureTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-mode-session-closure", revision: 1,
  participants: [{ id: "project" }], roles: [], policies: [], entry: "session_closure", nodes: modeClosureNodes,
  operation_pins: pinsFor(modeClosureNodes), call_interface: { parameters: Object.fromEntries(modeClosureParameters.map(key => [key, "string"])), returns: {} },
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: modeClosureParameters, inputs: inputs.splice(modeClosureInputStart) } };
const modeClosureRef = pinTarget(modeClosureTarget);
for (const [prefix, mode] of [["thinking", "THINKING"], ["exploring", "EXPLORING"]]) {
  const name = suffix => `${prefix}_${suffix}`;
  seq(name("session_close"), ["session_close_admit", "session_closure_drift", "session_closure"].map(name));
  op(name("session_close_admit"), "session_close_admit", {
    session_id: { source: "operation_input", node_id: "session_initialize", path: ["session_id"] } });
  checkpointDrift(name("session_closure_drift"), null, null);
  nodes.find(row => row.id === name("session_closure_drift_report")).policy_ref = `${prefix}_drift_policy`;
  node(name("session_closure"), "call", { target: modeClosureRef });
  inputs.push({ node_id: name("session_closure"), fields: {
    ...operation(null, "admission_operation_id", name("session_close_admit")),
    ...operation(null, "drift_evaluation_operation_id", name("session_closure_drift_evaluate")),
    ...operation(null, "drift_finalization_operation_id", name("session_closure_drift_finalize")) } });
}

// First published objective review route: the terminal cycle diagnostic.
// Every retry is a new activity occurrence admitted before Native allocation.
// A true drift records authenticated findings before any recovery effect.
// The CR writer has its own admission. Pending recovery cannot admit model work.
let driftRecoveryTarget, driftRecoveryRef;
{
  const id = "closure_drift";
  Object.assign(nodes.find(row => row.id === id), { kind: "loop", child: id + "_checkpoint_iteration", until: "drift_completion_reviewed", max_iterations: 32 });
  delete nodes.find(row => row.id === id).children;
  seq(id + "_checkpoint_iteration", [id + "_completion_select", id + "_completion_route"]);
  node(id + "_loop", "loop", { child: id + "_iteration", until: "drift_check_completed", max_iterations: 32 });
  op(id + "_completion_select", "drift_completion_select");
  xor(id + "_completion_route", [["diagnose", id + "_loop", "drift_diagnosis_requested"], ["review", id + "_completion_review", "drift_completion_review_required"], ["nominal", id + "_completion_nominal", null]]);
  op(id + "_completion_review", "drift_completion_decision");
  seq(id + "_completion_nominal", []);
  seq(id + "_iteration", [id + "_report", id + "_evaluate", id + "_select", id + "_review_route", id + "_outcome_route"]);
  op(id + "_select", "drift_followup_select", operation(null, "evaluation_operation_id", id + "_evaluate"));
  xor(id + "_review_route", [["review", id + "_review_sequence", "drift_followup_review_required"], ["nominal", id + "_no_review", null]]);
  seq(id + "_review_sequence", [id + "_review", id + "_recovery_route"]);
  op(id + "_review", "drift_recovery_decision", operation(null, "evaluation_operation_id", id + "_evaluate"));
  xor(id + "_recovery_route", [["recovery", id + "_recovery_execution", "drift_recovery_chosen"], ["opinion", id + "_opinion_only", null]]);
  seq(id + "_opinion_only", []);
  seq(id + "_no_review", []);
  xor(id + "_outcome_route", [["ready", id + "_finalize", "drift_route_ready"], ["diagnose", id + "_diagnosis_requested", null]]);
  seq(id + "_diagnosis_requested", []);

  const firstNode = nodes.length, firstInput = inputs.length;
  seq("recovery_execution", ["recovery_record", "recovery_effect_route"]);
  op("recovery_record", "drift_recovery_record", { decision_operation_id: { source: "parameter", key: "decision_operation_id", path: [] } });
  xor("recovery_effect_route", [["record", "change_request_record", "drift_recovery_requirements_delta"],
    ["new_cycle", "cycle_recovery_checkpoint", "drift_recovery_new_cycle"],
    ["rollback", "scope_rollback", "drift_recovery_rollback"], ["pending", "other_recovery_pending", null]]);
  op("scope_rollback", "drift_recovery_rollback_apply", operation(null, "recovery_record_operation_id", "recovery_record"));
  op("change_request_record", "drift_change_request_record", operation(null, "recovery_record_operation_id", "recovery_record"));
  seq("cycle_recovery_checkpoint", ["recovery_context_refresh", "recovery_checkpoint_observe", "recovery_cycle_decide", "recovery_cycle_initialize"]);
  op("recovery_context_refresh", "drift_recovery_context_refresh", operation(null, "recovery_operation_id", "recovery_record"));
  op("recovery_checkpoint_observe", "drift_recovery_checkpoint_observe", operation(null, "context_operation_id", "recovery_context_refresh"));
  op("recovery_cycle_decide", "drift_recovery_cycle_decision", operation(null, "checkpoint_operation_id", "recovery_checkpoint_observe"));
  op("recovery_cycle_initialize", "drift_recovery_cycle_initialize", {
    ...operation(null, "checkpoint_operation_id", "recovery_checkpoint_observe"),
    ...Object.fromEntries(["cycle_id", "cycle_type", "title"].map(key => [key,
      { source: "operation_output", node_id: "recovery_cycle_decide", path: ["observations", "selected_cycle", key] }])),
  });
  seq("other_recovery_pending", []);
  const recoveryNodes = nodes.splice(firstNode);
  driftRecoveryTarget = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard-drift-recovery", revision: 2,
    participants: [{ id: "project" }], roles: [], policies: [], entry: "recovery_execution", nodes: recoveryNodes,
    operation_pins: pinsFor(recoveryNodes), call_interface: { parameters: { decision_operation_id: "string" }, returns: {} },
    data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["decision_operation_id"], inputs: inputs.splice(firstInput) } };
  driftRecoveryRef = pinTarget(driftRecoveryTarget);
  node(id + "_recovery_execution", "call", { target: driftRecoveryRef });
  inputs.push({ node_id: id + "_recovery_execution", fields: operation(null, "decision_operation_id", id + "_review") });
}
// Expiry before any close effect completes only this attempt. The accepted R05
// completion remains in history and the next iteration enters its linked review.
// A separate authenticated selection projects the confirmed attempt identity
// across the loop boundary; data bindings never reach into a sibling/old scope.
{
  const parent = nodes.find(row => row.id === "cycle_work");
  const at = parent.children.indexOf("closure_drift");
  parent.children.splice(at, 2, "cycle_close_loop", "close_completed_select");
  node("cycle_close_loop", "loop", { child: "cycle_close_iteration", until: "cycle_close_completed", max_iterations: 32 });
  seq("cycle_close_iteration", ["closure_drift", "close_finalize"]);
  op("close_completed_select", "cycle_close_completed_select");
  for (const row of inputs) for (const expr of Object.values(row.fields)) {
    if (expr.node_id === "close_finalize") {
      if (expr.source !== "operation_id") throw Error("STANDARD_CLOSE_SELECTION_BINDING_REQUIRED");
      Object.assign(expr, { source: "operation_output", node_id: "close_completed_select", path: ["observations", "closure_operation_id"] });
    }
  }
}
// Eliminate two one-child control wrappers to retain the existing 256-node
// bound. This changes occurrence paths in this new revision, not past models.
for (const id of ["thinking_preflight", "exploring_preflight"]) {
  const wrapper = nodes.find(row => row.id === id);
  if (wrapper?.kind !== "sequence" || wrapper.children.length !== 1) throw Error("STANDARD_SINGLE_WRAPPER_REQUIRED");
  for (const parent of nodes) {
    if (parent.children) parent.children = parent.children.map(child => child === id ? wrapper.children[0] : child);
    for (const branch of parent.branches ?? []) if (branch.node_id === id) branch.node_id = wrapper.children[0];
  }
  nodes.splice(nodes.indexOf(wrapper), 1);
}

for (const id of ["cycle_drift", "promotion_drift", "correction_promotion_drift", "session_closure_drift", "thinking_session_closure_drift", "exploring_session_closure_drift"]) {
  const wrapper = nodes.find(row => row.id === id);
  const parent = nodes.find(row => row.kind === "sequence" && row.children.includes(id));
  if (wrapper?.kind !== "sequence" || !parent) throw Error("STANDARD_INLINE_SEQUENCE_REQUIRED");
  parent.children.splice(parent.children.indexOf(id), 1, ...wrapper.children);
  nodes.splice(nodes.indexOf(wrapper), 1);
}
// Inline three purely sequential groups in this new revision. No leaf, scope,
// admission or ordering changes; the model validator keeps fanout/depth limits.
for (const id of ["startup", "cycle_create", "thinking_session_close"]) {
  const wrapper = nodes.find(row => row.id === id);
  const parent = nodes.find(row => row.kind === "sequence" && row.children.includes(id));
  if (wrapper?.kind !== "sequence" || !parent) throw Error("STANDARD_INLINE_SEQUENCE_REQUIRED");
  parent.children.splice(parent.children.indexOf(id), 1, ...wrapper.children);
  nodes.splice(nodes.indexOf(wrapper), 1);
}

// The composed creation branch contains a real Native R05. Keep it in the
// root and extract only the two contiguous D/H groups around it.
const movedFreshNames = new Set();
function freshCall(id, modelId, ids, parameterNames, rewrite, callerFields) {
  const parent = nodes.find(row => row.id === "fresh_cycle"), start = parent.children.indexOf(ids[0]);
  if (start < 0 || parent.children.slice(start, start + ids.length).join(",") !== ids.join(",")) throw Error("STANDARD_FRESH_CALL_ORDER_REQUIRED");
  const leafNodes = ids.map(name => nodes.find(row => row.id === name));
  if (leafNodes.some(row => row?.kind !== "operation")) throw Error("STANDARD_FRESH_CALL_DETERMINISTIC_REQUIRED");
  const selected = new Set(ids), targetInputs = inputs.filter(row => selected.has(row.node_id));
  for (const row of targetInputs) for (const field of Object.values(row.fields)) {
    rewrite(field);
    if (field.node_id && !selected.has(field.node_id) || field.source === "parameter" && !parameterNames.includes(field.key))
      throw Error("STANDARD_FRESH_CALL_EXPLICIT_INPUT_REQUIRED");
  }
  for (let index = inputs.length - 1; index >= 0; index--) if (selected.has(inputs[index].node_id)) inputs.splice(index, 1);
  for (let index = nodes.length - 1; index >= 0; index--) if (selected.has(nodes[index].id)) nodes.splice(index, 1);
  const target = { contract_version: "agentic-process-model.v2", model_id: modelId, revision: 1,
    participants: [{ id: "project" }], roles: [], policies: [], entry: id,
    nodes: [{ id, kind: "sequence", participant_ref: "project", children: ids }, ...leafNodes], operation_pins: pinsFor(leafNodes),
    call_interface: { parameters: Object.fromEntries(parameterNames.map(key => [key, "string"])), returns: {} },
    data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: parameterNames, inputs: targetInputs } };
  const reference = pinTarget(target); parent.children.splice(start, ids.length, id); node(id, "call", { target: reference });
  inputs.push({ node_id: id, fields: callerFields }); for (const name of ids) movedFreshNames.add(name);
  return { ...reference, model: target };
}
const parameterField = (field, key) => { for (const name of Object.keys(field)) delete field[name]; Object.assign(field, { source: "parameter", key, path: [] }); };
const freshEntryRef = freshCall("fresh_entry", "aidn-standard-fresh-cycle-entry",
  ["session_git_checkpoint", "cycle_entry", "cycle_admit", "cycle_initialize", "cycle_audit"],
  ["session_id", "context_operation_id", "cycle_id", "cycle_type", "title", "objective"], field => {
    if (field.source === "operation_input" && ["session_initialize", "cycle_refresh_before"].includes(field.node_id) && field.path.join(".") === "session_id"
      || field.source === "parameter" && field.key === "session" && field.path.join(".") === "session_id") parameterField(field, "session_id");
    else if (field.source === "operation_id" && field.node_id === "cycle_refresh_before") parameterField(field, "context_operation_id");
    else if (field.source === "parameter" && field.key === "cycle" && field.path.length === 1) parameterField(field, field.path[0]);
  }, { session_id: { source: "operation_input", node_id: "cycle_refresh_before", path: ["session_id"] },
    context_operation_id: { source: "operation_id", node_id: "cycle_refresh_before" },
    ...Object.fromEntries(["cycle_id", "cycle_type", "title", "objective"].map(key => [key, { source: "parameter", key: "cycle", path: [key] }])) });
inputs.find(row => row.node_id === "cycle_checkpoint").fields.evaluation_operation_id = {
  source: "parameter", key: "evaluation_operation_id", path: [],
};
const freshCheckpointRef = freshCall("fresh_checkpoint", "aidn-standard-fresh-cycle-checkpoint",
  ["cycle_checkpoint", "cycle_refresh_after"], ["session_id", "cycle_id", "evaluation_operation_id"], field => {
    if (field.source === "operation_input" && field.node_id === "cycle_initialize" && field.path.length === 1) parameterField(field, field.path[0]);
  }, { session_id: { source: "operation_input", node_id: "cycle_refresh_before", path: ["session_id"] },
    cycle_id: { source: "parameter", key: "cycle", path: ["cycle_id"] },
    ...operation(null, "evaluation_operation_id", "cycle_drift_evaluate") });
for (const row of inputs) for (const field of Object.values(row.fields)) if (movedFreshNames.has(field.node_id))
  throw Error("STANDARD_FRESH_CALL_UNDECLARED_RETURN");

// Keep the evaluation and its consumers in one iteration. A confirmed opinion
// reaches the real finalizer and checkpoint once; a requested diagnosis creates
// a new Native occurrence and cannot reuse the old evaluation or opinion.
const freshParent = nodes.find(row => row.id === "fresh_cycle");
const freshDriftSteps = ["cycle_drift_report", "cycle_drift_evaluate", "cycle_drift_finalize", "fresh_checkpoint"];
const freshDriftStart = freshParent.children.indexOf(freshDriftSteps[0]);
if (freshDriftStart < 0 || freshParent.children.slice(freshDriftStart).join() !== freshDriftSteps.join())
  throw Error("STANDARD_FRESH_DIAGNOSIS_ORDER_CHANGED");
freshParent.children.splice(freshDriftStart, freshDriftSteps.length, "cycle_drift_loop");
node("cycle_drift_loop", "loop", { child: "cycle_drift_iteration", until: "drift_check_completed", max_iterations: 32 });
seq("cycle_drift_iteration", ["cycle_drift_report", "cycle_drift_evaluate", "cycle_drift_select", "cycle_drift_objective_route", "cycle_drift_outcome"]);
op("cycle_drift_select", "drift_followup_select", operation(null, "evaluation_operation_id", "cycle_drift_evaluate"));
xor("cycle_drift_objective_route", [["review", "cycle_drift_decide", "drift_objective_review_required"], ["nominal", "cycle_drift_aligned", null]]);
op("cycle_drift_decide", "drift_recovery_decision", operation(null, "evaluation_operation_id", "cycle_drift_evaluate"));
seq("cycle_drift_aligned", []);
xor("cycle_drift_outcome", [["ready", "cycle_drift_checkpoint_ready", "drift_route_ready"],
  ["diagnose", "cycle_drift_diagnosis_requested", "drift_diagnosis_requested"], ["unresolved", "cycle_drift_unresolved", null]]);
op("cycle_drift_unresolved", "drift_check_finalize", operation(null, "evaluation_operation_id", "cycle_drift_evaluate"));
seq("cycle_drift_checkpoint_ready", ["cycle_drift_finalize", "fresh_checkpoint"]);
seq("cycle_drift_diagnosis_requested", []);

// Keep ordinary audit evaluation and Human capture together. The root can skip
// this call only after its retained-closure entry authenticates the old decision.
const closureReviewNames = new Set(['audit_evaluate', 'closure_decide']);
const closureReviewNodes = nodes.filter(row => closureReviewNames.has(row.id));
const closureReviewInputs = inputs.filter(row => closureReviewNames.has(row.node_id));
for (let i = nodes.length - 1; i >= 0; i--) if (closureReviewNames.has(nodes[i].id)) nodes.splice(i, 1);
for (let i = inputs.length - 1; i >= 0; i--) if (closureReviewNames.has(inputs[i].node_id)) inputs.splice(i, 1);
const closureReviewTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-cycle-closure-review', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'review',
  nodes: [{ id: 'review', kind: 'sequence', participant_ref: 'project', children: ['audit_evaluate', 'closure_decide'] }, ...closureReviewNodes],
  operation_pins: pinsFor(closureReviewNodes), call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: closureReviewInputs } };
const closureReviewRef = pinTarget(closureReviewTarget);
const closureParent = nodes.find(row => row.id === 'cycle_work'), closureAt = closureParent.children.indexOf('audit_evaluate');
if (closureParent.children.slice(closureAt, closureAt + 2).join() !== 'audit_evaluate,closure_decide') throw Error('STANDARD_CLOSURE_REVIEW_ORDER_CHANGED');
closureParent.children.splice(closureAt, 2, 'closure_review_route');
xor('closure_review_route', [['retained', 'closure_retained_ready', 'retained_closure_requested'], ['ordinary', 'closure_review', null]]);
seq('closure_retained_ready', []); node('closure_review', 'call', { target: closureReviewRef }); inputs.push({ node_id: 'closure_review', fields: {} });
// Inline a purely sequential delivery group; preserve its leaves and order and
// keep the existing 288-node root bound without altering any old model.
const deliveryGroup = nodes.find(row => row.id === 'session_pr_delivery'), deliveryAt = closureParent.children.indexOf(deliveryGroup.id);
closureParent.children.splice(deliveryAt, 1, ...deliveryGroup.children); nodes.splice(nodes.indexOf(deliveryGroup), 1);

// A settled completion enters after the actual final hook. It must not repeat
// any terminal effect or R05 question. The selector authenticates the original
// completion and Git receipt under the exact admitted historical source.
const completedAt = closureParent.children.indexOf('close_completed_select');
const completionPrefix = closureParent.children.splice(0, completedAt, 'cycle_completion_route');
xor('cycle_completion_route', [['completed', 'retained_completion_ready', 'retained_completion_requested'], ['ordinary', 'cycle_completion_work', null]]);
seq('retained_completion_ready', []); seq('cycle_completion_work', completionPrefix);
const promotionCheckpointInput = inputs.find(row => row.node_id === 'promotion_checkpoint');
promotionCheckpointInput.fields.terminal_checkpoint_operation_id = { source: 'operation_output', node_id: 'close_completed_select', path: ['observations', 'terminal_checkpoint_operation_id'] };
// Regroup a purely sequential corrective path, preserving leaf order while
// retaining both the 288-node root and 32-child sequence bounds.
const corrective = nodes.find(row => row.id === 'correction_cycle');
for (const id of ['correction_cycle_drift', 'correction_closure_drift', 'correction_session_closure_drift', 'correction_pr_redelivery']) {
  const wrapper = nodes.find(row => row.id === id), index = corrective.children.indexOf(id);
  if (wrapper?.kind !== 'sequence' || index < 0) throw Error('STANDARD_COMPLETION_WRAPPER_CHANGED');
  corrective.children.splice(index, 1, ...wrapper.children); nodes.splice(nodes.indexOf(wrapper), 1);
}
const correctiveTail = corrective.children.splice(21); corrective.children.push('correction_tail'); seq('correction_tail', correctiveTail);

// Preserve the existing deterministic preparation sequence as a pinned call.
// It has no external inputs/returns; its accepted facts remain common state.
// This frees root capacity without raising the historical 288-node limit.
const preparationGroupNames = new Set(['ordinary_work_preparation', 'work_prepare', 'phase_select']);
const preparationGroupNodes = nodes.filter(row => preparationGroupNames.has(row.id));
const preparationGroupInputs = inputs.filter(row => preparationGroupNames.has(row.node_id));
for (let i = nodes.length - 1; i >= 0; i--) if (preparationGroupNames.has(nodes[i].id)) nodes.splice(i, 1);
for (let i = inputs.length - 1; i >= 0; i--) if (preparationGroupNames.has(inputs[i].node_id)) inputs.splice(i, 1);
const preparationGroupTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-work-preparation', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'ordinary_work_preparation', nodes: preparationGroupNodes,
  operation_pins: pinsFor(preparationGroupNodes), call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: preparationGroupInputs } };
const preparationGroupRef = pinTarget(preparationGroupTarget);
node('ordinary_work_preparation', 'call', { target: preparationGroupRef }); inputs.push({ node_id: 'ordinary_work_preparation', fields: {} });

// An authenticated recorded promotion enters exactly at R05 finalization.
// Neither its Human decision, business record, Git checkpoint nor Native report
// is repeated. The host reobserves the original evidence at each effect fence.
const promotionFinishNodes = [
  { id: 'finish', kind: 'sequence', participant_ref: 'project', children: ['drift', 'promote'] },
  { id: 'drift', kind: 'operation', participant_ref: 'project', binding_ref: 'drift_check_finalize' },
  { id: 'promote', kind: 'operation', participant_ref: 'project', binding_ref: 'baseline_promotion_finalize' } ];
const promotionFinishTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-retained-promotion', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'finish', nodes: promotionFinishNodes,
  operation_pins: pinsFor(promotionFinishNodes), call_interface: { parameters: { evaluation_operation_id: 'string', record_operation_id: 'string' }, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: ['evaluation_operation_id', 'record_operation_id'], inputs: [
    { node_id: 'drift', fields: { evaluation_operation_id: { source: 'parameter', key: 'evaluation_operation_id', path: [] } } },
    { node_id: 'promote', fields: { record_operation_id: { source: 'parameter', key: 'record_operation_id', path: [] } } } ] } };
const promotionFinishRef = pinTarget(promotionFinishTarget);
nodes.find(row => row.id === 'promotion_eligibility').branches.unshift({ flow_id: 'recorded', node_id: 'retained_promotion_finish', condition: 'retained_promotion_requested' });
node('retained_promotion_finish', 'call', { target: promotionFinishRef });
inputs.push({ node_id: 'retained_promotion_finish', fields: {
  evaluation_operation_id: { source: 'operation_id', node_id: 'entry_select' },
  record_operation_id: { source: 'operation_output', node_id: 'entry_select', path: ['observations', 'continuation', 'record_operation_id'] } } });

// A checkpointed promotion with a retired rejected read-only answer needs a
// new R05 occurrence. Accepted choice, record and checkpoint are not replayed.
nodes.find(row => row.id === 'promotion_eligibility').branches.unshift({ flow_id: 'refresh', node_id: 'retained_promotion_refresh', condition: 'retained_promotion_refresh_required' });
seq('retained_promotion_refresh', ['retained_promotion_drift_report', 'retained_promotion_drift_evaluate', 'retained_promotion_drift_finalize', 'retained_promotion_finalize']);
native('retained_promotion_drift_report', 'drift_auditor', 'drift', 'standard-drift-report.v1', ['drift-check'], ['SPEC-R05', 'SPEC-R11']);
op('retained_promotion_drift_evaluate', 'drift_report_evaluate', occurrence('retained_promotion_drift_report'));
node('retained_promotion_drift_finalize', 'call', { target: correctiveDriftRef });
inputs.push({ node_id: 'retained_promotion_drift_finalize', fields: operation(null, 'evaluation_operation_id', 'retained_promotion_drift_evaluate') });
op('retained_promotion_finalize', 'baseline_promotion_finalize', { record_operation_id: { source: 'operation_output', node_id: 'entry_select', path: ['observations', 'continuation', 'record_operation_id'] } });

// Retained session closure skips the settled prefix without importing events.
const sessionSuffix = closureParent.children.splice(closureParent.children.indexOf('session_close_record'));
nodes.find(row => row.id === 'cycle_work_route').branches.unshift({ flow_id: 'retained_session', node_id: 'session_close_retained_ready', condition: 'retained_session_closure_requested' });
nodes.find(row => row.id === 'cycle_work_route').branches.unshift({ flow_id: 'external_merge', node_id: 'retained_external_merge', condition: 'retained_pr_merge_route_requested' });
seq('session_close_retained_ready', []);
nodes.find(row => row.id === 'standard').children.push('session_delivery_route');
xor('session_delivery_route', [['committing', 'session_delivery_work', 'cycle_work_requested'], ['inapplicable', 'session_delivery_inapplicable', null]]);
seq('session_delivery_work', sessionSuffix); seq('session_delivery_inapplicable', []);
sessionSuffix.splice(sessionSuffix.indexOf('session_branch_integration_decide'), 0, 'session_completion_select');
op('session_completion_select', 'cycle_close_completed_select');
inputs.find(row => row.node_id === 'session_branch_integration_decide').fields.closure_operation_id.node_id = 'session_completion_select';
// A reconciled historical checkpoint proceeds straight to the corrected hook.
sessionSuffix.splice(0, 3, 'session_close_preparation_route');
xor('session_close_preparation_route', [['delivered', 'session_delivery_retained_ready', 'retained_session_delivery_requested'], ['retained', 'session_close_finalize', 'retained_session_checkpoint_requested'], ['ordinary', 'session_close_prepare', null]]);
seq('session_delivery_retained_ready', []);
seq('session_close_prepare', ['session_close_record', 'session_close_checkpoint', 'session_close_finalize']);
// Preserve the ordinary writer/checkpoint as a bounded deterministic call.
const sessionPreparationNames = new Set(['session_close_prepare', 'session_close_record', 'session_close_checkpoint']);
const sessionPreparationNodes = [...nodes.filter(row => sessionPreparationNames.has(row.id)), structuredClone(nodes.find(row => row.id === 'session_close_finalize'))];
const sessionPreparationInputs = [...inputs.filter(row => sessionPreparationNames.has(row.node_id)), structuredClone(inputs.find(row => row.node_id === 'session_close_finalize'))];
for (const row of sessionPreparationInputs) for (const field of Object.values(row.fields)) {
  if (field.node_id && !sessionPreparationNames.has(field.node_id)) throw Error('STANDARD_SESSION_PREPARATION_INPUT_CHANGED');
}
for (let i = nodes.length - 1; i >= 0; i--) if (sessionPreparationNames.has(nodes[i].id)) nodes.splice(i, 1);
for (let i = inputs.length - 1; i >= 0; i--) if (sessionPreparationNames.has(inputs[i].node_id)) inputs.splice(i, 1);
const sessionPreparationTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-session-close-preparation', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'session_close_prepare', nodes: sessionPreparationNodes,
  operation_pins: pinsFor(sessionPreparationNodes), call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: sessionPreparationInputs } };
const sessionPreparationRef = pinTarget(sessionPreparationTarget);
node('session_close_prepare', 'call', { target: sessionPreparationRef });
inputs.push({ node_id: 'session_close_prepare', fields: {} });
// The retained decision enters the ordinary integration effect directly. The
// delivery/selection preparation is a fixed call with no caller input. An
// accepted COMMITTING close authorizes routine, guarded local fast-forward.
// Existing close routing remains in its original fact scope.
const integrationPreparationChildren = sessionSuffix.splice(1, sessionSuffix.indexOf('session_branch_integrate') - 1);
const integrationPreparationNames = new Set(integrationPreparationChildren);
const integrationPreparationNodes = nodes.filter(row => integrationPreparationNames.has(row.id));
const integrationPreparationInputs = inputs.filter(row => integrationPreparationNames.has(row.node_id));
for (const row of integrationPreparationInputs) for (const field of Object.values(row.fields)) {
  if (field.node_id && !integrationPreparationNames.has(field.node_id)) throw Error('STANDARD_INTEGRATION_PREPARATION_INPUT_CHANGED');
}
for (let i = nodes.length - 1; i >= 0; i--) if (integrationPreparationNames.has(nodes[i].id)) nodes.splice(i, 1);
for (let i = inputs.length - 1; i >= 0; i--) if (integrationPreparationNames.has(inputs[i].node_id)) inputs.splice(i, 1);
const automaticPreparationNodes = integrationPreparationNodes.filter(row => row.id !== 'session_branch_integration_decide');
const integrationPreparationTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-integration-preparation', revision: 2,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'integration_prepare',
  nodes: [{ id: 'integration_prepare', kind: 'sequence', participant_ref: 'project', children: integrationPreparationChildren.filter(id => id !== 'session_branch_integration_decide') }, ...automaticPreparationNodes],
  operation_pins: pinsFor(automaticPreparationNodes), call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: integrationPreparationInputs.filter(row => row.node_id !== 'session_branch_integration_decide') } };
const integrationPreparationRef = pinTarget(integrationPreparationTarget);
const ordinarySessionPreparation = sessionSuffix.shift();
sessionSuffix.unshift('session_integration_preparation_route');
xor('session_integration_preparation_route', [['retained', 'session_integration_retained_ready', 'retained_session_integration_requested'], ['ordinary', 'session_integration_prepare', null]]);
seq('session_integration_retained_ready', []);
seq('session_integration_prepare', [ordinarySessionPreparation, 'session_delivery_prepare']);
node('session_delivery_prepare', 'call', { target: integrationPreparationRef });
inputs.push({ node_id: 'session_delivery_prepare', fields: {} });
// A settled open PR skips this separately granted four-effect prefix. The
// ordinary path retains integration/admission/push/open ordering inside a call.
const prOpenChildren = sessionSuffix.splice(1, 4, 'session_pr_open_route');
if (prOpenChildren.join(',') !== 'session_branch_integrate,session_pr_admit,session_push,session_pr_open') throw Error('STANDARD_PR_OPEN_PREFIX_CHANGED');
const prOpenNames = new Set(prOpenChildren), prOpenNodes = nodes.filter(row => prOpenNames.has(row.id)), prOpenInputs = inputs.filter(row => prOpenNames.has(row.node_id));
for (const row of prOpenInputs) for (const field of Object.values(row.fields)) if (field.node_id && !prOpenNames.has(field.node_id)) throw Error('STANDARD_PR_OPEN_INPUT_CHANGED');
for (let i = nodes.length - 1; i >= 0; i--) if (prOpenNames.has(nodes[i].id)) nodes.splice(i, 1);
for (let i = inputs.length - 1; i >= 0; i--) if (prOpenNames.has(inputs[i].node_id)) inputs.splice(i, 1);
const prOpenTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-session-pr-opening', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'open',
  nodes: [{ id: 'open', kind: 'sequence', participant_ref: 'project', children: prOpenChildren }, ...prOpenNodes],
  operation_pins: pinsFor(prOpenNodes), call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: prOpenInputs } };
const prOpenRef = pinTarget(prOpenTarget);
xor('session_pr_open_route', [['retained', 'session_pr_open_retained_ready', 'retained_session_pr_open_requested'], ['ordinary', 'session_pr_open_prepare', null]]);
seq('session_pr_open_retained_ready', []);
node('session_pr_open_prepare', 'call', { target: prOpenRef }); inputs.push({ node_id: 'session_pr_open_prepare', fields: {} });

// Preserve the deterministic validation sequence as a call, within the existing
// root-size bound. The local admission receipt supplies the implementation ID.
const validationNames = new Set(['retained_validation', 'retained_pending', 'retained_verify', ...nodes.find(row => row.id === 'retained_validation').children]);
const validationNodes = nodes.filter(row => validationNames.has(row.id));
const validationInputs = inputs.filter(row => validationNames.has(row.node_id));
for (const row of validationInputs) for (const field of Object.values(row.fields)) {
  if (field.node_id && !validationNames.has(field.node_id)) throw Error('STANDARD_RETAINED_VALIDATION_INPUT_CHANGED');
}
for (let i = nodes.length - 1; i >= 0; i--) if (validationNames.has(nodes[i].id)) nodes.splice(i, 1);
for (let i = inputs.length - 1; i >= 0; i--) if (validationNames.has(inputs[i].node_id)) inputs.splice(i, 1);
const retainedValidationTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-retained-validation', revision: 2,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'retained_validation', nodes: validationNodes, operation_pins: pinsFor(validationNodes),
  call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: validationInputs } };
const retainedValidationRef = pinTarget(retainedValidationTarget);
node('retained_validation', 'call', { target: retainedValidationRef });
inputs.push({ node_id: 'retained_validation', fields: {} });

// Routing facts belong to entry_select's root scope. Called models start with
// empty local facts; only the already selected deterministic sequence may move
// into a call. No caller fact is inherited or synthesized in the callee.
const deliveryRoute = nodes.find(row => row.id === 'session_integration_preparation_route');
deliveryRoute.branches.splice(1, 0,
  { flow_id: 'delivered', node_id: 'session_delivery_prepare', condition: 'retained_session_delivery_requested' },
  { flow_id: 'checkpoint', node_id: 'session_checkpoint_delivery_prepare', condition: 'retained_session_checkpoint_requested' });
const deliveryPreparation = nodes.find(row => row.id === 'session_integration_prepare');
deliveryPreparation.children[0] = 'session_close_prepare';
const checkpointDeliveryNodes = ['session_close_finalize', 'session_delivery_prepare'].map(id => structuredClone(nodes.find(row => row.id === id)));
const checkpointDeliveryInputs = inputs.filter(row => checkpointDeliveryNodes.some(node => node.id === row.node_id)).map(row => structuredClone(row));
const checkpointDeliveryTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-checkpoint-delivery-preparation', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'checkpoint_delivery',
  nodes: [{ id: 'checkpoint_delivery', kind: 'sequence', participant_ref: 'project', children: checkpointDeliveryNodes.map(row => row.id) }, ...checkpointDeliveryNodes],
  operation_pins: pinsFor(checkpointDeliveryNodes), call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: checkpointDeliveryInputs } };
const checkpointDeliveryRef = pinTarget(checkpointDeliveryTarget);
for (const id of ['session_close_preparation_route', 'session_delivery_retained_ready', 'session_close_finalize']) {
  nodes.splice(nodes.findIndex(row => row.id === id), 1);
  const input = inputs.findIndex(row => row.node_id === id); if (input >= 0) inputs.splice(input, 1);
}
const deliveryPreparationNames = new Set();
function collectDeliveryPreparation(id) {
  const row = nodes.find(row => row.id === id);
  if (!row || row.kind === 'activity') throw Error('STANDARD_DELIVERY_PREPARATION_CHANGED');
  deliveryPreparationNames.add(id);
  for (const child of [...(row.children ?? []), ...(row.branches ?? []).map(branch => branch.node_id)]) collectDeliveryPreparation(child);
}
collectDeliveryPreparation('session_integration_prepare');
const deliveryPreparationNodes = nodes.filter(row => deliveryPreparationNames.has(row.id));
const deliveryPreparationInputs = inputs.filter(row => deliveryPreparationNames.has(row.node_id));
for (const row of deliveryPreparationInputs) for (const field of Object.values(row.fields))
  if (field.source === 'parameter' || field.node_id && !deliveryPreparationNames.has(field.node_id)) throw Error('STANDARD_DELIVERY_PREPARATION_INPUT_CHANGED');
for (let i = nodes.length - 1; i >= 0; i--) if (deliveryPreparationNames.has(nodes[i].id)) nodes.splice(i, 1);
for (let i = inputs.length - 1; i >= 0; i--) if (deliveryPreparationNames.has(inputs[i].node_id)) inputs.splice(i, 1);
const deliveryPreparationTarget = { contract_version: 'agentic-process-model.v2', model_id: 'aidn-standard-delivery-preparation', revision: 1,
  participants: [{ id: 'project' }], roles: [], policies: [], entry: 'session_integration_prepare', nodes: deliveryPreparationNodes,
  operation_pins: pinsFor(deliveryPreparationNodes), call_interface: { parameters: {}, returns: {} },
  data_bindings: { contract_version: 'process-data-bindings.v4', parameter_keys: [], inputs: deliveryPreparationInputs } };
const deliveryPreparationRef = pinTarget(deliveryPreparationTarget);
node('session_integration_prepare', 'call', { target: deliveryPreparationRef }); inputs.push({ node_id: 'session_integration_prepare', fields: {} });
node('session_delivery_prepare', 'call', { target: integrationPreparationRef }); inputs.push({ node_id: 'session_delivery_prepare', fields: {} });
node('session_checkpoint_delivery_prepare', 'call', { target: checkpointDeliveryRef }); inputs.push({ node_id: 'session_checkpoint_delivery_prepare', fields: {} });
// Reuse the identical closed close-writer/checkpoint/final-hook call in the
// corrective suffix, preserving its leaves/order and the 288-node root bound.
const correctiveCloseAt = correctiveTail.indexOf('correction_session_close_record');
if (correctiveTail.slice(correctiveCloseAt, correctiveCloseAt + 3).join(',') !== 'correction_session_close_record,correction_session_close_checkpoint,correction_session_close_finalize')
  throw Error('STANDARD_CORRECTIVE_SESSION_CLOSE_ORDER_CHANGED');
correctiveTail.splice(correctiveCloseAt, 3, 'correction_session_close_record');
for (const id of ['correction_session_close_record', 'correction_session_close_checkpoint', 'correction_session_close_finalize']) {
  nodes.splice(nodes.findIndex(row => row.id === id), 1);
  const input = inputs.findIndex(row => row.node_id === id); if (input >= 0) inputs.splice(input, 1);
}
node('correction_session_close_record', 'call', { target: sessionPreparationRef }); inputs.push({ node_id: 'correction_session_close_record', fields: {} });

const policy = (id, assurance_profile, allowed_permissions, independent_review = false) => ({ id, version: 1, assurance_profile, mode: "COMMITTING",
  independent_review, context_isolation_required: independent_review, required_permissions: ["read:product"], allowed_permissions });
const model = { contract_version: "agentic-process-model.v2", model_id: "aidn-standard", revision: 1,
  participants: [{ id: "project" }], roles: [
    { id: "mode_analyst", role: "auditor", action: "analyze", skills: ["context-reload"] },
    { id: "drift_auditor", role: "auditor", action: "analyze", skills: ["drift-check"] },
    { id: "planner", role: "auditor", action: "analyze", skills: ["cycle-create"] },
    { id: "implementer", role: "executor", action: "implement", skills: [] },
    { id: "auditor", role: "auditor", action: "audit", skills: ["cycle-close"] },
    { id: "pr_reviewer", role: "auditor", action: "audit", skills: ["pr-orchestrate"] }],
  policies: [{ ...policy("thinking_analysis_policy", "compatible-work.v1", ["read:product"]), mode: "THINKING" },
    { ...policy("thinking_drift_policy", "compatible-work.v1", ["read:product"]), mode: "THINKING" },
    { ...policy("exploring_drift_policy", "compatible-work.v1", ["read:product"]), mode: "EXPLORING" },
    { ...policy("exploring_analysis_policy", "compatible-work.v1", ["read:product"]), mode: "EXPLORING" },
    { ...policy("exploring_planning", "compatible-work.v1", ["read:product"]), mode: "EXPLORING" }, policy("drift", "compatible-work.v1", ["read:product"]), policy("planning", "compatible-work.v1", ["read:product"]), policy("implementation", "compatible-work.v1", ["read:product", "write:product"]),
    policy("audit", "independent-review.v1", ["read:product"], true)], entry: "standard", nodes,
  operation_pins: pinsFor(nodes), call_targets: [
    { ...checkpointDeliveryRef, model: checkpointDeliveryTarget },
    { ...deliveryPreparationRef, model: deliveryPreparationTarget },
    { ...integrationPreparationRef, model: integrationPreparationTarget },
    { ...sessionPreparationRef, model: sessionPreparationTarget },
    { ...preparationGroupRef, model: preparationGroupTarget },
    { ...promotionFinishRef, model: promotionFinishTarget },
    { ...retainedValidationRef, model: retainedValidationTarget },
    { ...closureReviewRef, model: closureReviewTarget },
    { ...verificationRef, model: verificationTarget },
    { ...prReviewRef, model: prReviewTarget },
    { ...pretriageRef, model: pretriageTarget },
    { ...retainedMergeRef, model: retainedMergeTarget },
    { ...retainedConsentRef, model: retainedConsentTarget },
    { ...capturedPretriageRef, model: capturedPretriageTarget },
    { ...retainedPostRef, model: retainedPostTarget },
    { ...recordedPostRef, model: recordedPostTarget },
    { ...captureRef, model: captureTarget },
    { ...driftRecoveryRef, model: driftRecoveryTarget },
    { ...correctiveDriftRef, model: correctiveDriftTarget },
    { ...sessionSetupRef, model: sessionSetup },
    { ...handoffRef, model: handoffTarget },
    { ...modeClosureRef, model: modeClosureTarget },
    { ...ownedRef, model: ownedTarget },
    { ...choiceRef, model: choiceTarget },
    { ...preparationRef, model: preparationTarget },
    { ...completeRef, model: completeTarget },
    freshEntryRef, freshCheckpointRef, { ...prOpenRef, model: prOpenTarget },
  ],
  data_bindings: { contract_version: "process-data-bindings.v4", parameter_keys: ["session", "cycle", "entry_point"], inputs } };
// Session creation is conditional inside the pinned setup call. Later work
// binds the requested identity, authenticated again by the root admission.
for (const input of inputs) for (const field of Object.values(input.fields)) {
  if (field.source === "operation_input" && field.node_id === "session_initialize" && field.path?.join(".") === "session_id") {
    delete field.node_id; Object.assign(field, { source: "parameter", key: "session", path: ["session_id"] });
  }
}
if (existing) {
  model.revision = existing.revision;
}
assertAgenticProcessModel(model);
const components = processModels(model);
const specification = read("docs/SPEC.md");
const skillSource = path => ({ path, sha256: standardAssetHash(read(path)) });
const catalog = { contract_version: "standard-workflow-catalog.v8",
  component_id: "aidn-standard", revision: model.revision,
  scope: { kind: "composed_committing_cycle_component", complete_standard_workflow: false,
    entry_conditions: ["fresh_or_existing_session_admission", "fresh_owned_or_explicitly_selected_active_cycle"], remaining_activities: ["thinking_session_closure", "exploring_experiments_and_spike_conversion",
      "cycle_choice_and_carryover", "governed_git_checkpoints", "startup_and_work_drift_routes", "incidents_and_recovery", "session_close", "pr_review_and_merge", "post_merge_sync", "full_mixed_resume"] },
  model: { path: modelPath, sha256: shadowHash(model), model_id: model.model_id, revision: model.revision },
  specification: { path: "docs/SPEC.md", sha256: standardAssetHash(specification) },
  bindings: components.flatMap(component => {
    const identity = component === model ? {} : { model_ref: processModelIdentity(component) };
    return component.nodes.filter(row => row.kind === "operation").map(row => {
      const binding = bindings.find(binding => binding.id === row.binding_ref);
      if (!binding) throw Error("STANDARD_AUTHORING_BINDING_MISSING");
      return { node_id: row.id, ...identity, binding, skill_source: skillSource(`scaffold/codex/aidn-${binding.skill_id}/SKILL.md`) };
    });
  }), activities };
const catalogPath = "package/catalogs/standard-workflow.v1.json";
const existingCatalog = fs.existsSync(new URL(catalogPath, root)) ? json(catalogPath) : null;
if (existing && (shadowHash(model) !== shadowHash(existing) || shadowHash(catalog) !== shadowHash(existingCatalog))) {
  model.revision++; catalog.revision = model.revision; catalog.model.revision = model.revision; catalog.model.sha256 = shadowHash(model);
}
const skillPaths = new Set([...catalog.bindings.map(row => row.skill_source.path),
  ...catalog.activities.flatMap(row => row.skill_sources.map(source => source.path))]);
verifyStandardWorkflowComponentAssets({ catalog, model, specification, bindings,
  skills: Object.fromEntries([...skillPaths].map(path => [path, read(path)])) });
if (process.argv.some(arg => arg.startsWith("--") && arg !== "--write")) throw Error("STANDARD_AUTHORING_ARGUMENT_INVALID");
if (process.argv.includes("--write")) {
  for (const [name, value] of [[modelPath, model], ["package/catalogs/standard-workflow.v1.json", catalog]])
    // Keep the expanded model inside the unchanged 256 KiB pinned-file limit.
    fs.writeFileSync(new URL(name, root), JSON.stringify(value, null, name === modelPath ? 1 : 2) + "\n");
}
console.log(JSON.stringify({ source_authoring_only: true, write: process.argv.includes("--write"), model: modelPath, model_sha256: shadowHash(model), nodes: nodes.length, operations: catalog.bindings.length,
  standard_workflow_complete: false, author: fileURLToPath(import.meta.url) }));
