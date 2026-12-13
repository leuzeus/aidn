import { createStandardWorkflowArtifacts } from './standard-workflow-artifacts.mjs';
import { analyzeStructuredArtifact, extractStructuredField } from '../../lib/workflow/structured-artifact-parser-lib.mjs';
import { agentRunPhysicalPath, readAgentRunFile } from './agent-run-configuration-service.mjs';
import { shadowHash } from '../../core/workflow/shadow-json.mjs';
import path from 'node:path';
const fail = code => { throw Object.assign(Error(code), { code }); };
const fields = row => analyzeStructuredArtifact(row.content).key_values;
// These capabilities authenticate the retained host journals and final R07
// physical event; no caller-supplied CLOSED/DONE/synced marker is accepted.
export function createStandardSessionBranchIntegrationAuthority({ targetRoot, readAcceptedOperation, readDeliverySource,
  readRetainedCycle = null, readRecordedTerminal = null }) {
  if (![readAcceptedOperation, readDeliverySource].every(fn => typeof fn === 'function')) fail('STANDARD_SESSION_INTEGRATION_AUTHORITY_REQUIRED');
  const artifacts = createStandardWorkflowArtifacts({ targetRoot });
  return Object.freeze({ async readSource(instance, input) {
    const delivery = readAcceptedOperation(instance, input.delivery_operation_id, 'session_delivery_checkpoint');
    const deliveryPlan = delivery.record.preview.prepared.plan, deliveryOutput = delivery.output;
    if (deliveryOutput.outcome !== 'completed' || !['confirmed', 'no_effect'].includes(deliveryOutput.effect_status)
      || deliveryOutput.facts.session_delivery_checkpoint_completed !== true
      || deliveryOutput.observations.finalization_operation_id !== deliveryPlan.input.finalization_operation_id)
      fail('STANDARD_SESSION_INTEGRATION_DELIVERY_REQUIRED');
    const final = await readDeliverySource(instance, deliveryPlan.input);
    if (deliveryPlan.source_sha256 !== shadowHash(final)) fail('STANDARD_SESSION_INTEGRATION_DELIVERY_CHANGED');
    if (readRetainedCycle !== null && typeof readRetainedCycle !== 'function') fail('STANDARD_SESSION_INTEGRATION_AUTHORITY_REQUIRED');
    const historical = readRetainedCycle === null ? null : await readRetainedCycle(instance, input);
    const closed = historical?.closed ?? readAcceptedOperation(instance, input.closure_operation_id, 'cycle_close_finalize');
    if (closed.record.operation_id !== input.closure_operation_id) fail('STANDARD_SESSION_INTEGRATION_RETAINED_CLOSURE_REQUIRED');
    const closePlan = closed.record.preview.prepared.plan, closeOutput = closed.output;
    if (closeOutput.effect_status !== 'confirmed' || closeOutput.facts.cycle_close_completed !== true
      || closeOutput.observations.target_state !== 'DONE' || closePlan.scope.session_id !== final.session_id || closePlan.scope.branch !== final.branch)
      fail('STANDARD_SESSION_INTEGRATION_RETAINED_CLOSURE_REQUIRED');
    const terminal = historical ? { output: historical.terminal.output }
      : readAcceptedOperation(instance, closePlan.input.closure_operation_id, 'cycle_close_record');
    const terminalPlan = historical?.terminal.plan ?? terminal.record.preview.prepared.plan;
    const origin = instance.initial_parameters?.entry_point;
    const decisionId = terminalPlan.input.decision_operation_id;
    let decisionMaterial;
    if (historical) {
      if (historical.terminal.record_operation_id !== closePlan.input.closure_operation_id
        || historical.terminal.closure_question.operation_id !== decisionId
        || historical.terminal.closure_question.review.cycle_id !== closePlan.scope.cycle_id
        || !/^[a-f0-9]{64}$/.test(historical.material_sha256 ?? ''))
        fail('STANDARD_SESSION_INTEGRATION_RETAINED_CLOSURE_REQUIRED');
      decisionMaterial = { retained_material_sha256: historical.material_sha256, question: historical.terminal.closure_question };
    } else if (origin?.kind === 'retained_closure' && origin.decision_operation_id === decisionId) {
      // This instance signed the terminal write. The recorded terminal reader
      // verifies the earlier signer's choice, audit and product against that write.
      if (typeof readRecordedTerminal !== 'function' || instance.events.some(e => e.kind === 'operation_intent' && e.intent.operation_id === decisionId))
        fail('STANDARD_SESSION_INTEGRATION_RETAINED_CLOSURE_REQUIRED');
      const verified = await readRecordedTerminal(instance, { closure_operation_id: closePlan.input.closure_operation_id });
      const question = verified?.closure_question;
      if (verified?.record_operation_id !== closePlan.input.closure_operation_id || question?.operation_id !== decisionId
        || question.session_id !== final.session_id || question.review?.cycle_id !== closePlan.scope.cycle_id
        || shadowHash(verified.plan) !== shadowHash(terminalPlan) || shadowHash(verified.output) !== shadowHash(terminal.output)
        || !/^[a-f0-9]{64}$/.test(terminalPlan.decision_material_sha256))
        fail('STANDARD_SESSION_INTEGRATION_RETAINED_CLOSURE_REQUIRED');
      decisionMaterial = { retained_material_sha256: terminalPlan.decision_material_sha256, question };
    } else {
      decisionMaterial = readAcceptedOperation(instance, decisionId, 'cycle_closure_decision').output;
      if (decisionMaterial.observations.choice !== 'retain') fail('STANDARD_SESSION_INTEGRATION_RETAINED_CLOSURE_REQUIRED');
    }
    if (terminal.output.effect_status !== 'confirmed' || terminal.output.facts.cycle_terminal_recorded !== true
      || terminalPlan.target_state !== 'DONE')
      fail('STANDARD_SESSION_INTEGRATION_RETAINED_CLOSURE_REQUIRED');
    const observed = closeOutput.observations;
    if (observed.event_file !== '.aidn/runtime/perf/workflow-events.ndjson') fail('STANDARD_SESSION_INTEGRATION_CLOSURE_EVENT_CHANGED');
    const bytes = readAgentRunFile(agentRunPhysicalPath(path.join(artifacts.root, observed.event_file)), { json: false, maxBytes: 4194304 }).value;
    const offset = observed.event_offset, end = Number.isSafeInteger(offset) ? bytes.indexOf(10, offset) : -1;
    if (!Number.isSafeInteger(offset) || offset < 0 || end < offset || offset && bytes[offset - 1] !== 10) fail('STANDARD_SESSION_INTEGRATION_CLOSURE_EVENT_CHANGED');
    const event = JSON.parse(bytes.subarray(offset, end).toString('utf8'));
    if (shadowHash(event) !== shadowHash(observed.event) || event.event !== 'checkpoint_summary' || event.result !== 'ok' || event.skill !== 'perf-checkpoint'
      || event.mode !== 'COMMITTING' || event.branch !== final.branch || event.run_id !== 'process_close_' + closed.record.operation_id.slice(3))
      fail('STANDARD_SESSION_INTEGRATION_CLOSURE_EVENT_CHANGED');
    const sessionRow = artifacts.read(final.session_path, { required: true }), session = fields(sessionRow);
    // The distributed session template declares continuity in a Markdown list.
    // key_values deliberately covers only top-level fields; use the owning
    // structured scalar reader for the canonical branch in either syntax.
    const sessionBranch = extractStructuredField(sessionRow.content, 'session_branch');
    const owned = artifacts.cycles().filter(row => fields(row).session_owner === final.session_id);
    const cycleRow = owned.find(row => row.cycle_id === closePlan.scope.cycle_id), cycle = cycleRow && fields(cycleRow);
    if (!owned.length || owned.length > 13 || !cycleRow || cycle.state !== 'DONE'
      || cycle.branch_name !== final.branch || session.state !== 'CLOSED' || session.session_closure_status !== 'completed'
      || session.mode !== 'COMMITTING' || !sessionBranch || sessionBranch === final.branch)
      fail('STANDARD_SESSION_INTEGRATION_CANONICAL_OWNER_CHANGED');
    const latest = new Map(), terminalStates = new Map();
    const statusRecords = historical?.records ?? instance.events.filter(row => row.kind === 'operation_result' && row.receipt.outcome === 'completed').flatMap(entry => {
      const intent = instance.events.find(row => row.kind === 'operation_intent' && row.intent.operation_id === entry.receipt.operation_id)?.intent;
      return ['cycle_close_finalize', 'baseline_promotion_record', 'baseline_promotion_finalize'].includes(intent?.binding_ref)
        ? [readAcceptedOperation(instance, intent.operation_id, intent.binding_ref)] : [];
    });
    for (const accepted of statusRecords) {
      const intent = accepted.record.intent ?? instance.events.find(row => row.kind === 'operation_intent' && row.intent.operation_id === accepted.record.operation_id)?.intent;
      if (!['cycle_close_finalize', 'baseline_promotion_record', 'baseline_promotion_finalize'].includes(intent?.binding_ref)) fail('STANDARD_SESSION_INTEGRATION_POSTIMAGE_CHANGED');
      if (intent.binding_ref === 'cycle_close_finalize' && accepted.record.preview.prepared.plan.scope.session_id === final.session_id) {
        const scope = accepted.record.preview.prepared.plan.scope;
        const original = owned.filter(row => row.cycle_id === scope.cycle_id);
        if (original.length !== 1 || fields(original[0]).branch_name !== scope.branch)
          fail('STANDARD_SESSION_INTEGRATION_CANONICAL_OWNER_CHANGED');
      }
      for (const ref of accepted.output.evidence_refs) if (owned.some(row => ref.ref === 'docs/audit/' + row.path)) {
        if (accepted.output.effect_status !== 'confirmed') fail('STANDARD_SESSION_INTEGRATION_POSTIMAGE_CHANGED');
        latest.set(ref.ref, ref.sha256);
        if (intent.binding_ref === 'cycle_close_finalize') {
          const scope = accepted.record.preview.prepared.plan.scope, target = accepted.output.observations.target_state;
          if (scope.session_id !== final.session_id || !['DONE', 'NO_GO', 'DROPPED'].includes(target)
            || accepted.output.facts.cycle_close_completed !== true || !owned.some(row => row.cycle_id === scope.cycle_id && ref.ref === 'docs/audit/' + row.path))
            fail('STANDARD_SESSION_INTEGRATION_POSTIMAGE_CHANGED');
          terminalStates.set(ref.ref, target);
        }
      }
    }
    // A previous terminal sibling is not a new integration authority. Require
    // its own accepted closure and latest authenticated status, and retain it
    // in the fresh human subject alongside the selected corrective cycle.
    for (const row of owned) {
      const ref = 'docs/audit/' + row.path;
      if (!['DONE', 'NO_GO', 'DROPPED'].includes(fields(row).state) || fields(row).state !== terminalStates.get(ref)
        || row.sha256 !== latest.get(ref)) fail('STANDARD_SESSION_INTEGRATION_POSTIMAGE_CHANGED');
    }
    const deliveryHead = deliveryOutput.observations.git?.commit_sha ?? deliveryOutput.observations.git?.head;
    if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(deliveryHead ?? '')) fail('STANDARD_SESSION_INTEGRATION_DELIVERY_REQUIRED');
    const names = [final.session_path, cycleRow.path, 'CURRENT-STATE.md', 'snapshots/context-snapshot.md',
      ...owned.filter(row => row.path !== cycleRow.path).map(row => row.path).sort()];
    return { session_id: final.session_id, session_path: final.session_path, cycle_id: cycleRow.cycle_id, cycle_path: cycleRow.path,
      source_branch: final.branch, target_branch: sessionBranch, delivery_head: deliveryHead,
      delivery_operation_id: input.delivery_operation_id, delivery_output_sha256: shadowHash(deliveryOutput),
      closure_operation_id: input.closure_operation_id, closure_output_sha256: shadowHash(closeOutput),
      material_sha256: shadowHash({ delivery: final, closure: closeOutput, terminal: terminal.output, decision: decisionMaterial }),
      documents: names.map(name => ({ ref: 'audit:' + name, sha256: artifacts.read(name, { required: true }).sha256, metadata_sha256: artifacts.metadataHash(name) })) };
  } });
}
