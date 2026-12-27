import { readAgentRunFile } from "./agent-run-configuration-service.mjs";
import { readWorkflowProjectExecutionAuthority } from "./workflow-instance-composition.mjs";
import { createProcessOperationJournalStore } from "../../adapters/runtime/process-operation-journal-store.mjs";
import { createOperationJournalSigner } from "../../core/workflow/process-operation-journal.mjs";
import { assertStandardWorkflowModelSource } from "../../core/workflow/standard-workflow-model-catalog.mjs";
import { freezeShadow, shadowHash as hash } from "../../core/workflow/shadow-json.mjs";
import { createStandardProcessAuthority } from "./standard-process-authority.mjs";
import { createStandardWorkflowOperationHost } from "./standard-workflow-operation-host.mjs";
import { standardWorkflowOperationBindings, assertStandardWorkflowImplementation } from "./standard-workflow-operations.mjs";
import { readAgenticProductSnapshot } from "./agentic-process-execution-composition.mjs";
import { agenticProcessImplementationPins } from "./agentic-process-implementation-pins.mjs";
import { standardOperationReliability } from "../workflow/installed-operation-reliability.mjs";
import { readNativeAllocationCheckpoint } from "./native-allocation-evidence.mjs";
import { nativeAllocationTotals } from "../../core/workflow/native-authorization-epoch.mjs";

const requireMatch = ok => {
  if (!ok) throw Object.assign(Error("STANDARD_RETAINED_REOPEN_CHANGED"), { code: "STANDARD_RETAINED_REOPEN_CHANGED" });
};
const read = ref => readAgentRunFile(ref.path, { sha256: ref.sha256 }).value;

// The old package is data only. Its signed journal pins both its resolved
// execution and its catalog. Never import code from an execution reference.
export function retainedReopenSubject(ref, record) {
  const [original, confirmed] = record.results;
  requireMatch(record.operation_id === ref.operation_id && record.intent.operation_id === ref.operation_id
    && record.intent.binding_ref === "session_pr_correction_reopen" && record.phase === "receipted"
    && record.results.length === 2 && original.receipt.outcome === "reconciliation_required"
    && original.receipt.effect_status === "unknown" && confirmed.receipt.outcome === "completed"
    && confirmed.receipt.effect_status === "confirmed" && hash(confirmed.receipt) === ref.receipt_sha256
    && record.results.every(row => row.receipt.operation_id === ref.operation_id
      && row.receipt.output_sha256 === hash(row.output) && row.receipt.intent_sha256 === hash(record.intent))
    && confirmed.output.facts.session_pr_correction_context_open === true
    && confirmed.output.facts.session_pr_correction_cycle_required === true);
  return { operation_id: ref.operation_id, journal_sha256: hash(record), receipt_sha256: ref.receipt_sha256 };
}

export function createRetainedReopenAcceptance({ ref, current, authority, environment, validationProfile, dispositionSource }) {
  const targetRoot = current.target_root, instanceId = current.instance_id;
  const stateMode = readWorkflowProjectExecutionAuthority({ targetRoot }).project.stateMode;
  const journals = createProcessOperationJournalStore({ targetRoot, stateMode });
  const readSigningKey = () => authority.readKey(), signer = createOperationJournalSigner(readSigningKey);
  const journal = () => {
    const record = signer.verify(journals.read(ref.operation_id).record);
    signer.verify(record.preview);
    requireMatch(record.intent.instance_id === instanceId && record.preview.instance_id === instanceId);
    return record;
  };
  const record = journal(), subject = retainedReopenSubject(ref, record);
  const configuration = freezeShadow(read(ref.original_execution));
  const { model: oldModel, skills: oldSkills, implementation_sha256: previous, ...oldScope } = configuration;
  const { model: newModel, skills, implementation_sha256: implementation, ...scope } = current;
  requireMatch(oldModel.sha256 !== newModel.sha256 && previous !== implementation
    && hash(configuration) === record.preview.snapshot.native.configuration_sha256
    && hash(oldScope) === hash(scope) && hash(Object.keys(oldSkills).sort()) === hash(Object.keys(skills).sort())
    && Object.keys(skills).every(name => oldSkills[name].sha256 === skills[name].sha256));
  const model = freezeShadow(read(oldModel));
  const source = assertStandardWorkflowModelSource(record.preview.snapshot.model_source, model);
  const product = () => readAgenticProductSnapshot(configuration.product_root, configuration.product_files);
  const productHash = () => hash(product());
  const productPin = record.preview.snapshot.native.product_sha256;
  const bindingPin = record.preview.binding.implementation_sha256;
  // Descriptors must still have identical contracts and semantics. The earlier
  // implementation identity describes evidence only, never a dispatch provider.
  const bindings = standardWorkflowOperationBindings().map(binding => ({ ...binding, implementation_sha256: bindingPin }));
  const byId = new Map(bindings.map(row => [row.id, hash(row)]));
  for (const { binding } of source.catalog.bindings) requireMatch(hash(binding) === byId.get(binding.id));
  const assertCurrent = () => {
    assertStandardWorkflowImplementation();
    requireMatch(agenticProcessImplementationPins().sha256 === implementation
      && hash(read(ref.original_execution)) === hash(configuration) && hash(read(oldModel)) === hash(model)
      && productHash() === productPin);
    for (const file of Object.values(oldSkills)) readAgentRunFile(file.path, { sha256: file.sha256, json: false });
  };
  assertCurrent();
  const reliability = new Map(bindings.map(row => [row.id, standardOperationReliability(row)]));
  const history = Object.freeze({ bindings, assertCurrent, operationId: ref.operation_id,
    checkAcceptance(instance, intent, receipt) {
      assertCurrent();
      requireMatch(instance.instance_sha256 === ref.instance_sha256 && hash(intent) === hash(record.intent)
        && hash(receipt) === ref.receipt_sha256 && hash(journal()) === subject.journal_sha256);
    },
    checkBinding(id, digest) {
      requireMatch(byId.has(id) && byId.get(id) === digest);
      return { reliability: reliability.get(id) };
    } });
  const humanSource = authority.humanSource;
  const processAuthority = createStandardProcessAuthority({ configuration, model, modelSource: source, environment,
    humanSource, readSigningKey, readProductSnapshot: product, readProductSha256: productHash, reopenHistory: history });
  const provider = authority.githubProvider;
  const host = createStandardWorkflowOperationHost({ targetRoot, model, modelSource: source, environment, readSigningKey,
    authorize: () => requireMatch(false), processAuthority, humanSource, controlSource: authority.controlSource,
    sessionPushPort: provider?.sessionPushPort, sessionPullRequestPort: provider?.sessionPullRequestPort,
    sessionReviewPort: provider?.sessionReviewPort, sessionReviewEventPort: provider?.sessionReviewEventPort,
    reconciliationConfiguration: configuration, validationProfile, dispositionSource });
  const inspect = () => host.inspect(instanceId);
  function check(state) {
    const waiting = state.cursor.occurrences.filter(row => row.status === "WAITING" && row.operation?.receipt);
    requireMatch(state.record.instance_sha256 === ref.instance_sha256 && waiting.length === 1
      && hash(waiting[0].operation.intent) === hash(record.intent)
      && hash(waiting[0].operation.receipt) === hash(record.results[0].receipt)
      && hash(journal()) === subject.journal_sha256);
  }
  return Object.freeze({ inspect, readOperation: id => host.readJournal(id),
    previewNative() {
      const state = inspect();
      check(state);
      const { journal: native } = processAuthority.inspectDiagnostic(state.record);
      requireMatch(native?.allocations.length > 0 && nativeAllocationTotals(native.allocations, native.reconciliations).known);
      for (const row of native.allocations) {
        requireMatch(row.phase === "closed" && row.tree_closed && row.configuration_sha256 === hash(configuration));
        const checkpoint = readNativeAllocationCheckpoint(row, configuration,
          { scopeId: native.scope_id, modelSha256: native.model_sha256 });
        requireMatch(checkpoint.state.parent_closed === true);
      }
      return { native_started: false, written: false, journal_sha256: hash(native), product_sha256: productPin,
        original_configuration_sha256: hash(configuration), original_model_sha256: hash(model) };
    },
    async reopenAcceptance(state, signal) {
      check(state);
      const plan = await host.prepareOperationDisposition(ref.operation_id, { expectedSha256: ref.instance_sha256, signal });
      requireMatch(plan.assessment === "confirmed_reopen" && plan.operation_id === ref.operation_id
        && plan.instance_id === instanceId && plan.instance_sha256 === ref.instance_sha256
        && plan.output_sha256 === record.results[1].receipt.output_sha256);
      return { kind: "operation_disposition_accept", payload: subject };
    },
    acceptOperation(id, options) {
      requireMatch(id === ref.operation_id && options.receiptId === record.results[1].receipt.receipt_id);
      check(inspect());
      return host.accept(id, options);
    },
  });
}
