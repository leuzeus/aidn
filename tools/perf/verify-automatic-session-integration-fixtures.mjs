import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createAutomaticSessionBranchIntegration } from '../../src/application/runtime/standard-session-branch-integration-automatic.mjs';
import { createStandardWorkflowArtifacts } from '../../src/application/runtime/standard-workflow-artifacts.mjs';
import { createProjectArtifactStore } from '../../src/application/runtime/project-artifact-store-service.mjs';
import { assertStandardOperationInput, assertStandardOperationOutput } from '../../src/core/workflow/standard-operation-contracts.mjs';
import { LOCAL_ARTIFACT_FENCE_PATH } from '../../src/application/runtime/local-artifact-resource-fence.mjs';
import { shadowHash as H } from '../../src/core/workflow/shadow-json.mjs';

const digest='a'.repeat(64),op=x=>'op_'+x.repeat(40),temp=fs.realpathSync(os.tmpdir()),roots=[];
const git=(root,...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8',windowsHide:true,stdio:'pipe'}).trim();
const put=(root,name,content)=>{const file=path.join(root,name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,content);};
function fixture(){
 const root=fs.mkdtempSync(path.join(temp,'aidn-automatic-integration-'));roots.push(root);
 const target='S001-example',source='feature/C001-example';
 git(root,'init','-b',target);git(root,'config','user.name','Fixture');git(root,'config','user.email','fixture@example.invalid');
 git(root,'config','core.autocrlf','false');git(root,'config','commit.gpgSign','false');
 put(root,'.aidn/config.json',JSON.stringify({version:1,runtime:{stateMode:'dual'}}));
 put(root,'.gitignore','.aidn/runtime/\n/docs/audit/'+LOCAL_ARTIFACT_FENCE_PATH+'\n');
 const names=['sessions/S001.md','cycles/C001-example/status.md','CURRENT-STATE.md','snapshots/context-snapshot.md'];
 for(const name of names)put(root,'docs/audit/'+name,'# Canonical fixture\n');
 const store=createProjectArtifactStore({targetRoot:root});
 try{for(const name of names)store.upsertArtifact({path:name,kind:'other',family:'normative',content_format:'utf8',content:'# Canonical fixture\n'});}finally{store.close();}
 put(root,'product.mjs','export const value=1;\n');git(root,'add','.');git(root,'commit','-m','test: session fixture');
 git(root,'switch','-c',source);put(root,'product.mjs','export const value=2;\n');git(root,'add','.');git(root,'commit','-m','test: retained delivery');
 const artifacts=createStandardWorkflowArtifacts({targetRoot:root}),head=git(root,'rev-parse','HEAD'),instance={instance_id:'fixture',instance_sha256:digest};
 let current=instance,material=digest,kind='accepted-session-closure';
 const readSource=async()=>({canonical:{session_id:'S001',session_path:names[0],cycle_id:'C001',cycle_path:names[1],source_branch:source,target_branch:target,
  delivery_operation_id:op('a'),delivery_output_sha256:digest,closure_operation_id:op('b'),closure_output_sha256:digest,material_sha256:digest,delivery_head:head,
  documents:names.map(name=>({ref:'audit:'+name,sha256:artifacts.read(name,{required:true}).sha256,metadata_sha256:artifacts.metadataHash(name)}))},
  authorization:{kind,source_operation_id:op('c'),source_sha256:digest,material_sha256:material}});
 const make=()=>createAutomaticSessionBranchIntegration({targetRoot:root,readSource,readCurrent:()=>current});
 return{root,head,instance,artifacts,target,source,make,readSource,setCurrent:x=>current=x,setMaterial:x=>material=x,setKind:x=>kind=x,
  input:{contract_version:'standard-session-branch-integrate-input.v3',delivery_operation_id:op('a'),closure_operation_id:op('b')}};
}
let checks=0;const test=async(name,fn)=>{await fn();checks++;console.log('PASS '+name);};
try{
 const f=fixture(),service=f.make();let prepared;
 await test('fixed closure capability prepares a read-only exact scope, without any Human answer',async()=>{
  const index=fs.readFileSync(path.join(f.root,'.git/index')),before=git(f.root,'status','--porcelain');
  prepared=await service.prepare(f.instance,f.input,op('e'));
  assert.equal(prepared.plan.authorization.kind,'accepted-session-closure');assert.equal(prepared.plan.authorization.scope_sha256,H(prepared.plan.review));
  assert.equal(prepared.plan.input.decision_operation_id,undefined);assert.equal(prepared.plan.decision_source_sha256,undefined);
  assert.deepEqual(fs.readFileSync(path.join(f.root,'.git/index')),index);assert.equal(git(f.root,'status','--porcelain'),before);assert.equal(f.artifacts.ownerPending(),false);
  assert.throws(()=>assertStandardOperationInput('session_branch_integrate',f.input));
 });
 await test('a caller cannot replace the fixed closure capability with a choice or fake Human source',async()=>{
  f.setKind('human-decision');await assert.rejects(service.prepare(f.instance,f.input,op('e')),{code:'STANDARD_SESSION_INTEGRATION_CLOSURE_AUTHORIZATION_REQUIRED'});f.setKind('accepted-session-closure');
  await assert.rejects(service.prepare(f.instance,{...f.input,choice:'integrate-to-session'},op('e')),{code:'STANDARD_SESSION_INTEGRATION_INPUT_INVALID'});
 });
 await test('changed closure material, instance and denied grant stop before the Git effect',async()=>{
  const options={write:true,expectPlan:prepared.plan_sha256,assertAuthorized(){}};
  f.setMaterial('b'.repeat(64));await assert.rejects(service.apply(f.instance,prepared,options),{code:'STANDARD_SESSION_INTEGRATION_PREVIEW_CHANGED',effect_status:'no_effect'});f.setMaterial(digest);
  f.setCurrent({...f.instance,instance_sha256:'b'.repeat(64)});await assert.rejects(service.apply(f.instance,prepared,options),{code:'STANDARD_SESSION_INTEGRATION_PREVIEW_CHANGED',effect_status:'no_effect'});f.setCurrent(f.instance);
  await assert.rejects(service.apply(f.instance,prepared,{...options,assertAuthorized(){throw Object.assign(Error('denied'),{code:'DENIED'});}}),{code:'DENIED',effect_status:'no_effect'});
  await assert.rejects(service.apply(f.instance,prepared,{expectPlan:prepared.plan_sha256,assertAuthorized(){}}),{code:'STANDARD_SESSION_INTEGRATION_EXPLICIT_EFFECT_REQUIRED'});
  assert.equal(git(f.root,'symbolic-ref','HEAD'),'refs/heads/'+f.source);assert.equal(f.artifacts.ownerPending(),false);
 });
 await test('dirty worktree refuses and a cold valid apply performs one actual local fast-forward',async()=>{
  const product=fs.readFileSync(path.join(f.root,'product.mjs'));put(f.root,'product.mjs','changed\n');
  await assert.rejects(service.apply(f.instance,prepared,{write:true,expectPlan:prepared.plan_sha256,assertAuthorized(){}}),{effect_status:'no_effect'});put(f.root,'product.mjs',product);
  const before=H(await f.readSource()),index=fs.readFileSync(path.join(f.root,'.git/index'));
  const result=await f.make().apply(f.instance,prepared,{write:true,expectPlan:prepared.plan_sha256,assertAuthorized(){}});
  assert.equal(result.outcome,'completed',JSON.stringify(result));assertStandardOperationOutput(result);assert.equal(result.effect_status,'confirmed');
  assert.equal(result.observations.authorization.kind,'accepted-session-closure');assert.equal(result.observations.decision_operation_id,undefined);
  assert.equal(git(f.root,'symbolic-ref','HEAD'),'refs/heads/'+f.target);assert.equal(git(f.root,'rev-parse',f.target),f.head);
  assert.deepEqual(fs.readFileSync(path.join(f.root,'.git/index')),index);assert.equal(H(await f.readSource()),before);assert.equal(f.artifacts.ownerPending(),false);
  await assert.rejects(f.make().apply(f.instance,prepared,{write:true,expectPlan:prepared.plan_sha256,assertAuthorized(){}}),{effect_status:'no_effect'});
 });
 await test('authority lost after the physical transaction leaves UNKNOWN with no positive fact and prevents repetition',async()=>{
  const g=fixture(),host=g.make(),p=await host.prepare(g.instance,g.input,op('f'));let crossed=false;
  const result=await host.apply(g.instance,p,{write:true,expectPlan:p.plan_sha256,assertAuthorized(){if(git(g.root,'symbolic-ref','HEAD')==='refs/heads/'+g.target){crossed=true;throw Object.assign(Error('expired'),{code:'EXPIRED'});}}});
  assert.equal(crossed,true);assert.equal(result.effect_status,'unknown');assert.equal(result.outcome,'reconciliation_required');assert.deepEqual(result.facts,{});assertStandardOperationOutput(result);
  assert.equal(git(g.root,'rev-parse',g.target),g.head);assert.equal(g.artifacts.ownerPending(),true);
  assert.equal((await host.prepare(g.instance,g.input,op('f'))).reason_code,'STANDARD_EFFECT_OWNER_RECONCILIATION_REQUIRED');
 });
 console.log(JSON.stringify({status:'PASS',checks,scope:'automatic-writer-with-actual-local-git-and-injected-closure-capability',human_answer_created:false,native_calls:0,remote_effects:0}));
}finally{for(const root of roots.reverse()){const real=fs.realpathSync(root);assert.equal(path.dirname(real),temp);assert(path.basename(real).startsWith('aidn-automatic-integration-'));fs.rmSync(real,{recursive:true,force:true});}}
