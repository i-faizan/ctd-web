import {test} from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {validateEvent, sourceFrom, publicPath, type AnalyticsEvent} from "../lib/analytics/model.ts";
import {buildReport} from "../lib/analytics/report.ts";
const now=Date.now();
const session=randomUUID(),page=randomUUID();
const event=(overrides:Partial<AnalyticsEvent>={}):AnalyticsEvent=>({id:randomUUID(),session,page,at:now,path:"/",type:"page_view",elapsed:0,visible:0,active:0,scroll:0,...overrides});
test("only public page paths, known types and sanitized fields",()=>{
 assert.equal(publicPath("/analytics"),undefined);
 assert.equal(publicPath("/blog/private-couples-journal?secret=1"),undefined);
 assert.equal(validateEvent(event({path:"/analytics"}),now),null);
 const input={...event({source:"google",campaign:"person@example.com",elapsed:1000,visible:2000,active:5000,scroll:900}),privateText:"not allowed",rawIP:"127.0.0.1"};
 const clean=validateEvent(input,now,"MY")!;
 assert.equal(clean.active,1000);assert.equal(clean.visible,1000);assert.equal(clean.scroll,100);assert.equal(clean.campaign,undefined);assert.equal(clean.country,"MY");assert.equal("privateText" in clean,false);assert.equal("rawIP" in clean,false);
});
test("classifies sources and preserves campaign attribution",()=>{
 assert.equal(sourceFrom("www.google.com").medium,"organic search");
 assert.equal(sourceFrom("l.instagram.com").medium,"social");
 assert.equal(sourceFrom(undefined).source,"Direct / unknown");
 assert.equal(sourceFrom("www.google.com","summer","email").medium,"email");
});
test("journeys, time snapshots, deduplication, scroll and store conversion",()=>{
 const first=event({source:"search",medium:"organic search"});
 const progress=event({type:"page_progress",at:now+10000,elapsed:10000,visible:10000,active:9000,scroll:75});
 const exit=event({type:"page_exit",at:now+15000,elapsed:15000,visible:14000,active:12000,scroll:80});
 const second=event({path:"/download",page:randomUUID(),at:now+15000});
 const store=event({type:"store_click",platform:"ios",path:"/download",page:second.page,at:now+17000,elapsed:2000,visible:2000,active:2000,placement:"hero"});
 const report=buildReport([first,progress,progress,exit,second,store],now-1000,now+18000);
 assert.equal(report.metrics.sessions,1);assert.equal(report.metrics.views,2);assert.equal(report.metrics.events,5);assert.equal(report.metrics.avgActive,14000);assert.equal(report.metrics.avgVisible,16000);assert.equal(report.metrics.storeRate,100);assert.equal(report.metrics.deepScroll,50);assert.equal(report.flows[0].name,"/ → /download");
});
test("each published locale is accepted and private/unknown paths are rejected",()=>{
 for(const path of ["/","/fr","/zh/blog/best-couple-apps","/ja/features/shared-journal","/ar/use-cases/busy-couples","/privacy","/blog/mental-load-in-relationships"])assert.equal(publicPath(path),path);
 for(const path of ["/analytics","/fr/analytics","/ja/blog/mental-load-in-relationships","/blog/unknown-private-slug","/en","/api/analytics/admin"])assert.equal(publicPath(path),undefined);
 assert.equal(validateEvent(event({source:"Direct / unknown"}),now)?.source,"Direct / unknown");
});
