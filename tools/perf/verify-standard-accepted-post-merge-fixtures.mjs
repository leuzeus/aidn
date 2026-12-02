import assert from 'node:assert/strict';
import { createAgenticProcess, advanceAgenticProcess, inspectAgenticProcess } from '../../src/core/workflow/agentic-process.mjs';
import { agenticPolicyPins } from '../../src/core/workflow/agentic-process-model.mjs';
import { standardWorkflowOperationBindings } from '../../src/application/runtime/standard-workflow-operations.mjs';
import { postMergeDecisionQuestion, postMergeDecisionOutput } from '../../src/core/workflow/standard-pr-post-merge-decision.mjs';
import { assertAcceptedOrdinaryPostMergeBoundary, assertAcceptedOrdinaryNativeBoundary,
  assertRetainedPostMergeDecisionEntry, assertRetainedPostMergeDecisionProof,
  retainedPostMergeDecisionContinuation } from '../../src/core/workflow/standard-retained-post-merge-decision.mjs';
import { selectStandardEntry } from '../../src/core/workflow/standard-workflow-entry-selection.mjs';
import { validateJsonSchemaDefinition } from '../../src/core/contracts/json-schema-validator.mjs';
import entrySchema from '../../src/core/contracts/workflow-definition/standard-retained-post-merge-decision-entry.v2.schema.json' with { type: 'json' };
import proofSchema from '../../src/core/contracts/workflow-definition/standard-retained-post-merge-decision-proof.v2.schema.json' with { type: 'json' };
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';
const digest='a'.repeat(64),id=n=>'op_'+String(n).padStart(40,'0');
const bindings=standardWorkflowOperationBindings();
let checks=0;const test=(label,fn)=>{fn();checks++;console.log('PASS '+label);};
function fixture(){
 const leaves=[['measure','session_pr_post_merge_measure'],['decide','session_pr_post_merge_decision'],['pr_post_merge_fast_forward','session_pr_post_merge_fast_forward']];
 const model={contract_version:'agentic-process-model.v2',model_id:'accepted-r09-fixture',revision:1,
  participants:[{id:'project'}],roles:[],policies:[],entry:'root',
  nodes:[{id:'root',kind:'sequence',participant_ref:'project',children:leaves.map(([name])=>name)},
   ...leaves.map(([name,binding])=>({id:name,kind:'operation',participant_ref:'project',binding_ref:binding}))],
  operation_pins:Object.fromEntries(leaves.map(([,name])=>[name,H(bindings.find(b=>b.id===name))])),
  data_bindings:{contract_version:'process-data-bindings.v4',parameter_keys:['entry_point','session'],inputs:leaves.map(([node_id])=>({node_id,fields:{}}))}};
 let instance=createAgenticProcess({instanceId:'ordinary-owner',scopeId:'fixture',model,policyPins:agenticPolicyPins(model),
  parameters:{entry_point:'session',session:{session_id:'S001'}}});
 const records=[];
 function begin(name,preview){
  const occurrence=inspectAgenticProcess(instance).ready[0],binding=bindings.find(b=>b.id===name),number=records.length+1;
  const intent={contract_version:'process-operation-intent.v1',operation_id:id(number),binding_ref:name,binding_sha256:H(binding),
   input_sha256:H(preview.input),preconditions_sha256:digest,authorization_sha256:null,authority_id:'fixture',scope_id:instance.scope_id,
   instance_id:instance.instance_id,instance_sha256:instance.instance_sha256,model_sha256:instance.model_sha256,occurrence_id:occurrence,instance_revision:instance.revision};
  instance=advanceAgenticProcess(instance,{kind:'operation_intent',event_id:'intent-'+number,occurrence_id:occurrence,intent});
  return {operation_id:intent.operation_id,intent,preview,phase:'staged',results:[]};
 }
 function finish(record,output){
  const receipt={contract_version:'process-operation-receipt.v1',receipt_id:'receipt-'+records.length,operation_id:record.operation_id,
   intent_sha256:H(record.intent),authority_id:'fixture',outcome:output.outcome,effect_status:output.effect_status,
   output_sha256:H(output),facts:output.facts,evidence_refs:[{ref:'fixture:output',sha256:H(output)}]};
  instance=advanceAgenticProcess(instance,{kind:'operation_result',event_id:'result-'+records.length,occurrence_id:record.intent.occurrence_id,receipt});
  record.phase='receipted';record.results=[{output,receipt}];records.push(record);
 }
 finish(begin('session_pr_post_merge_measure',{input:{},prepared:{}}),
  {outcome:'completed',effect_status:'no_effect',facts:{session_pr_post_merge_diverged:true}});
 const subject={project_scope_sha256:digest,session_id:'S001',opening_operation_id:id(10),measurement_operation_id:records[0].operation_id,
  measurement_receipt_sha256:H(records[0].results[0].receipt),merge_operation_id:id(11),merge_receipt_sha256:digest,
  repository_id:'R_fixture',pull_request_id:'PR_fixture',pull_request_number:1,head_oid:'1'.repeat(40),head_ref:'session',
  alignment:{source_ref:'refs/heads/dev',local_head:'2'.repeat(40),remote_head:'3'.repeat(40),fetched_head:'3'.repeat(40),merge_oid:'3'.repeat(40),
   proof_ref:'refs/aidn/post-merge/'+'a'.repeat(32),ahead:0,behind:2,fetch_operation_id:id(12),fetch_receipt_sha256:digest}};
 const record=begin('session_pr_post_merge_decision',{input:{measurement_operation_id:records[0].operation_id,allow_fast_forward:true},
  prepared:{prepared_at_ms:1,expires_at_ms:300001,fast_forward_offered:true,subject}});
 const question=postMergeDecisionQuestion(record),claim={contract_version:'human-pr-post-merge-decision.v1',source_kind:'human',authority_id:'fixture',
  source_event_id:'fixture:answer',question_sha256:H(question),subject_sha256:H(subject),choice:'fast_forward',rationale:'Advance the displayed tips.',
  evidence_refs:[{ref:'fixture:chat',sha256:digest}]};
 record.decision_claim_sha256=H(claim);
 finish(record,postMergeDecisionOutput(question,{source:claim,inbox_id:'decision_'+'d'.repeat(40),source_ref:'fixture:answer'},true));
 const entry={kind:'retained_post_merge_decision',version:2,boundary:'accepted_ordinary_r09_choice',
  original_configuration:{path:'protected/original.json',sha256:digest},original_instance_sha256:instance.instance_sha256,
  decision_operation_id:record.operation_id,execution_configuration:{path:'protected/current.json',sha256:digest}};
 return structuredClone({instance,records,entry});
}
test('new entry and proof definitions are supported',()=>{
 for(const schema of [entrySchema,proofSchema])assert.deepEqual(validateJsonSchemaDefinition(schema,'#',{contractKind:'workflow-definition'}),[]);
});
test('accepted ordinary choice is an immutable boundary before its effect',()=>{
 const f=fixture(),before=H(f);assertRetainedPostMergeDecisionEntry(f.entry);assertAcceptedOrdinaryPostMergeBoundary(f);assert.equal(H(f),before);
});
for(const [label,change] of Object.entries({
 wrong_pin:f=>{f.entry.original_instance_sha256='f'.repeat(64);},
 foreign_entry:f=>{f.instance.initial_parameters.entry_point={kind:'retained_post_merge'};},
 missing_acceptance:f=>{f.instance.events.pop();},
 wrong_operation:f=>{f.entry.decision_operation_id=id(50);},
 pending_dispatch:f=>{f.records.at(-1).phase='dispatching';},
 unsettled_effect:f=>{f.records[0].results[0].output.effect_status='unknown';},
 foreign_scope:f=>{f.records[0].intent.scope_id='foreign';},
 extra_operation:f=>{f.records.push(f.records.at(-1));},
 changed_choice:f=>{f.records.at(-1).results[0].output.observations.choice='refused';},
 changed_measurement:f=>{f.records[0].results[0].receipt.receipt_id='changed';},
 missing_capture:f=>{delete f.records.at(-1).decision_claim_sha256;}
}))test('accepted ordinary source refuses '+label,()=>{const f=fixture();change(f);assert.throws(()=>assertAcceptedOrdinaryPostMergeBoundary(f));});
function nativeFixture(){const {instance}=fixture();return {instance,journal:{instance_id:instance.instance_id,scope_id:instance.scope_id,
 model_sha256:instance.model_sha256,allocations:[1,2].map(()=>({phase:'closed',tree_closed:true,first_failure:null}))},
 checkpoints:[1,2].map(()=>({state:{parent_closed:true,instance}}))};}
test('all retained Native allocations must have a closed exact prefix',()=>assertAcceptedOrdinaryNativeBoundary(nativeFixture()));
for(const [label,change] of Object.entries({
 live:f=>{f.journal.allocations[1].phase='running';},tree:f=>{f.journal.allocations[0].tree_closed=false;},
 failure:f=>{f.journal.allocations[0].first_failure='unknown';},parent:f=>{f.checkpoints[0].state.parent_closed=false;},
 owner:f=>{f.journal.instance_id='foreign';},missing:f=>{f.checkpoints.pop();},
 changed_prefix:f=>{f.checkpoints[0]=structuredClone(f.checkpoints[0]);f.checkpoints[0].state.instance.events[0].event_id='changed';}
}))test('Native source refuses '+label,()=>{const f=nativeFixture();change(f);assert.throws(()=>assertAcceptedOrdinaryNativeBoundary(f));});
test('v2 continuation selects only the existing recorded-choice route',()=>{
 const f=fixture(),q=postMergeDecisionQuestion(f.records.at(-1)),p={version:2,boundary:f.entry.boundary,
  original_instance_id:f.instance.instance_id,original_instance_sha256:f.instance.instance_sha256,original_configuration_sha256:digest,
  successor_configuration_sha256:digest,lineage_sha256:digest,provider_sha256:digest,session_id:'S001',update_operation_id:id(15),
  opening_operation_id:q.subject.opening_operation_id,opening_receipt_sha256:digest,merge_operation_id:q.subject.merge_operation_id,
  merge_receipt_sha256:digest,fetch_operation_id:q.subject.alignment.fetch_operation_id,fetch_receipt_sha256:digest,
  measurement_operation_id:q.subject.measurement_operation_id,measurement_receipt_sha256:q.subject.measurement_receipt_sha256,
  native_journal_sha256:digest,recorded_decision_operation_id:f.entry.decision_operation_id,
  recorded_decision_receipt_sha256:H(f.records.at(-1).results[0].receipt),recorded_question_sha256:H(q),recorded_decision_material_sha256:digest};
 assertRetainedPostMergeDecisionProof(p);
 const output=selectStandardEntry({session:{session_id:'S001'},entry_point:f.entry},null,retainedPostMergeDecisionContinuation(p));
 assert.equal(output.observations.entry_point,'retained_post_merge_decision');
 assert.equal(output.observations.continuation.decision_operation_id,f.entry.decision_operation_id);
 assert.equal(output.facts.retained_external_merge_requested,true);assert.equal(output.facts.cycle_work_requested,false);
});
console.log(JSON.stringify({status:'PASS',checks,scope:'typed boundary and reducer fixtures; source authentication remains separate',Native:'NOT_RUN',p0:false}));
