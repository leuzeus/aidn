import fs from "node:fs";
import path from "node:path";
import { agentRunPhysicalPath, readAgentRunFile } from "../../application/runtime/agent-run-configuration-service.mjs";
import { resolveStandardWorkflowConfiguration, runStandardWorkflowEntry } from "../../application/runtime/standard-workflow-entry.mjs";
import { createStandardHostAuthority, readStandardHostInstance } from "../runtime/standard-host-authority.mjs";
import { shadowHash, checkShadowJson } from "../../core/workflow/shadow-json.mjs";
import { writeFileAtomicSync } from "../../lib/fs/atomic-write-lib.mjs";
import { operatorOffer, assertOperatorClaim } from "./standard-operator-offer.mjs";
import { createOperationJournalSigner } from "../../core/workflow/process-operation-journal.mjs";
import { createAgenticProcessStore } from "../runtime/agentic-process-store.mjs";
import { createProcessOperationJournalStore } from "../runtime/process-operation-journal-store.mjs";
import { readAidnProjectConfig, resolveConfigStateMode } from "../../lib/config/aidn-config-lib.mjs";
import { decisionInboxId } from "../../core/workflow/process-decision-inbox.mjs";
import { bindOperatorChat, codexMessageEvidence, assertCodexMessageEvidence } from "./codex-message-recovery.mjs";
import { createOperatorReviewDocuments } from "./standard-operator-review-documents.mjs";
import { createStandardWorkflowArtifacts } from "../../application/runtime/standard-workflow-artifacts.mjs";
import { postMergeDecisionOperation, postMergeDecisionQuestion, postMergeRecoveryResult } from "../../core/workflow/standard-pr-post-merge-decision.mjs";
import { createCodexFormInputStore, assertCodexFormInputBinding, formInputBindingLimit, sameFormDecisionSubject } from "./codex-form-input-store.mjs";
import { codexDecisionForm } from "./codex-decision-channel.mjs";
import { codexChoiceLabel as codexChoiceLabelForInput } from "./codex-decision-presentation.mjs";

const fail = code => { throw Error(code); };
const read = file => readAgentRunFile(file, { maxBytes: 262144 }).value;

export function createStandardOperatorSession({ targetRoot, configuration, environment = process.env, operatorChat },
  { resolve = resolveStandardWorkflowConfiguration, enter = runStandardWorkflowEntry } = {}) {
  const request = readAgentRunFile(path.resolve(configuration)).value;
  const resolved = resolve(request).configuration;
  if (path.relative(agentRunPhysicalPath(targetRoot, { directory: true }), resolved.target_root) !== "") fail("OPERATOR_TARGET_CHANGED");
  const authority = createStandardHostAuthority({ configuration: resolved, environment,
    windowsOperatorAuthoritySha256: request.windows_operator_authority_sha256 }, { useProvider: false });
  const chat = operatorChat && bindOperatorChat(operatorChat.thread_id, operatorChat.authority_id);
  const { identity } = readStandardHostInstance({ targetRoot: resolved.target_root, instanceId: resolved.instance_id, environment });
  const lastAnswer = path.join(authority.home, identity + ".operator-answer.json");
  const inbox = path.join(authority.home, "inbox");
  const prepareDocuments = createOperatorReviewDocuments({ home: authority.home,
    artifacts: createStandardWorkflowArtifacts({ targetRoot: resolved.target_root, env: environment }),
    readEvaluation(q) {
      const options = { targetRoot: resolved.target_root, env: environment,
        stateMode: resolveConfigStateMode(readAidnProjectConfig(resolved.target_root).data) ?? "dual" };
      const record = createProcessOperationJournalStore(options).read(q.review.drift_evaluation_operation_id).record;
      createOperationJournalSigner(authority.readKey).verify(record);
      if (record.intent.instance_id !== resolved.instance_id || record.intent.scope_id !== q.scope_id
        || record.intent.binding_ref !== "drift_report_evaluate" || record.phase !== "receipted") fail("OPERATOR_REVIEW_SOURCE_CHANGED");
      const instance = createAgenticProcessStore(options).read(resolved.instance_id).record;
      const result = record.results.find(row => shadowHash(row.output) === q.review.drift_evaluation_output_sha256
        && row.receipt.outcome === "completed" && row.receipt.effect_status === "no_effect"
        && instance?.events.some(event => event.kind === "operation_result" && event.occurrence_id === record.intent.occurrence_id
          && shadowHash(event.receipt) === shadowHash(row.receipt)));
      if (!result) fail("OPERATOR_REVIEW_SOURCE_CHANGED");
      return result.output;
    } });
  function repositoryFor(q) {
    if (!q.subject?.repository_id) return null;
    const binding = readAgentRunFile(path.join(authority.home, identity + ".github.json"), { optional: true })?.value;
    const repo = binding?.repository;
    return repo?.node_id === q.subject.repository_id ? repo.owner + "/" + repo.name : null;
  }
  function checkedInbox() {
    return agentRunPhysicalPath(inbox, { directory: true, missing: true });
  }
  function authenticate(envelope, q, sourceRef, now) {
    if (!envelope || checkShadowJson(envelope) || Buffer.byteLength(JSON.stringify(envelope)) > 262144 || envelope.issued_at_ms < (q.issued_at_ms ?? 0)
      || q.expires_at_ms !== undefined && (now >= q.expires_at_ms || envelope.expires_at_ms < q.expires_at_ms))
      fail("OPERATOR_SIGNED_ANSWER_REQUIRED");
    authority.verifyHumanEnvelope(envelope, sourceRef, q);
    assertOperatorClaim(envelope.payload, q, sourceRef);
  }
  // A nonempty directory is published by rename: competing servers cannot
  // replace a winner. Both the pending answer and the ordinary host source
  // live under the enrolled host's protected inbox. No project journal is edited.
  function slotFor(q) {
    const prefix = "ui-" + shadowHash(q);
    let expired = null;
    for (let sequence = 1; ; sequence++) {
      const ref = prefix + "-" + sequence;
      const slot = path.join(checkedInbox(), ref + ".pending");
      if (!fs.existsSync(slot)) return { ref, slot, envelope: null, expired };
      const envelope = read(path.join(slot, "answer.json"));
      if (envelope.expires_at_ms > Date.now()) return { ref, slot, envelope, expired };
      expired = { ref, envelope };
    }
  }
  function retain(slot, envelope, origin, inputBinding) {
    if (!slot.envelope) {
      fs.mkdirSync(checkedInbox(), { recursive: true, mode: 0o700 });
      const temp = fs.mkdtempSync(path.join(checkedInbox(), ".answer-"));
      try {
        writeFileAtomicSync(path.join(temp, "answer.json"), JSON.stringify(envelope), { mode: 0o600 });
        if (origin) writeFileAtomicSync(path.join(temp, "origin.json"), JSON.stringify(origin), { mode: 0o600 });
        if (inputBinding) writeFileAtomicSync(path.join(temp, "input-binding.json"), JSON.stringify(inputBinding), { mode: 0o600 });
        try { fs.renameSync(temp, slot.slot); } catch (err) { if (!fs.existsSync(slot.slot)) throw err; }
      } finally {
        fs.rmSync(path.join(temp, "answer.json"), { force: true });
        fs.rmSync(path.join(temp, "origin.json"), { force: true });
        fs.rmSync(path.join(temp, "input-binding.json"), { force: true });
        if (fs.existsSync(temp)) fs.rmdirSync(temp);
      }
    }
    const winner = read(path.join(slot.slot, "answer.json"));
    if (shadowHash(winner) !== shadowHash(envelope)) fail("OPERATOR_ANSWER_ALREADY_RECORDED");
    if (inputBinding && shadowHash(readAgentRunFile(path.join(slot.slot, "input-binding.json"), { maxBytes: formInputBindingLimit }).value)
      !== shadowHash(inputBinding)) fail("CODEX_FORM_INPUT_BINDING_CHANGED");
    return winner;
  }
  const run = options => enter({ request, environment, ...options });
  function postMergeQuestionRecord(id) {
    const options = { targetRoot: resolved.target_root, env: environment,
      stateMode: resolveConfigStateMode(readAidnProjectConfig(resolved.target_root).data) ?? "dual" };
    const record = createProcessOperationJournalStore(options).read(id).record;
    if (!record || record.intent.instance_id !== resolved.instance_id || record.intent.binding_ref !== postMergeDecisionOperation)
      fail("OPERATOR_QUESTION_CHANGED");
    const signer = createOperationJournalSigner(authority.readKey);
    signer.verify(record); signer.verify(record.preview);
    return { record, question: postMergeDecisionQuestion(record) };
  }
  function priorFormQuestions(question) {
    if (question.contract_version !== "standard-pr-post-merge-decision-question.v1") return [];
    const options = { targetRoot: resolved.target_root, env: environment,
      stateMode: resolveConfigStateMode(readAidnProjectConfig(resolved.target_root).data) ?? "dual" };
    const instance = createAgenticProcessStore(options).read(resolved.instance_id).record;
    const prior = [], seen = new Set([question.operation_id]);
    let current = question;
    while (current.replaces) {
      const link = current.replaces;
      if (seen.has(link.operation_id)) fail("OPERATOR_QUESTION_CHANGED");
      seen.add(link.operation_id);
      const previous = postMergeQuestionRecord(link.operation_id), result = postMergeRecoveryResult(previous.record);
      if (!result || result.receipt.outcome !== "deferred" || result.receipt.effect_status !== "no_effect"
        || shadowHash(previous.record.intent) !== link.intent_sha256
        || shadowHash(result.receipt) !== link.disposition_receipt_sha256
        || !instance?.events.some(event => event.kind === "operation_result"
          && event.occurrence_id === previous.record.intent.occurrence_id && shadowHash(event.receipt) === shadowHash(result.receipt))
        || shadowHash(result.output.observations.plan.next_subject) !== shadowHash(current.subject)) fail("OPERATOR_QUESTION_CHANGED");
      prior.push(previous.question); current = previous.question;
    }
    return prior;
  }
  function offerState(question, resumeRetained = false) {
    const slot = slotFor(question);
    // Only decide can opt in on a fresh dispatch. The decision preview below
    // still checks the current subject before the exact plan can be executed.
    if (slot.envelope && resumeRetained) return receiveAnswer({ q: question, slot });
    if (slot.envelope) return { status: "retained", question_sha256: shadowHash(question) };
    return { status: "question", offer: { ...operatorOffer(question, slot.ref), repository: repositoryFor(question) },
      prior_questions: priorFormQuestions(question) };
  }
  async function prepareFormOffer(presented, { resumeRetained = false } = {}) {
    const planned = await run({}), action = planned.preview;
    if (action.kind === "dispatch" && action.payload.question) {
      const question = action.payload.question;
      if (question.expires_at_ms !== undefined && question.expires_at_ms <= Date.now()) return { status: "expired" };
      if (presented && !sameFormDecisionSubject(presented.question, question)) fail("OPERATOR_QUESTION_CHANGED");
      return offerState(question, !presented && resumeRetained);
    }
    if (action.kind !== "question_recovery") return { status: "workflow", next: action.kind };
    const plan = action.payload.recovery_plan, original = postMergeQuestionRecord(plan.operation_id);
    if (plan.reason !== "expired" || original.record.phase !== "staged" || original.record.results.length
      || shadowHash(plan.next_subject) !== shadowHash(original.question.subject)
      || presented && !sameFormDecisionSubject(presented.question, original.question)) fail("OPERATOR_QUESTION_CHANGED");
    const recovered = await run({ preparedAction: action, execute: true, expectPlan: planned.action_sha256 });
    if (recovered.result?.operation_outcome !== "deferred" || recovered.result.effect_status !== "no_effect")
      fail("OPERATOR_QUESTION_CHANGED");
    const next = await run({}), preparation = next.preview?.payload?.preview;
    if (!next.can_apply || next.preview.kind !== "operation" || preparation?.binding.id !== postMergeDecisionOperation
      || preparation.binding.executor_kind !== "human" || preparation.instance_id !== resolved.instance_id
      || shadowHash(preparation.prepared.subject) !== shadowHash(original.question.subject)) fail("OPERATOR_QUESTION_CHANGED");
    const staged = await run({ preparedAction: next.preview, execute: true, expectPlan: next.action_sha256 });
    const question = staged.result?.details?.question;
    if (!question || shadowHash(postMergeQuestionRecord(question.operation_id).question) !== shadowHash(question)
      || !sameFormDecisionSubject(original.question, question)) fail("OPERATOR_QUESTION_CHANGED");
    return offerState(question);
  }
  function verifyInputBinding(binding, answer, question) {
    const principal = authority.humanPrincipals().find(row => row.authority_id === answer.authority_id);
    assertCodexFormInputBinding(binding, answer, question, principal);
    const presented = binding.presented_question;
    if (shadowHash(presented) !== shadowHash(question)
      && !priorFormQuestions(question).some(row => shadowHash(row) === shadowHash(presented))) fail("OPERATOR_QUESTION_CHANGED");
    const allowed = presented.choices.filter(choice => binding.input_record.request.requestedSchema?.properties?.choice?.enum
      ?.includes(codexChoiceLabelForInput(choice)));
    const form = codexDecisionForm({ ...operatorOffer(presented, answer.source_ref), repository: repositoryFor(presented) }, allowed);
    if (shadowHash(form.request) !== shadowHash(binding.input_record.request)) fail("CODEX_FORM_INPUT_BINDING_CHANGED");
    const decoded = form.read(binding.input_record.reply.content);
    const { contract_version, source_kind, authority_id, source_event_id, subject_sha256, question_sha256, choice, evidence_refs, ...fields } = answer.payload;
    if (choice !== decoded.choice || shadowHash(fields) !== shadowHash(decoded.fields)) fail("OPERATOR_DECISION_CHANGED");
  }
  function recordedReceipt(pointer, messageEvidence) {
    if (!pointer) return null;
    const options = {
      targetRoot: resolved.target_root,
      stateMode: resolveConfigStateMode(readAidnProjectConfig(resolved.target_root).data) ?? "dual",
      env: environment,
    };
    const record = createProcessOperationJournalStore(options).read(pointer.operation_id).record;
    if (!record?.results.length || record.intent.instance_id !== resolved.instance_id) return null;
    createOperationJournalSigner(authority.readKey).verify(record);
    const prefix = "ui-" + pointer.question_sha256 + "-";
    const result = record.results.find(row => {
      const ref = row.output?.observations?.source_ref;
      return pointer.source_ref ? ref === pointer.source_ref : typeof ref === "string" && ref.startsWith(prefix);
    });
    if (!result) return null;
    const instance = createAgenticProcessStore(options).read(resolved.instance_id).record;
    if (!instance?.events.some(event => event.kind === "operation_result" && event.occurrence_id === record.intent.occurrence_id
      && shadowHash(event.receipt) === shadowHash(result.receipt))) return null;
    const observed = result.output.observations;
    if (!observed.source_ref.startsWith(prefix)) fail("OPERATOR_SOURCE_CHANGED");
    if (messageEvidence) {
      const id = decisionInboxId({ source_kind: "human", authority_id: chat.authority_id, source_event_id: observed.source_ref });
      if (id !== observed.inbox_id) fail("CODEX_MESSAGE_AUTHOR_CHANGED");
      assertCodexMessageEvidence(result.output.evidence_refs, messageEvidence);
    }
    return { status: "received", operation_id: record.operation_id, question_sha256: pointer.question_sha256,
      choice: result.output.observations.choice, receipt_id: result.receipt.receipt_id, outcome: result.receipt.outcome };
  }
  async function pending() {
    const { preview } = await run({});
    const q = preview.kind === "dispatch" && preview.payload.question;
    if (!q) return { status: "workflow", next: preview.kind };
    if (q.expires_at_ms !== undefined && q.expires_at_ms <= Date.now()) return { status: "expired" };
    const slot = slotFor(q);
    return { q, slot };
  }
  function retainedForm(state) {
    const original = state.slot.expired;
    if (state.slot.envelope || !original) return null;
    authority.verifyRetainedFormEnvelope(original.envelope, original.ref, state.q);
    assertOperatorClaim(original.envelope.payload, state.q, original.ref);
    return original.envelope;
  }
  async function receive(envelope, origin, inputBinding) {
    let state, planned;
    if (envelope) {
      if (!/^ui-[a-f0-9]{64}-[1-9][0-9]*$/.test(envelope.source_ref ?? "")) fail("STANDARD_HOST_SOURCE_INVALID");
      // The public decision preview is also the current-question read. Its
      // exact plan is checked again by execution after ordinary authentication.
      try {
        planned = await run({ decisionSource: envelope.source_ref });
      } catch (error) {
        if (error.code === "STANDARD_ENTRY_HUMAN_WAIT_REQUIRED") fail("OPERATOR_QUESTION_CHANGED");
        throw error;
      }
      const q = planned.preview.kind === "decision" && planned.preview.payload.question;
      if (!q || q.expires_at_ms !== undefined && q.expires_at_ms <= Date.now()) fail("OPERATOR_QUESTION_CHANGED");
      state = { q, slot: slotFor(q) };
    } else state = await pending();
    if (!state.q) {
      if (envelope) fail("OPERATOR_QUESTION_CHANGED");
      return state;
    }
    return receiveAnswer(state, { planned, envelope, origin, inputBinding });
  }
  async function receiveAnswer(state, { planned, envelope, origin, inputBinding } = {}) {
    const { q, slot } = state;
    const answer = envelope ?? slot.envelope;
    if (!answer) return { status: "awaiting" };
    authenticate(answer, q, slot.ref, Date.now());
    if (slot.envelope && shadowHash(slot.envelope) !== shadowHash(answer)) fail("OPERATOR_ANSWER_ALREADY_RECORDED");
    inputBinding ??= readAgentRunFile(path.join(slot.slot, "input-binding.json"), { optional: true, maxBytes: formInputBindingLimit })?.value;
    if (inputBinding) verifyInputBinding(inputBinding, answer, q);
    if (origin) {
      if (shadowHash(retainedForm(state)) !== shadowHash(origin)) fail("OPERATOR_SOURCE_CHANGED");
      const business = claim => {
        const { evidence_refs, source_event_id, ...value } = claim;
        return value;
      };
      if (shadowHash(business(origin.payload)) !== shadowHash(business(answer.payload))
        || origin.payload.evidence_refs[0].ref !== answer.payload.evidence_refs[0].ref)
        fail("OPERATOR_DECISION_CHANGED");
    }
    planned ??= await run({ decisionSource: slot.ref });
    if (planned.preview.kind !== "decision" || shadowHash(planned.preview.payload.question) !== shadowHash(q)
      || planned.preview.payload.operation_id !== q.operation_id) fail("OPERATOR_QUESTION_CHANGED");
    retain(slot, answer, origin, inputBinding);
    const file = path.join(checkedInbox(), slot.ref + ".json");
    if (!fs.existsSync(file)) writeFileAtomicSync(file, JSON.stringify(answer), { mode: 0o600 });
    // Both writers materialize only the immutable winning envelope.
    if (shadowHash(read(file)) !== shadowHash(answer)) fail("OPERATOR_SOURCE_CHANGED");
    writeFileAtomicSync(lastAnswer, JSON.stringify({ operation_id: q.operation_id, source_ref: slot.ref, question_sha256: answer.subject_sha256 }), { mode: 0o600 });
    const result = await run({ decisionSource: slot.ref, preparedAction: planned.preview, execute: true, expectPlan: planned.action_sha256 });
    const receipt = result.result?.details?.receipt;
    if (!receipt || !result.result.details.accepted) fail("OPERATOR_RECEIPT_PENDING");
    return { status: "received", operation_id: q.operation_id, question_sha256: shadowHash(q), choice: answer.payload.choice,
      receipt_id: receipt.receipt_id, outcome: receipt.outcome };
  }
  async function recoverMessage(selector) {
    const evidence = codexMessageEvidence(chat, selector);
    const receipt = () => recordedReceipt(selector, evidence);
    const accepted = receipt();
    if (accepted) return accepted;
    if (!authority.humanPrincipals().some(principal => principal.authority_id === chat.authority_id))
      fail("CODEX_CHAT_PRINCIPAL_NOT_ENROLLED");
    const state = await pending();
    if (!state.q || state.q.operation_id !== selector.operation_id || shadowHash(state.q) !== selector.question_sha256)
      return receipt() ?? fail("OPERATOR_QUESTION_CHANGED");
    const { q, slot } = state;
    const published = readAgentRunFile(path.join(checkedInbox(), slot.ref + ".json"), { optional: true, maxBytes: 262144 })?.value;
    if (slot.envelope && published && shadowHash(slot.envelope) !== shadowHash(published)) fail("OPERATOR_SOURCE_CHANGED");
    const envelope = slot.envelope ?? published;
    if (!envelope) return { status: "awaiting_attestation", operation_id: q.operation_id, question_sha256: selector.question_sha256,
      source_ref: slot.ref, authority_id: chat.authority_id, evidence };
    authenticate(envelope, q, slot.ref, Date.now());
    if (envelope.authority_id !== chat.authority_id) fail("CODEX_MESSAGE_AUTHOR_CHANGED");
    assertCodexMessageEvidence(envelope.payload.evidence_refs, evidence);
    try {
      await receive(envelope);
    } catch (error) {
      const concurrent = receipt();
      if (concurrent) return concurrent;
      throw error;
    }
    return receipt() ?? fail("OPERATOR_RECEIPT_PENDING");
  }
  return {
    createFormInputStore: issuer => createCodexFormInputStore({ home: authority.home, issuer }),
    prepareFormOffer,
    ...(request.windows_operator_authority_sha256 && { windowsOperatorPolicy: authority.windowsOperatorPolicy }),
    session: () => ({ instance: resolved.instance_id, principals: authority.humanPrincipals(), project_authorization: authority.projectAuthorization(),
      last_receipt: recordedReceipt(readAgentRunFile(lastAnswer, { optional: true })?.value) }),
    async question() {
      const state = await pending();
      if (!state.q) return state;
      if (state.slot.envelope) return { status: "retained", question_sha256: shadowHash(state.q) };
      return { status: "question", offer: { ...operatorOffer(state.q, state.slot.ref), repository: repositoryFor(state.q) } };
    },
    async retainedFormAnswer(offer) {
      const state = offer ? { q: offer.question, slot: slotFor(offer.question) } : await pending();
      if (offer && (offer.question_sha256 !== shadowHash(state.q) || offer.source_ref !== state.slot.ref)) fail("OPERATOR_QUESTION_CHANGED");
      if (!state.q) return null;
      const envelope = retainedForm(state);
      return envelope && { envelope, question_sha256: shadowHash(state.q) };
    },
    async prepareReview(offer) {
      const rows = (offer.question.review ?? offer.question.subject)?.documents;
      if (!Array.isArray(rows) || !rows.length) return offer;
      const check = async () => {
        const state = await pending();
        if (!state.q || state.slot.envelope || shadowHash(state.q) !== offer.question_sha256 || state.slot.ref !== offer.source_ref)
          fail("OPERATOR_QUESTION_CHANGED");
      };
      await check();
      const prepared = await prepareDocuments(offer);
      await check();
      return prepared;
    },
    submit: (envelope, origin, inputBinding) => receive(envelope, origin, inputBinding),
    resume: () => receive(null),
    ...(chat && { recoverMessage }),
  };
}
