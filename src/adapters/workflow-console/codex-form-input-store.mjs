import fs from "node:fs";
import path from "node:path";
import { createPublicKey, sign, verify } from "node:crypto";
import inputSchema from "../../core/contracts/workflow-definition/standard-codex-form-input.v1.schema.json" with { type: "json" };
import bindingSchema from "../../core/contracts/workflow-definition/standard-codex-form-input-binding.v1.schema.json" with { type: "json" };
import { validateJsonSchema } from "../../core/contracts/json-schema-validator.mjs";
import { checkShadowJson, shadowHash } from "../../core/workflow/shadow-json.mjs";
import { agentRunPhysicalPath, readAgentRunFile } from "../../application/runtime/agent-run-configuration-service.mjs";

const fail = code => { throw Error(code); };
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/u;
const inputLimit = 262144;
export const formInputBindingLimit = 524288;
const valid = (value, schema) => !checkShadowJson(value) && !validateJsonSchema(value, schema, "$", { contractKind: "workflow-definition" }).length;
const authenticated = (record, key) => {
  const { signature, ...body } = record;
  return verify(null, Buffer.from(shadowHash(body)), key, Buffer.from(signature, "base64"));
};

// The whole business subject and its execution scope must match. Only a
// post-merge challenge's technical identity and dates may be renewed.
export function sameFormDecisionSubject(presented, current) {
  if (shadowHash(presented) === shadowHash(current)) return true;
  return presented.contract_version === "standard-pr-post-merge-decision-question.v1"
    && current.contract_version === presented.contract_version
    && ["instance_id", "scope_id", "occurrence_id"].every(key => presented[key] === current[key])
    && shadowHash(presented.choices) === shadowHash(current.choices)
    && shadowHash(presented.subject) === shadowHash(current.subject);
}

export function assertCodexFormInput(record, question, issuer, publicKey, now = Date.now()) {
  if (!valid(record, inputSchema) || Buffer.byteLength(JSON.stringify(record)) > inputLimit
    || !uuid.test(record.thread_id) || !uuid.test(record.reply.request_id)
    || record.authority_id !== issuer.authority_id || record.thread_id !== issuer.thread_id
    || record.question_sha256 !== shadowHash(question)
    || record.observed_at_ms < (question.issued_at_ms ?? 0) || record.observed_at_ms > now
    || ["auto_review", "guardian_subagent"].includes(record.reply._meta?.approvals_reviewer)
    || !authenticated(record, publicKey)) fail("CODEX_FORM_INPUT_NOT_AUTHENTICATED");
  return record;
}

export function assertCodexFormInputBinding(binding, envelope, question, principal) {
  if (!valid(binding, bindingSchema) || Buffer.byteLength(JSON.stringify(binding)) > formInputBindingLimit
    || !principal?.codex_form || binding.authority_id !== principal.authority_id
    || binding.thread_id !== principal.codex_form.thread_id
    || envelope.authority_id !== binding.authority_id || binding.source_sha256 !== shadowHash(envelope)
    || binding.current_question_sha256 !== shadowHash(question)
    || !sameFormDecisionSubject(binding.presented_question, question)
    || !authenticated(binding, principal.public_key)) fail("CODEX_FORM_INPUT_BINDING_CHANGED");
  assertCodexFormInput(binding.input_record, binding.presented_question,
    { authority_id: principal.authority_id, thread_id: principal.codex_form.thread_id }, principal.public_key);
  return binding;
}

// Input evidence is not a host decision source. The issuer must authenticate
// and decode it, revalidate the current subject, then publish a fresh source.
export function createCodexFormInputStore({ home, issuer }) {
  const publicKey = createPublicKey(issuer.privateKey);
  const folder = path.join(home, "codex-form-responses");
  const checkedFolder = missing => agentRunPhysicalPath(folder, { directory: true, missing });
  function read(file, question) {
    const record = readAgentRunFile(file, { maxBytes: inputLimit }).value;
    assertCodexFormInput(record, question, issuer, publicKey);
    if (path.basename(file) !== shadowHash(question) + "-" + record.reply.request_id + ".json")
      fail("CODEX_FORM_INPUT_NOT_AUTHENTICATED");
    return record;
  }
  return Object.freeze({
    capture({ question, request, reply }) {
      if (!uuid.test(reply?.request_id ?? "")) fail("CODEX_FORM_INPUT_NOT_AUTHENTICATED");
      const body = { purpose: "codex-form-input-observation", version: 1, authority_id: issuer.authority_id,
        thread_id: issuer.thread_id, question_sha256: shadowHash(question), observed_at_ms: Date.now(), request, reply };
      const record = { ...body, signature: sign(null, Buffer.from(shadowHash(body)), issuer.privateKey).toString("base64") };
      assertCodexFormInput(record, question, issuer, publicKey);
      checkedFolder(true); fs.mkdirSync(folder, { recursive: true, mode: 0o700 }); checkedFolder(false);
      const file = path.join(folder, body.question_sha256 + "-" + reply.request_id + ".json");
      try { fs.writeFileSync(file, JSON.stringify(record, null, 2) + "\n", { flag: "wx", mode: 0o600 }); }
      catch (error) { if (error.code !== "EEXIST") throw error; }
      const winner = read(file, question);
      if (shadowHash(winner.request) !== shadowHash(request) || shadowHash(winner.reply) !== shadowHash(reply))
        fail("CODEX_FORM_INPUT_CHANGED");
      return { record: winner, question };
    },
    find(questions) {
      checkedFolder(true);
      if (!fs.existsSync(folder)) return null;
      const candidates = new Map(questions.map(question => [shadowHash(question), question]));
      const found = [];
      const directory = fs.opendirSync(folder);
      try {
        let entry;
        while ((entry = directory.readSync()) !== null) {
          const prefix = entry.name.slice(0, 64), question = candidates.get(prefix);
          if (!question || !entry.name.startsWith(prefix + "-") || !entry.name.endsWith(".json")) continue;
          if (!entry.isFile()) fail("CODEX_FORM_INPUT_NOT_AUTHENTICATED");
          found.push({ record: read(path.join(folder, entry.name), question), question });
          if (found.length > 1) fail("CODEX_FORM_INPUT_AMBIGUOUS");
        }
      } finally { directory.closeSync(); }
      return found[0] ?? null;
    },
    bind(envelope, question, captured) {
      assertCodexFormInput(captured.record, captured.question, issuer, publicKey);
      if (!sameFormDecisionSubject(captured.question, question)) fail("OPERATOR_QUESTION_CHANGED");
      const body = { purpose: "codex-form-input-binding", version: 1, authority_id: issuer.authority_id,
        thread_id: issuer.thread_id, source_sha256: shadowHash(envelope), current_question_sha256: shadowHash(question),
        presented_question: captured.question, input_record: captured.record };
      return { ...body, signature: sign(null, Buffer.from(shadowHash(body)), issuer.privateKey).toString("base64") };
    },
  });
}
