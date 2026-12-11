import path from 'node:path';
import { createAgenticProcessStore } from '../../adapters/runtime/agentic-process-store.mjs';
import { createProcessOperationJournalStore } from '../../adapters/runtime/process-operation-journal-store.mjs';
import { createProcessDecisionInboxStore } from '../../adapters/runtime/process-decision-inbox-store.mjs';
import { createProcessDispatchRecordStore } from '../../adapters/runtime/process-dispatch-record-store.mjs';
import { createStandardHostAuthority } from '../../adapters/runtime/standard-host-authority.mjs';
import { createOperationJournalSigner } from '../../core/workflow/process-operation-journal.mjs';
import { shadowHash as H } from '../../core/workflow/shadow-json.mjs';
import { assertAcceptedSessionCheckpointBoundary } from '../../core/workflow/standard-accepted-session-checkpoint.mjs';
import { assertRetainedSessionCheckpointProof } from '../../core/workflow/standard-retained-session-checkpoint.mjs';
import { readAgentRunFile } from './agent-run-configuration-service.mjs';
import { createStandardWorkflowArtifacts } from './standard-workflow-artifacts.mjs';
import { readAgenticProductSnapshot } from './agentic-process-execution-composition.mjs';
import { createRetainedValidationSource } from './standard-retained-validation-source.mjs';
import { createStandardHumanDecisions } from './standard-workflow-human-decisions.mjs';
import { collectStandardSessionCheckpointPostimages } from './standard-session-preclose-checkpoint.mjs';
import { readSessionCloseObjectiveCompletion } from './session-close-objective-completion.mjs';
import { analyzeStructuredArtifact } from '../../lib/workflow/structured-artifact-parser-lib.mjs';
import { createLocalWorkflowGitCheckpoint } from '../../adapters/runtime/local-workflow-git-checkpoint.mjs';

const require = (ok, code = 'STANDARD_RETAINED_SESSION_CHECKPOINT_SOURCE_CHANGED') => { if (!ok) throw Object.assign(Error(code), { code }); };
// A settled checkpoint before any close-hook intent. No reconciliation or
// invented UNKNOWN is needed: the old instance remains immutable and only its
// signed data is loaded. This port is deliberately limited to retained validation.
export function createAcceptedSessionCheckpointSource({ configuration, environment, createAuthority }) {
  const artifacts = createStandardWorkflowArtifacts({ targetRoot: configuration.target_root, env: environment });
  const options = { targetRoot: artifacts.root, stateMode: artifacts.describe().state_mode, env: environment };
  const instances = createAgenticProcessStore(options), journals = createProcessOperationJournalStore(options);
  const inbox = createProcessDecisionInboxStore(options), dispatches = createProcessDispatchRecordStore(options);
  function capture(entry) {
    const execution = readAgentRunFile(entry.original_configuration.path, { sha256: entry.original_configuration.sha256 }).value;
    require(execution.instance_id !== configuration.instance_id && execution.target_root === configuration.target_root
      && execution.product_root === configuration.product_root && H(execution.product_files) === H(configuration.product_files));
    require(H(execution.criteria) === H(configuration.criteria) && H(execution.authorities) === H(configuration.authorities)
      && H(execution.controller) === H(configuration.controller)
      && ['executable', 'sha256', 'home', 'model', 'effort'].every(key => execution.native[key] === configuration.native[key]), 'STANDARD_RETAINED_SESSION_CHECKPOINT_BINDING_CHANGED');
    const roots = [configuration.control_root, configuration.review_root, configuration.native.home, ...configuration.native.protected_roots];
    require([entry.original_configuration.path, execution.control_root, execution.review_root].every(file => roots.some(root => {
      const relative = path.relative(root, file); return !relative || !path.isAbsolute(relative) && relative !== '..' && !relative.startsWith('..' + path.sep);
    })), 'STANDARD_RETAINED_SESSION_CHECKPOINT_EVIDENCE_UNPROTECTED');
    const instance = instances.read(execution.instance_id).record;
    require(instance);
    const host = createStandardHostAuthority({ configuration: execution, environment }, { useProvider: false });
    const signer = createOperationJournalSigner(host.readKey);
    const records = instance.events.filter(row => row.kind === 'operation_intent').map(row => journals.read(row.intent.operation_id).record);
    for (const row of records) {
      require(row); signer.verify(row); signer.verify(row.preview);
      require(row.preview.snapshot.native.configuration_sha256 === H(execution));
    }
    const { record: writer, checkpoint } = assertAcceptedSessionCheckpointBoundary(entry, instance, records);
    const capsule = dispatches.read(checkpoint.operation_id).record; require(capsule); signer.verify(capsule);
    require(capsule.phase === 'returned' && capsule.instance_id === instance.instance_id && capsule.scope_id === instance.scope_id
      && capsule.model_sha256 === instance.model_sha256 && capsule.intent_sha256 === H(checkpoint.intent)
      && capsule.preview_sha256 === H(checkpoint.preview) && capsule.output_sha256 === H(checkpoint.results[0].output));
    return { execution, instance, records, host, signer, writer, checkpoint, capsule,
      pins: { execution: H(execution), instance: H(instance), records: H(records), capsule: H(capsule) } };
  }
  async function read(entry, { signal } = {}, fresh = false) {
    require(!signal?.aborted, 'STANDARD_RETAINED_SESSION_CHECKPOINT_CANCELLED');
    const before = capture(entry), { execution, instance, records, writer, checkpoint, signer, host } = before;
    const retained = createRetainedValidationSource({ configuration: execution, environment, createAuthority });
    const origin = retained.capture(instance.initial_parameters.entry_point);
    const started = retained.readSessionStart(instance.initial_parameters.entry_point, instance.initial_parameters.session.session_id);
    require(entry.recovery_operation_id === origin.recovery.operation_id);
    const product = () => readAgenticProductSnapshot(execution.product_root, execution.product_files), productHash = H(product());
    const authority = createAuthority({ configuration: execution, model: instance.model, modelSource: records[0].preview.snapshot.model_source,
      readSigningKey: host.readKey, humanSource: host.humanSource, readProductSnapshot: product, readProductSha256: () => H(product()), environment });
    const diagnostic = authority.inspectDiagnostic(instance);
    require(diagnostic.journal && diagnostic.journal.allocations.length > 0
      && diagnostic.journal.allocations.every(row => row.phase === 'closed' && row.tree_closed === true && row.configuration_sha256 === H(execution)),
    'STANDARD_RETAINED_SESSION_CHECKPOINT_NATIVE_UNSETTLED');
    const accepted = (id, binding) => {
      const record = records.find(row => row.operation_id === id);
      require(record?.intent.binding_ref === binding); return { record, output: record.results[0].output };
    };
    const plan = writer.preview.prepared.plan, selected = accepted(plan.input.decision_operation_id, 'session_closure_decision');
    const human = createStandardHumanDecisions({ inbox, signer, source: host.humanSource, projectionRequired: false });
    await human.verifyCaptured(selected.record, signal, { historical: true, acknowledged: true });
    const question = human.question(selected.record), decision = human.captured(selected.record).source, review = question.review;
    require(decision.choice === 'close' && selected.output.facts.session_closure_requested === true
      && H(human.output(selected.record, human.captured(selected.record))) === H(selected.output)
      && plan.decision_material_sha256 === H({ question, decision })
      && writer.results[0].output.effect_status === 'confirmed' && writer.results[0].output.facts.session_close_report_recorded === true
      && writer.results[0].output.facts.session_close_completed === false
      && checkpoint.preview.prepared.plan.input.record_operation_id === writer.operation_id
      && checkpoint.results[0].output.effect_status === 'confirmed' && checkpoint.results[0].output.facts.session_close_checkpoint_completed === true
      && checkpoint.results[0].output.observations.record_operation_id === writer.operation_id
      && review.session_id === instance.initial_parameters.session.session_id && review.mode === 'COMMITTING');
    const finalization = accepted(review.drift_finalization_operation_id, 'drift_check_finalize');
    const recorded = { recorded: { record: writer, output: writer.results[0].output }, plan, question, decision };
    if (fresh) {
      require(!artifacts.ownerPending(), 'STANDARD_RETAINED_SESSION_CHECKPOINT_OWNER_UNSETTLED');
      const rows = writer.results[0].output.observations.postimages;
      require(rows?.length === 3 && plan.changes.every(change => rows.some(row => row.path === change.path && row.sha256 === change.after_sha256)));
      for (const row of rows) require(artifacts.read(row.path, { required: true }).sha256 === row.sha256 && artifacts.metadataHash(row.path) === row.metadata_sha256);
      const fields = name => analyzeStructuredArtifact(artifacts.read(name, { required: true }).content).key_values;
      const owner = fields(review.session_path), current = fields('CURRENT-STATE.md');
      require(owner.state === 'OPEN' && owner.session_closure_status === 'checkpoint_pending' && current.active_session === review.session_id && current.active_cycle === 'none');
      const ownedPaths = artifacts.cycles().filter(row => analyzeStructuredArtifact(row.content).key_values.session_owner === review.session_id).map(row => row.path.slice(0, -10));
      const fixed = [review.session_path, 'CURRENT-STATE.md', 'RUNTIME-STATE.md', 'snapshots/context-snapshot.md', 'baseline/current.md', 'baseline/history.md', 'index.md'];
      const { approved, journals: writers } = collectStandardSessionCheckpointPostimages({ instance, readRetained: id => ({ record: records.find(row => row.operation_id === id) }), fixed, ownedPaths, closing: true });
      const mapped = accepted(review.admission_operation_id, 'session_close_admit').output.observations.admission.mapped_cycle;
      require(mapped?.session_owner === review.session_id && ['DONE', 'NO_GO', 'DROPPED'].includes(mapped.state));
      const source = { record_operation_id: writer.operation_id, session_id: review.session_id, branch: review.branch, parent_head: review.head,
        completion_cycle_id: mapped.cycle_id, material_sha256: H({ plan, journals: writers }),
        postimages: [...approved].sort(([a], [b]) => a.localeCompare(b)).map(([path, sha256]) => ({ path, sha256, metadata_sha256: artifacts.metadataHash(path) })) };
      require(checkpoint.preview.prepared.plan.source_sha256 === H(source));
      const git = createLocalWorkflowGitCheckpoint({ targetRoot: artifacts.root }, { profile: 'cycle-terminal', approvedPaths: [...approved.keys()].map(name => 'docs/audit/' + name) }).inspect();
      const observed = checkpoint.results[0].output.observations.git;
      require(git.branch === review.branch && git.head === (observed.commit_sha ?? observed.head)
        && git.index_clean && !git.lock_present && !git.changes.length, 'STANDARD_SESSION_CLOSE_HOOK_CHECKPOINT_CHANGED');
      const hook = started.output.observations.hook?.payload?.workflow_hook;
      const run = readAgentRunFile(path.join(artifacts.root, '.aidn/runtime/perf/current-run-id.txt'), { json: false, maxBytes: 256 });
      const bytes = readAgentRunFile(path.join(artifacts.root, '.aidn/runtime/perf/workflow-events.ndjson'), { json: false, maxBytes: 4194304 }).value;
      const events = bytes.toString('utf8').trimEnd().split('\n').map(line => JSON.parse(line)), starts = events.filter(row => row.event === 'hook_session_start' && row.run_id === hook?.run_id);
      require(hook?.ok === true && hook.result === 'ok' && run.value.toString('utf8') === hook.run_id + '\n'
        && started.output.evidence_refs.some(row => row.ref === '.aidn/runtime/perf/current-run-id.txt' && row.sha256 === run.sha256)
        && starts.length === 1 && starts[0].ts === hook.ts && starts[0].result === 'ok' && starts[0].branch === hook.branch && starts[0].mode === review.mode
        && !events.some(row => row.event === 'hook_session_close' && row.run_id === hook.run_id), 'STANDARD_SESSION_CLOSE_START_PROOF_CHANGED');
      readSessionCloseObjectiveCompletion({ artifacts, recorded, finalization });
    }
    const source = { record_operation_id: writer.operation_id, checkpoint_operation_id: checkpoint.operation_id,
      session_id: review.session_id, session_path: review.session_path, mode: review.mode, branch: review.branch,
      record_plan_sha256: H(plan), record_output_sha256: H(recorded.recorded.output), start_output: started.output, checkpoint_output: checkpoint.results[0].output };
    const proof = assertRetainedSessionCheckpointProof({ original_instance_id: instance.instance_id, original_instance_sha256: instance.instance_sha256,
      original_configuration_sha256: H(execution), journals_sha256: H(records), native_journal_sha256: H(diagnostic.journal), session_id: source.session_id,
      recovery_sha256: H(origin.recovery), dispatch_sha256: H(before.capsule), closure_proof_sha256: H({ source, question, decision, started: started.record }),
      recovery_operation_id: entry.recovery_operation_id, record_operation_id: writer.operation_id, checkpoint_operation_id: checkpoint.operation_id });
    const closeRows = records.filter(row => row.intent.binding_ref === 'cycle_close_finalize'); require(closeRows.length === 1);
    const closed = accepted(closeRows[0].operation_id, 'cycle_close_finalize');
    const terminal = accepted(closed.record.preview.prepared.plan.input.closure_operation_id, 'cycle_close_record');
    const retention = accepted(terminal.record.preview.prepared.plan.input.decision_operation_id, 'cycle_closure_decision');
    await human.verifyCaptured(retention.record, signal, { historical: true, acknowledged: true });
    require(human.captured(retention.record).source.choice === 'retain'
      && H(human.output(retention.record, human.captured(retention.record))) === H(retention.output));
    const cycleHistory = { closed, terminal: { record_operation_id: terminal.record.operation_id, plan: terminal.record.preview.prepared.plan,
      output: terminal.output, closure_question: human.question(retention.record) }, material_sha256: H({ proof, records }),
      records: records.filter(row => ['cycle_close_finalize', 'baseline_promotion_record', 'baseline_promotion_finalize'].includes(row.intent.binding_ref))
        .map(record => ({ record, output: record.results[0].output })) };
    const completedClose = records.filter(row => row.intent.binding_ref === 'cycle_close_completed_select'); require(completedClose.length === 1);
    require(!signal?.aborted && H(capture(entry).pins) === H(before.pins) && H(retained.capture(instance.initial_parameters.entry_point).pins) === H(origin.pins) && H(product()) === productHash);
    return { proof, recorded, source, instance, records, finalization, cycleHistory, completedClose: completedClose[0].results[0].output,
      checkpoint: { record: checkpoint, output: checkpoint.results[0].output }, historical: { instance, records, started, completedClose: completedClose[0].results[0].output } };
  }
  return Object.freeze({ inspect: (entry, options) => read(entry, options, true), readRecorded: (entry, options) => read(entry, options) });
}
