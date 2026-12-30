import type { AnalyticsEvent } from "./model.ts";
import { DAY } from "./model.ts";
import { splitLocale } from "../i18n/routes.ts";
const languageNames={en:"English",fr:"French",es:"Spanish",de:"German",zh:"Chinese (Simplified)",ar:"Arabic",ja:"Japanese"};
const pageLanguage=(path:string)=>languageNames[splitLocale(path).locale];
export type PageVisit = {path:string; page:string; start:number; last:number; active:number; visible:number; elapsed:number; scroll:number; clicks:number; stores:number};
export type Journey = {id:string; start:number; last:number; source:string; medium:string; campaign:string; referrer:string; device:string; browser:string; os:string; country:string; language:string; active:number; visible:number; elapsed:number; clicks:number; stores:number; pages:PageVisit[]; events:AnalyticsEvent[]};
type Count = {name:string;count:number};
type PageStat = {path:string;views:number;active:number;visible:number;scroll:number;scrolled:number;deep:number;clicks:number;stores:number;entries:number;exits:number};
const count=(map:Map<string,number>,key:string,value=1)=>map.set(key,(map.get(key)||0)+value);
const ranked=(map:Map<string,number>):Count[]=>Array.from(map,([name,count])=>({name,count})).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name)).slice(0,100);
export function buildReport(events:AnalyticsEvent[],since:number,now=Date.now()){
  const unique=new Map<string,AnalyticsEvent>();
  for(const e of events)unique.set(e.id,e);
  const ordered=[...unique.values()].sort((a,b)=>a.at-b.at);
  const groups=new Map<string,AnalyticsEvent[]>();
  for(const e of ordered){const group=groups.get(e.session)||[];group.push(e);groups.set(e.session,group);}
  const journeys:Journey[]=[];
  for(const [id,list] of groups){
    const acquisition=list.find(e=>e.type==="page_view");
    const pages=new Map<string,PageVisit>();
    for(const e of list){
      let p=pages.get(e.page);
      if(!p){p={path:e.path,page:e.page,start:e.at-e.elapsed,last:e.at,active:0,visible:0,elapsed:0,scroll:0,clicks:0,stores:0};pages.set(e.page,p);}
      p.start=Math.min(p.start,e.at-e.elapsed);p.last=Math.max(p.last,e.at);
      p.active=Math.max(p.active,e.active);p.visible=Math.max(p.visible,e.visible);p.elapsed=Math.max(p.elapsed,e.elapsed);p.scroll=Math.max(p.scroll,e.scroll);
      if(["click","store_click","form_submit"].includes(e.type))p.clicks++;
      if(e.type==="store_click")p.stores++;
    }
    const visits=[...pages.values()].sort((a,b)=>a.start-b.start);
    const start=Math.max(0,visits[0].start),last=list[list.length-1].at;
    journeys.push({id,start,last,source:acquisition?.source||"Unknown",medium:acquisition?.medium||"unknown",campaign:acquisition?.campaign||"None",referrer:acquisition?.referrer||"None",device:acquisition?.device||"Unknown",browser:acquisition?.browser||"Unknown",os:acquisition?.os||"Unknown",country:acquisition?.country||"Unknown",language:pageLanguage(visits[0].path),
      active:visits.reduce((sum,p)=>sum+p.active,0),visible:visits.reduce((sum,p)=>sum+p.visible,0),elapsed:Math.max(0,last-start),clicks:visits.reduce((sum,p)=>sum+p.clicks,0),stores:visits.reduce((sum,p)=>sum+p.stores,0),pages:visits,events:list});
  }
  const languages=new Map<string,number>(),languageViews=new Map<string,number>(),languageStores=new Map<string,number>(),sources=new Map<string,number>(),mediums=new Map<string,number>(),campaigns=new Map<string,number>(),referrers=new Map<string,number>(),devices=new Map<string,number>(),browsers=new Map<string,number>(),oses=new Map<string,number>(),countries=new Map<string,number>(),actions=new Map<string,number>(),storePlatforms=new Map<string,number>(),storePlacements=new Map<string,number>(),storeSources=new Map<string,number>(),flows=new Map<string,number>(),eventTypes=new Map<string,number>();
  const pageStats=new Map<string,PageStat>();
  const daily=new Map<string,{date:string;sessions:number;views:number;stores:number}>();
  for(let t=Math.floor(since/DAY)*DAY;t<=now;t+=DAY){const date=new Date(t).toISOString().slice(0,10);daily.set(date,{date,sessions:0,views:0,stores:0});}
  let views=0,active=0,visible=0,elapsed=0,clicks=0,stores=0,storeSessions=0,engaged=0,scrolled=0,deep=0;
  for(const j of journeys){
    count(languages,j.language);count(sources,j.source);count(mediums,j.medium);count(campaigns,j.campaign);count(referrers,j.referrer);count(devices,j.device);count(browsers,j.browser);count(oses,j.os);count(countries,j.country);
    views+=j.pages.length;active+=j.active;visible+=j.visible;elapsed+=j.elapsed;clicks+=j.clicks;stores+=j.stores;
    if(j.stores){storeSessions++;count(storeSources,j.source,j.stores);}
    if(j.active>=10_000||j.pages.length>1||j.clicks>0)engaged++;
    const entry=j.pages[0]?.path,exit=j.pages.at(-1)?.path;
    const ds=daily.get(new Date(j.start).toISOString().slice(0,10));if(ds)ds.sessions++;
    j.pages.forEach((p,i)=>{
      count(languageViews,pageLanguage(p.path));
      const stat=pageStats.get(p.path)||{path:p.path,views:0,active:0,visible:0,scroll:0,scrolled:0,deep:0,clicks:0,stores:0,entries:0,exits:0};
      stat.views++;stat.active+=p.active;stat.visible+=p.visible;stat.scroll+=p.scroll;stat.clicks+=p.clicks;stat.stores+=p.stores;
      if(p.scroll>0){stat.scrolled++;scrolled++;}if(p.scroll>=75){stat.deep++;deep++;}
      if(i===0&&p.path===entry)stat.entries++;if(i===j.pages.length-1&&p.path===exit)stat.exits++;
      pageStats.set(p.path,stat);
      if(i>0)count(flows,j.pages[i-1].path+" → "+p.path);
      const day=daily.get(new Date(p.start).toISOString().slice(0,10));if(day)day.views++;
    });
    for(const e of j.events){
      count(eventTypes,e.type);
      if(["click","store_click","form_submit"].includes(e.type))count(actions,[e.label||e.type,e.destination,e.placement].filter(Boolean).join(" · "));
      if(e.type==="store_click"){
        count(languageStores,pageLanguage(e.path));
        count(storePlatforms,e.platform==="ios"?"Apple App Store":"Google Play");count(storePlacements,e.placement||"Unknown");
        const day=daily.get(new Date(e.at).toISOString().slice(0,10));if(day)day.stores++;
      }
    }
  }
  const total=journeys.length, ratio=(n:number,d:number)=>d?Math.round(n/d*1000)/10:0,avg=(n:number,d:number)=>d?Math.round(n/d):0;
  const recent=journeys.sort((a,b)=>b.last-a.last).slice(0,200).map(j=>({
    ...j,events:undefined,pages:j.pages.slice(0,30),pageCount:j.pages.length,eventCount:j.events.length,
  }));
  return {
    metrics:{sessions:total,views,avgActive:avg(active,total),avgVisible:avg(visible,total),avgElapsed:avg(elapsed,total),pagesPerSession:total?Math.round(views/total*10)/10:0,
      engagement:ratio(engaged,total),bounce:ratio(total-engaged,total),storeRate:ratio(storeSessions,total),clicks,stores,storeSessions,scrollRate:ratio(scrolled,views),deepScroll:ratio(deep,views),events:ordered.length,live:journeys.filter(j=>now-j.last<=120_000).length},
    daily:[...daily.values()],pages:[...pageStats.values()].sort((a,b)=>b.views-a.views).map(p=>({...p,avgActive:avg(p.active,p.views),avgVisible:avg(p.visible,p.views),avgScroll:avg(p.scroll,p.views),scrollRate:ratio(p.scrolled,p.views),deepRate:ratio(p.deep,p.views)})),
    languages:ranked(languages),languageViews:ranked(languageViews),languageStores:ranked(languageStores),sources:ranked(sources),mediums:ranked(mediums),campaigns:ranked(campaigns),referrers:ranked(referrers),devices:ranked(devices),browsers:ranked(browsers),oses:ranked(oses),countries:ranked(countries),actions:ranked(actions),storePlatforms:ranked(storePlatforms),storePlacements:ranked(storePlacements),storeSources:ranked(storeSources),flows:ranked(flows),eventTypes:ranked(eventTypes),recent,
    latest:ordered.slice(-100).reverse()
  };
}
export type AnalyticsReport = ReturnType<typeof buildReport>;
