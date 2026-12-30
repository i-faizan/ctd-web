/* eslint-disable @typescript-eslint/no-require-imports -- compiled Next.js handlers are CommonJS */
// Compiled route integration test: mock every external Firebase request.
// This script never creates users, reads real events or deletes live data.
const assert = require("node:assert/strict");
const {randomUUID} = require("node:crypto");
const {join,resolve} = require("node:path");
globalThis.AsyncLocalStorage ||= require("node:async_hooks").AsyncLocalStorage;
const {NextRequest} = require("next/server");
const root=resolve(__dirname,"..");
const origin="http://localhost:3000", collection="ctd_web_analytics_batches_v1", controls="ctd_web_analytics_control_v1";
const mockGuest="header."+Buffer.from(JSON.stringify({sub:"mockVisitor"})).toString("base64url")+".signature";
const mockAdmin="mockAdminToken";
const oldFetch=globalThis.fetch;
const docs=new Map(),markers=new Map();
const docRoot="projects/thecoupleapp-9/databases/(default)/documents";
const other=docRoot+"/site_analytics_batches_v1/untouched";
docs.set(other,{name:other,fields:{}});
let verified=false;
const ok=(data={})=>Response.json(data);
const rejected=(code,status)=>Response.json({error:{status:code,message:code}},{status});
function value(v){return v?.integerValue!==undefined?Number(v.integerValue):v?.timestampValue!==undefined?Date.parse(v.timestampValue):v?.stringValue;}
globalThis.fetch=async (input,init={})=>{
 const url=String(input),body=init.body?JSON.parse(String(init.body)):undefined;
 const auth=init.headers?.Authorization;
 if(url.includes("identitytoolkit.googleapis.com")){
   if(url.includes("accounts:signInWithPassword"))return body.email==="support@memvey.com"&&body.password==="test-password"?ok({idToken:mockAdmin,localId:"testAdmin",expiresIn:"3600"}):rejected("INVALID_LOGIN_CREDENTIALS",400);
   if(url.includes("accounts:lookup"))return body.idToken===mockAdmin?ok({users:[{email:"support@memvey.com",emailVerified:verified}]}):rejected("INVALID_ID_TOKEN",401);
   if(url.includes("accounts:sendOobCode"))return ok();
 }
 if(!url.includes("firestore.googleapis.com"))throw new Error("Unexpected external request");
 if(url.endsWith(":commit")){
   for(const w of body.writes){
     const name=w.delete||w.update.name;
     assert.ok(name.startsWith(docRoot+"/"+collection+"/")||name.startsWith(docRoot+"/"+controls+"/"),"CTD route must never access TheCoupleApp collection");
     if(w.delete || name.includes("/"+controls+"/"))assert.equal(auth,"Bearer "+mockAdmin);
     else {assert.equal(auth,"Bearer "+mockGuest);if(docs.has(name))return rejected("ALREADY_EXISTS",409);}
     if(!w.delete&&!name.includes("/"+controls+"/")&&value(w.update.fields.at)<=(markers.get(controls)||0))return rejected("PERMISSION_DENIED",403);
   }
   for(const w of body.writes){
     if(w.delete){docs.delete(w.delete);continue;}
     if(w.update.name.includes("/"+controls+"/")){markers.set(controls,value(w.update.fields.deletedBefore));continue;}
     docs.set(w.update.name,{name:w.update.name,fields:{...w.update.fields,receivedAt:{timestampValue:new Date().toISOString()}}});
   }
   return ok({writeResults:[]});
 }
 assert.equal(auth,"Bearer "+mockAdmin);
 if(url.includes("/"+controls+"/retention"))return markers.has(controls)?ok({fields:{deletedBefore:{integerValue:String(markers.get(controls))}}}):rejected("NOT_FOUND",404);
 if(url.endsWith(":runQuery")){
   const query=body.structuredQuery;
   assert.equal(query.from[0].collectionId,collection);
   const filter=query.where.fieldFilter;
   const matches=[...docs.values()].filter(d=>d.name.includes("/"+collection+"/")).filter(d=>{
     const actual=value(d.fields[filter.field.fieldPath]),target=value(filter.value);
     return filter.op==="EQUAL"?actual===target:filter.op==="LESS_THAN_OR_EQUAL"?actual<=target:actual>=target;
   });
   return ok(matches.slice(0,query.limit).map(document=>({document})));
 }
 throw new Error("Unexpected Firebase request");
};
async function run(){
 const collect=require(join(root,".next/server/app/api/analytics/collect/route.js")).routeModule.userland;
 const admin=require(join(root,".next/server/app/api/analytics/admin/route.js")).routeModule.userland;
 const session=randomUUID(),page=randomUUID(),now=Date.now();
 const view={id:randomUUID(),session,page,at:now,path:"/fr",type:"page_view",elapsed:0,visible:0,active:0,scroll:0,source:"test campaign",medium:"email",device:"desktop"};
 const scroll={...view,id:randomUUID(),at:now+1,type:"scroll",scroll:75,elapsed:1000,visible:1000,active:1000};
 const store={...view,id:randomUUID(),at:now+2,type:"store_click",platform:"android",placement:"hero",elapsed:2000,visible:2000,active:2000};
 const proxy={Origin:"https://coupletodo.com",Host:"coupletodo.com","X-Forwarded-Host":"coupletodo.com","X-Forwarded-Proto":"https","Sec-Fetch-Site":"same-origin"};
 const client=(events,headers={},token=mockGuest)=>new Request(origin+"/api/analytics/collect",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json",...headers},body:JSON.stringify({events,token})});
 const adminPost=(body,cookie="",headers={})=>new NextRequest(origin+"/api/analytics/admin",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json",Cookie:cookie,...headers},body:JSON.stringify(body)});
 const adminGet=(cookie="",suffix="")=>new NextRequest(origin+"/api/analytics/admin?days=7"+suffix,{headers:{Cookie:cookie}});
 assert.equal((await admin.GET(adminGet())).status,401);
 assert.equal((await collect.POST(client([view],{Origin:"https://wrong.example"}))).status,403);
 assert.equal((await collect.POST(client([view],{"sec-gpc":"1"}))).status,403);
 assert.equal((await collect.POST(client([view],{},""))).status,401);
 assert.equal((await collect.POST(client([{...view,path:"/analytics"}]))).status,400);
 assert.equal((await collect.POST(client([{...view,path:"/ar/analytics"}]))).status,400);
 assert.equal((await collect.POST(client([view,scroll,store],proxy))).status,200);
 assert.equal((await collect.POST(client([view,scroll,store]))).status,200);
 assert.equal((await admin.POST(adminPost({action:"login",email:"support@memvey.com",password:"wrong"}))).status,401);
 assert.equal((await admin.POST(adminPost({action:"login",email:"support@memvey.com",password:"test-password"}))).status,412);
 assert.equal((await admin.POST(adminPost({action:"verify",email:"support@memvey.com",password:"test-password"}))).status,200);
 verified=true;
 const login=await admin.POST(adminPost({action:"login",email:"support@memvey.com",password:"test-password"},"",proxy));
 assert.equal(login.status,200);const setCookie=login.headers.get("set-cookie");assert.match(setCookie,/ctd_web_analytics_admin=/);assert.match(setCookie,/HttpOnly/i);assert.match(setCookie,/SameSite=strict/i);assert.match(setCookie,/; Secure/i);
 const cookie=setCookie.split(";")[0];
 let report=await (await admin.GET(adminGet(cookie))).json();
 assert.equal(report.storage,"Firebase Firestore");assert.equal(report.report.metrics.sessions,1);assert.equal(report.report.languages[0].name,"French");assert.equal(report.report.metrics.events,3);assert.equal(report.report.metrics.stores,1);assert.equal(report.report.metrics.deepScroll,100);assert.equal(report.report.metrics.avgActive,2000);
 assert.equal((await (await admin.GET(adminGet(cookie,"&session="+session))).json()).total,3);
 assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"DELETE",password:"test-password"}))).status,401);
 assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"wrong",password:"test-password"},cookie))).status,400);
 assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"DELETE",password:"test-password"},cookie,{Origin:"https://wrong.example"}))).status,403);
 assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"DELETE",password:"test-password"},cookie))).status,200);
 assert.equal((await collect.POST(client([view,scroll,store]))).status,403);
 report=await (await admin.GET(adminGet(cookie))).json();
 assert.equal(report.report.metrics.events,0);assert.equal(docs.size,1);assert.ok(docs.has(other));
 assert.equal((await admin.POST(adminPost({action:"logout"},cookie))).status,200);
 assert.equal((await admin.GET(adminGet())).status,401);
 console.log("PASS: compiled Firebase ingestion, private dashboard, verified email, reports, localized paths, same-origin, delete reauthentication, independent collections and late-event suppression.");
}
run().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>{globalThis.fetch=oldFetch;});
