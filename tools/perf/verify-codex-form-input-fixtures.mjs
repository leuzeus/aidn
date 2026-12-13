import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { generateKeyPairSync, sign } from "node:crypto";
import { createCodexFormInputStore, assertCodexFormInputBinding, sameFormDecisionSubject } from "../../src/adapters/workflow-console/codex-form-input-store.mjs";
import { createCodexDecisionChannel, codexDecisionForm } from "../../src/adapters/workflow-console/codex-decision-channel.mjs";
import { codexChoiceLabel } from "../../src/adapters/workflow-console/codex-decision-presentation.mjs";
import { operatorOffer } from "../../src/adapters/workflow-console/standard-operator-offer.mjs";
import { codexFormEvidence } from "../../src/adapters/workflow-console/codex-form-evidence.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";
import { validateJsonSchemaDefinition } from "../../src/core/contracts/json-schema-validator.mjs";
import inputSchema from "../../src/core/contracts/workflow-definition/standard-codex-form-input.v1.schema.json" with { type: "json" };
import bindingSchema from "../../src/core/contracts/workflow-definition/standard-codex-form-input-binding.v1.schema.json" with { type: "json" };

const home = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "aidn-form-input-"));
const originalNow = Date.now;
const keys = generateKeyPairSync("ed25519"), foreign = generateKeyPairSync("ed25519");
const threadId = "10000000-0000-4000-8000-000000000001", requestId = "20000000-0000-4000-8000-000000000002";
const issuer = { authority_id: "fixture_form", thread_id: threadId, client: "codex-desktop-windows", privateKey: keys.privateKey };
const principal = { authority_id: issuer.authority_id, public_key: keys.publicKey.export({ type: "spki", format: "pem" }),
  codex_form: { thread_id: threadId, client: issuer.client }, decisions: [{ question_contract: "standard-pr-post-merge-decision-question.v1", choices: ["fast_forward"] }] };
const id = value => "op_" + value.repeat(40);
const question = { contract_version: "standard-pr-post-merge-decision-question.v1", operation_id: id("1"),
  instance_id: "fixture", scope_id: "fixture_scope", occurrence_id: "root/1", intent_sha256: "1".repeat(64),
  choices: ["reconcile_manually", "fast_forward", "refused", "deferred", "cancelled"],
  issued_at_ms: originalNow() - 7200000, expires_at_ms: originalNow() - 6900000,
  subject: { project_scope_sha256: "2".repeat(64), session_id: "S001", opening_operation_id: id("2"),
    measurement_operation_id: id("3"), measurement_receipt_sha256: "3".repeat(64), merge_operation_id: id("4"),
    merge_receipt_sha256: "4".repeat(64), repository_id: "R_fixture", pull_request_id: "PR_fixture", pull_request_number: 1,
    head_oid: "a".repeat(40), head_ref: "S001-fixture", alignment: { source_ref: "refs/heads/main", local_head: "b".repeat(40),
      remote_head: "a".repeat(40), fetched_head: "a".repeat(40), merge_oid: "a".repeat(40), proof_ref: "refs/aidn/post-merge/fixture",
      ahead: 0, behind: 1, fetch_operation_id: id("5"), fetch_receipt_sha256: "5".repeat(64) } } };
const current = { ...structuredClone(question), operation_id: id("6"), intent_sha256: "6".repeat(64),
  issued_at_ms: originalNow(), expires_at_ms: originalNow() + 300000 };
const offerFor = q => ({ ...operatorOffer(q, "ui-" + shadowHash(q) + "-1"), repository: "fixture/project" });
const form = codexDecisionForm(offerFor(question), ["fast_forward"]);
const reply = { action: "accept", request_id: requestId, content: { choice: codexChoiceLabel("fast_forward"), rationale: "Keep the recorded choice" } };
try {
  for (const schema of [inputSchema, bindingSchema])
    assert.deepEqual(validateJsonSchemaDefinition(schema, "#", { contractKind: "workflow-definition" }), []);
  const store = createCodexFormInputStore({ home, issuer });
  const captured = store.capture({ question, request: form.request, reply });
  const inputFile = path.join(home, "codex-form-responses", shadowHash(question) + "-" + requestId + ".json");
  const originalBytes = fs.readFileSync(inputFile);
  assert(sameFormDecisionSubject(question, current));
  assert.equal(store.find([current, question]).record.reply.request_id, requestId);
  store.capture({ question, request: form.request, reply });
  assert.deepEqual(fs.readFileSync(inputFile), originalBytes);
  for (const field of ["instance_id", "scope_id", "occurrence_id"]) {
    const changed = structuredClone(current); changed[field] += "_different";
    assert.equal(sameFormDecisionSubject(question, changed), false, field);
  }
  for (const field of ["source_ref", "local_head", "remote_head", "fetched_head", "merge_oid", "proof_ref", "ahead", "behind"]) {
    const changed = structuredClone(current), old = changed.subject.alignment[field];
    changed.subject.alignment[field] = typeof old === "number" ? old + 1 : old + "x";
    assert.equal(sameFormDecisionSubject(question, changed), false, field);
  }
  for (const field of ["project_scope_sha256", "session_id", "repository_id", "pull_request_id", "head_oid", "measurement_receipt_sha256"]) {
    const changed = structuredClone(current); changed.subject[field] += "x";
    assert.equal(sameFormDecisionSubject(question, changed), false, field);
  }
  const { choice, fields } = form.read(reply.content), offer = offerFor(current);
  const payload = { ...fields, contract_version: offer.claim_version, source_kind: "human", authority_id: issuer.authority_id,
    source_event_id: offer.source_ref, subject_sha256: offer.subject_sha256, question_sha256: offer.question_sha256, choice };
  payload.evidence_refs = [codexFormEvidence(threadId, requestId, current, payload)];
  const body = { contract_version: "standard-host-source.v1", kind: "human", authority_id: issuer.authority_id,
    source_ref: offer.source_ref, subject_sha256: offer.question_sha256, payload, issued_at_ms: Date.now(), expires_at_ms: current.expires_at_ms };
  const envelope = { ...body, signature: sign(null, Buffer.from(shadowHash(body)), keys.privateKey).toString("base64") };
  const binding = store.bind(envelope, current, captured);
  assertCodexFormInputBinding(binding, envelope, current, principal);
  const altered = structuredClone(binding); altered.input_record.reply.content.rationale += " changed";
  assert.throws(() => assertCodexFormInputBinding(altered, envelope, current, principal), /BINDING_CHANGED/);
  assert.throws(() => assertCodexFormInputBinding(binding, envelope, current,
    { ...principal, public_key: foreign.publicKey.export({ type: "spki", format: "pem" }) }), /BINDING_CHANGED/);
  assert.throws(() => store.capture({ question, request: form.request, reply: { ...reply, _meta: { approvals_reviewer: "auto_review" } } }), /NOT_AUTHENTICATED/);
  const tampered = JSON.parse(originalBytes); tampered.reply.content.choice = "other";
  fs.writeFileSync(inputFile, JSON.stringify(tampered));
  assert.throws(() => store.find([question]), /NOT_AUTHENTICATED/);
  fs.writeFileSync(inputFile, originalBytes);

  // A real persisted input survives a stopped issuer and a cold channel. This
  // isolated transport case does not claim a canonical workflow receipt.
  let forms = 0, deliveries = 0;
  const session = { session: () => ({ instance: current.instance_id, principals: [principal] }),
    createFormInputStore: value => createCodexFormInputStore({ home, issuer: value }),
    prepareFormOffer: async () => ({ status: "question", offer: offerFor(current), prior_questions: [question] }),
    question: async () => ({ status: "question", offer: offerFor(current) }),
    submit(answer, origin, proof) {
      assert.equal(origin, undefined); assert.equal(answer.payload.choice, "fast_forward");
      assertCodexFormInputBinding(proof, answer, current, principal);
      assert.equal(proof.input_record.reply.request_id, requestId);
      deliveries++; return { status: "received", choice: answer.payload.choice };
    } };
  const channel = createCodexDecisionChannel({ session, formIssuer: issuer, formSupported: () => false,
    elicit: async () => { forms++; assert.fail("retained input must not present another form"); } });
  assert.equal((await channel.decide({ threadId })).status, "received");
  assert.equal(forms, 0); assert.equal(deliveries, 1);
  const revoked = createCodexDecisionChannel({ session: { ...session,
    session: () => ({ instance: current.instance_id, principals: [{ ...principal, decisions: [] }] }) },
    formIssuer: issuer, formSupported: () => false, elicit: async () => assert.fail("No form on revoked permission") });
  await assert.rejects(revoked.decide({ threadId }), /STANDARD_AUTHORIZATION_DECISION_REFUSED/);
  await assert.rejects(channel.decide({ threadId: requestId }), /CODEX_DECISION_CHAT_CHANGED/);
  assert.equal(deliveries, 1);
  // A transient activation failure can happen after the answer, before
  // publication. A new channel must revalidate the exact promotion once.
  const promotion = { contract_version: "standard-baseline-promotion-question.v1", operation_id: id("a"),
    instance_id: "fixture", scope_id: "b".repeat(64), occurrence_id: "root/2", intent_sha256: "c".repeat(64), session_id: "S001",
    review: { session_id: "S001", cycle_id: "C001", cycle_path: "cycles/C001-feature-fixture", current_version: "v0.2",
      closure_operation_id: id("e"), closure_output_sha256: "f".repeat(64), context_sha256: "1".repeat(64),
      product_sha256: "2".repeat(64), baseline_sha256: "3".repeat(64), history_sha256: "4".repeat(64),
      evidence_refs: [{ ref: "fixture:completed-cycle", sha256: "d".repeat(64) }] },
    choices: ["promote", "not_requested", "refused", "deferred", "cancelled"] };
  const promotionPrincipal = { ...principal, decisions: [{ question_contract: promotion.contract_version, choices: promotion.choices }] };
  let attempts = 0, prompts = 0;
  const connect = (subject, live) => createCodexDecisionChannel({
    formIssuer: issuer, formSupported: () => live,
    elicit: async () => {
      assert.equal(++prompts, 1);
      return { action: "accept", request_id: "20000000-0000-4000-8000-000000000004", content: { choice: codexChoiceLabel("promote") } };
    },
    session: { session: () => ({ instance: subject.instance_id, principals: [promotionPrincipal] }),
      createFormInputStore: who => createCodexFormInputStore({ home, issuer: who }),
      prepareFormOffer: async () => ({ status: "question", offer: offerFor(subject), prior_questions: [promotion] }),
      submit: async (answer, origin, proof) => {
        if (++attempts === 1) throw Error("WORKFLOW_INSTANCE_ACTIVATION_REQUIRED");
        assert.equal(origin, undefined);
        assertCodexFormInputBinding(proof, answer, promotion, promotionPrincipal);
        assert.equal(answer.payload.choice, "promote");
        assert.deepEqual(answer.payload.promotion, codexDecisionForm(offerFor(promotion)).read(proof.input_record.reply.content).fields.promotion);
        return { status: "received" };
      } },
  });
  await assert.rejects(connect(promotion, true).decide({ threadId }), /WORKFLOW_INSTANCE_ACTIVATION_REQUIRED/);
  const changed = structuredClone(promotion); changed.review.baseline_sha256 = "9".repeat(64);
  await assert.rejects(connect(changed, false).decide({ threadId }), /CODEX_FORM_UNAVAILABLE/);
  assert.equal((await connect(promotion, false).decide({ threadId })).status, "received");
  assert.equal(attempts, 2); assert.equal(prompts, 1);
  console.log("PASS retained promotion after activation failure, exact question only, one prompt");
  const secondId = "20000000-0000-4000-8000-000000000003";
  store.capture({ question, request: form.request, reply: { ...reply, request_id: secondId } });
  assert.throws(() => store.find([question]), /CODEX_FORM_INPUT_AMBIGUOUS/);
  assert.deepEqual(fs.readFileSync(inputFile), originalBytes);
  console.log(JSON.stringify({ status: "PASS", scope: "signed input and cold issuer; mocked session",
    expired_challenge_input_preserved: true, changed_subject_refused: true, changed_signature_refused: true,
    renewed_source_bound_to_original_input: true, additional_forms: forms, deliveries, canonical_receipt: "NOT_RUN", Native: "NOT_RUN" }));
} finally {
  Date.now = originalNow;
  const relative = path.relative(fs.realpathSync(os.tmpdir()), home);
  assert(relative && !path.isAbsolute(relative) && !relative.startsWith(".."));
  fs.rmSync(home, { recursive: true, force: true });
}
