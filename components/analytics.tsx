"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GA_ID } from "@/lib/site";

type Consent = "granted" | "denied" | null;
type Gtag = (...args: unknown[])=>void;
type AnalyticsWindow=Window & {dataLayer?:unknown[];gtag?:Gtag;[key:`ga-disable-${string}`]:boolean|undefined};
const KEY="memvey-analytics-consent";
function win(){return window as unknown as AnalyticsWindow;}
function emit(name:string,params:Record<string,unknown>={}) {
  if (!GA_ID || win()[`ga-disable-${GA_ID}`] || !win().gtag) return;
  win().gtag?.("event",name,{...params,page_path:location.pathname,page_location:location.origin+location.pathname,transport_type:"beacon"});
}
function enableGA(){
  if(!GA_ID || !/^G-[A-Z0-9]+$/i.test(GA_ID)) return;
  const w=win(); w[`ga-disable-${GA_ID}`]=false;
  if(w.gtag) { w.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"}); return; }
  w.dataLayer=w.dataLayer||[];
  // Keep the standard gtag Arguments queue shape.
  // eslint-disable-next-line prefer-rest-params
  w.gtag=function(){w.dataLayer?.push(arguments);};
  w.gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  w.gtag("js",new Date());
  w.gtag("config",GA_ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
  const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(GA_ID);script.id="memvey-ga";document.head.appendChild(script);
}
function disableGA(){
  if(!GA_ID) return;
  win()[`ga-disable-${GA_ID}`]=true;
  win().gtag?.("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
  for(const c of document.cookie.split(";")){
    const k=c.trim().split("=")[0];
    if(k==="_ga"||k.startsWith("_ga_")){
      document.cookie=`${k}=; Max-Age=0; path=/; SameSite=Lax`;
      const parts=location.hostname.split(".");
      for(let i=0;i<parts.length-1;i++)document.cookie=`${k}=; Max-Age=0; path=/; domain=.${parts.slice(i).join(".")}; SameSite=Lax`;
    }
  }
}
export function Analytics() {
  const pathname=usePathname();
  const [consent,setConsent]=useState<Consent>(null);
  const [loaded,setLoaded]=useState(false);
  const [settings,setSettings]=useState(false);
  const seen=useRef<string|null>(null);
  const read=useRef(new Set<string>());
  useEffect(()=>{
    let value:string|null=null;try{value=localStorage.getItem(KEY);}catch{} const c=value==="granted"||value==="denied"?value:null;
    // Restoring a browser preference is a client-side synchronization.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(c); setLoaded(true);
    const open=()=>setSettings(true);
    window.addEventListener("memvey-cookie-settings",open);
    return()=>window.removeEventListener("memvey-cookie-settings",open);
  },[]);
  useEffect(()=>{
    if (!GA_ID || !loaded) return;
    if(consent==="granted")enableGA();else {disableGA();seen.current=null;}
  },[consent,loaded]);
  useEffect(()=>{
    if(!GA_ID||consent!=="granted"||!pathname)return;
    if(seen.current===pathname)return;
    seen.current=pathname;
    emit("page_view",{page_location:location.origin+pathname,page_title:document.title});
    if(pathname==="/features"||pathname.startsWith("/features/"))emit("feature_page_view",{feature_slug:pathname.split("/")[2]||"overview"});
  },[consent,pathname]);
  useEffect(()=>{
    if(!GA_ID||consent!=="granted")return;
    const handleClick=(event:MouseEvent)=>{
      if(!(event.target instanceof Element))return;
      const target=event.target.closest<HTMLElement>("[data-analytics],a[href]");
      if(!target)return;
      const name=target.dataset.analytics;
      if(name)emit(name,{placement:target.dataset.placement||"unknown",platform:target.dataset.platform||"website",destination:target.dataset.destination||"internal"});
      const link=target.closest("a[href]") as HTMLAnchorElement|null;
      if(link){try{const u=new URL(link.href,location.origin);if(["http:","https:"].includes(u.protocol)&&u.origin!==location.origin)emit("outbound_link_click",{link_domain:u.hostname,link_path:u.pathname,placement:target.dataset.placement||"content"});}catch{}}
    };
    document.addEventListener("click",handleClick,true);
    return()=>document.removeEventListener("click",handleClick,true);
  },[consent]);
  useEffect(()=>{
    if(!GA_ID||consent!=="granted"||!pathname?.startsWith("/blog/")||read.current.has(pathname))return;
    let timer:number|undefined;
    const check=()=>{
      if(read.current.has(pathname))return;
      const article=document.querySelector("[data-article-body]");
      if(!article)return;
      const bounds=article.getBoundingClientRect();
      if(bounds.top<=0 && (window.innerHeight-bounds.top)/Math.max(1,bounds.height)>=.75){
        read.current.add(pathname);emit("blog_post_read",{article_slug:pathname.split("/")[2],percent_scrolled:75});
      }
    };
    const scroll=()=>{if(timer!==undefined)return;timer=window.setTimeout(()=>{timer=undefined;check();},100);};
    window.addEventListener("scroll",scroll,{passive:true});check();
    return()=>{window.removeEventListener("scroll",scroll);if(timer!==undefined)window.clearTimeout(timer);};
  },[pathname,consent]);
  function choose(value:Exclude<Consent,null>){
    try{localStorage.setItem(KEY,value);}catch{}setConsent(value);setSettings(false);
    if(value==="denied")disableGA();
  }
  if(!GA_ID||!loaded||(!settings&&consent!==null))return null;
  return <aside className="cookie-panel" role="region" aria-label="Analytics preferences">
    <strong>Your privacy, your choice.</strong><p>Allow optional site usage analytics to help improve Memvey. We don’t use them for advertising. <a href="/privacy">Privacy policy</a></p>
    <div className="cookie-actions"><button className="button secondary" onClick={()=>choose("denied")}>Decline</button><button className="button primary" onClick={()=>choose("granted")}>Allow analytics</button></div>
  </aside>;
}
export function CookieSettings(){return GA_ID?<button className="footer-button" onClick={()=>window.dispatchEvent(new Event("memvey-cookie-settings"))}>Cookie preferences</button>:null;}
