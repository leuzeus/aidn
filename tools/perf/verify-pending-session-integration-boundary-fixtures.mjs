import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createAgenticProcess, advanceAgenticProcess, inspectAgenticProcess } from '../../src/core/workflow/agentic-process.mjs';
import { agenticPolicyPins } from '../../src/core/workflow/agentic-process-model.mjs';
import { standardWorkflowOperationBindings } from '../../src/application/runtime/standard-workflow-operations.mjs';
import { assertPendingSessionIntegrationBoundary } from '../../src/core/workflow/standard-pending-session-integration.mjs';
import { assertRetainedSessionDeliveryEntry, assertRetainedSessionDeliveryProof, retainedSessionDeliveryContinuation } from '../../src/core/workflow/standard-retained-session-delivery.mjs';
import { selectStandardEntry } from '../../src/core/workflow/standard-workflow-entry-selection.mjs';
import { validateJsonSchemaDefinition } from '../../src/core/contracts/json-schema-validator.mjs';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';

const digest='a'.repeat(64),bindings=standardWorkflowOperationBindings();
const names=['workflow_entry_select','session_delivery_checkpoint','cycle_close_completed_select','session_branch_integration_decision'];
const nodes=names.map(binding_ref=>({id:binding_ref==='session_branch_integration_decision'?'session_branch_integration_decide':binding_ref,kind:'operation',participant_ref:'project',binding_ref}));
const model={contract_version:'agentic-process-model.v2',model_id:'fixture-pending-integration',revision:1,participants:[{id:'project'}],roles:[],policies:[],entry:'steps',
 nodes:[{id:'steps',kind:'sequence',participant_ref:'project',children:nodes.map(n=>n.id)},...nodes],
 operation_pins:Object.fromEntries(names.map(id=>[id,H(bindings.find(b=>b.id===id))])),
 data_bindings:{contract_version:'process-data-bindings.v4',parameter_keys:['entry_point'],inputs:nodes.map(n=>({node_id:n.id,fields:{}}))}};
let instance=createAgenticProcess({instanceId:'fixture-pending-integration',model,policyPins:agenticPolicyPins(model),scopeId:'fixture',parameters:{entry_point:{kind:'retained_session_delivery',version:2}}});
const records=[];
for(const [index,name] of names.entries()){
 const frame=inspectAgenticProcess(instance).occurrences.find(f=>f.status==='READY'),id='op_'+H({index}).slice(0,40),binding=bindings.find(b=>b.id===name);
 const intent={contract_version:'process-operation-intent.v1',operation_id:id,binding_ref:name,binding_sha256:H(binding),input_sha256:H({}),preconditions_sha256:digest,authorization_sha256:null,
 authority_id:'fixture',scope_id:instance.scope_id,instance_id:instance.instance_id,instance_sha256:instance.instance_sha256,model_sha256:instance.model_sha256,occurrence_id:frame.occurrence_id,instance_revision:instance.revision};
 instance=advanceAgenticProcess(instance,{event_id:'intent_'+index,kind:'operation_intent',occurrence_id:frame.occurrence_id,intent});
 const record={operation_id:id,intent,phase:'staged',owner:null,results:[]};
 if(index<3){
  const output={outcome:'completed',effect_status:'no_effect',facts:{},observations:{}},receipt={contract_version:'process-operation-receipt.v1',receipt_id:'fixture_'+index,operation_id:id,intent_sha256:H(intent),authority_id:'fixture',outcome:'completed',effect_status:'no_effect',output_sha256:H(output),facts:{},evidence_refs:[{ref:'fixture:synthetic',sha256:H(output)}]};
  instance=advanceAgenticProcess(instance,{event_id:'result_'+index,kind:'operation_result',occurrence_id:frame.occurrence_id,receipt});
  Object.assign(record,{phase:'receipted',results:[{receipt,output}]});
 }
 records.push(record);
}
const entry={kind:'retained_session_delivery',version:3,boundary:'unanswered_integration_after_delivery',original_instance_sha256:instance.instance_sha256,
 original_configuration:{path:'origin.json',sha256:digest},finalization_operation_id:'op_'+'e'.repeat(40),pending_operation_id:records[3].operation_id};
const before=H({entry,instance,records}),boundary=assertPendingSessionIntegrationBoundary(entry,instance,records);let checks=1;
const proof={...boundary,original_instance_id:instance.instance_id,original_instance_sha256:instance.instance_sha256,original_configuration_sha256:digest,journals_sha256:digest,
 native_journal_sha256:digest,session_id:'S001',finalizer_sha256:digest,parent_delivery_proof_sha256:digest,pending_question_sha256:digest,pending_journal_sha256:digest,
 postimages_sha256:digest,finalization_operation_id:entry.finalization_operation_id,metadata_basis:'confirmed_postimages',question_unanswered:true,authorization_basis:'accepted-session-closure'};
assertRetainedSessionDeliveryEntry(entry);assertRetainedSessionDeliveryProof(proof);
const selection=selectStandardEntry({entry_point:entry,session:{session_id:'S001'},cycle:{cycle_id:'C001'}},null,retainedSessionDeliveryContinuation(proof));
assert.equal(selection.facts.mode_committing,true);assert.equal(selection.facts.retained_session_delivery_requested,true);assert.equal(selection.facts.session_branch_integration_requested,undefined);checks++;
for(const mutate of [
 e=>e.original_instance_sha256=digest,e=>e.pending_operation_id=records[0].operation_id,e=>e.choice='integrate-to-session',
 (_e,_i,r)=>r[3].phase='dispatched',(_e,_i,r)=>r[3].owner={actor_id:'foreign'},(_e,_i,r)=>r[3].results.push(r[0].results[0]),
 (_e,_i,r)=>r[0].results[0].receipt.effect_status='unknown',(_e,_i,r)=>r[1].results[0].output.outcome='blocked',
 (_e,_i,r)=>r[2].results.push(r[2].results[0]),(_e,_i,r)=>r.pop(),(_e,_i,r)=>r.push(r[0]),
 (_e,_i,r)=>r[1].intent.instance_id='foreign',(_e,i)=>i.events.pop(),
]){const x=structuredClone({entry,instance,records});mutate(x.entry,x.instance,x.records);assert.throws(()=>assertPendingSessionIntegrationBoundary(x.entry,x.instance,x.records));checks++;}
for(const field of ['parent_delivery_proof_sha256','pending_question_sha256','pending_journal_sha256','question_unanswered','authorization_basis']){
 const p=structuredClone(proof);delete p[field];assert.throws(()=>assertRetainedSessionDeliveryProof(p));checks++;
}
assert.throws(()=>assertRetainedSessionDeliveryProof({...proof,question_unanswered:false}));checks++;
for(const kind of ['entry','proof']){
 const schema=JSON.parse(fs.readFileSync(new URL('../../src/core/contracts/workflow-definition/standard-retained-session-delivery-'+kind+'.v3.schema.json',import.meta.url)));
 assert.deepEqual(validateJsonSchemaDefinition(schema,'#',{contractKind:'workflow-definition'}),[]);checks++;
}
assert.equal(H({entry,instance,records}),before);
console.log(JSON.stringify({status:'PASS',checks,scope:'unanswered-integration-boundary-with-real-reducer-and-synthetic-receipts',historical_authentication:'NOT_RUN',human_answer_created:false,native_calls:0}));
