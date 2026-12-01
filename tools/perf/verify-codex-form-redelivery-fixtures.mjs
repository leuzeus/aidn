import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { generateKeyPairSync, verify } from "node:crypto";
import { createCodexDecisionChannel } from "../../src/adapters/workflow-console/codex-decision-channel.mjs";
import { codexChoiceLabel } from "../../src/adapters/workflow-console/codex-decision-presentation.mjs";
import { operatorOffer, assertOperatorClaim } from "../../src/adapters/workflow-console/standard-operator-offer.mjs";
import { assertModeQuestion } from "../../src/core/workflow/process-decision-inbox.mjs";
import { hasCodexFormEvidence } from "../../src/adapters/workflow-console/codex-form-evidence.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";

export async function verifyCodexFormRedelivery() {
  const now = Date.now, keys = generateKeyPairSync("ed25519");
  const threadId = "10000000-0000-4000-8000-000000000001", requestId = "20000000-0000-4000-8000-000000000002";
  const issuer = { authority_id: "fixture_issuer", thread_id: threadId, client: "codex-desktop-windows", privateKey: keys.privateKey };
  const q = assertModeQuestion({ contract_version: "standard-mode-question.v1", operation_id: "op_" + "a".repeat(40),
    instance_id: "fixture_form", scope_id: "fixture", occurrence_id: "mode:1", intent_sha256: "b".repeat(64), session_id: "S001",
    choices: ["THINKING", "EXPLORING", "COMMITTING", "refused", "deferred", "cancelled"] });
  const principal = { authority_id: issuer.authority_id, public_key: keys.publicKey.export({ type: "spki", format: "pem" }),
    codex_form: { thread_id: threadId, client: issuer.client }, decisions: [{ question_contract: q.contract_version, choices: q.choices }] };
  const prefix = "ui-" + shadowHash(q);
  let offer = operatorOffer(q, prefix + "-1"), retained = null, forms = 0, observed = 0, supported = true;
  const deliveries = [];
  const session = { session: () => ({ instance: q.instance_id, principals: [principal] }),
    question: async () => ({ status: "question", offer }), retainedFormAnswer: async () => retained,
    submit: async (answer, origin) => {
      const { signature, ...body } = answer;
      assert(verify(null, Buffer.from(shadowHash(body)), keys.publicKey, Buffer.from(signature, "base64")));
      assertOperatorClaim(answer.payload, q, offer.source_ref);
      assert(hasCodexFormEvidence(threadId, q, answer.payload));
      deliveries.push({ answer, origin }); throw Error("FIXTURE_DELIVERY_INTERRUPTED");
    } };
  const channel = createCodexDecisionChannel({ session, formIssuer: issuer, formSupported: () => supported,
    observeReply: async () => { observed++; }, elicit: async () => {
      forms++; return { action: "accept", request_id: requestId, content: { choice: codexChoiceLabel("COMMITTING") } };
    } });
  try {
    await assert.rejects(channel.decide({ threadId }), /FIXTURE_DELIVERY_INTERRUPTED/);
    const original = structuredClone(deliveries[0].answer), originalHash = shadowHash(original);
    Date.now = () => original.expires_at_ms + 1;
    supported = false; offer = operatorOffer(q, prefix + "-2");
    retained = { envelope: original, question_sha256: shadowHash(q) };
    await assert.rejects(channel.decide({ threadId: requestId }), /CODEX_DECISION_CHAT_CHANGED/);
    retained.question_sha256 = "f".repeat(64);
    await assert.rejects(channel.decide({ threadId }), /OPERATOR_QUESTION_CHANGED/);
    retained.question_sha256 = shadowHash(q);
    principal.decisions[0].choices = ["THINKING"];
    await assert.rejects(channel.decide({ threadId }), /STANDARD_AUTHORIZATION_DECISION_REFUSED/);
    principal.decisions[0].choices = q.choices;
    retained.envelope = structuredClone(original); retained.envelope.payload.choice = "THINKING";
    await assert.rejects(channel.decide({ threadId }), /STANDARD_AUTHORIZATION_CODEX_EVIDENCE_REQUIRED/);
    retained.envelope = original;
    await assert.rejects(channel.decide({ threadId }), /FIXTURE_DELIVERY_INTERRUPTED/);
    assert.equal(forms, 1); assert.equal(observed, 1); assert.equal(deliveries.length, 2);
    const renewal = deliveries[1];
    assert.deepEqual(renewal.origin, original);
    assert.equal(shadowHash(original), originalHash);
    assert.equal(renewal.answer.payload.choice, "COMMITTING");
    assert.equal(renewal.answer.payload.evidence_refs[0].ref, original.payload.evidence_refs[0].ref);
    assert.notEqual(renewal.answer.source_ref, original.source_ref);
    assert(renewal.answer.issued_at_ms >= original.expires_at_ms);
    console.log(JSON.stringify({ status: "PASS", gate: "codex-form-redelivery", scope: "issuer unit; mocked session",
      forms, observed_ui_events: observed, signed_deliveries: deliveries.length, canonical_receipt: "NOT_RUN", Native: "NOT_RUN" }));
  } finally { Date.now = now; }
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await verifyCodexFormRedelivery();
