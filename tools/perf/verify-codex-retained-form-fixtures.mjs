import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { generateKeyPairSync, sign } from "node:crypto";
import { createStandardConsoleFixture } from "./verify-standard-console-entry-fixtures.mjs";
import { createStandardOperatorSession } from "../../src/adapters/workflow-console/standard-operator-session.mjs";
import { createCodexDecisionChannel } from "../../src/adapters/workflow-console/codex-decision-channel.mjs";
import { codexChoiceLabel } from "../../src/adapters/workflow-console/codex-decision-presentation.mjs";
import { runStandardWorkflowEntry } from "../../src/application/runtime/standard-workflow-entry.mjs";
import { resolveRuntimeProjectContext } from "../../src/application/runtime/runtime-project-context-service.mjs";
import { installStandardAuthorization, prepareStandardAuthorizationInstallation } from "../../src/adapters/runtime/standard-project-authorization-store.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";
import { verifyCodexFormRedelivery } from "./verify-codex-form-redelivery-fixtures.mjs";
import "./verify-codex-decision-window-fixtures.mjs";
import "./verify-codex-form-input-fixtures.mjs";
import "./verify-standard-accepted-post-merge-fixtures.mjs";
import "./verify-standard-retained-merge-consent-fixtures.mjs";

await verifyCodexFormRedelivery();
const fixture = createStandardConsoleFixture(), originalNow = Date.now;
try {
  const environment = { ...process.env, AIDN_STANDARD_HOST_HOME: fixture.dirs.authority };
  const run = options => runStandardWorkflowEntry({ request: fixture.configuration, environment, ...options });
  const open = dependencies => createStandardOperatorSession({ targetRoot: fixture.target, configuration: fixture.config, environment }, dependencies);
  const issuer = generateKeyPairSync("ed25519"), administrator = generateKeyPairSync("ed25519");
  const threadId = "10000000-0000-4000-8000-000000000001", requestId = "20000000-0000-4000-8000-000000000002";
  const pem = key => key.export({ type: "spki", format: "pem" });
  const formIssuer = { thread_id: threadId, client: "codex-desktop-windows", authority_id: "fixture_form", privateKey: issuer.privateKey };
  const principal = { authority_id: formIssuer.authority_id, public_key: pem(issuer.publicKey),
    codex_form: { thread_id: threadId, client: formIssuer.client },
    decisions: [{ question_contract: "standard-mode-question.v1", choices: ["COMMITTING", "THINKING"] }] };
  const scope = resolveRuntimeProjectContext({ targetRoot: fixture.target, env: environment });
  fs.writeFileSync(path.join(fixture.dirs.authority, "project-authorization-admin.pem"), pem(administrator.publicKey));
  let revision = 0, previous = null;
  function install(principals) {
    const body = { contract_version: "standard-project-authorization.v1", project_id: scope.project_id,
      runtime_scope_id: scope.runtime_scope_id, revision: ++revision, previous_sha256: previous, principals };
    const file = path.join(fixture.base, "authorization.json");
    fs.writeFileSync(file, JSON.stringify({ ...body, signature: sign(null, Buffer.from(shadowHash(body)), administrator.privateKey).toString("base64") }));
    const setup = { targetRoot: fixture.target, file, environment }, plan = prepareStandardAuthorizationInstallation(setup);
    installStandardAuthorization({ ...setup, plan }); previous = plan.contract_sha256;
  }
  install([principal]);
  let q;
  for (let step = 0; step < 20; step++) {
    const planned = await run({});
    if (planned.preview.payload.question) { q = planned.preview.payload.question; break; }
    assert((await run({ preparedAction: planned.preview, execute: true, expectPlan: planned.action_sha256 })).written);
  }
  assert.equal(q?.contract_version, "standard-mode-question.v1");
  const stopped = open({ enter: options => {
    if (options.execute) throw Error("FIXTURE_DELIVERY_INTERRUPTED");
    return runStandardWorkflowEntry(options);
  } });
  let prompts = 0;
  const deliveries = [];
  const channel = createCodexDecisionChannel({ session: { ...stopped,
    submit(answer, origin) { deliveries.push({ answer, origin }); return stopped.submit(answer, origin); } },
    formIssuer, formSupported: () => true, elicit: async () => {
      prompts++; return { action: "accept", request_id: requestId, content: { choice: codexChoiceLabel("COMMITTING") } };
    } });
  await assert.rejects(channel.decide({ threadId }), /FIXTURE_DELIVERY_INTERRUPTED/);
  assert.equal(prompts, 1); assert.equal(deliveries.length, 1);
  const original = structuredClone(deliveries[0].answer);
  const originalFile = path.join(fixture.dirs.authority, "inbox", original.source_ref + ".pending", "answer.json");
  const originalBytes = fs.readFileSync(originalFile);
  Date.now = () => original.expires_at_ms + 1;
  assert.equal((await open().question()).status, "question");
  await assert.rejects(channel.decide({ threadId: requestId }), /CODEX_DECISION_CHAT_CHANGED/);
  install([{ ...principal, decisions: [{ question_contract: q.contract_version, choices: ["THINKING"] }] }]);
  await assert.rejects(channel.decide({ threadId }), /STANDARD_AUTHORIZATION_DECISION_REFUSED/);
  install([principal]);
  const altered = structuredClone(original); altered.payload.choice = "THINKING";
  fs.writeFileSync(originalFile, JSON.stringify(altered));
  await assert.rejects(channel.decide({ threadId }), /STANDARD_HOST_SOURCE_NOT_AUTHENTICATED/);
  fs.writeFileSync(originalFile, originalBytes);
  const expired = open({ enter: async options => {
    const state = await runStandardWorkflowEntry(options);
    if (state.preview.payload.question) state.preview.payload.question = { ...state.preview.payload.question, expires_at_ms: Date.now() - 1 };
    return state;
  } });
  const expiredChannel = createCodexDecisionChannel({ session: expired, formIssuer, formSupported: () => true,
    elicit: async () => { assert.fail("an expired business question must not be renewed"); } });
  assert.equal((await expiredChannel.decide({ threadId })).status, "expired");
  await assert.rejects(channel.decide({ threadId }), /FIXTURE_DELIVERY_INTERRUPTED/);
  assert.equal(prompts, 1); assert.equal(deliveries.length, 2);
  const renewal = deliveries[1];
  assert.notEqual(renewal.answer.source_ref, original.source_ref);
  assert.deepEqual(renewal.origin, original);
  assert(renewal.answer.issued_at_ms > original.expires_at_ms);
  assert.equal(renewal.answer.payload.evidence_refs[0].ref, original.payload.evidence_refs[0].ref);
  assert.deepEqual(fs.readFileSync(originalFile), originalBytes);
  const originFile = path.join(fixture.dirs.authority, "inbox", renewal.answer.source_ref + ".pending", "origin.json");
  assert.deepEqual(JSON.parse(fs.readFileSync(originFile)), original);
  await assert.rejects(channel.decide({ threadId }), /FIXTURE_DELIVERY_INTERRUPTED/);
  assert.equal(deliveries.length, 2); assert.equal(prompts, 1);
  const cold = open(), received = await cold.resume();
  assert.equal(received.choice, "COMMITTING"); assert.equal(received.outcome, "completed");
  assert.equal((await open().resume()).status, "workflow");
  assert.deepEqual(open().session().last_receipt, received);
  const record = JSON.parse(fs.readFileSync(path.join(fixture.target, "docs/audit/workflows/operation-records", q.operation_id + ".json")));
  assert.equal(record.results.length, 1);
  assert.equal(record.results[0].output.observations.source_ref, renewal.answer.source_ref);
  assert.deepEqual(record.results[0].output.evidence_refs.filter(e => e.ref.startsWith("codex:form/")), renewal.answer.payload.evidence_refs);
  console.log(JSON.stringify({ status: "PASS", gate: "codex-retained-form", human_forms: prompts, software_deliveries: deliveries.length,
    receipts: record.results.length, original_unchanged: true, cold_resume: true, current_revocation_checked: true,
    explicit_question_expiry_preserved: true, Native: "NOT_RUN" }));
} finally {
  Date.now = originalNow;
  const temporaryRoot = fs.realpathSync(os.tmpdir());
  for (const directory of [fixture.base, ...fixture.owned]) {
    const relative = path.relative(temporaryRoot, path.resolve(directory));
    assert(relative && !path.isAbsolute(relative) && relative !== ".." && !relative.startsWith(".." + path.sep));
    fs.rmSync(directory, { recursive: true, force: true });
  }
}
