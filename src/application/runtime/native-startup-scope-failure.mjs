import { inspectAgenticProcess } from '../../core/workflow/agentic-process.mjs';
import { processFrameNode, processFrameModel } from '../../core/workflow/process-call-model.mjs';
import { assertNativeAllocationJournal } from '../../core/workflow/native-allocation-journal.mjs';
import { assertNativeDispatchRecord } from '../../core/workflow/native-dispatch-record.mjs';
import { createProcessOperationJournalStore } from '../../adapters/runtime/process-operation-journal-store.mjs';
import { observeLocalProcessOwner } from '../../adapters/runtime/local-process-identity.mjs';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';

// One initial scope-lookup failure, before any Native assignment. This private
// witness supports owner retirement only. It creates no checkpoint, response
// debit, accepted report, complete resource closure or permission to resume.
export function observeNativeStartupScopeFailure({ instance, journal, configuration, signer, artifacts, productSha256, environment = process.env }) {
  const entry = journal?.allocations.at(-1);
  if (!entry || journal.allocations.length !== 1 || entry.generation !== 1 || entry.phase !== 'failed'
    || entry.first_failure !== 'ARTIFACT_CANONICAL_SCOPE_MISSING_OR_AMBIGUOUS' || entry.owned_status !== 'FAILED'
    || !entry.tree_closed || !entry.tree_proof_sha256 || !entry.owned_result_sha256
    || entry.checkpoint !== null || entry.closure_ref !== null || entry.consumption !== null
    || journal.instance_id !== instance.instance_id || journal.scope_id !== instance.scope_id || journal.model_sha256 !== instance.model_sha256
    || entry.configuration_sha256 !== H(configuration) || entry.initial_instance_sha256 !== instance.instance_sha256
    || instance.events.some(row => ['assign', 'result', 'refusal'].includes(row.kind))) return null;
  assertNativeAllocationJournal(journal); signer.verify(journal);
  const ready = inspectAgenticProcess(instance).occurrences.filter(frame => frame.status === 'READY'
    && processFrameNode(instance.model, frame)?.kind === 'activity');
  if (ready.length !== 1) return null;
  const frame = ready[0], node = processFrameNode(instance.model, frame), model = processFrameModel(instance.model, frame);
  const role = model.roles.find(row => row.id === node.role_ref), policy = model.policies.find(row => row.id === node.policy_ref);
  if (role?.role !== 'auditor' || role.action !== 'analyze' || configuration.activity_outputs?.[frame.node_id] !== 'standard-drift-report.v1'
    || H(policy?.allowed_permissions) !== H(['read:product']) || H(policy.required_permissions) !== H(['read:product'])) return null;

  const intent = instance.events.findLast(row => row.kind === 'operation_intent');
  if (!intent) return null;
  const source = createProcessOperationJournalStore({ targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment })
    .read(intent.intent.operation_id).record;
  if (!source) return null;
  signer.verify(source); signer.verify(source.preview);
  const result = source.results.at(-1);
  if (H(source.intent) !== H(intent.intent) || source.phase !== 'receipted' || result?.receipt.outcome !== 'completed'
    || result.receipt.effect_status === 'unknown' || source.preview.snapshot.native?.product_sha256 !== productSha256
    || source.preview.snapshot.native.configuration_sha256 !== H(configuration)
    || !instance.events.some(row => row.kind === 'operation_result' && H(row.receipt) === H(result.receipt))) return null;

  const names = artifacts.inventory().paths.filter(name => name.startsWith('workflows/native-dispatches/')), matches = [];
  for (const row of artifacts.readMany(names, { required: names })) {
    const dispatch = JSON.parse(row.content);
    if (dispatch.instance_id !== instance.instance_id || dispatch.journal_id !== journal.journal_id || dispatch.kind !== 'allocation'
      || dispatch.phase !== 'returned' || dispatch.native_journal_after_sha256 !== H(journal)) continue;
    assertNativeDispatchRecord(dispatch); signer.verify(dispatch);
    if (dispatch.instance_sha256 !== entry.initial_instance_sha256 || dispatch.configuration_sha256 !== H(configuration)
      || dispatch.scope_id !== instance.scope_id || dispatch.model_sha256 !== instance.model_sha256
      || dispatch.physical_root_sha256 !== H(artifacts.root) || dispatch.intent.authorization_sha256 !== entry.authorization_sha256
      || dispatch.leases.length !== 1 || dispatch.leases[0].status !== 'held'
      || observeLocalProcessOwner(dispatch.process_identity) !== 'terminated') continue;
    matches.push({ profile: 'initial_scope_lookup_failure', dispatch_id: dispatch.dispatch_id, dispatch_sha256: H(dispatch),
      journal_sha256: H(journal), instance_sha256: instance.instance_sha256, initial_instance_sha256: entry.initial_instance_sha256,
      occurrence_id: frame.occurrence_id, product_sha256: productSha256, product_source_sha256: H(source),
      failure_preserved: true, accounting_known: false });
  }
  return matches.length === 1 ? matches[0] : null;
}
