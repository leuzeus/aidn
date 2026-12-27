import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { fingerprintAgentExecutionValue as H } from "../../src/core/agents/agent-execution-contracts.mjs";
import { observeCodexValidationStartupFailure } from "../../src/adapters/runtime/codex-validation-startup-failure.mjs";
import { createCodexValidationStderr } from "../../src/adapters/runtime/codex-validation-diagnostics.mjs";
import { buildCodexSandboxValidationInvocation } from "../../src/adapters/runtime/codex-sandbox-validation-boundary.mjs";
import { reconstructStandardValidationLaunch, selectValidationLaunch } from "../../src/application/runtime/standard-validation-launch-recovery.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";

export async function verifyCodexValidationStartupRecovery({ check, fixture }) {
  const hash = bytes => createHash("sha256").update(bytes).digest("hex");
  function subject() {
    const { config: configuration } = fixture(), request = "a".repeat(64), invocation = "case.recovery";
    const operation_id = H({ invocation_id: invocation, request_sha256: request }), configuration_sha256 = H(configuration);
    const intent = { operation_id, invocation_id: invocation, request_sha256: request, configuration_sha256, launch_sha256: "b".repeat(64), parent_job_name: "fixture-job" };
    const runner = { runner_id: invocation, job_name: intent.parent_job_name, pid: 42, started_at: "2026-01-01T00:00:00.000Z",
      executable_sha256: configuration.client.sha256, helper_sha256: configuration.controller.helperSha256,
      source_sha256: configuration.controller.helperSourceSha256, candidate_sha256: configuration.controller.candidateSha256 };
    const controller = { outcome: "failed", reason_code: "PROCESS_FAILED", exit_code: 1, signal: null, termination_state: "confirmed",
      bytes: { stdout: 0, stderr: 60 }, hashes: { stdout_sha256: hash(""), stderr_sha256: hash("windows sandbox failed: CreateProcessWithLogonW failed: 267\n") }, runner,
      termination_proof: { ...runner, method: "windows-job-object", active_processes: 0, observed_at: "2026-01-01T00:00:01.000Z" } };
    const terminal = { operation_id, configuration_sha256, intent_sha256: H(intent), invocation_id: invocation, request_sha256: request,
      controller, membership: null, child: null, termination_state: "unknown" };
    return { configuration, operation: { operation_id, invocation_id: invocation, configuration_sha256, request_sha256: request, intent_sha256: H(intent), intent, terminal } };
  }
  await check("reviewed logon failure derives non-start evidence only", () => {
    const value = subject(), result = observeCodexValidationStartupFailure(value);
    assert.equal(result.sandbox_command_status, "not_started"); assert.equal(result.canonical_effect_reconciled, false);
    assert.equal(value.operation.terminal.termination_state, "unknown");
  });
  const mutations = {
    "unknown binary": x => { x.configuration.client.sha256 = "c".repeat(64); },
    "different error": x => { x.operation.terminal.controller.hashes.stderr_sha256 = "c".repeat(64); },
    "truncated error": x => { x.operation.terminal.controller.bytes.stderr--; },
    "child output": x => { x.operation.terminal.controller.bytes.stdout = 1; },
    "observed child": x => { x.operation.terminal.child = {}; },
    "observed membership": x => { x.operation.terminal.membership = {}; },
    "unclosed job": x => { x.operation.terminal.controller.termination_proof.active_processes = 1; },
    "wrong job": x => { x.operation.terminal.controller.termination_proof.job_name = "other"; },
    "wrong incarnation": x => { x.operation.terminal.controller.termination_proof.started_at = "2025-01-01T00:00:00.000Z"; },
    "wrong helper": x => { x.operation.terminal.controller.runner.helper_sha256 = "c".repeat(64); },
    "wrong request": x => { x.operation.request_sha256 = "c".repeat(64); },
    "wrong terminal": x => { x.operation.terminal.operation_id = "c".repeat(64); },
  };
  await check("startup recovery refuses twelve contradictory witnesses", () => {
    for (const [name, mutate] of Object.entries(mutations)) { const value = subject(); mutate(value); assert.equal(observeCodexValidationStartupFailure(value), null, name); }
  });
  function canceledSetup() {
    const value = subject(), terminal = value.operation.terminal, controller = terminal.controller;
    const stderr = Buffer.from("windows sandbox failed: orchestrator_helper_launch_canceled: ShellExecuteExW failed to launch setup helper: 1223\n");
    controller.bytes.stderr = stderr.length; controller.hashes.stderr_sha256 = hash(stderr);
    const observer = createCodexValidationStderr(); observer.consume(stderr);
    terminal.contract_version = "codex-validation-terminal.v2";
    terminal.diagnostics = { protocol_failure: "SANDBOX_STOP_UNCONFIRMED", stderr: observer.snapshot(controller) };
    return value;
  }
  await check("reviewed canceled setup derives non-start evidence without reconciling UNKNOWN", () => {
    const value = canceledSetup(), original = structuredClone(value);
    const result = observeCodexValidationStartupFailure(value);
    assert.equal(result.sandbox_command_status, "not_started"); assert.equal(result.outer_job_status, "closed");
    assert.equal(result.stderr_sha256, value.operation.terminal.controller.hashes.stderr_sha256);
    assert.equal(result.canonical_effect_reconciled, false); assert.deepEqual(value, original);
  });
  await check("canceled setup refuses contradictory process and incomplete stderr evidence", () => {
    const changed = {
      ...mutations,
      "old terminal without captured stderr": x => { delete x.operation.terminal.contract_version; },
      "missing diagnostics": x => { delete x.operation.terminal.diagnostics; },
      "different protocol failure": x => { x.operation.terminal.diagnostics.protocol_failure = null; },
      "different observed bytes": x => { x.operation.terminal.diagnostics.stderr.observed_bytes--; },
      "truncated diagnostics": x => { x.operation.terminal.diagnostics.stderr.truncated = true; },
      "different stderr text": x => { x.operation.terminal.diagnostics.stderr.tail_utf8 = "other"; },
      "different stderr bytes": x => { x.operation.terminal.diagnostics.stderr.tail_base64 = Buffer.from("other").toString("base64"); },
    };
    for (const [name, mutate] of Object.entries(changed)) {
      const value = canceledSetup(); mutate(value); assert.equal(observeCodexValidationStartupFailure(value), null, name);
    }
  });
  function launch({ count = 7, duration = 300000, index = 0 } = {}) {
    const { config: configuration, request } = fixture(), profile = { environment: request.environment };
    const checks = Array.from({ length: count }, (_, i) => ({ test_ref: "TEST-" + String(i + 1).padStart(3, "0"),
      snapshot_path: "_aidn_checks/check-" + (i + 1) + ".mjs", args: [] }));
    const plan = { checks, limits: { max_duration_ms: duration, max_output_bytes: 65536 }, snapshot_path: request.cwd };
    const record = { preview: { prepared: { plan, plan_sha256: "d".repeat(64) } } };
    const check = checks[index] ?? { test_ref: "invalid", snapshot_path: "_aidn_checks/invalid.mjs", args: [] };
    const invocation = { invocation_id: "validation:" + shadowHash({ plan: record.preview.prepared.plan_sha256, id: check.test_ref }).slice(0, 40),
      boundary_id: configuration.boundary_id, validation_id: check.test_ref, executable: configuration.runner.executable,
      executable_sha256: configuration.runner.sha256, argv: [check.snapshot_path, ...check.args], cwd: plan.snapshot_path,
      environment_sha256: shadowHash(profile.environment), max_duration_ms: Math.max(1, duration - 3), max_output_bytes: plan.limits.max_output_bytes };
    const request_sha256 = shadowHash(invocation);
    const operation = { invocation_id: invocation.invocation_id, request_sha256,
      intent: { launch_sha256: H(buildCodexSandboxValidationInvocation(configuration, { ...invocation, request_sha256, environment: profile.environment })) } };
    return { record, operation, configuration, profile, invocation };
  }
  const reconstruct = value => reconstructStandardValidationLaunch(value.record, value.operation, value.configuration, value.profile);
  await check("one interrupted first check alongside a complete earlier Native plan", () => {
    const { record, operation } = launch();
    const current = { ...operation, recovery_required: true, intent: { observed_at: "2026-03-02T00:00:00Z" }, terminal: {} };
    const prepared = record.preview.prepared;
    const select = ({ operations, manifests, uncertain_read }) => selectValidationLaunch(prepared, { operations, uncertain_read }, manifests);
    assert.equal(select({ operations: [current], manifests: [] }), current);
    const manifest = { proof_class: "native", status: "passed", plan_sha256: "e".repeat(64), checks: [] };
    const earlier = prepared.plan.checks.map(({ test_ref }, index) => {
      const id = "validation:" + shadowHash({ plan: manifest.plan_sha256, id: test_ref }).slice(0, 40);
      const request_sha256 = shadowHash({ id });
      const membership = { pid: 10 + index, job_name: id, started_at: "2026-03-01T00:00:01Z", environment_sha256: shadowHash({}) };
      const child = { pid: membership.pid, job_name: id, started_at: membership.started_at, runner_id: id, request_sha256,
        outcome: "completed", exit_code: 0, termination_state: "confirmed", active_processes: 0 };
      const controller = { outcome: "completed", exit_code: 0, termination_proof: { active_processes: 0, runner_id: id } };
      manifest.checks.push({ test_ref, status: "passed", request_sha256,
        process: { outcome: "completed", exit_code: 0, termination_state: "confirmed" },
        process_evidence: { controller: controller.termination_proof, child: structuredClone(child), environment: membership.environment_sha256 } });
      return { invocation_id: id, request_sha256, termination_state: "confirmed", recovery_required: false,
        intent: { observed_at: "2026-03-01T00:00:00Z" }, terminal: { controller, child, membership, observed_at: "2026-03-01T00:00:02Z" } };
    });
    const history = { operations: [...earlier, current], manifests: [manifest] };
    assert.equal(select(history), current);
    for (const mutate of [
      x => { x.uncertain_read = {}; },
      x => x.operations.pop(),
      x => x.operations.shift(),
      x => x.operations.push(current),
      x => x.operations.push({ ...current, invocation_id: "foreign" }),
      x => { x.operations[0].recovery_required = true; },
      x => { x.operations[0].terminal.observed_at = current.intent.observed_at; },
      x => { x.operations[0].terminal.child.active_processes = 1; },
      x => { x.manifests[0].plan_sha256 = prepared.plan_sha256; },
      x => { x.manifests[0].checks[0].request_sha256 = "0".repeat(64); },
      x => { x.manifests[0].checks[0].process_evidence.child.pid++; },
      x => x.manifests.pop(),
    ]) {
      const changed = structuredClone(history);
      mutate(changed);
      assert.throws(() => select(changed), { code: "STANDARD_VALIDATION_RECOVERY_BOUNDARY_AMBIGUOUS" });
    }
  });
  await check("first check of a seven-check plan retains exact request and complete launcher hashes", () => {
    const value = launch(), before = structuredClone(value);
    assert.deepEqual(reconstruct(value), value.invocation); assert.deepEqual(value, before);
    assert.deepEqual(reconstruct(launch({ count: 1, duration: 120000 })), launch({ count: 1, duration: 120000 }).invocation);
  });
  await check("launch reconstruction refuses later checks, changed launchers and unbounded plans", () => {
    assert.throws(() => reconstruct(launch({ index: 1 })), { code: "STANDARD_VALIDATION_RECOVERY_REQUEST_UNPROVEN" });
    const changed = launch(); changed.operation.intent.launch_sha256 = "f".repeat(64);
    assert.throws(() => reconstruct(changed), { code: "STANDARD_VALIDATION_RECOVERY_LAUNCH_CHANGED" });
    const request = launch({ duration: 5 }); request.operation.request_sha256 = "f".repeat(64);
    assert.throws(() => reconstruct(request), { code: "STANDARD_VALIDATION_RECOVERY_REQUEST_UNPROVEN" });
    for (const options of [{ count: 0 }, { count: 65 }, { duration: 600001 }])
      assert.throws(() => reconstruct(launch(options)), { code: "STANDARD_VALIDATION_RECOVERY_UNSUPPORTED_PLAN" });
  });
}
