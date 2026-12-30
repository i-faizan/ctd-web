"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { firebaseConfig } from "@/lib/analytics/firebase-config";
import { publicPath, safeHost, safeLabel, sourceFrom, MAX_BATCH, type AnalyticsEvent, type EventType } from "@/lib/analytics/model";

const OPT_OUT = "memvey-analytics-opt-out";
const LEGACY = "memvey-analytics-consent";
const PREF_EVENT = "memvey-analytics-preference";
const ENDPOINT = "/api/analytics/collect";
const PERIOD = 15_000;
const IDLE = 60_000;
let optedOutInMemory = false;
function disabled() {
  try { return optedOutInMemory || navigator.doNotTrack === "1" || localStorage.getItem(OPT_OUT) === "yes" || localStorage.getItem(LEGACY) === "denied" || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl === true; }
  catch { return optedOutInMemory || navigator.doNotTrack === "1" || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl === true; }
}
type Page = {id:string; path:string; started:number; active:number; visible:number; last:number; lastInput:number; scroll:number; checkpoint:number; focused:boolean; shown:boolean};
function context() {
  const url = new URL(location.href);
  let referrer: string | undefined;
  try { const ref = new URL(document.referrer); if (ref.origin !== location.origin) referrer = safeHost(ref.hostname); } catch {}
  const source = safeLabel(url.searchParams.get("utm_source")), medium = safeLabel(url.searchParams.get("utm_medium")), campaign = safeLabel(url.searchParams.get("utm_campaign"));
  const ua = navigator.userAgent;
  const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "tablet" : /Mobile|iPhone|Android/i.test(ua) ? "mobile" : "desktop";
  const browser = /Edg/i.test(ua) ? "Edge" : /OPR|Opera/i.test(ua) ? "Opera" : /Firefox|FxiOS/i.test(ua) ? "Firefox" : /Chrome|CriOS/i.test(ua) ? "Chrome" : /Safari/i.test(ua) ? "Safari" : "Other";
  const os = /iPhone|iPad|iPod/.test(ua) || (device === "tablet" && /Macintosh/.test(ua)) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Macintosh/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Other";
  return {...sourceFrom(referrer, source, medium), campaign, referrer, device:device as AnalyticsEvent["device"], browser, os};
}
class Tracker {
  private session = "";
  private acquisition: ReturnType<typeof context> | undefined;
  private page: Page | undefined;
  private queue: AnalyticsEvent[] = [];
  private sending = false;
  private pendingBatch: AnalyticsEvent[] | undefined;
  private idToken: string | undefined;
  private tokenExpires = 0;
  private retryAfter = 0;
  private async visitorToken() {
    if(this.idToken && this.tokenExpires > Date.now()+60_000)return this.idToken;
    if(disabled()||Date.now()<this.retryAfter)return;
    try {
      // Authenticate the anonymous tab directly with Firebase rather than
      // concentrating all account-creation requests on Vercel's egress IP.
      const res=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key="+firebaseConfig.apiKey,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({returnSecureToken:true}),cache:"no-store",credentials:"omit",referrerPolicy:"strict-origin-when-cross-origin"});
      if(!res.ok){this.retryAfter=Date.now()+60_000;return;}
      const data=await res.json() as {idToken?:string;expiresIn?:string};
      if(disabled()||!data.idToken)return;
      this.idToken=data.idToken;
      this.tokenExpires=Date.now()+Math.min(3600,Number(data.expiresIn)||3600)*1000;
      return this.idToken;
    }catch{this.retryAfter=Date.now()+60_000;return;}
  }
  private timer: number | undefined;
  private scrollTimer: number | undefined;
  private clock() { return performance.now(); }
  private account() {
    const p = this.page; if (!p) return;
    const now = this.clock();
    if (p.shown) {
      p.visible += Math.max(0, now - p.last);
      if (p.focused) p.active += Math.max(0, Math.min(now, p.lastInput + IDLE) - p.last);
    }
    p.last = now;
  }
  private emit(type: EventType, fields: Partial<AnalyticsEvent> = {}) {
    const p = this.page; if (!p || disabled()) return;
    this.account();
    this.queue.push({id:crypto.randomUUID(),session:this.session,page:p.id,at:Date.now(),path:p.path,type,
      active:Math.round(p.active),visible:Math.round(p.visible),elapsed:Math.round(this.clock()-p.started),scroll:p.scroll,...fields});
    if (this.queue.length >= MAX_BATCH) void this.flush();
    if (this.queue.length > 400) this.queue.splice(0, this.queue.length - 400);
  }
  private async flush(beacon = false) {
    if(disabled()){this.queue=[];this.pendingBatch=undefined;this.idToken=undefined;return;}
    if(!this.queue.length||Date.now()<this.retryAfter)return;
    if(beacon&&this.idToken&&this.tokenExpires>Date.now()){
      // The ID token is only a write-only anonymous credential; in-flight
      // batches may be repeated, which the deterministic batch ID handles.
      while(this.queue.length||this.pendingBatch){
        const batch=this.pendingBatch||this.queue.slice(0,MAX_BATCH).filter(e=>e.session===this.queue[0].session);
        this.pendingBatch=undefined;
        const body=JSON.stringify({token:this.idToken,events:batch});
        if(!navigator.sendBeacon?.(ENDPOINT,new Blob([body],{type:"application/json"}))){
          void fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true}).catch(()=>{});
        }
        const ids=new Set(batch.map(e=>e.id));this.queue=this.queue.filter(e=>!ids.has(e.id));
      }
      return;
    }
    if(this.sending)return;
    this.sending=true;
    try{
      const token=await this.visitorToken();
      if(!token||disabled()||!this.queue.length)return;
      const batch=this.pendingBatch||this.queue.slice(0,MAX_BATCH).filter(e=>e.session===this.queue[0].session);
      this.pendingBatch=batch;
      const response=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token,events:batch}),keepalive:true});
      if(response.status===401){this.idToken=undefined;this.tokenExpires=0;}
      if(response.ok||[400,403,413,429].includes(response.status)){
        const ids=new Set(batch.map(e=>e.id));this.queue=this.queue.filter(e=>!ids.has(e.id));
        if(this.pendingBatch===batch)this.pendingBatch=undefined;
      }
      if(!response.ok&&![400,413].includes(response.status))this.retryAfter=Date.now()+60_000;
    }catch{this.retryAfter=Date.now()+60_000;}finally{this.sending=false;}
  }
  navigate(raw: string) {
    const path = publicPath(raw);
    if (!path || disabled()) { this.stop(); return; }
    if (this.page?.path === path) return;
    if (this.page) this.emit("page_exit");
    if (!this.session) { this.session = crypto.randomUUID(); this.acquisition = context(); }
    const now = this.clock();
    this.page = {id:crypto.randomUUID(),path,started:now,active:0,visible:0,last:now,lastInput:now,scroll:0,checkpoint:0,focused:document.hasFocus(),shown:!document.hidden};
    this.emit("page_view",this.acquisition);
    void this.flush();
  }
  private measureScroll = () => {
    const p = this.page; if (!p) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (max <= 8) return;
    const depth = Math.round(Math.max(0,Math.min(100,scrollY/max*100)));
    p.scroll = Math.max(p.scroll,depth);
    const checkpoint = Math.floor(p.scroll/25)*25;
    if (checkpoint > p.checkpoint) { p.checkpoint = checkpoint; this.emit("scroll"); }
  };
  private scrolling = () => { this.activity(); if (this.scrollTimer === undefined) this.scrollTimer = window.setTimeout(()=>{this.scrollTimer=undefined;this.measureScroll();},120); };
  private activity = () => { if(this.page){this.account();this.page.lastInput=this.clock();} };
  private visibility = () => {
    const p = this.page; if (!p) return;
    this.account(); p.shown=!document.hidden;p.focused=document.hasFocus();
    if(p.shown)p.lastInput=this.clock();
    this.emit("visibility",{state:p.shown?"visible":"hidden"}); if(!p.shown)void this.flush(true);
  };
  private focus = () => { this.account(); if(this.page){this.page.focused=document.hasFocus(); if(this.page.focused)this.page.lastInput=this.clock();} };
  private click = (event: MouseEvent) => {
    if (!this.page || !(event.target instanceof Element)) return;
    if(event.target.closest("[data-analytics-ignore]")) return;
    const element = event.target.closest<HTMLElement>("a[href],button,summary,[role=button],input[type=button],input[type=submit]");
    if(!element)return;
    this.activity();
    const d = element.dataset;
    let destination = safeLabel(d.destination);
    let platform: AnalyticsEvent["platform"];
    const link = element.closest<HTMLAnchorElement>("a[href]");
    if(link) {
      try {
        const url = new URL(link.href,location.href);
        if(url.protocol==="http:"||url.protocol==="https:"){
          destination = destination || (url.origin===location.origin ? (publicPath(url.pathname) ? publicPath(url.pathname) + (["#features","#how-it-works","#download","#main"].includes(url.hash) ? url.hash : "") : "internal") : safeHost(url.hostname));
          if(url.hostname==="apps.apple.com") platform="ios";
          if(url.hostname==="play.google.com") platform="android";
        } else if(url.protocol==="mailto:")destination="email support";
      }catch{}
    }
    const placement = safeLabel(d.placement) || safeLabel(element.closest<HTMLElement>("[data-analytics-placement]")?.dataset.analyticsPlacement) || (element.closest("header") ? "header" : element.closest("footer") ? "footer" : "content");
    const label = safeLabel(d.analytics) || safeLabel(d.analyticsLabel) || (element.matches("summary")?"FAQ toggle":element.matches("a")?"link":element.matches("button")?"button":"control");
    this.emit(platform?"store_click":"click",{label,placement,destination,platform});
    if(platform || link)void this.flush();
  };
  private submit = (event: SubmitEvent) => {
    if(event.target instanceof Element && !event.target.closest("[data-analytics-ignore]")) this.emit("form_submit",{label:safeLabel((event.target as HTMLElement).dataset.analyticsLabel)||"form",placement:"content"});
  };
  private hide = () => { this.measureScroll(); this.emit("page_exit");void this.flush(true);this.page=undefined; };
  private show = (e: PageTransitionEvent) => { if(e.persisted)this.navigate(location.pathname); };
  start() {
    if(this.timer!==undefined)return;
    document.addEventListener("click",this.click,true);
    document.addEventListener("auxclick",this.click,true);
    document.addEventListener("submit",this.submit,true);
    document.addEventListener("visibilitychange",this.visibility);
    window.addEventListener("focus",this.focus);window.addEventListener("blur",this.focus);
    window.addEventListener("scroll",this.scrolling,{passive:true});
    window.addEventListener("pointerdown",this.activity,{passive:true});
    window.addEventListener("keydown",this.activity);
    window.addEventListener("pagehide",this.hide);window.addEventListener("pageshow",this.show);
    this.timer=window.setInterval(()=>{
      if(this.page && !document.hidden){
        this.measureScroll();const now=this.clock();
        if(now-this.page.lastInput<=IDLE+PERIOD)this.emit("page_progress");
      }
      void this.flush();
    },PERIOD);
  }
  stop() {
    if(this.page && !disabled()){this.emit("page_exit");void this.flush(true);}
    this.page=undefined;this.session="";this.acquisition=undefined;
    if(disabled()){this.queue=[];this.pendingBatch=undefined;this.idToken=undefined;this.tokenExpires=0;}
  }
  dispose() {
    this.stop();
    document.removeEventListener("click",this.click,true);document.removeEventListener("auxclick",this.click,true);document.removeEventListener("submit",this.submit,true);document.removeEventListener("visibilitychange",this.visibility);
    window.removeEventListener("focus",this.focus);window.removeEventListener("blur",this.focus);window.removeEventListener("scroll",this.scrolling);window.removeEventListener("pointerdown",this.activity);window.removeEventListener("keydown",this.activity);
    window.removeEventListener("pagehide",this.hide);window.removeEventListener("pageshow",this.show);
    window.clearInterval(this.timer);window.clearTimeout(this.scrollTimer);this.timer=undefined;
  }
}
const tracker = new Tracker();
export function Analytics() {
  const path=usePathname();
  useEffect(()=>{tracker.start();const change=()=>tracker.navigate(location.pathname);window.addEventListener(PREF_EVENT,change);return()=>{window.removeEventListener(PREF_EVENT,change);tracker.dispose();};},[]);
  useEffect(()=>{if(path)tracker.navigate(path);},[path]);
  return null;
}
export function CookieSettings({enable="Enable site analytics",disable="Disable site analytics"}:{enable?:string;disable?:string}={}) {
  const [off,setOff]=useState(false);
  useEffect(()=>{ // eslint-disable-next-line react-hooks/set-state-in-effect
    setOff(disabled());},[]);
  function toggle() {
    const next=!off; optedOutInMemory=next;
    try{localStorage.setItem(OPT_OUT,next?"yes":"no");localStorage.removeItem(LEGACY);}catch{}
    setOff(disabled());window.dispatchEvent(new Event(PREF_EVENT));
  }
  return <button data-analytics-ignore className="footer-button" type="button" onClick={toggle}>{off?enable:disable}</button>;
}
