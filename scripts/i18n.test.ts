import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {randomUUID} from "node:crypto";
import {localeCodes,localizedPaths,pathFor,languageAlternates,hasTranslation,splitLocale,switchPath,featureSlugs,useCaseSlugs,guideSlugs} from "../lib/i18n/routes.ts";
import {features,useCases} from "../lib/product.ts";
import {publicPath,validateEvent} from "../lib/analytics/model.ts";
import {buildReport} from "../lib/analytics/report.ts";
test("all product pages and translated guide routes exist in each dictionary",()=>{
 assert.deepEqual([...featureSlugs].sort(),features.map(x=>x.slug).sort());
 assert.deepEqual([...useCaseSlugs].sort(),useCases.map(x=>x.slug).sort());
 let reference:string[]=[];
 for(const locale of localeCodes.slice(1)){
   const copy=JSON.parse(readFileSync(new URL("../lib/i18n/"+locale+".json",import.meta.url),"utf8"));
   const keys=Object.keys(copy).sort();
   if(!reference.length)reference=keys;else assert.deepEqual(keys,reference);
   assert(Object.values(copy).every(v=>typeof v==="string"&&v.trim().length>0));
   for(const slug of featureSlugs)for(const part of ["title","summary","detail"])assert(copy["f."+slug+"."+part]);
   for(const slug of useCaseSlugs)for(const part of ["title","summary","detail"])assert(copy["u."+slug+"."+part]);
   for(const slug of guideSlugs)for(const part of ["title","summary","intro","h1","p1","h2","p2","h3","p3"])assert(copy["g."+slug+"."+part]);
 }
});
test("locale URL helpers preserve paths and fall back honestly to English",()=>{
 for(const path of localizedPaths){
   const alternatives=languageAlternates("https://example.com",path)!;
   assert.equal(Object.keys(alternatives).length,8);
   for(const l of localeCodes){
     const target=pathFor(l,path);assert.equal(splitLocale(target).path,path);assert.equal(splitLocale(target).locale,l);
     assert.equal(switchPath("en",target),path);
   }
 }
 assert.equal(pathFor("fr","/privacy"),"/privacy");
 assert.equal(pathFor("ja","/blog/daily-couple-check-in"),"/blog/daily-couple-check-in");
 assert.equal(switchPath("ja","/blog/daily-couple-check-in"),"/ja/blog");
 assert.equal(switchPath("ar","/terms"),"/ar/support");
 assert.equal(switchPath("de","/fr/features/shared-journal"),"/de/features/shared-journal");
 assert.equal(languageAlternates("https://example.com","/privacy"),undefined);
 assert.equal(languageAlternates("https://example.com","/blog/daily-couple-check-in"),undefined);
 assert(!hasTranslation("/analytics"));
});
test("localized analytics routes are accepted, private and unlocalized routes rejected",()=>{
 for(const l of localeCodes)for(const path of localizedPaths)assert.equal(publicPath(pathFor(l,path)),pathFor(l,path));
 for(const path of ["/ar/analytics","/fr/api/analytics/admin","/xx/features","/ja/unknown","/zh/blog/daily-couple-check-in","/fr/terms"])assert.equal(publicPath(path),undefined);
 const now=Date.now();
 const raw={id:randomUUID(),session:randomUUID(),page:randomUUID(),at:now,path:"/ar/features/shared-journal",type:"page_view",elapsed:0,visible:0,active:0,scroll:0};
 const view=validateEvent(raw,now)!;
 const store=validateEvent({...raw,id:randomUUID(),type:"store_click",platform:"ios"},now)!;
 assert(view);assert(store);
 const report=buildReport([view,store],now-1000,now+10);
 assert.equal(report.languages[0].name,"Arabic");assert.equal(report.languageViews[0].count,1);assert.equal(report.languageStores[0].count,1);
});
