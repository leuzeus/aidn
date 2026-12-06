import assert from "node:assert/strict";
import { createCodexDecisionChannel, codexDecisionForm } from "../../src/adapters/workflow-console/codex-decision-channel.mjs";
import { presentCodexDecision, codexChoiceLabel } from "../../src/adapters/workflow-console/codex-decision-presentation.mjs";
import { operatorOffer, assertOperatorClaim } from "../../src/adapters/workflow-console/standard-operator-offer.mjs";
import { shadowHash } from "../../src/core/workflow/shadow-json.mjs";
import { mergeConsentQuestion } from "../../src/core/workflow/standard-pr-merge-consent.mjs";

const common = { operation_id: "op_" + "a".repeat(40), instance_id: "fixture", scope_id: "b".repeat(64),
  occurrence_id: "root/1", intent_sha256: "c".repeat(64), session_id: "S001" };
const evidence = [{ ref: "fixture:completed-cycle", sha256: "d".repeat(64) }];
const baseline = { ...common, contract_version: "standard-baseline-promotion-question.v1",
  review: { session_id: "S001", cycle_id: "C001", cycle_path: "cycles/C001-feature-fixture",
    closure_operation_id: "op_" + "e".repeat(40), closure_output_sha256: "f".repeat(64), context_sha256: "1".repeat(64),
    product_sha256: "2".repeat(64), baseline_sha256: "3".repeat(64), history_sha256: "4".repeat(64),
    current_version: "v0.2", evidence_refs: evidence }, choices: ["promote", "not_requested", "refused", "deferred", "cancelled"] };
const before = shadowHash(baseline), offer = operatorOffer(baseline, "fixture:baseline"), form = codexDecisionForm(offer);
assert.deepEqual(form.request.requestedSchema.required, ["choice"]);
assert.deepEqual(Object.keys(form.request.requestedSchema.properties), ["choice"]);
assert(form.request.message.includes("Référence actuelle : v0.2"));
assert(form.request.message.includes("Proposition : v0.3"));
assert(form.request.message.includes("conservera la référence actuelle"));
assert(form.request.message.includes("cycle C001"));
assert(!/[a-f0-9]{64}/i.test(form.request.message));
assert(!/contract_version|operation_id|_sha256|"review"|[{}]/.test(form.request.message));
assert.deepEqual(form.request.requestedSchema.properties.choice.enum,
  ["Promouvoir la proposition", "Continuer sans promotion", "Refuser", "Reporter la décision", "Annuler la demande"]);
let cases = 1;
function claim(answer, currentOffer = offer) {
  return { ...answer.fields, contract_version: currentOffer.claim_version, source_kind: "human", authority_id: "fixture",
    source_event_id: currentOffer.source_ref, subject_sha256: currentOffer.subject_sha256,
    question_sha256: currentOffer.question_sha256, choice: answer.choice, evidence_refs: evidence };
}
for (const choice of baseline.choices) {
  const decoded = form.read({ choice: codexChoiceLabel(choice) });
  assert.equal(decoded.choice, choice); assertOperatorClaim(claim(decoded), baseline, offer.source_ref);
  assert.deepEqual(decoded.fields.promotion, choice === "promote"
    ? { version: "v0.3", summary: "Résultat validé et clôturé du cycle C001." } : null);
  cases++;
}
for (const content of [{}, { choice: "promote" }, { choice: ["Promouvoir la proposition"] },
  { choice: "Promouvoir la proposition", promotion_version: "v9.9" }, { choice: "Autre choix" }]) {
  assert.throws(() => form.read(content), /CODEX_DECISION_FIELDS_INVALID/); cases++;
}
assert.equal(shadowHash(baseline), before);
const restricted = codexDecisionForm(offer, ["not_requested"]);
assert.deepEqual(restricted.request.requestedSchema.properties.choice.enum, ["Continuer sans promotion"]);
assert.throws(() => restricted.read({ choice: "Promouvoir la proposition" }), /CODEX_DECISION_FIELDS_INVALID/); cases++;
const patchVersion = structuredClone(baseline); patchVersion.review.current_version = "v2.9.7";
assert.equal(presentCodexDecision(operatorOffer(patchVersion, "fixture:patch")).proposal.version, "v2.9.8"); cases++;
const prerelease = structuredClone(baseline); prerelease.review.current_version = "v1.0-preview";
const explicit = codexDecisionForm(operatorOffer(prerelease, "fixture:explicit"));
assert(Object.hasOwn(explicit.request.requestedSchema.properties, "promotion_version"));
assert(Object.hasOwn(explicit.request.requestedSchema.properties, "rationale")); cases++;

const closure = { ...common, contract_version: "standard-cycle-closure-question.v1", review: {
  session_id: "S001", cycle_id: "C001", audit_operation_id: "op_" + "e".repeat(40), audit_output_sha256: "f".repeat(64),
  report_sha256: "1".repeat(64), context_sha256: "2".repeat(64), product_sha256: "3".repeat(64), scope_sha256: "4".repeat(64),
  work_complete: true, pending: { requirements: [], usages: [], documents: [], tests: [], blocking_findings: [], risk_findings_requiring_human_decision: [] }, findings: []
}, choices: ["retain", "no_go", "drop", "refused", "deferred", "cancelled"] };
const closeOffer = operatorOffer(closure, "fixture:closure"), closeForm = codexDecisionForm(closeOffer);
assert.deepEqual(Object.keys(closeForm.request.requestedSchema.properties), ["choice"]);
const kept = closeForm.read({ choice: "Retenir le résultat et clore le cycle" });
assertOperatorClaim(claim(kept, closeOffer), closure, closeOffer.source_ref); cases++;
const risk = structuredClone(closure);
risk.review.pending.risk_findings_requiring_human_decision.push("FINDING-001");
risk.review.findings.push({ id: "FINDING-001", category: "other", severity: "risk", rationale: "This risk must stay visible.", evidence_refs: evidence });
const riskOffer = operatorOffer(risk, "fixture:risk"), riskForm = codexDecisionForm(riskOffer);
assert(riskForm.request.message.includes("This risk must stay visible."));
assert(riskForm.request.requestedSchema.required.includes("rationale"));
assert(Object.hasOwn(riskForm.request.requestedSchema.properties, "risk_acceptances_0_rationale"));
const missingRisk = riskForm.read({ choice: "Retenir le résultat et clore le cycle", rationale: "Reviewed." });
assert.throws(() => assertOperatorClaim(claim(missingRisk, riskOffer), risk, riskOffer.source_ref), /PROCESS_CLOSURE_SOURCE_INVALID/); cases++;
const merge = { ...common, contract_version: "standard-pr-merge-consent-question.v1", choices: ["merge", "refused"],
  subject: { repository_id: "private-node-id", pull_request_number: 7, head_oid: "a".repeat(40), base_ref: "main", scope_sha256: "b".repeat(64) } };
const mergeView = presentCodexDecision({ question: merge, prompt: "Fusionner cette PR ?", repository: "example/project" });
assert(mergeView.message.includes("example/project")); assert(mergeView.message.includes("main"));
assert(mergeView.message.includes("https://github.com/example/project/commit/"));
assert(!mergeView.message.includes("private-node-id")); assert(!mergeView.message.includes("scope_sha256")); cases++;

const integrationScope = { source_branch: 'C001-feature-fixture', target_branch: 'S001-fixture' };
const integration = { ...common, contract_version: 'standard-session-branch-integration-question.v1',
  choices: ['integrate-to-session', 'refused', 'deferred', 'cancelled'], review: {
    session_id: 'S001', session_path: 'sessions/S001.md', cycle_id: 'C001', cycle_path: 'cycles/C001-feature-fixture/status.md', ...integrationScope,
    delivery_operation_id: 'op_' + 'a'.repeat(40), delivery_output_sha256: 'a'.repeat(64), closure_operation_id: 'op_' + 'b'.repeat(40),
    closure_output_sha256: 'b'.repeat(64), material_sha256: 'c'.repeat(64), delivery_head: 'd'.repeat(40),
    documents: ['sessions/S001.md', 'cycles/C001-feature-fixture/status.md', 'CURRENT-STATE.md', 'snapshots/context-snapshot.md']
      .map(name => ({ ref: 'audit:' + name, sha256: 'e'.repeat(64), metadata_sha256: 'f'.repeat(64) })),
    git: { ...integrationScope, source_ref: 'refs/heads/' + integrationScope.source_branch, target_ref: 'refs/heads/' + integrationScope.target_branch,
      source_head: 'd'.repeat(40), target_head: 'c'.repeat(40), current_ref: 'refs/heads/' + integrationScope.source_branch, head: 'd'.repeat(40),
      index_sha256: 'a'.repeat(64), filter_context_sha256: 'b'.repeat(64), worktree_bindings_sha256: 'c'.repeat(64), clean: true, lock_present: false,
      source_lock_present: false, source_symbolic: false, target_symbolic: false, fast_forward: true, target_checked_out_elsewhere: false,
      head_reflog: { byte_length: 0, sha256: 'd'.repeat(64) }, target_reflog: { byte_length: 0, sha256: 'e'.repeat(64) } } } };
const integrationBefore = shadowHash(integration), integrationOffer = operatorOffer(integration, 'fixture:integration'), integrationForm = codexDecisionForm(integrationOffer);
assert.deepEqual(integrationForm.request.requestedSchema.required, ['choice']);
assert.equal(integrationForm.request.requestedSchema.properties.rationale.title, 'Commentaire (facultatif)');
assert(!Object.hasOwn(integrationForm.request.requestedSchema.properties.rationale, 'minLength'));
assert.equal(integrationForm.request.requestedSchema.properties.rationale.maxLength, 2048);cases++;
for (const choice of integration.choices) {
  for (const rationale of [undefined, '', '  ', 'Commentaire fourni.']) {
    const decoded = integrationForm.read({ choice: codexChoiceLabel(choice), ...(rationale !== undefined && { rationale }) });
    assert.equal(decoded.choice, choice);assertOperatorClaim(claim(decoded, integrationOffer), integration, integrationOffer.source_ref);
    assert.equal(decoded.fields.rationale, rationale?.trim() || 'Choix exprimé dans le formulaire Codex sur l’intégration présentée : ' + codexChoiceLabel(choice) + '.');cases++;
  }
}
assert.throws(() => integrationForm.read({ rationale: 'Aucun choix explicite.' }), /CODEX_DECISION_FIELDS_INVALID/);cases++;
assert.throws(() => integrationForm.read({ choice: codexChoiceLabel('integrate-to-session'), rationale: 42 }), /CODEX_DECISION_FIELDS_INVALID/);cases++;
assert.equal(shadowHash(integration), integrationBefore);

// The source contract retains a nonempty rationale; the interface does not
// require a personal justification for the explicit commit-bound choice.
const qualification = { triage_operation_id: 'op_' + 'e'.repeat(40), update_operation_id: 'op_' + 'f'.repeat(40),
  source_sha256: 'a'.repeat(64), repository_id: 'R_fixture', pull_request_id: 'PR_fixture', pull_request_number: 7,
  head_oid: 'a'.repeat(40), base_oid: 'b'.repeat(40), head_ref: 'S001-fixture', base_ref: 'main', actor_id: 'actor_fixture',
  resolution_operation_id: 'op_' + '1'.repeat(40), resolution_receipt_sha256: 'c'.repeat(64), resolution_expires_at_ms: null,
  policy_sha256: 'd'.repeat(64), checks: [{ name: 'product-tests', kind: 'check_run', producer_id: 'fixture_app', result_id: 'fixture_check', result_sha256: 'e'.repeat(64) }] };
for (const version of [1, 2]) {
  const q = mergeConsentQuestion({ operation_id: common.operation_id,
    intent: { instance_id: common.instance_id, scope_id: common.scope_id, occurrence_id: common.occurrence_id },
    preview: { binding: { output_contract: 'standard-pr-merge-consent-output.v' + version },
      input: { checks_operation_id: 'op_' + '2'.repeat(40), triage_operation_id: qualification.triage_operation_id },
      prepared: { subject: qualification, prepared_at_ms: 1000, expires_at_ms: 100000 } } });
  const original = shadowHash(q), mergeOffer = operatorOffer(q, 'fixture:merge-v' + version), mergeForm = codexDecisionForm(mergeOffer);
  assert.deepEqual(mergeForm.request.requestedSchema.required, ['choice']);
  assert.equal(mergeForm.request.requestedSchema.properties.rationale.title, 'Commentaire (facultatif)');
  assert(!Object.hasOwn(mergeForm.request.requestedSchema.properties.rationale, 'minLength'));
  assert.equal(mergeForm.request.requestedSchema.properties.rationale.maxLength, 2048);
  assert(!mergeForm.request.message.includes(qualification.pull_request_id)); cases++;
  for (const choice of q.choices) for (const rationale of [undefined, '', '  ', 'Commentaire fourni.']) {
    const answer = mergeForm.read({ choice: codexChoiceLabel(choice), ...(rationale !== undefined && { rationale }) });
    assert.equal(answer.choice, choice); assertOperatorClaim(claim(answer, mergeOffer), q, mergeOffer.source_ref);
    assert.equal(answer.fields.rationale, rationale?.trim() || 'Choix exprimé dans le formulaire Codex sur la fusion présentée : ' + codexChoiceLabel(choice) + '.'); cases++;
  }
  assert.throws(() => mergeForm.read({ rationale: 'Pas de choix.' }), /CODEX_DECISION_FIELDS_INVALID/); cases++;
  assert.throws(() => mergeForm.read({ choice: codexChoiceLabel('approve_merge'), rationale: 42 }), /CODEX_DECISION_FIELDS_INVALID/); cases++;
  const answer = mergeForm.read({ choice: codexChoiceLabel('approve_merge') }), changed = structuredClone(q);
  changed.subject.head_oid = 'f'.repeat(40);
  assert.throws(() => assertOperatorClaim(claim(answer, mergeOffer), changed, mergeOffer.source_ref), /OPERATOR_DECISION_CHANGED/); cases++;
  assert.equal(shadowHash(q), original);
}

const postMerge = { ...common, contract_version: 'standard-pr-post-merge-decision-question.v1',
  choices: ['reconcile_manually', 'fast_forward', 'refused', 'deferred', 'cancelled'], issued_at_ms: 1000, expires_at_ms: 301000,
  subject: { project_scope_sha256: '2'.repeat(64), session_id: 'S001', opening_operation_id: 'op_' + '2'.repeat(40),
    measurement_operation_id: 'op_' + '3'.repeat(40), measurement_receipt_sha256: '3'.repeat(64), merge_operation_id: 'op_' + '4'.repeat(40),
    merge_receipt_sha256: '4'.repeat(64), repository_id: 'R_fixture', pull_request_id: 'PR_fixture', pull_request_number: 7,
    head_oid: 'a'.repeat(40), head_ref: 'S001-fixture', alignment: { source_ref: 'refs/heads/main', local_head: 'b'.repeat(40),
      remote_head: 'c'.repeat(40), fetched_head: 'c'.repeat(40), merge_oid: 'c'.repeat(40), proof_ref: 'refs/aidn/post-merge/' + '1'.repeat(32),
      ahead: 0, behind: 2, fetch_operation_id: 'op_' + '5'.repeat(40), fetch_receipt_sha256: '5'.repeat(64) } } };
const postMergeBefore = shadowHash(postMerge), postMergeOffer = operatorOffer(postMerge, 'fixture:post-merge');
const postMergeForm = codexDecisionForm(postMergeOffer);
assert.deepEqual(postMergeForm.request.requestedSchema.required, ['choice']);
assert.equal(postMergeForm.request.requestedSchema.properties.rationale.title, 'Commentaire (facultatif)');
assert(!Object.hasOwn(postMergeForm.request.requestedSchema.properties.rationale, 'minLength'));
assert.equal(postMergeForm.request.requestedSchema.properties.choice.enum[0], codexChoiceLabel('fast_forward'));
assert(postMergeForm.request.message.includes('Recommandation : mettre à jour'));
assert(postMergeForm.request.message.includes('0 commit(s) d’avance, 2 de retard'));
assert(postMergeForm.request.message.includes('Branche locale : main'));
assert(postMergeForm.request.message.includes('mise à jour locale séparée'));
assert(!/contract_version|operation_id|_sha256|[{}]/.test(postMergeForm.request.message)); cases++;
for (const choice of postMerge.choices) for (const rationale of [undefined, '', '  ', 'Commentaire fourni.']) {
  const answer = postMergeForm.read({ choice: codexChoiceLabel(choice), ...(rationale !== undefined && { rationale }) });
  assert.equal(answer.choice, choice); assertOperatorClaim(claim(answer, postMergeOffer), postMerge, postMergeOffer.source_ref);
  assert.equal(answer.fields.rationale, rationale?.trim() || 'Choix exprimé dans le formulaire Codex sur la synchronisation présentée : ' + codexChoiceLabel(choice) + '.'); cases++;
}
const restrictedPostMerge = codexDecisionForm(postMergeOffer, ['reconcile_manually']);
assert.deepEqual(restrictedPostMerge.request.requestedSchema.properties.choice.enum, [codexChoiceLabel('reconcile_manually')]);
assert(!restrictedPostMerge.request.message.includes('Recommandation'));
assert(!restrictedPostMerge.request.message.includes('Mettre à jour applique')); cases++;
const divergent = structuredClone(postMerge); divergent.subject.alignment.ahead = 1; divergent.choices = divergent.choices.filter(id => id !== 'fast_forward');
assert(!codexDecisionForm(operatorOffer(divergent, 'fixture:diverged')).request.message.includes('Recommandation')); cases++;
assert.throws(() => postMergeForm.read({ rationale: 'Aucun choix.' }), /CODEX_DECISION_FIELDS_INVALID/); cases++;
assert.throws(() => postMergeForm.read({ choice: codexChoiceLabel('fast_forward'), rationale: 42 }), /CODEX_DECISION_FIELDS_INVALID/); cases++;
const postAnswer = postMergeForm.read({ choice: codexChoiceLabel('fast_forward') }), changedPostMerge = structuredClone(postMerge);
changedPostMerge.subject.alignment.remote_head = 'd'.repeat(40);
assert.throws(() => assertOperatorClaim(claim(postAnswer, postMergeOffer), changedPostMerge, postMergeOffer.source_ref), /OPERATOR_DECISION_CHANGED/); cases++;
assert.equal(shadowHash(postMerge), postMergeBefore);

let registry = [], submissions = 0, observed = [];
const channel = createCodexDecisionChannel({ session: { question: async () => ({ status: "question", offer }),
  session: () => ({ principals: registry }), submit: () => { submissions++; throw Error("UNEXPECTED_SUBMIT"); } },
  formSupported: () => true, elicit: async () => ({ action: "accept", content: { choice: [] }, request_id: "10000000-0000-4000-9000-000000000001" }),
  observeReply: value => { observed.push(structuredClone(value)); value.reply.content.choice = "Promouvoir la proposition"; value.question.review.current_version = "v9.9"; } });
registry = [{ authority_id: "fixture", public_key: channel.describe({}).public_key }];
await assert.rejects(() => channel.decide({}), /CODEX_DECISION_FIELDS_INVALID/);
assert.equal(observed.length, 1); assert.equal(submissions, 0);
assert.deepEqual(observed[0].reply.content.choice, []); assert.equal(shadowHash(observed[0].question), before); cases++;
assert.equal(shadowHash(baseline), before);
console.log(JSON.stringify({ status: "PASS", cases, readable_forms: true, canonical_choices_preserved: true,
  malformed_reply_observed_before_decode: true, live_desktop: "SKIP" }));
