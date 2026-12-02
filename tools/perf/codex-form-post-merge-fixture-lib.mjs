import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { generateKeyPairSync, sign } from 'node:crypto';
import { createStandardOperatorSession } from '../../src/adapters/workflow-console/standard-operator-session.mjs';
import { createCodexDecisionChannel } from '../../src/adapters/workflow-console/codex-decision-channel.mjs';
import { codexChoiceLabel } from '../../src/adapters/workflow-console/codex-decision-presentation.mjs';
import { shadowHash } from '../../src/core/workflow/shadow-json.mjs';
import { resolveRuntimeProjectContext } from '../../src/application/runtime/runtime-project-context-service.mjs';
import { installStandardAuthorization, prepareStandardAuthorizationInstallation } from '../../src/adapters/runtime/standard-project-authorization-store.mjs';

// Actual public action entry, canonical SQLite journals and enrolled source
// verification; only upstream business receipts and provider answers are fixtures.
// The test never dispatches the subsequent Git fast-forward or a Native actor.
export async function qualifyPostMergeFormWait({ base, open, git, bare, tip, merged, continuity, scenario }) {
  const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
  const save = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
  const configFile = path.join(base, 'configuration.json'), data = read(configFile);
  const { configuration, home } = data, targetRoot = configuration.target_root;
  const environment = { ...process.env, AIDN_STANDARD_HOST_HOME: home };
  const keys = generateKeyPairSync('ed25519'), administrator = generateKeyPairSync('ed25519');
  const pem = key => key.export({ format: 'pem', type: 'spki' });
  const signed = (body, key) => ({ ...body, signature: sign(null, Buffer.from(shadowHash(body)), key).toString('base64') });
  const threadId = '10000000-0000-4000-8000-000000000001', requestId = '20000000-0000-4000-8000-000000000002';
  const issuer = { authority_id: 'fixture_form', thread_id: threadId, client: 'codex-desktop-windows', privateKey: keys.privateKey };
  const scope = resolveRuntimeProjectContext({ targetRoot, env: environment });
  const policyBody = { contract_version: 'standard-project-authorization.v1', project_id: scope.project_id,
    runtime_scope_id: scope.runtime_scope_id, revision: 1, previous_sha256: null,
    principals: [{ authority_id: issuer.authority_id, public_key: pem(keys.publicKey),
      codex_form: { thread_id: threadId, client: issuer.client },
      decisions: [{ question_contract: 'standard-pr-post-merge-decision-question.v1', choices: ['fast_forward'] }] }] };
  const policyFile = path.join(base, 'form-authorization.json');
  fs.writeFileSync(path.join(home, 'project-authorization-admin.pem'), pem(administrator.publicKey));
  function install(body) {
    save(policyFile, signed(body, administrator.privateKey));
    const setup = { targetRoot, file: policyFile, environment };
    installStandardAuthorization({ ...setup, plan: prepareStandardAuthorizationInstallation(setup) });
  }
  install(policyBody);
  const requestFile = path.join(base, 'ui-request.json'); save(requestFile, {});
  const originalNow = Date.now;
  let clock = originalNow(), forms = 0, published = 0, presented, inputFile, inputBytes;
  const setClock = value => { clock = value; save(configFile, { ...read(configFile), clock_ms: clock }); };
  const session = () => createStandardOperatorSession({ targetRoot, configuration: requestFile, environment },
    { resolve: () => ({ configuration }), enter: options => open(base).entry(options) });
  const inventory = () => [git('show-ref'), git(bare, 'show-ref'), git('status', '--porcelain=v1')];
  const beforeGit = inventory(), before = open(base).inspect().record;
  try {
    setClock(clock); Date.now = () => clock;
    const f = open(base), preview = await f.preview();
    const { operation_id: oldId } = await f.stage(preview);
    const old = f.host.readJournal(oldId), originalQuestion = f.host.prepareDecision(oldId);
    const channel = createCodexDecisionChannel({ session: session(), formIssuer: issuer, formSupported: () => true,
      elicit: async request => {
        forms++; presented = request;
        assert.deepEqual(request.requestedSchema.properties.choice.enum, [codexChoiceLabel('fast_forward')]);
        setClock(clock + 30 * 60000);
        if (scenario === 'form-wait-changed') {
          const next = git('commit-tree', merged + '^{tree}', '-p', merged, '-m', 'changed fixture target');
          git(bare, 'fetch', '--no-write-fetch-head', '--', targetRoot, next);
          git(bare, 'update-ref', tip, next, merged);
        }
        return { action: 'accept', request_id: requestId,
          content: { choice: codexChoiceLabel('fast_forward'), rationale: 'Use the choice from this single displayed form.' } };
      }, observeReply: async ({ question }) => {
        inputFile = path.join(home, 'codex-form-responses', shadowHash(question) + '-' + requestId + '.json');
        inputBytes = fs.readFileSync(inputFile);
        if (scenario === 'form-wait-cold') throw Error('FIXTURE_ISSUER_STOPPED_AFTER_INPUT');
      } });
    if (scenario === 'form-wait-changed') {
      await assert.rejects(channel.decide({ threadId }), /OPERATOR_QUESTION_CHANGED/);
      assert.equal(f.host.readJournal(oldId).results.length, 0);
      assert.equal(fs.existsSync(path.join(home, 'inbox')), false);
      assert.equal(forms, 1); assert.equal(continuity().completion, null);
      console.log(JSON.stringify({ status: 'PASS', scope: 'actual public R09 entry and SQLite; controlled provider',
        case: scenario, forms, current_subject_change_refused: true, source_published: false, Native: 'NOT_RUN' }));
      return;
    }
    let received;
    if (scenario === 'form-wait-cold') {
      await assert.rejects(channel.decide({ threadId }), /FIXTURE_ISSUER_STOPPED_AFTER_INPUT/);
      assert.equal(f.host.readJournal(oldId).results.length, 0);
      const resumed = session();
      const wrapped = { ...resumed, async submit(answer, origin, binding) {
        const altered = structuredClone(binding); altered.input_record.reply.content.rationale += ' changed';
        await assert.rejects(resumed.submit(answer, origin, altered), /CODEX_FORM_INPUT_BINDING_CHANGED/);
        // A correctly signed input with a different displayed request is still
        // refused: possession of the issuer key does not waive exact decoding.
        const wrong = structuredClone(binding);
        const { signature: unusedInput, ...inputBody } = wrong.input_record;
        inputBody.request.message += '\nA different displayed subject.';
        wrong.input_record = signed(inputBody, keys.privateKey);
        const { signature: unusedBinding, ...bindingBody } = wrong;
        await assert.rejects(resumed.submit(answer, origin, signed(bindingBody, keys.privateKey)), /CODEX_FORM_INPUT_BINDING_CHANGED/);
        published++; return resumed.submit(answer, origin, binding);
      } };
      const cold = createCodexDecisionChannel({ session: wrapped, formIssuer: issuer, formSupported: () => false,
        elicit: async () => assert.fail('No second form after a persisted input') });
      received = await cold.decide({ threadId });
    } else received = await channel.decide({ threadId });
    assert.equal(received.status, 'received'); assert.equal(received.choice, 'fast_forward');
    assert.equal(received.outcome, 'completed'); assert.equal(forms, 1);
    const after = open(base), disposed = after.host.readJournal(oldId), accepted = after.host.readJournal(received.operation_id);
    assert.notEqual(received.operation_id, oldId);
    assert.deepEqual(disposed.intent, old.intent); assert.deepEqual(disposed.preview, old.preview);
    assert.equal(disposed.results.length, 1); assert.equal(disposed.results[0].receipt.outcome, 'deferred');
    assert.equal(disposed.results[0].receipt.effect_status, 'no_effect');
    assert.equal(disposed.results[0].output.observations.choice, undefined);
    assert.equal(accepted.results.length, 1); assert.equal(accepted.results[0].output.observations.choice, 'fast_forward');
    const newQuestion = after.host.prepareDecision(received.operation_id);
    assert.deepEqual(newQuestion.subject, originalQuestion.subject);
    assert.equal(newQuestion.replaces.operation_id, oldId);
    const sourceRef = accepted.results[0].output.observations.source_ref;
    const binding = read(path.join(home, 'inbox', sourceRef + '.pending', 'input-binding.json'));
    assert.deepEqual(binding.input_record.request, presented);
    assert.deepEqual(binding.presented_question, originalQuestion);
    assert.equal(binding.input_record.reply.request_id, requestId);
    assert.equal(binding.current_question_sha256, shadowHash(newQuestion));
    assert.deepEqual(fs.readFileSync(inputFile), inputBytes);
    assert.deepEqual(inventory(), beforeGit); assert.equal(continuity().completion, null);
    const events = after.inspect().record.events;
    assert.deepEqual(events.slice(0, before.events.length), before.events);
    assert.equal(events.filter(row => row.kind === 'operation_result'
      && row.receipt?.receipt_id === received.receipt_id).length, 1);
    assert.equal((await session().question()).status, 'workflow');
    assert.equal((await session().resume()).status, 'workflow');
    assert.equal(open(base).host.readJournal(received.operation_id).results.length, 1);
    console.log(JSON.stringify({ status: 'PASS', scope: 'actual public R09 entry and SQLite; controlled provider',
      case: scenario, human_wait_minutes: 30, forms, fresh_question_bound_to_original_input: true,
      old_question_preserved: true, canonical_human_receipts: 1, git_unchanged: true, Native: 'NOT_RUN' }));
  } finally { Date.now = originalNow; setClock(null); }
}
