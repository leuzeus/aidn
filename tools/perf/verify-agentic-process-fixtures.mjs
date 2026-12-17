#!/usr/bin/env node
import './verify-standard-accepted-session-checkpoint-fixtures.mjs';
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createHash } from "node:crypto";
import { EventEmitter } from "node:events";
import { PassThrough } from "node:stream";
import { createAgenticCodexRpc } from "../../src/adapters/agents/agentic-codex-rpc.mjs";
import { loadStandardWorkflowAssets } from "../../src/application/runtime/standard-workflow-composition.mjs";
import { nativeActivityAnswerSchema, nativeActivityAnswerInstructions, nativeActivityTransportSchema, nativeActivityOutputBindings, nativeActivityOutputInstructions, assertNativeActivityAnswer } from "../../src/core/workflow/native-activity-output.mjs";
import { assertAgenticProcessModel, agenticPolicyPins, agenticProcessCapabilities } from "../../src/core/workflow/agentic-process-model.mjs";
import { createAgenticProcess, inspectAgenticProcess, advanceAgenticProcess, assertAgenticProcessInstance } from "../../src/core/workflow/agentic-process.mjs";
import { createAgenticProcessService } from "../../src/application/runtime/agentic-process-service.mjs";
import { decideAgentReuse } from "../../src/application/runtime/agent-reuse-decision-service.mjs";
import { createAgenticProcessStore } from "../../src/adapters/runtime/agentic-process-store.mjs";
import { evaluateAgentReuse, fingerprintAgentReuse } from "../../src/core/agents/agent-reuse-policy.mjs";
import { AGENT_ROLES, buildAgentProfile, canAgentRolePerform } from "../../src/core/agents/agent-role-model.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";
import { validateJsonSchema, validateJsonSchemaDefinition } from "../../src/core/contracts/json-schema-validator.mjs";
import { createArtifactStore } from "../../src/adapters/runtime/artifact-store.mjs";
import { compileBpmnProcess } from "../../src/application/workflow/bpmn-process-service.mjs";
import { simulateAgenticProcess, iterateAgenticProcessSimulation } from "../../src/core/workflow/agentic-process-simulation.mjs";
import { verifyProcessDataFixtures } from "./process-data-fixture-lib.mjs";

const example = JSON.parse(fs.readFileSync(new URL("../../tests/fixtures/agentic-process/compatible-work-and-review.json", import.meta.url)));
const extendedXml = fs.readFileSync(new URL("../../tests/fixtures/agentic-process/extended-delivery.bpmn", import.meta.url), "utf8");
// These XML event and loop fixtures replay historical raw message/facts journals.
const extendedModel = (xml = extendedXml) => compileBpmnProcess({ xml, profile: "aidn-bpmn-structured.v2", targetModel: "agentic-process-model.v1", processRef: "ExtendedDelivery",
  modelId: "extended-delivery", revision: 1, participantId: "delivery", roles: example.roles, policies: example.policies }).model;
const H = "a".repeat(64), OTHER = "b".repeat(64), NOW = Date.now();
const cases = []; let serial = 0;
async function check(name, run) { await run(); cases.push(name); console.log("PASS " + name); }
const event = value => ({ event_id: "event-" + ++serial, ...value });
const leaf = id => ({ id, kind: "activity", participant_ref: "delivery", role_ref: "implementation", policy_ref: "work" });
function model(root = leaf("task"), children = []) { return { ...structuredClone(example), model_id: "fixture", entry: root.id, nodes: [root, ...children] }; }
const initial = (m = model(), facts = {}) => createAgenticProcess({ instanceId: "fixture", model: m, policyPins: agenticPolicyPins(m), scopeId: "scope-1", facts });
const inspect = inspectAgenticProcess;
function executor(suffix = "author") { return { execution_id: `execution-${suffix}`, agent_id: suffix, lineage_id: `lineage-${suffix}`, session_id: `session-${suffix}`,
  adapter_id: "fixture-adapter", role: "executor", action: "implement", permissions: ["read:product"],
  guarantees: ["context-isolated", "protected-verdict"], context_sha256: [H], contributions: [] }; }
function requestFor(state, occurrence) {
  const frame = inspect(state).occurrences.find(row => row.occurrence_id === occurrence), node = state.model.nodes.find(row => row.id === frame.node_id);
  const role = state.model.roles.find(row => row.id === node.role_ref), policy = state.model.policies.find(row => row.id === node.policy_ref);
  return { contract_version: "agent-reuse-request.v1", activity_id: occurrence, scope_id: state.scope_id, revision: "revision-1", artifact_sha256: H, criteria_sha256: H,
    ...Object.fromEntries(["assurance_profile", "mode", "independent_review", "context_isolation_required", "required_permissions", "allowed_permissions"].map(key => [key, policy[key]])),
    role: role.role, action: role.action, allowed_context_sha256: [H], reviewed_contributors: policy.independent_review ? [{ agent_id: "author", lineage_id: "lineage-author" }] : [] };
}
function observation(request, resource = executor()) { return { contract_version: "agent-reuse-observation.v1", authority_id: "fixture-authority", observation_id: "snapshot-1",
  request_sha256: fingerprintAgentReuse(request), scope_id: request.scope_id, revision: request.revision, assurance_profile: request.assurance_profile,
  artifact_sha256: request.artifact_sha256, criteria_sha256: request.criteria_sha256, observed_at: new Date(NOW - 1).toISOString(), expires_at: new Date(NOW + 5000).toISOString(),
  current_execution_id: resource.execution_id, executors: [resource], evidence_refs: [{ ref: "fixture/snapshot", sha256: H }] }; }
function assigned(state, occurrence = inspect(state).ready[0], resource = executor()) {
  const request = requestFor(state, occurrence), decision = evaluateAgentReuse({ request, observation: observation(request, resource), eligibleAdapterIds: ["fixture-adapter"], now: NOW });
  return advanceAgenticProcess(state, event({ kind: "assign", occurrence_id: occurrence, request, decision }));
}
function resultFor(frame, outcome = "completed") { return { result_id: "result-" + ++serial, request_sha256: fingerprintAgentReuse(frame.assignment.request),
  execution_id: frame.assignment.decision.execution_id, revision: frame.assignment.request.revision, artifact_sha256: frame.assignment.request.artifact_sha256,
  criteria_sha256: frame.assignment.request.criteria_sha256, outcome, evidence_refs: [{ ref: "fixture/result", sha256: H }] }; }
function completed(state, occurrence = inspect(state).ready[0], outcome = "completed", resource = executor()) {
  const active = assigned(state, occurrence, resource), frame = inspect(active).occurrences.find(row => row.occurrence_id === occurrence);
  return advanceAgenticProcess(active, event({ kind: "result", occurrence_id: occurrence, result: resultFor(frame, outcome) }));
}
function signalExtended(state, key = "approved") {
  const frame = inspect(state).occurrences.find(row => row.wait_reason === "event");
  return advanceAgenticProcess(state, event({ kind: "message", occurrence_id: frame.occurrence_id, correlation_id: frame.correlation_id, event_key: key }));
}
const simulationOf = state => simulateAgenticProcess({ instanceId: state.instance_id, model: state.model, policyPins: state.policy_pins,
  scopeId: state.scope_id, facts: state.initial_facts, events: state.events });
function gateway(kind, size = 2) { return model({ id: "gate", kind, participant_ref: "delivery", branches: Array.from({ length: size }, (_, index) => ({ flow_id: "flow-" + index,
  node_id: "task-" + index, ...(["xor", "or"].includes(kind) ? { condition: "condition-" + index } : kind === "event" ? { event_key: "message-" + index } : {}) })) },
  Array.from({ length: size }, (_, index) => leaf("task-" + index))); }

await check("contracts: closed schemas, role vocabulary and safe JSON", () => {
  for (const name of ["agentic-process-model", "agentic-process-instance"]) {
    const schema = JSON.parse(fs.readFileSync(new URL(`../../src/core/contracts/workflow-definition/${name}.v1.schema.json`, import.meta.url)));
    assert.deepEqual(validateJsonSchemaDefinition(schema, "#", { contractKind: "workflow-definition" }), []);
  }
  assertAgenticProcessModel(example); assertAgenticProcessInstance(initial());
  assert.throws(() => assertAgenticProcessModel({ ...example, agents_per_role: 1 }), /PROCESS_MODEL_INVALID/);
  const malicious = { ...example }; Object.defineProperty(malicious, "nodes", { enumerable: true, get() { throw Error("getter executed"); } });
  assert.throws(() => assertAgenticProcessModel(malicious), /PROCESS_MODEL_INVALID/);
});
await check("participants, roles, skills and executors remain distinct", () => {
  const state = initial(example); assert.equal(inspect(state).ready.length, 1);
  assert.deepEqual(example.roles[0].skills, example.roles[2].skills);
  const second = completed(completed(state)); assert.equal(inspect(second).ready.length, 1);
  assert.equal(second.events.filter(row => row.kind === "assign").every(row => row.decision.execution_id === "execution-author"), true);
  assert.throws(() => assigned(second), /PROCESS_ASSIGNMENT_NOT_ADMISSIBLE/);
  assert.equal(inspect(assigned(second, inspect(second).ready[0], executor("reviewer"))).status, "RUNNING");
});
await check("G01/G02: XOR default, explicit incident and deterministic first matching flow", () => {
  const m = gateway("xor");
  assert.equal(inspect(initial(m, { "condition-0": false, "condition-1": false })).first_failure, "PROCESS_NO_BRANCH_SELECTED");
  assert.deepEqual(inspect(initial(m, { "condition-0": true, "condition-1": true })).ready, ["root/flow-0"]);
  m.nodes[0].branches[1].condition = null;
  assert.deepEqual(inspect(initial(m, { "condition-0": false })).ready, ["root/flow-1"]);
});
await check("G04/G05: AND requires each distinct flow; duplicate event cannot release join", () => {
  let state = initial(gateway("and")); assert.equal(inspect(state).ready.length, 2);
  state = assigned(state, "root/flow-0"); const frame = inspect(state).occurrences.find(row => row.occurrence_id === "root/flow-0");
  const resultEvent = event({ kind: "result", occurrence_id: frame.occurrence_id, result: resultFor(frame) });
  state = advanceAgenticProcess(state, resultEvent);
  assert.equal(inspect(state).status, "RUNNING"); assert.equal(advanceAgenticProcess(state, resultEvent), state);
  assert.throws(() => advanceAgenticProcess(state, { ...resultEvent, event_id: "another-event" }), /PROCESS_RESULT_ORDER_INVALID/);
  assert.equal(inspect(completed(state, "root/flow-1")).status, "COMPLETED");
});
await check("G06/G07: OR joins only selected flows, but waits for all selected work", () => {
  const one = initial(gateway("or", 3), { "condition-0": true, "condition-1": false, "condition-2": false });
  assert.equal(inspect(completed(one)).status, "COMPLETED");
  let two = initial(gateway("or", 3), { "condition-0": true, "condition-1": false, "condition-2": true });
  two = completed(two, "root/flow-0"); assert.equal(inspect(two).status, "RUNNING");
  assert.deepEqual(inspect(two).ready, ["root/flow-2"]);
});
await check("v2 node capacity admits 288 structured nodes and rejects 289", () => {
  const schema = JSON.parse(fs.readFileSync(new URL("../../src/core/contracts/workflow-definition/agentic-process-model.v2.schema.json", import.meta.url)));
  const bounded = size => {
    const nodes = [{ id: "root", kind: "sequence", participant_ref: "delivery", children: [] }];
    let leaves = size - 10;
    for (let group = 0; group < 9; group++) {
      const branch = { id: "group-" + group, kind: "sequence", participant_ref: "delivery", children: [] };
      nodes[0].children.push(branch.id); nodes.push(branch);
      for (let n = 0, count = Math.min(32, leaves); n < count; n++) {
        const id = `leaf-${group}-${n}`; branch.children.push(id); nodes.push({ id, kind: "sequence", participant_ref: "delivery", children: [] }); leaves--;
      }
    }
    return { contract_version: "agentic-process-model.v2", model_id: "capacity", revision: 1, participants: [{ id: "delivery" }],
      roles: [], policies: [], operation_pins: {}, entry: "root", nodes };
  };
  const accepted = bounded(288), rejected = bounded(289);
  assert.equal(accepted.nodes.length, 288); assert.equal(rejected.nodes.length, 289);
  assert.deepEqual(validateJsonSchema(accepted, schema, "$", { contractKind: "workflow-definition" }), []);
  assert.equal(inspect(initial(accepted)).status, "COMPLETED");
  assert.ok(validateJsonSchema(rejected, schema, "$", { contractKind: "workflow-definition" }).length);
  assert.throws(() => initial(rejected), { code: "PROCESS_MODEL_INVALID" });
});
await check("G08: unstructured shared OR child and cycles are explicitly refused", () => {
  const m = gateway("or"); m.nodes[0].branches[1].node_id = "task-0";
  assert.throws(() => initial(m), /PROCESS_NOT_STRUCTURED/);
  assert.throws(() => initial(model({ id: "cycle", kind: "call", participant_ref: "delivery", child: "cycle" })), /PROCESS_NOT_STRUCTURED/);
});
await check("occurrence paths respect the assignment contract before execution, including the exact boundary", () => {
  const nested = width => {
    const nodes = [];
    for (let i = 0; i < 4; i++) {
      nodes.push({ id: `gate-${i}`, kind: "and", participant_ref: "delivery", branches: [
        { flow_id: "f".repeat(width), node_id: i === 3 ? "final" : `gate-${i + 1}` },
        { flow_id: "side", node_id: `side-${i}` }] }, leaf(`side-${i}`));
    }
    return model(nodes[0], [...nodes.slice(1), leaf("final")]);
  };
  const accepted = nested(62); assertAgenticProcessModel(accepted);
  assert.equal(Math.max(...inspect(initial(accepted)).ready.map(id => id.length)), 256);
  const refused = nested(64); assertAgenticProcessModel(refused, { executable: false });
  assert.throws(() => initial(refused), /PROCESS_OCCURRENCE_ID_LIMIT/);
});
await check("G09/G10: correlated event winner survives serialization; losing signal and conflicting duplicate refuse", () => {
  let state = initial(gateway("event")); assert.deepEqual(inspect(state).waiting, ["root"]);
  const signal = event({ kind: "message", occurrence_id: "root", correlation_id: "fixture:root", event_key: "message-0" });
  assert.throws(() => advanceAgenticProcess(state, { ...signal, correlation_id: "foreign:root" }), /PROCESS_EVENT_CORRELATION_INVALID/);
  state = advanceAgenticProcess(state, signal); const retained = JSON.parse(JSON.stringify(state));
  assert.equal(advanceAgenticProcess(retained, signal), retained);
  assert.throws(() => advanceAgenticProcess(state, { ...signal, event_id: "late", event_key: "message-1" }), /PROCESS_EVENT_CORRELATION_INVALID/);
  assert.throws(() => advanceAgenticProcess(state, { ...signal, event_key: "message-1" }), /PROCESS_EVENT_ID_CONFLICT/);
});
await check("G11/G12/G13: unsupported instantiation, complex and mixed constructs remain explicit", () => {
  for (const kind of ["event_start_exclusive", "event_start_parallel", "complex", "mixed", "message_review"]) {
    const m = model({ id: "unsupported", kind, participant_ref: "delivery", specification: { required: true } });
    assertAgenticProcessModel(m, { executable: false });
    assert.throws(() => initial(m), /PROCESS_CONSTRUCT_UNSUPPORTED/);
    assert.equal(agenticProcessCapabilities().constructs.find(row => row.kind === kind).executable, false);
    assert.equal(agenticProcessCapabilities().constructs.find(row => row.kind === kind).tested, false);
  }
});
await check("G14: loop occurrences cannot consume a result from an earlier iteration", () => {
  let state = initial(model({ id: "loop", kind: "loop", participant_ref: "delivery", child: "task", until: "finished", max_iterations: 2 }, [leaf("task")]), { finished: false });
  state = completed(state); assert.deepEqual(inspect(state).ready, ["root/iteration-2"]);
  const oldResult = state.events.find(row => row.kind === "result");
  assert.throws(() => advanceAgenticProcess(state, { ...oldResult, event_id: "late-old-result" }), /PROCESS_RESULT_ORDER_INVALID/);
  state = advanceAgenticProcess(state, event({ kind: "facts", facts: { finished: true } }));
  assert.equal(inspect(completed(state)).status, "COMPLETED");
});
await check("G15/G16: multi-instance empty, sequential and failed parallel children retain honest outcomes", () => {
  const root = { id: "many", kind: "multi_instance", participant_ref: "delivery", child: "task", items: [], ordering: "parallel" };
  assert.equal(inspect(initial(model(root, [leaf("task")]))).status, "COMPLETED");
  root.items = ["one", "two"];
  const parallel = initial(model(root, [leaf("task")])); assert.equal(inspect(parallel).ready.length, 2);
  const failed = completed(parallel, "root/item-0", "failed"); assert.equal(inspect(failed).status, "FAILED");
  assert.equal(inspect(failed).occurrences.find(row => row.occurrence_id === "root/item-1").status, "CANCELLED");
  root.ordering = "sequential";
  const sequential = completed(initial(model(root, [leaf("task")]))); assert.deepEqual(inspect(sequential).ready, ["root/item-1"]);
});
await check("G17: event wait does not serialize unrelated ready work", () => {
  const waiting = gateway("event"); waiting.nodes[0].id = "wait";
  const m = model({ id: "outer", kind: "and", participant_ref: "delivery", branches: [{ flow_id: "wait", node_id: "wait" }, { flow_id: "work", node_id: "work" }] }, [...waiting.nodes, leaf("work")]);
  const state = completed(initial(m), "root/work"); assert.equal(inspect(state).status, "RUNNING"); assert.deepEqual(inspect(state).waiting, ["root/wait"]);
});
await check("G18: join does not merge contents or replace a reconciliation activity", () => {
  const split = gateway("and"); split.nodes[0].id = "split";
  const m = model({ id: "outer", kind: "sequence", participant_ref: "delivery", children: ["split", "reconcile"] }, [...split.nodes, leaf("reconcile")]);
  const state = completed(completed(initial(m), "root/0/flow-0"), "root/0/flow-1");
  assert.deepEqual(inspect(state).ready, ["root/1"]); assert.equal(inspect(state).occurrences.at(-1).result, null);
});
await check("R10: missing or altered required policy cannot be hidden by import/hash recomputation", () => {
  const m = model(), pins = agenticPolicyPins(m), changed = structuredClone(m); changed.policies[0].allowed_permissions.push("write:product");
  assert.throws(() => createAgenticProcess({ instanceId: "fixture", model: changed, policyPins: pins, scopeId: "scope-1" }), /PROCESS_REQUIRED_POLICY_CHANGED/);
  changed.policies = []; assert.throws(() => assertAgenticProcessModel(changed), /PROCESS_MODEL_INVALID/);
});
await check("BPMN to IR to execution and simulation: parallel readiness, author reuse and independent review", () => {
  const xml = fs.readFileSync(new URL("../../tests/fixtures/agentic-process/structured-delivery.bpmn", import.meta.url), "utf8");
  const compilation = compileBpmnProcess({ xml, modelId: "delivery", revision: 1, participantId: "delivery", roles: example.roles, policies: example.policies });
  let state = completed(initial(compilation.model));
  assert.equal(inspect(state).ready.length, 2);
  state = completed(state); assert.equal(inspect(state).ready.length, 1);
  state = completed(state); assert.equal(inspect(state).ready.length, 1);
  assert.throws(() => assigned(state), /PROCESS_ASSIGNMENT_NOT_ADMISSIBLE/);
  state = completed(state, inspect(state).ready[0], "completed", executor("reviewer"));
  assert.equal(inspect(state).status, "COMPLETED");
  const input = { instanceId: "fixture", model: compilation.model, policyPins: agenticPolicyPins(compilation.model), scopeId: "scope-1", facts: {}, events: state.events };
  const simulation = simulateAgenticProcess(input);
  assert.equal(simulation.evidence_kind, "synthetic"); assert.equal(simulation.write_authorization, false);
  assert.equal(simulation.trace.length, state.events.length + 1);
  assert.deepEqual(simulation.trace.at(-1).cursor, inspect(state));
  assert.equal(simulation.trace.at(-1).instance_sha256, state.instance_sha256);
  assert.deepEqual(simulation, simulateAgenticProcess(input));
  assert.equal(Object.isFrozen(simulation.trace), true);
  const assignments = simulation.trace.at(-1).cursor.occurrences.filter(row => row.assignment).map(row => row.assignment.decision.execution_id);
  assert.equal(new Set(assignments).size, 2);
});
await check("streaming simulation preserves aggregate rows and immutable synthetic snapshots", () => {
  const state = completed(initial()), input = { instanceId: state.instance_id, model: state.model, policyPins: state.policy_pins,
    scopeId: state.scope_id, facts: state.initial_facts, events: state.events };
  const aggregate = simulateAgenticProcess(input), rows = [...iterateAgenticProcessSimulation(input)];
  assert.deepEqual(rows, aggregate.trace); assert.equal(rows.at(-1).instance_sha256, state.instance_sha256);
  assert.ok(rows.every(row => Object.isFrozen(row) && Object.isFrozen(row.cursor)));
  assert.equal(aggregate.evidence_kind, "synthetic"); assert.equal(aggregate.write_authorization, false);
});
await check("streaming simulation handles bounded long traces without lifting the aggregate limit", () => {
  const groups = Array.from({ length: 16 }, (_, group) => ({ id: "group-" + group, kind: "and", participant_ref: "delivery",
    branches: Array.from({ length: 6 }, (_, child) => ({ flow_id: "child-" + child, node_id: `work-${group}-${child}` })) }));
  const m = model({ id: "all", kind: "and", participant_ref: "delivery", branches: groups.map(row => ({ flow_id: row.id, node_id: row.id })) },
    groups.flatMap((row, group) => [row, ...Array.from({ length: 6 }, (_, child) => leaf(`work-${group}-${child}`))]));
  const state = assigned(initial(m)), input = { instanceId: state.instance_id, model: m, policyPins: state.policy_pins, scopeId: state.scope_id,
    facts: state.initial_facts, events: Array.from({ length: 512 }, () => structuredClone(state.events[0])) };
  assert.throws(() => simulateAgenticProcess(input), /PROCESS_SIMULATION_TRACE_LIMIT/);
  let count = 0, bytes = 0, last;
  for (const row of iterateAgenticProcessSimulation(input)) {
    assert.equal(row.step, count++); bytes += Buffer.byteLength(JSON.stringify(row)); last = row;
  }
  assert.equal(count, 513); assert.ok(bytes > 4 * 1024 * 1024); assert.equal(last.instance_sha256, state.instance_sha256);
  assert.equal(last.cursor.status, "RUNNING");
});
await check("streaming simulation snapshots caller input before yielding", () => {
  const state = completed(initial()), input = { instanceId: state.instance_id, model: structuredClone(state.model), policyPins: structuredClone(state.policy_pins),
    scopeId: state.scope_id, facts: {}, events: structuredClone(state.events) };
  const iterator = iterateAgenticProcessSimulation(input); assert.equal(iterator.next().value.step, 0);
  input.events.length = 0; input.model.model_id = "changed-after-start"; input.facts.favorable = true;
  const remaining = [...iterator]; assert.equal(remaining.length, state.events.length);
  assert.equal(remaining.at(-1).instance_sha256, state.instance_sha256); assert.equal(Object.isFrozen(input), false);
});
await check("streaming simulation keeps input and event guards and permits early disposal", () => {
  const state = initial(), input = { instanceId: state.instance_id, model: state.model, policyPins: state.policy_pins, scopeId: state.scope_id, events: [] };
  assert.throws(() => iterateAgenticProcessSimulation({ ...input, execute: true }).next(), /PROCESS_SIMULATION_INPUT_INVALID/);
  assert.throws(() => iterateAgenticProcessSimulation({ ...input, events: Array.from({ length: 513 }, () => ({})) }).next(), /PROCESS_SIMULATION_INPUT_INVALID/);
  const bad = iterateAgenticProcessSimulation({ ...input, events: [{ kind: "unknown", event_id: "bad" }] });
  assert.equal(bad.next().value.step, 0); assert.throws(() => bad.next());
  const stopped = iterateAgenticProcessSimulation(input); assert.equal(stopped.next().value.instance_sha256, state.instance_sha256);
  assert.equal(stopped.return().done, true); assert.equal(stopped.next().done, true);
});
await check("simulation preserves waits, races, failures, duplicate idempotence and malformed-event refusals", () => {
  const simulate = state => simulateAgenticProcess({ instanceId: state.instance_id, model: state.model, policyPins: state.policy_pins,
    scopeId: state.scope_id, facts: state.initial_facts, events: state.events });
  for (const m of [gateway("event"), gateway("xor"), gateway("or")]) {
    const state = initial(m); assert.deepEqual(simulate(state).trace.at(-1).cursor, inspect(state));
  }
  let race = initial(gateway("event"));
  race = advanceAgenticProcess(race, event({ kind: "message", occurrence_id: "root", correlation_id: "fixture:root", event_key: "message-1" }));
  race = completed(race, inspect(race).ready[0], "failed");
  assert.equal(simulate(race).trace.at(-1).cursor.first_failure, "PROCESS_ACTIVITY_FAILED");
  const input = { instanceId: race.instance_id, model: race.model, policyPins: race.policy_pins, scopeId: race.scope_id, events: [race.events[0], race.events[0]] };
  const duplicated = simulateAgenticProcess(input); assert.equal(duplicated.trace[1].instance_sha256, duplicated.trace[2].instance_sha256);
  assert.throws(() => simulateAgenticProcess({ ...input, events: [race.events[0], { ...race.events[0], event_key: "message-0" }] }), /PROCESS_EVENT_ID_CONFLICT/);
  assert.throws(() => simulateAgenticProcess({ ...input, events: Array(513).fill(race.events[0]) }), /PROCESS_SIMULATION_INPUT_INVALID/);
  const schema = JSON.parse(fs.readFileSync(new URL("../../src/core/contracts/workflow-definition/agentic-process-simulation.v1.schema.json", import.meta.url)));
  // Public contract validation remains separate; these are internal workflow envelopes.
  assert.deepEqual(validateJsonSchema(simulate(race), schema, "$", { contractKind: "workflow-definition" }), []);
});
await check("V2 XML event race waits, correlates one winner, disables alternatives and rejects late signals", () => {
  const state = initial(extendedModel()); const frame = inspect(state).occurrences.find(row => row.wait_reason === "event");
  assert.equal(inspect(state).ready.length, 0);
  assert.throws(() => advanceAgenticProcess(state, event({ kind: "message", occurrence_id: frame.occurrence_id,
    correlation_id: "foreign", event_key: "approved" })), /PROCESS_EVENT_CORRELATION_INVALID/);
  for (const key of ["approved", "reconsider"]) {
    const winner = signalExtended(state, key), cursor = inspect(winner);
    assert.equal(cursor.ready.length, 1);
    assert.equal(cursor.occurrences.find(row => row.occurrence_id === frame.occurrence_id).skipped_flows.length, 1);
    assert.throws(() => advanceAgenticProcess(winner, event({ kind: "message", occurrence_id: frame.occurrence_id,
      correlation_id: frame.correlation_id, event_key: key === "approved" ? "reconsider" : "approved" })), /PROCESS_EVENT_CORRELATION_INVALID/);
    assert.deepEqual(simulationOf(winner).trace.at(-1).cursor, cursor);
  }
});
await check("V2 XML loop executes body first, waits for missing fact, repeats and fails at its explicit guard", () => {
  let state = completed(signalExtended(initial(extendedModel()))); // winner completes; loop body is READY
  assert.equal(inspect(state).ready[0].endsWith("iteration-1"), true);
  const firstLoop = completed(state);
  assert.equal(inspect(firstLoop).ready.length, 0);
  assert.equal(inspect(firstLoop).occurrences.some(row => row.wait_reason === "routing_fact"), true);
  state = advanceAgenticProcess(firstLoop, event({ kind: "facts", facts: { refinement_done: false } }));
  assert.equal(inspect(state).ready[0].endsWith("iteration-2"), true);
  const exhausted = completed(state);
  assert.equal(inspect(exhausted).first_failure, "PROCESS_LOOP_LIMIT");
  assert.equal(simulationOf(exhausted).trace.at(-1).cursor.status, "FAILED");
  const stop = advanceAgenticProcess(state, event({ kind: "facts", facts: { refinement_done: true } }));
  const finished = completed(stop);
  assert.equal(inspect(finished).first_failure, null); assert.equal(inspect(finished).ready.length, 2);
  assert.deepEqual(simulationOf(finished).trace.at(-1).cursor, inspect(finished));
});
await check("V2 XML multi-instance and nested calls retain distinct scopes, ordering, failure and empty success", () => {
  for (const sequential of [false, true]) {
    const m = extendedModel(sequential ? extendedXml.replace('isSequential="false"', 'isSequential="true"') : extendedXml);
    let state = completed(completed(signalExtended(initial(m, { refinement_done: true }))));
    assert.equal(inspect(state).ready.length, sequential ? 1 : 2);
    assert.equal(inspect(state).ready.every(ref => ref.includes("item-") && ref.endsWith("/call/0/call")), true);
    const failed = completed(state, inspect(state).ready[0], "failed");
    assert.equal(inspect(failed).first_failure, "PROCESS_ACTIVITY_FAILED");
    assert.deepEqual(simulationOf(failed).trace.at(-1).cursor, inspect(failed));
    if (!sequential) {
      state = completed(state, inspect(state).ready[1]);
      assert.equal(inspect(state).ready.some(ref => ref.includes("item-0")), true);
    }
    const ids = new Set(); let bound = 0;
    while (inspect(state).ready.length && bound++ < 10) {
      const ready = inspect(state).ready[0]; ids.add(ready);
      const frame = inspect(state).occurrences.find(row => row.occurrence_id === ready), node = m.nodes.find(n => n.id === frame.node_id);
      state = completed(state, ready, "completed", executor(node.policy_ref === "review" ? "reviewer" : "author"));
    }
    assert.equal(inspect(state).status, "COMPLETED");
    assert.equal([...ids].some(ref => ref.includes("/item-1/")), true);
    assert.equal(inspect(state).occurrences.filter(row => m.nodes.find(n => n.id === row.node_id).kind === "call").length, 6);
    const simulation = simulationOf(state); assert.deepEqual(simulation.trace.at(-1).cursor, inspect(state));
    assert.equal(simulation.trace.at(-1).instance_sha256, state.instance_sha256);
  }
  const emptyModel = extendedModel(extendedXml.replace('items="first second"', 'items=""').replace('>2</bpmn:loopCardinality>', '>0</bpmn:loopCardinality>'));
  const empty = completed(completed(signalExtended(initial(emptyModel, { refinement_done: true }))));
  assert.equal(inspect(empty).occurrences.some(row => row.occurrence_id.includes("item-")), false);
  assert.equal(inspect(empty).ready[0].includes("/call/"), true); // ordinary FollowUp, after empty Batch
});
await check("R12: call procedure creates a scoped occurrence, never independent identity", () => {
  const state = assigned(initial(model({ id: "call", kind: "call", participant_ref: "delivery", child: "task" }, [leaf("task")])));
  assert.equal(inspect(state).occurrences.at(-1).assignment.decision.agent_id, "author");
  const cross = model({ id: "call", kind: "call", participant_ref: "delivery", child: "task" }, [{ ...leaf("task"), participant_ref: "assurance" }]);
  cross.participants.push({ id: "assurance" }); assert.throws(() => initial(cross), /PROCESS_CROSS_PARTICIPANT_SEQUENCE/);
});

const temp = fs.mkdtempSync(path.join(os.tmpdir(), "aidn-agentic-process-"));
const profile = buildAgentProfile({ id: "fixture-adapter", label: "Fixture", defaultRole: "coordinator", roles: AGENT_ROLES });
const adapter = { getProfile: () => profile, canHandleRole: ({ role, action }) => canAgentRolePerform(role, action) };
function composition(m = model(), { stateMode = "dual", resultTimeoutMs = 1000 } = {}) {
  const targetRoot = fs.mkdtempSync(path.join(temp, "client-"));
  if (stateMode !== "files") {
    fs.mkdirSync(path.join(targetRoot, ".aidn"));
    fs.writeFileSync(path.join(targetRoot, ".aidn/config.json"), JSON.stringify({ runtime: { stateMode } }));
    createArtifactStore({ sqliteFile: path.join(targetRoot, ".aidn/runtime/index/workflow-index.sqlite") }).close();
  }
  const store = createAgenticProcessStore({ targetRoot, stateMode });
  const state = { resource: executor(), binding: { revision: "revision-1", artifact_sha256: H, criteria_sha256: H, allowed_context_sha256: [H], reviewed_contributors: [] }, proof: "verified", result: null, capabilities: true,
    authority: { scope_id: "scope-1", model_sha256: shadowHash(m), policy_pins: agenticPolicyPins(m) }, resultRead: null };
  const service = createAgenticProcessService({ store, adapters: [adapter], now: () => NOW, authorityTimeoutMs: resultTimeoutMs,
    readAuthority: () => structuredClone(state.authority),
    readBinding: () => structuredClone(state.binding),
    assignmentAuthority: { observe: ({ request }) => observation(request, structuredClone(state.resource)), verify: ({ request, observation: observed, requirements }) => ({
      outcome: "verified", authority_id: observed.authority_id, request_sha256: shadowHash(request), observation_sha256: shadowHash(observed),
      ...(requirements && state.capabilities ? { requirements_sha256: shadowHash(requirements) } : {}) }) },
    resultAuthority: { read: () => state.resultRead ? state.resultRead() : structuredClone(state.result), verify: ({ result, request }) => ({ outcome: state.proof, result_sha256: shadowHash(result), request_sha256: shadowHash(request), execution_id: result.execution_id, authority_id: "fixture-authority" }) } });
  return { service, store, state, targetRoot, initialize: (write = true) => service.initialize({ instanceId: "fixture", model: m, write }) };
}
try {
  await verifyProcessDataFixtures(check);
  await check("initial preview uses one local observation and a write rechecks authority", () => {
    const m = model(), { store, state } = composition(m, { stateMode: "db-only" });
    let reads = 0, changeAt = 0;
    const service = createAgenticProcessService({ store, readAuthority() {
      const value = structuredClone(state.authority);
      if (++reads === changeAt) value.model_sha256 = "0".repeat(64);
      return value;
    } });
    const input = { instanceId: "fixture", model: m };
    const preview = service.initialize(input);
    assert.equal(preview.written, false);
    assert.equal(reads, 1);
    changeAt = reads + 1;
    assert.throws(() => service.initialize(input), { code: "PROCESS_AUTHORITY_CHANGED" });
    assert.throws(() => service.initialize({ ...input, expectedResultSha256: "0".repeat(64) }), { code: "PROCESS_PREVIEW_CHANGED" });
    const write = { ...input, write: true, expectedResultSha256: preview.record.instance_sha256 };
    changeAt = reads + 2;
    assert.throws(() => service.initialize(write), { code: "PROCESS_AUTHORITY_CHANGED" });
    assert.equal(store.read(input.instanceId).record, null);
    const created = service.initialize(write);
    assert.equal(created.written, true);
    assert.deepEqual(created.record, preview.record);
    assert.deepEqual(created.cursor, preview.cursor);
  });
  for (const stateMode of ["dual", "db-only"]) await check("V2 XML event/loop/collection/calls use canonical authorities and deterministic simulation: " + stateMode, async () => {
    const m = extendedModel(), c = composition(m, { stateMode });
    assert.equal(c.initialize(false).written, false);
    let current = c.initialize();
    const wait = current.cursor.occurrences.find(row => row.wait_reason === "event");
    current = c.service.signal({ instanceId: "fixture", expectedSha256: current.record.instance_sha256, write: true,
      event: event({ kind: "message", occurrence_id: wait.occurrence_id, correlation_id: wait.correlation_id, event_key: "approved" }) });
    current = c.service.signal({ instanceId: "fixture", expectedSha256: current.record.instance_sha256, write: true,
      event: event({ kind: "facts", facts: { refinement_done: true } }) });
    let step = 0;
    while (current.cursor.ready.length && step < 12) {
      const occurrenceId = current.cursor.ready[0], frame = current.cursor.occurrences.find(row => row.occurrence_id === occurrenceId);
      const node = m.nodes.find(row => row.id === frame.node_id);
      if (node.policy_ref === "review") {
        c.state.binding.reviewed_contributors = [{ agent_id: "author", lineage_id: "lineage-author" }];
        const refusal = await c.service.assign({ instanceId: "fixture", expectedSha256: current.record.instance_sha256, occurrenceId, eventId: "self-review" });
        assert.equal(refusal.decision.decision, "wait"); c.state.resource = executor("reviewer");
      }
      const assignment = await c.service.assign({ instanceId: "fixture", expectedSha256: current.record.instance_sha256,
        occurrenceId, eventId: `assign-${step}`, write: true });
      c.state.result = resultFor(assignment.cursor.occurrences.find(row => row.occurrence_id === occurrenceId));
      current = await c.service.accept({ instanceId: "fixture", expectedSha256: assignment.record.instance_sha256, occurrenceId,
        eventId: `accept-${step++}`, resultId: c.state.result.result_id, write: true });
    }
    assert.equal(step, 9); assert.equal(current.cursor.status, "COMPLETED");
    const retained = createAgenticProcessStore({ targetRoot: c.targetRoot, stateMode }).read("fixture").record;
    const simulation = simulationOf(retained);
    assert.equal(simulation.trace.at(-1).instance_sha256, current.record.instance_sha256);
    assert.deepEqual(simulation.trace.at(-1).cursor, current.cursor);
  });
  for (const stateMode of ["dual", "db-only"]) await check("compiled BPMN uses canonical service authorities and simulation parity: " + stateMode, async () => {
    const xml = fs.readFileSync(new URL("../../tests/fixtures/agentic-process/structured-delivery.bpmn", import.meta.url), "utf8");
    const { model: m } = compileBpmnProcess({ xml, modelId: "delivery", revision: 1, participantId: "delivery", roles: example.roles, policies: example.policies });
    const c = composition(m, { stateMode });
    assert.equal(c.initialize(false).written, false);
    let current = c.initialize(); let step = 0;
    while (current.cursor.ready.length && step < 5) {
      const occurrenceId = current.cursor.ready[0], frame = current.cursor.occurrences.find(row => row.occurrence_id === occurrenceId);
      const node = m.nodes.find(row => row.id === frame.node_id);
      if (node.policy_ref === "review") {
        c.state.binding.reviewed_contributors = [{ agent_id: "author", lineage_id: "lineage-author" }];
        const refusal = await c.service.assign({ instanceId: "fixture", expectedSha256: current.record.instance_sha256, occurrenceId, eventId: "self-review" });
        assert.equal(refusal.decision.decision, "wait"); c.state.resource = executor("reviewer");
      }
      const assignedState = await c.service.assign({ instanceId: "fixture", expectedSha256: current.record.instance_sha256, occurrenceId, eventId: `assign-${step}`, write: true });
      c.state.result = resultFor(assignedState.cursor.occurrences.find(row => row.occurrence_id === occurrenceId));
      current = await c.service.accept({ instanceId: "fixture", expectedSha256: assignedState.record.instance_sha256, occurrenceId,
        eventId: `accept-${step++}`, resultId: c.state.result.result_id, write: true });
    }
    assert.equal(current.cursor.status, "COMPLETED");
    const record = c.store.read("fixture").record;
    const simulated = simulateAgenticProcess({ instanceId: record.instance_id, model: record.model, policyPins: record.policy_pins,
      scopeId: record.scope_id, facts: record.initial_facts, events: record.events });
    assert.deepEqual(simulated.trace.at(-1).cursor, current.cursor);
    assert.equal(simulated.trace.at(-1).instance_sha256, record.instance_sha256);
  });
  await check("required skill snapshot cannot be weakened while authority observation is pending", async () => {
    const request = requestFor(initial(), "root"), requiredSkills = ["tests"];
    const result = await decideAgentReuse({ request, requiredSkills, adapters: [adapter], now: () => NOW,
      scope: { scope_id: request.scope_id }, recommendation: { role: request.role, action: request.action, mode: request.mode },
      authority: { observe: () => { requiredSkills.pop(); return observation(request); },
        verify: ({ request: r, observation: o }) => ({ outcome: "verified", authority_id: o.authority_id, request_sha256: shadowHash(r), observation_sha256: shadowHash(o) }) } });
    assert.equal(result.decision, "wait"); assert.equal(result.reason_code, "OBSERVATION_NOT_AUTHENTICATED");
  });
  await check("real service: preview is read-only, durable assignment precedes authenticated result acceptance", async () => {
    const c = composition(), database = path.join(c.targetRoot, '.aidn/runtime/index/workflow-index.sqlite');
    const before = fs.readFileSync(database);
    assert.equal(c.initialize(false).written, false); assert.deepEqual(fs.readFileSync(database), before);
    const start = c.initialize();
    const assignment = await c.service.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root", eventId: "assigned", write: true });
    assert.equal(assignment.decision.decision, "reuse"); c.state.result = resultFor(inspect(assignment.record).occurrences[0]);
    const assignedContentSha256 = c.store.read('fixture').content_sha256;
    const accepted = await c.service.accept({ instanceId: "fixture", expectedSha256: assignment.record.instance_sha256, occurrenceId: "root", eventId: "accepted", resultId: c.state.result.result_id, write: true });
    assert.equal(accepted.cursor.status, "COMPLETED"); assert.equal(createAgenticProcessStore({ targetRoot: c.targetRoot, stateMode: "dual" }).read("fixture").record.instance_sha256, accepted.record.instance_sha256);
    const repeated = await c.service.accept({ instanceId: "fixture", expectedSha256: accepted.record.instance_sha256, occurrenceId: "root", eventId: "accepted", resultId: c.state.result.result_id, write: true });
    assert.equal(repeated.written, false); assert.equal(repeated.record.revision, accepted.record.revision);
    assert.throws(() => c.store.compareAndSwap(assignment.record, assignedContentSha256), /REVISION_CONFLICT/);
  });
  await check("R01/R02/R03/R04/R07: independent review checks identity, lineage, copied context and missing resource", async () => {
    const m = model({ ...leaf("review"), role_ref: "review", policy_ref: "review" }), c = composition(m);
    c.state.binding.reviewed_contributors = [{ agent_id: "author", lineage_id: "lineage-author" }];
    const start = c.initialize(); const invoke = () => c.service.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root", eventId: "assigned" });
    assert.equal((await invoke()).decision.decision, "wait");
    c.state.resource = { ...executor("renamed"), lineage_id: "lineage-author" }; assert.equal((await invoke()).decision.decision, "wait");
    c.state.resource = { ...executor("reviewer"), context_sha256: [OTHER] }; assert.equal((await invoke()).decision.decision, "wait");
    c.state.resource = executor("reviewer"); assert.equal((await invoke()).decision.decision, "reuse");
    c.state.capabilities = false; assert.equal((await invoke()).decision.reason_code, "OBSERVATION_NOT_AUTHENTICATED");
  });
  await check("R05/R06/R11: corrected work, changed revision and unauthenticated verdict cannot be accepted", async () => {
    const m = model({ ...leaf("review"), role_ref: "review", policy_ref: "review" }), c = composition(m);
    c.state.resource = executor("reviewer"); c.state.binding.reviewed_contributors = [{ agent_id: "author", lineage_id: "lineage-author" }];
    const start = c.initialize();
    const assignment = await c.service.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root", eventId: "assigned", write: true });
    c.state.result = resultFor(inspect(assignment.record).occurrences[0]);
    const accept = () => c.service.accept({ instanceId: "fixture", expectedSha256: assignment.record.instance_sha256, occurrenceId: "root", eventId: "accepted", resultId: c.state.result.result_id, write: true });
    c.state.proof = "untrusted"; await assert.rejects(accept, /PROCESS_RESULT_NOT_AUTHENTICATED/);
    c.state.proof = "verified"; c.state.binding.revision = "revision-2"; await assert.rejects(accept, /PROCESS_REVIEWED_REVISION_CHANGED/);
    c.state.binding.revision = "revision-1";
    c.state.resource.contributions.push({ scope_id: "scope-1", revision: "revision-2", activity_id: "fix", artifact_sha256: OTHER, role: "repair" });
    assert.equal((await accept()).status, "RESULT_NOT_ACCEPTED");
    assert.equal(c.store.read("fixture").record.events.length, 2);
    assert.equal(c.store.read("fixture").record.events[1].kind, "refusal");
  });
  await check("durable event race: two previews, one CAS winner, retained wait after restart", () => {
    const c = composition(gateway("event")), start = c.initialize();
    const signal = index => c.service.signal({ instanceId: "fixture", expectedSha256: start.record.instance_sha256,
      event: event({ kind: "message", occurrence_id: "root", correlation_id: "fixture:root", event_key: "message-" + index }) });
    const first = signal(0), second = signal(1), previous = c.store.read("fixture");
    c.store.compareAndSwap(first.record, previous.content_sha256);
    assert.throws(() => c.store.compareAndSwap(second.record, previous.content_sha256), /REVISION_CONFLICT/);
    assert.deepEqual(c.service.inspect("fixture").cursor.ready, ["root/flow-0"]);
  });
  await check("result acceptance cannot substitute agent, lineage or session behind an unchanged execution ID", async () => {
    for (const key of ["agent_id", "lineage_id", "session_id"]) {
      const c = composition(), start = c.initialize();
      const allocated = await c.service.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root", eventId: "assigned", write: true });
      c.state.result = resultFor(inspect(allocated.record).occurrences[0]); c.state.resource[key] = "substituted";
      const refused = await c.service.accept({ instanceId: "fixture", expectedSha256: allocated.record.instance_sha256, occurrenceId: "root", eventId: "result", resultId: c.state.result.result_id, write: true });
      assert.equal(refused.decision.reason_code, "RESULT_EXECUTION_IDENTITY_CHANGED");
      assert.equal(refused.cursor.occurrences[0].result, null);
    }
  });
  for (const stateMode of ["dual", "db-only"]) await check("canonical database restart and projection rules: " + stateMode, () => {
    const c = composition(gateway("event"), { stateMode }), start = c.initialize();
    const visible = path.join(c.targetRoot, "docs/audit/workflows/process-instances/fixture.json");
    assert.equal(fs.existsSync(visible), stateMode === "dual");
    if (stateMode === "dual") fs.writeFileSync(visible, "stale non-authoritative projection");
    assert.equal(createAgenticProcessStore({ targetRoot: c.targetRoot, stateMode }).read("fixture").record.instance_sha256, start.record.instance_sha256);
    const previous = c.store.read("fixture");
    const next = advanceAgenticProcess(previous.record, event({ kind: "message", occurrence_id: "root", correlation_id: "fixture:root", event_key: "message-0" }));
    c.store.compareAndSwap(next, previous.content_sha256);
    assert.throws(() => c.store.compareAndSwap(next, previous.content_sha256), /REVISION_CONFLICT/);
  });
  await check("R08/R13: one participant permits distinct agents or interleaved reuse on parallel flows", async () => {
    for (const separate of [false, true]) {
      const c = composition(gateway("and")), start = c.initialize();
      const first = await c.service.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root/flow-0", eventId: "assign-first", write: true });
      if (separate) c.state.resource = executor("other");
      const second = await c.service.assign({ instanceId: "fixture", expectedSha256: first.record.instance_sha256, occurrenceId: "root/flow-1", eventId: "assign-second", write: true });
      const assignments = second.record.events.filter(row => row.kind === "assign");
      assert.equal(new Set(assignments.map(row => row.decision.agent_id)).size, separate ? 2 : 1);
      assert.equal(second.cursor.occurrences.every(row => row.participant_ref === "delivery"), true);
    }
  });
  await check("missing authority fails closed, retained refusal is not a zero cost/assurance claim", async () => {
    const m = model(), c = composition(m), start = c.initialize();
    const unavailable = createAgenticProcessService({ store: c.store, adapters: [adapter], now: () => NOW,
      readAuthority: () => c.state.authority, readBinding: () => c.state.binding });
    const result = await unavailable.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root", eventId: "refused", write: true });
    assert.equal(result.decision.reason_code, "ASSIGNMENT_AUTHORITY_UNAVAILABLE");
    assert.equal(result.record.events[0].kind, "refusal"); assert.equal(result.cursor.status, "READY");
    assert.equal(Object.hasOwn(result, "tokens"), false);
    c.state.authority.scope_id = "foreign-scope";
    assert.throws(() => c.service.signal({ instanceId: "fixture", expectedSha256: result.record.instance_sha256, event: event({ kind: "cancel" }), write: true }), /PROCESS_AUTHORITY_CHANGED/);
    assert.equal(c.store.read("fixture").record.instance_sha256, result.record.instance_sha256);
  });
  await check("result authority timeout and sensitive errors leave canonical state untouched", async () => {
    const c = composition(model(), { resultTimeoutMs: 5 }), start = c.initialize();
    const assignedState = await c.service.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root", eventId: "assigned", write: true });
    const accept = () => c.service.accept({ instanceId: "fixture", expectedSha256: assignedState.record.instance_sha256, occurrenceId: "root", eventId: "result", resultId: "result-unknown", write: true });
    c.state.resultRead = () => new Promise(() => {}); await assert.rejects(accept, /PROCESS_RESULT_AUTHORITY_TIMEOUT/);
    c.state.resultRead = () => { throw Error("sensitive fixture text must not propagate"); };
    await assert.rejects(accept, error => error.message === "PROCESS_RESULT_AUTHORITY_UNAVAILABLE");
    assert.equal(c.store.read("fixture").record.instance_sha256, assignedState.record.instance_sha256);
  });
  await check("rejection and cancellation stay terminal; no automatic favorable replacement", async () => {
    const c = composition(), start = c.initialize();
    const assignedState = await c.service.assign({ instanceId: "fixture", expectedSha256: start.record.instance_sha256, occurrenceId: "root", eventId: "assigned", write: true });
    c.state.result = resultFor(inspect(assignedState.record).occurrences[0], "rejected");
    const rejected = await c.service.accept({ instanceId: "fixture", expectedSha256: assignedState.record.instance_sha256, occurrenceId: "root", eventId: "rejected", resultId: c.state.result.result_id, write: true });
    assert.equal(rejected.cursor.first_failure, "PROCESS_REVIEW_REJECTED");
    await assert.rejects(() => c.service.assign({ instanceId: "fixture", expectedSha256: rejected.record.instance_sha256, occurrenceId: "root", eventId: "retry", write: true }), /PROCESS_ASSIGNMENT_ORDER_INVALID/);
    const state = initial(gateway("and")), cancel = event({ kind: "cancel" }), stopped = advanceAgenticProcess(state, cancel);
    assert.equal(inspect(stopped).status, "CANCELLED");
    assert.throws(() => completed(stopped, "root/flow-0"), /PROCESS_EVENT_ORDER_INVALID/);
  });

  await check("published STANDARD loads against the executable operation bindings", () => {
    const { catalog, model, source } = loadStandardWorkflowAssets();
    assert.equal(catalog.revision, model.revision);
    assert.equal(catalog.model.sha256, source.model_sha256);
  });
  await check("Native response formats use typed closed shapes and preserve full host validation", () => {
    const contracts = [null, "standard-drift-report.v1", "standard-mode-work-report.v1", "standard-pr-triage-report.v1",
      "standard-cycle-plan-proposal.v1", "standard-cycle-prework-report.v1", "standard-cycle-work-report.v1",
      "standard-cycle-task-work-report.v1", "standard-cycle-audit-report.v1"];
    const context = "c".repeat(64);
    const keywords = new Set(["type", "const", "enum", "anyOf", "properties", "required", "additionalProperties", "items"]);
    function checkWire(schema) {
      assert(Object.keys(schema).every(key => keywords.has(key)));
      if (schema.anyOf) {
        schema.anyOf.forEach(checkWire);
        return;
      }
      assert(Object.hasOwn(schema, "type"));
      if (schema.properties) {
        assert.equal(schema.additionalProperties, false);
        assert.deepEqual([...schema.required].sort(), Object.keys(schema.properties).sort());
        Object.values(schema.properties).forEach(checkWire);
      }
      if (schema.items) checkWire(schema.items);
    }
    for (const contract of contracts) {
      const wire = nativeActivityTransportSchema(contract, contract ? context : null);
      assert.equal(wire.type, "object");
      checkWire(wire);
      const instructions = nativeActivityAnswerInstructions(contract, contract ? context : null);
      assert.deepEqual(JSON.parse(instructions.split("\n").at(-1)), nativeActivityAnswerSchema(contract, contract ? context : null));
    }
    const contract = "standard-drift-report.v1";
    const full = nativeActivityAnswerSchema(contract, context).properties.report.anyOf[1];
    const wire = nativeActivityTransportSchema(contract, context).properties.report.anyOf[1];
    assert.deepEqual(wire.properties.context_sha256, { type: "string", const: context });
    assert.deepEqual(wire.properties.contract_version, { type: "string", const: contract });
    assert.deepEqual(wire.properties.drift_level, { type: "string", enum: ["none", "mild", "severe"] });
    assert.equal(full.properties.rationale.minLength, 1);
    assert.equal(full.properties.evidence_refs.minItems, 1);
    const answer = { outcome: "completed", summary: "Scoped diagnostic.", report: { contract_version: contract, context_sha256: context,
      original_objective: "Neutral objective.", current_objective: "Neutral objective.", drift_level: "none", objective_changed: false,
      changes: [], keep: [], discard: [], split_recommendation: { new_cycle: false, new_branch: false, change_request_required: false, impact: "none" },
      recommendation: "continue", rationale: "No deviation observed.", evidence_refs: [{ ref: "fixture:report", sha256: "a".repeat(64) }] } };
    assertNativeActivityAnswer(answer, contract, context);
    const bindings = nativeActivityOutputBindings(contract, { original_objective: answer.report.original_objective });
    const boundWire = nativeActivityTransportSchema(contract, context, bindings);
    checkWire(boundWire);
    assert.deepEqual(boundWire.properties.report.anyOf[1].properties.original_objective, { type: "string", const: answer.report.original_objective });
    assert.throws(() => nativeActivityOutputBindings(contract, {}), /PROCESS_ACTIVITY_OUTPUT_BINDINGS_INVALID/);
    assert.throws(() => assertNativeActivityAnswer({ ...answer, report: { ...answer.report, original_objective: "Different objective." } }, contract, context, bindings), /PROCESS_SESSION_ANSWER_INVALID/);
    const assess = changes => assertNativeActivityAnswer({ ...answer, report: { ...answer.report, ...changes } }, contract, context, bindings);
    assess({ current_objective: "Neutral  objective." });
    const revised = { current_objective: "Revised scope.", objective_changed: true, drift_level: "mild", changes: ["Objective revised."],
      recommendation: "requirements_delta", split_recommendation: { ...answer.report.split_recommendation, change_request_required: true } };
    assess(revised);
    assess({ ...revised, drift_level: "severe", recommendation: "human_arbitration", split_recommendation: { ...revised.split_recommendation, new_cycle: true, impact: "high" } });
    const instructions = nativeActivityOutputInstructions(contract);
    for (const [invalid, guidance] of [
      [{ current_objective: "A paraphrase." }, "copy it into current_objective"],
      [{ changes: ["A planned edit."] }, "changes must be empty"],
      [{ ...revised, recommendation: "continue" }, "other than continue"],
      [{ ...revised, drift_level: "severe" }, "requires human_arbitration"],
      [{ ...revised, split_recommendation: answer.report.split_recommendation }, "requires change_request_required=true"],
      [{ ...revised, split_recommendation: { ...revised.split_recommendation, impact: "high" } }, "requires new_cycle=true"],
      [{ split_recommendation: { ...answer.report.split_recommendation, new_branch: true } }, "all split flags must be false"]
    ]) {
      assert(instructions.includes(guidance));
      assert.throws(() => assess(invalid), /STANDARD_DRIFT_REPORT_INCONSISTENT/);
    }
    assert.throws(() => assertNativeActivityAnswer({ ...answer, report: { ...answer.report, rationale: "" } }, contract, context), /PROCESS_SESSION_ANSWER_INVALID/);
    assert.throws(() => assertNativeActivityAnswer({ ...answer, report: { ...answer.report, evidence_refs: [] } }, contract, context), /PROCESS_SESSION_ANSWER_INVALID/);
  });
  await check("Native transport retains bounded turn failure metadata without private content", async () => {
    const child = new EventEmitter();
    child.stdin = new PassThrough(); child.stdout = new PassThrough(); child.stderr = new PassThrough();
    child.kill = () => { queueMicrotask(() => child.emit("close", 0, null)); return true; };
    const diagnostics = [], notifications = [];
    const sha256 = value => createHash("sha256").update(value).digest("hex");
    const rpc = createAgenticCodexRpc({ executable: process.execPath, sha256: sha256(fs.readFileSync(process.execPath)),
      args: [], cwd: temp, env: {}, deadline: Date.now() + 10000, spawnProcess: () => child,
      onNotification: message => notifications.push(message), diagnostic: record => diagnostics.push(record) });
    const privateText = "private fixture content";
    const samples = [
      ["failed", { responseStreamDisconnected: { httpStatusCode: 503, privateText } },
        { turn_status: "failed", codex_error_info: "responseStreamDisconnected", upstream_http_status: 503 }],
      ["interrupted", "unauthorized", { turn_status: "interrupted", codex_error_info: "unauthorized", upstream_http_status: null }],
      ["failed", privateText, { turn_status: "failed", codex_error_info: "unrecognized", upstream_http_status: null }],
      ["failed", { httpConnectionFailed: { httpStatusCode: privateText } },
        { turn_status: "failed", codex_error_info: "httpConnectionFailed", upstream_http_status: null }],
      ["failed", { unauthorized: { httpStatusCode: 401 } },
        { turn_status: "failed", codex_error_info: "unrecognized", upstream_http_status: null }],
      ["failed", { activeTurnNotSteerable: { turnKind: "review", httpStatusCode: 599 } },
        { turn_status: "failed", codex_error_info: "activeTurnNotSteerable", upstream_http_status: null }],
      ["failed", null, { turn_status: "failed", codex_error_info: null, upstream_http_status: null }],
      ["failed", "other", { turn_status: "failed", codex_error_info: "other", upstream_http_status: null,
        reported_provider_error_code: "invalid_json_schema" }, JSON.stringify({ error: { code: "invalid_json_schema", message: privateText } })],
      ["failed", "other", { turn_status: "failed", codex_error_info: "other", upstream_http_status: null },
        JSON.stringify({ error: { code: privateText, message: privateText } })],
      ["failed", "other", { turn_status: "failed", codex_error_info: "other", upstream_http_status: null },
        JSON.stringify({ error: { code: "invalid_json_schema", message: privateText.repeat(4096) } })],
      ["completed", null, {}],
    ];
    try {
      for (const [status, codexErrorInfo, expected, message = privateText] of samples) {
        const notification = { method: "turn/completed", params: { turn: { id: privateText, status,
          error: { codexErrorInfo, message, additionalDetails: privateText } } } };
        const frame = Buffer.from(JSON.stringify(notification));
        child.stdout.write(Buffer.concat([frame, Buffer.from("\n")]));
        await rpc.flush();
        assert.deepEqual(diagnostics.at(-1), { type: "turn/completed", id: null, bytes: frame.length, sha256: sha256(frame), ...expected });
        assert.deepEqual(notifications.at(-1), notification);
      }
    } finally { assert.equal((await rpc.close()).closed, true); }
  });
  await check("Native RPC closes settled stdio by EOF and still terminates a pending transport", async () => {
    const executableSha256 = createHash("sha256").update(fs.readFileSync(process.execPath)).digest("hex");
    for (const pending of [false, true]) {
      const child = new EventEmitter(), shutdown = [];
      child.stdin = new PassThrough(); child.stdout = new PassThrough(); child.stderr = new PassThrough();
      child.stdin.once("finish", () => { shutdown.push("eof"); child.emit("close", 0, null); });
      child.kill = () => { shutdown.push("signal"); queueMicrotask(() => child.emit("close", null, "SIGTERM")); return true; };
      const rpc = createAgenticCodexRpc({ executable: process.execPath, sha256: executableSha256, args: [],
        cwd: temp, env: {}, deadline: Date.now() + 10000, spawnProcess: () => child });
      const rejected = pending ? assert.rejects(rpc.request("thread/read", {}), { code: "PROCESS_RPC_STOPPED" }) : null;
      const closing = rpc.close({ graceful: true });
      assert.equal(rpc.close(), closing);
      assert.equal((await closing).closed, true);
      await rejected;
      assert.deepEqual(shutdown, [pending ? "signal" : "eof"]);
    }
  });
  await check("Published STANDARD survives the BPMN project round trip", () => import("./verify-standard-bpmn-project.mjs"));
  await check("BPMN model projects validate scoped calls and target pins", () => import("./verify-bpmn-project-fixtures.mjs"));
  await check("Portable project copies preserve the offline schema and catalog closure", () => import("./verify-portable-workflow-project.mjs"));
  await check("Recovery probe skips absent fences but authenticates candidates", () => import("./verify-standard-disposition-probe-fixtures.mjs"));
  await check("Post-merge checkout preserves branch tips and recovers only its owned witness", () => import("./verify-standard-source-checkout-fixtures.mjs"));
  await check("ordinary STANDARD returns the retained Native failure after the execution cursor is fenced", async () => {
    await import("./verify-standard-native-failed-return-fixtures.mjs");
  });
} finally {
  const resolvedTemp = fs.realpathSync(temp), tempParent = fs.realpathSync(os.tmpdir());
  assert.equal(resolvedTemp.startsWith(tempParent + path.sep) && path.basename(resolvedTemp).startsWith("aidn-agentic-process-"), true);
  fs.rmSync(resolvedTemp, { recursive: true, force: true });
}
console.log(JSON.stringify({ status: "PASS", checks: cases.length, native_execution: "NOT_RUN", message_review: "UNSUPPORTED", arbitrary_bpmn: "UNSUPPORTED" }));
