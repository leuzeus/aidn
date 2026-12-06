import { parseSessionMetadata } from '../../src/lib/workflow/session-context-lib.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createAgenticProcess, advanceAgenticProcess, inspectAgenticProcess } from '../../src/core/workflow/agentic-process.mjs';
import { agenticPolicyPins } from '../../src/core/workflow/agentic-process-model.mjs';
import { processFrameNode } from '../../src/core/workflow/process-call-model.mjs';
import { resolveProcessCallData } from '../../src/core/workflow/process-call-data.mjs';
import { standardWorkflowOperationBindings } from '../../src/application/runtime/standard-workflow-operations.mjs';
import { assertAcceptedOrdinaryMergeConsentBoundary, assertRetainedMergeConsentDeliveryContext, assertRetainedMergeConsentProof, retainedMergeConsentContinuation } from '../../src/core/workflow/standard-retained-merge-consent.mjs';
import { mergeConsentQuestion, mergeConsentOutput } from '../../src/core/workflow/standard-pr-merge-consent.mjs';
import { selectStandardEntry } from '../../src/core/workflow/standard-workflow-entry-selection.mjs';
import { retainedMergeCaptureSelection } from '../../src/core/workflow/standard-retained-merge-capture.mjs';
import { validateJsonSchemaDefinition } from '../../src/core/contracts/json-schema-validator.mjs';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';
const digest='a'.repeat(64), id=n=>'op_'+String(n).padStart(40,'0'), bindings=standardWorkflowOperationBindings();
let count=0;const test=(name,fn)=>{fn();count++;console.log('PASS '+name);};
function recorder(model,parameters){
 let instance=createAgenticProcess({instanceId:'ordinary-owner',scopeId:'fixture',model,policyPins:agenticPolicyPins(model),parameters});
 const records=[];
 function settleCalls(){
  for(let step=0;step<20;step++){
   const cursor=inspectAgenticProcess(instance),call=cursor.occurrences.find(row=>row.status==='WAITING'&&['call_entry','call_return'].includes(row.wait_reason));
   if(!call)return;
   const returning=call.wait_reason==='call_return',data=resolveProcessCallData({instance,cursor,occurrenceId:call.occurrence_id,returning,
    readOperation:id=>records.find(row=>row.operation_id===id)});
   instance=advanceAgenticProcess(instance,{kind:returning?'call_return':'call_enter',event_id:'call-'+instance.events.length,
    occurrence_id:call.occurrence_id,...data});
  }
  assert.fail('bounded call fixture');
 }
 function begin(bindingRef,preview={input:{}}){
  settleCalls();
  const occurrence=inspectAgenticProcess(instance).ready[0], binding=bindings.find(b=>b.id===bindingRef), n=records.length+1;
  assert.equal(processFrameNode(instance.model,inspectAgenticProcess(instance).occurrences.find(r=>r.occurrence_id===occurrence)).binding_ref,bindingRef);
  const intent={contract_version:'process-operation-intent.v1',operation_id:id(n),binding_ref:bindingRef,binding_sha256:H(binding),
   input_sha256:H(preview.input),preconditions_sha256:digest,authorization_sha256:null,authority_id:'fixture',scope_id:instance.scope_id,
   instance_id:instance.instance_id,instance_sha256:instance.instance_sha256,model_sha256:instance.model_sha256,occurrence_id:occurrence,instance_revision:instance.revision};
  instance=advanceAgenticProcess(instance,{kind:'operation_intent',event_id:'intent-'+n,occurrence_id:occurrence,intent});
  return {operation_id:intent.operation_id,intent,preview,phase:'staged',results:[]};
 }
 function finish(record,output){
  const receipt={contract_version:'process-operation-receipt.v1',receipt_id:'receipt-'+records.length,operation_id:record.operation_id,
   intent_sha256:H(record.intent),authority_id:'fixture',outcome:output.outcome,effect_status:output.effect_status,
   output_sha256:H(output),facts:output.facts,evidence_refs:[{ref:'fixture:output',sha256:H(output)}]};
  instance=advanceAgenticProcess(instance,{kind:'operation_result',event_id:'result-'+records.length,occurrence_id:record.intent.occurrence_id,receipt});
  record.phase='receipted';record.results=[{output,receipt}];records.push(record);
 }
 return {begin,finish,settleCalls,records,get instance(){return instance;}};
}
function fixture(){
 const leaves=[['checks','session_pr_checks_accept'],['consent','session_pr_merge_consent'],['merge','session_pr_merge_execute']];
 const model={contract_version:'agentic-process-model.v2',model_id:'accepted-merge-fixture',revision:1,
  participants:[{id:'project'}],roles:[],policies:[],entry:'root',
  nodes:[{id:'root',kind:'sequence',participant_ref:'project',children:leaves.map(([name])=>name)},
   ...leaves.map(([name,binding])=>({id:name,kind:'operation',participant_ref:'project',binding_ref:binding}))],
  operation_pins:Object.fromEntries(leaves.map(([,name])=>[name,H(bindings.find(b=>b.id===name))])),
  data_bindings:{contract_version:'process-data-bindings.v4',parameter_keys:['entry_point','session'],inputs:leaves.map(([node_id])=>({node_id,fields:{}}))}};
 const r=recorder(model,{entry_point:'session',session:{session_id:'S001'}});
 r.finish(r.begin('session_pr_checks_accept'),{outcome:'completed',effect_status:'no_effect',facts:{session_pr_required_checks_accepted:true}});
 const subject={triage_operation_id:id(10),update_operation_id:id(11),source_sha256:digest,repository_id:'R_fixture',pull_request_id:'PR_fixture',
  pull_request_number:1,head_oid:'1'.repeat(40),base_oid:'2'.repeat(40),head_ref:'session',base_ref:'dev',actor_id:'U_fixture',
  resolution_operation_id:id(12),resolution_receipt_sha256:digest,resolution_expires_at_ms:null,policy_sha256:digest,
  checks:[{name:'product',kind:'check_run',producer_id:'app',result_id:'check',result_sha256:digest}]};
 const record=r.begin('session_pr_merge_consent',{input:{triage_operation_id:id(10),checks_operation_id:id(1)},
  binding:{output_contract:'standard-pr-merge-consent-output.v2'},prepared:{prepared_at_ms:1,subject}});
 const q=mergeConsentQuestion(record),claim={contract_version:'human-pr-merge-consent.v1',source_kind:'human',authority_id:'fixture',source_event_id:'fixture:choice',
  question_sha256:H(q),subject_sha256:H(q.subject),choice:'approve_merge',rationale:'Approve the exact displayed commit.',evidence_refs:[{ref:'fixture:chat',sha256:digest}]};
 r.finish(record,mergeConsentOutput(q,{source:claim,inbox_id:'decision_'+'d'.repeat(40),source_ref:'fixture-answer',grant_sha256:digest}));
 const entry={kind:'retained_merge_consent',version:1,boundary:'accepted_ordinary_merge_consent',original_configuration:{path:'protected/original.json',sha256:digest},
  execution_configuration:{path:'protected/successor.json',sha256:digest},original_instance_sha256:r.instance.instance_sha256,consent_operation_id:record.operation_id};
 return structuredClone({instance:r.instance,records:r.records,entry});
}
test('canonical done delivery cannot enter a new pre-merge continuation',()=>{
 const metadata=parseSessionMetadata('# Session S001\n\n## WORK MODE (required)\n[x] COMMITTING\n\n### PR Orchestration\n- pr_status: merged\n- post_merge_sync_status: done\n\n### Session close gate satisfied?\n- [x] Yes\n');
 assert.equal(metadata.mode,'COMMITTING');assert.equal(metadata.close_gate_satisfied,true);
 assert.equal(metadata.pr_status,'merged');assert.equal(metadata.post_merge_sync_status,'done');
 assert.throws(()=>assertRetainedMergeConsentDeliveryContext(metadata),{code:'STANDARD_RETAINED_MERGE_CONSENT_SOURCE_CHANGED'});
});
for(const sync of ['not_needed','required'])test('open unsynchronized delivery admits '+sync,()=>{
 assertRetainedMergeConsentDeliveryContext({mode:'COMMITTING',close_gate_satisfied:true,pr_status:'open',post_merge_sync_status:sync});
});
for(const [name,metadata]of Object.entries({
 merged_pending:{pr_status:'merged',post_merge_sync_status:'required'},
 done_with_stale_open:{post_merge_sync_status:'done'},
 closed_not_merged:{pr_status:'closed_not_merged'},
 unknown:{post_merge_sync_status:'unknown'},
 missing:{post_merge_sync_status:null},
 mode:{mode:'THINKING'},
 close_gate:{close_gate_satisfied:false}
}))test('delivery context refuses '+name,()=>{
 const current={mode:'COMMITTING',close_gate_satisfied:true,pr_status:'open',post_merge_sync_status:'not_needed',...metadata};
 assert.throws(()=>assertRetainedMergeConsentDeliveryContext(current),{code:'STANDARD_RETAINED_MERGE_CONSENT_SOURCE_CHANGED'});
});
test('closed contract definitions',()=>{
 for(const name of ['standard-retained-merge-consent-entry.v1','standard-retained-merge-consent-proof.v1','standard-retained-merge-consent-continuation.v1',
  'standard-retained-merge-capture-selection.v4','standard-workflow-entry-selection-output.v19']) {
  const schema=JSON.parse(fs.readFileSync(new URL('../../src/core/contracts/workflow-definition/'+name+'.schema.json',import.meta.url)));
  assert.deepEqual(validateJsonSchemaDefinition(schema,'#',{contractKind:'workflow-definition'}),[]);
 }
});
test('accepted ordinary consent is an immutable boundary before any merge intent',()=>{
 const f=fixture(),before=H(f);assertAcceptedOrdinaryMergeConsentBoundary(f);assert.equal(H(f),before);
});
for(const [name,change] of Object.entries({
 wrong_pin:f=>{f.entry.original_instance_sha256='f'.repeat(64);},foreign_entry:f=>{f.instance.initial_parameters.entry_point={kind:'retained_external_merge'};},
 missing_acceptance:f=>{f.instance.events.pop();},wrong_operation:f=>{f.entry.consent_operation_id=id(30);},
 pending_dispatch:f=>{f.records.at(-1).phase='dispatching';},unknown:f=>{f.records[0].results[0].output.effect_status='unknown';},
 foreign_owner:f=>{f.records[0].intent.instance_id='foreign';},extra_operation:f=>{f.records.push(f.records.at(-1));},
 changed_choice:f=>{f.records.at(-1).results[0].output.observations.choice='refused';},missing_capture:f=>{delete f.records.at(-1).results[0].output.observations.grant_sha256;},
 changed_question:f=>{f.records.at(-1).preview.prepared.subject.head_oid='4'.repeat(40);},
 explicit_exception:f=>{f.records.at(-1).preview.prepared.subject.resolution_expires_at_ms=100;},
 prior_merge:f=>{f.records[0].intent.binding_ref='session_pr_merge_execute';},unknown_field:f=>{f.entry.retry=true;}
}))test('refuses '+name,()=>{const f=fixture();change(f);assert.throws(()=>assertAcceptedOrdinaryMergeConsentBoundary(f));});
function proof(f){return assertRetainedMergeConsentProof({version:1,boundary:f.entry.boundary,original_instance_id:f.instance.instance_id,
 original_instance_sha256:f.instance.instance_sha256,original_configuration_sha256:digest,successor_configuration_sha256:digest,lineage_sha256:digest,
 provider_sha256:digest,session_id:'S001',update_operation_id:id(11),triage_operation_id:id(10),checks_operation_id:id(1),consent_operation_id:id(2),
 consent_receipt_sha256:digest,consent_question_sha256:digest,consent_material_sha256:digest,opening_operation_id:id(13),opening_receipt_sha256:digest,native_journal_sha256:digest});}
test('catalog reaches merge without recreating a session, Native work or Human consent',()=>{
 const f=fixture(),continuation=retainedMergeConsentContinuation(proof(f)),parameters={entry_point:f.entry,session:{session_id:'S001'},cycle:null};
 const selection=selectStandardEntry(parameters,null,continuation);
 assert.equal(selection.facts.retained_merge_consent_requested,true);assert.equal(selection.facts.retained_external_merge_requested,false);
 assert.equal(selection.facts.cycle_work_requested,false);assert.equal(selection.facts.retained_pr_merge_route_requested,true);
 const model=JSON.parse(fs.readFileSync(new URL('../../package/catalogs/process-models/aidn-standard.v1.json',import.meta.url)));
 const r=recorder(model,parameters);
 r.finish(r.begin('workflow_entry_select'),selection);
 r.finish(r.begin('session_pr_retained_merge_select'),retainedMergeCaptureSelection(false,null,null,continuation));
 r.settleCalls();
 const ready=inspectAgenticProcess(r.instance).occurrences.filter(row=>row.status==='READY');
 assert.equal(ready.length,1);assert.equal(processFrameNode(model,ready[0]).binding_ref,'session_pr_merge_execute');
 assert.equal(r.records.length,2);
});
console.log(JSON.stringify({status:'PASS',checks:count,scope:'typed consent boundary and public model routing fixtures',Native:'NOT_RUN',provider:'NOT_RUN',p0:false}));
