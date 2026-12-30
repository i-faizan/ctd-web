"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeCodes, localeInfo, splitLocale, switchPath, hasTranslation, type Locale } from "@/lib/i18n/routes";
import { useRef } from "react";
export function LanguageSwitcher({locale="en",label="Language"}:{locale?:Locale;label?:string}){
 const path=usePathname()||"/";
 const ref=useRef<HTMLDetailsElement>(null);
 if(path==="/analytics")return null;
 return <details className="language-switcher" ref={ref} onKeyDown={e=>{if(e.key==="Escape"&&ref.current){ref.current.open=false;ref.current.querySelector("summary")?.focus();}}}>
  <summary aria-label={label+": "+localeInfo[locale].name} title={label}><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></svg><span>{locale.toUpperCase()}</span><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="m3 4 3 3 3-3" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round"/></svg></summary>
  <div className="language-menu" aria-label={label}>{!hasTranslation(path)&&<small className="language-notice">This page is available in English. Other languages open a translated section.</small>}{localeCodes.map(code=><Link key={code} href={switchPath(code,path)} hrefLang={localeInfo[code].lang} lang={localeInfo[code].lang} dir={localeInfo[code].dir} aria-current={code===splitLocale(path).locale?"true":undefined} onClick={()=>{if(ref.current)ref.current.open=false;}} data-analytics="language_switch" data-destination={code}><span>{localeInfo[code].name}</span>{code===locale&&<span aria-hidden="true">✓</span>}</Link>)}</div>
 </details>;
}
