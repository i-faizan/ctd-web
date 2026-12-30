/* eslint-disable @typescript-eslint/no-require-imports -- compiled Next.js handlers are CommonJS */

// Exercise the compiled Next.js handlers directly without binding a server port.
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { mkdtempSync, rmSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { resolve, join } = require("node:path");
globalThis.AsyncLocalStorage ||= require("node:async_hooks").AsyncLocalStorage;
const { NextRequest } = require("next/server");
const root=resolve(__dirname,"..");
const temp=mkdtempSync(join(tmpdir(),"memvey-analytics-"));
const origin="http://localhost:3000";
const original=process.cwd();
const proxyHeaders={Origin:"https://memvey.example",Host:"memvey.example","X-Forwarded-Host":"memvey.example","X-Forwarded-Proto":"https","Sec-Fetch-Site":"same-origin"};
async function run(){
  // Never touch real analytics or a configured remote store.
  for(const key of ["VERCEL","UPSTASH_REDIS_REST_URL","UPSTASH_REDIS_REST_TOKEN","KV_REST_API_URL","KV_REST_API_TOKEN"])delete process.env[key];
  process.chdir(temp);
  const collect=require(join(root,".next/server/app/api/analytics/collect/route.js")).routeModule.userland;
  const admin=require(join(root,".next/server/app/api/analytics/admin/route.js")).routeModule.userland;
  const session=randomUUID(),page=randomUUID(),now=Date.now();
  const view={id:randomUUID(),session,page,at:now,path:"/fr",type:"page_view",elapsed:0,visible:0,active:0,scroll:0,source:"test campaign",medium:"email",device:"desktop"};
  const scroll={...view,id:randomUUID(),at:now+1,type:"scroll",scroll:75,elapsed:1000,visible:1000,active:1000};
  const store={...view,id:randomUUID(),at:now+2,type:"store_click",platform:"android",placement:"hero",elapsed:2000,visible:2000,active:2000};
  const client=(body,headers={})=>new Request(origin+"/api/analytics/collect",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json",...headers},body:JSON.stringify({events:body})});
  const adminPost=(body,cookie="",headers={})=>new NextRequest(origin+"/api/analytics/admin",{method:"POST",headers:{Origin:origin,"Content-Type":"application/json",Cookie:cookie,...headers},body:JSON.stringify(body)});
  const adminGet=(cookie="",suffix="")=>new NextRequest(origin+"/api/analytics/admin?days=7"+suffix,{headers:{Cookie:cookie}});
  assert.equal((await admin.GET(adminGet())).status,401);
  assert.equal((await collect.POST(client([view],{Origin:"https://wrong.example"}))).status,403);
  assert.equal((await collect.POST(client([{...view,path:"/analytics"}]))).status,400);
  assert.equal((await collect.POST(client([{...view,path:"/ar/analytics"}]))).status,400);
  assert.equal((await collect.POST(client([view,scroll,store],proxyHeaders))).status,200);
  assert.equal((await collect.POST(client([view,scroll,store]))).status,200);
  assert.equal((await admin.POST(adminPost({action:"login",email:"support@memvey.com",password:"wrong"}))).status,401);
  const login=await admin.POST(adminPost({action:"login",email:"support@memvey.com",password:"123456"},"",proxyHeaders));
  assert.equal(login.status,200);const setCookie=login.headers.get("set-cookie");assert.match(setCookie,/HttpOnly/i);assert.match(setCookie,/SameSite=strict/i);assert.match(setCookie,/; Secure/i);
  const cookie=setCookie.split(";")[0];
  let report=await (await admin.GET(adminGet(cookie))).json();
  assert.equal(report.storage,"local");assert.equal(report.report.metrics.sessions,1);assert.equal(report.report.languages[0].name,"French");assert.equal(report.report.metrics.events,3);assert.equal(report.report.metrics.stores,1);assert.equal(report.report.metrics.deepScroll,100);assert.equal(report.report.metrics.avgActive,2000);
  assert.equal((await (await admin.GET(adminGet(cookie,"&session="+session))).json()).total,3);
  assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"DELETE",password:"123456"}))).status,401);
  assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"wrong",password:"123456"},cookie))).status,400);
  assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"DELETE",password:"123456"},cookie,{Origin:"https://wrong.example"}))).status,403);
  assert.equal((await admin.POST(adminPost({action:"delete",confirmation:"DELETE",password:"123456"},cookie))).status,200);
  assert.equal((await collect.POST(client([view,scroll,store]))).status,200);
  report=await (await admin.GET(adminGet(cookie))).json();
  assert.equal(report.report.metrics.events,0);
  assert.equal((await admin.POST(adminPost({action:"logout"},cookie))).status,200);
  assert.equal((await admin.GET(adminGet(cookie))).status,401);
  console.log("PASS: compiled ingestion, direct and proxied same-origin checks, deduplication, login, admin authorization, session report, deletion, late-event suppression, logout.");
}
run().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>{process.chdir(original);rmSync(temp,{force:true,recursive:true});});
