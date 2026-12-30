import {test} from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {anonymousSignIn, signIn, lookupAdmin, encodeFields, decodeFields, tokenUid, FirebaseError} from "../lib/analytics/firebase.ts";
import {appendEvents,readEvents,clearEvents} from "../lib/analytics/storage.ts";
import type {AnalyticsEvent} from "../lib/analytics/model.ts";
import {EVENTS_COLLECTION,CONTROL_COLLECTION} from "../lib/analytics/firebase-config.ts";
const now=Date.now();
const event:AnalyticsEvent={id:randomUUID(),page:randomUUID(),session:randomUUID(),path:"/",type:"page_view",at:now,active:0,visible:0,elapsed:0,scroll:0,source:"Direct / unknown"};
const token="test."+Buffer.from(JSON.stringify({sub:"mockVisitor"})).toString("base64url")+".test";
test("Firebase data encoding preserves numbers, timestamps, event arrays, undefined removal and guest document path UID",()=>{
 assert.deepEqual(decodeFields(encodeFields({events:[event],date:new Date(now),missing:undefined})),{events:[event],date:now});
 assert.equal(tokenUid(token),"mockVisitor");assert.equal(tokenUid("nonsense"),undefined);
});
test("Firebase REST auth, collector, filtered report and delete use Firebase ID tokens and no service credentials",async t=>{
 let marker=0,docs:{name:string;fields:ReturnType<typeof encodeFields>}[]=[];
 const previous={...event,id:randomUUID(),at:now-1000};
 const authCalls:string[]=[];
 t.mock.method(globalThis,"fetch",async(input:RequestInfo|URL,init?:RequestInit)=>{
  const url=String(input),body=init?.body?JSON.parse(String(init.body)):undefined;
  if(url.includes("identitytoolkit.googleapis.com")){
   authCalls.push(url.split("accounts:")[1].split("?")[0]);
   if(url.includes("accounts:signUp"))return Response.json({idToken:token,localId:"mockVisitor",expiresIn:"3600"});
   if(url.includes("accounts:signInWithPassword"))return Response.json({idToken:"mockAdminToken",email:"support@memvey.com",localId:"mockAdmin",expiresIn:"3600"});
   if(url.includes("accounts:lookup"))return Response.json({users:[{email:"support@memvey.com",emailVerified:true}]});
  }
  assert.match(String((init?.headers as Record<string,string>)?.Authorization),/^Bearer /);
  if(url.endsWith(":commit")){
   for(const w of body.writes){
    if(w.delete){docs=docs.filter(d=>d.name!==w.delete);continue;}
    if(w.update.name.includes(CONTROL_COLLECTION)){marker=Number(w.update.fields.deletedBefore.integerValue);continue;}
    if(docs.some(d=>d.name===w.update.name))return Response.json({error:{status:"ALREADY_EXISTS",message:"already exists"}},{status:409});
    docs.push({name:w.update.name,fields:{...w.update.fields,receivedAt:{timestampValue:new Date(now).toISOString()}}});
   }
   return Response.json({writeResults:[]});
  }
  if(url.includes(CONTROL_COLLECTION)){
   if(!marker)return Response.json({error:{status:"NOT_FOUND"}},{status:404});
   return Response.json({name:"marker",fields:encodeFields({deletedBefore:marker})});
  }
  if(url.endsWith(":runQuery")){
   const where=body.structuredQuery.where.fieldFilter;
   const matches=docs.filter(d=>{
    const v=decodeFields(d.fields);
    return where.field.fieldPath==="session"?v.session===where.value.stringValue:where.field.fieldPath==="receivedAt"?Number(v.receivedAt)<=Date.parse(where.value.timestampValue):Number(v.at)>=Number(where.value.integerValue);
   });
   return Response.json(matches.map(document=>({document})));
  }
  throw new Error("Unexpected request "+url);
 });
 const visitor=await anonymousSignIn();assert.equal(visitor.idToken,token);
 const admin=await signIn("support@memvey.com","test-password");assert.deepEqual(await lookupAdmin(admin.idToken),{allowed:true,verified:true});
 await appendEvents(visitor.idToken,[event,previous]);assert.equal(docs.length,2);
 await appendEvents(visitor.idToken,[event]);assert.equal(docs.length,2);
 const report=await readEvents(admin.idToken,now-2000);assert.equal(report.events.length,2);
 const detail=await readEvents(admin.idToken,now-2000,event.session);assert.equal(detail.events.length,2);
 assert.ok(docs.every(d=>d.name.includes(EVENTS_COLLECTION)));
 const result=await clearEvents(admin.idToken);assert.equal(result.deleted,2);assert.equal(result.remaining,false);
 assert.equal((await readEvents(admin.idToken,now-2000)).events.length,0);
 assert.deepEqual(authCalls,["signUp","signInWithPassword","lookup"]);
 await assert.rejects(()=>appendEvents("invalid",[event]),FirebaseError);
});
