"use client";
import Link from "next/link";
import {useState} from "react";
import {localeInfo,type TranslatedLocale} from "@/lib/i18n/routes";
export type GuideItem={slug:string;href:string;title:string;description:string;category:string;image:string;translated:boolean};
type FilterCopy={search:string;all:string;noResults:string;english:string;englishTitle:string;englishBody:string;read:string;categories:Record<string,string>};
export function LocalizedGuideFilter({locale,items,copy}:{locale:TranslatedLocale;items:GuideItem[];copy:FilterCopy}){
 const [query,setQuery]=useState(""),[category,setCategory]=useState("all");
 const categories=Array.from(new Set(items.map(p=>p.category)));
 const normalize=(s:string)=>s.normalize("NFKD").replace(/\p{Diacritic}/gu,"").toLocaleLowerCase(localeInfo[locale].lang);
 const eligible=items.filter(p=>(category==="all"||p.category===category)&&normalize([p.title,p.description,copy.categories[p.category],p.slug].join(" ")).includes(normalize(query.trim())));
 const translated=eligible.filter(p=>p.translated),english=eligible.filter(p=>!p.translated);
 const cards=(posts:GuideItem[])=><div className="article-grid">{posts.map(p=><Link className="article-card" href={p.href} hrefLang={p.translated?localeInfo[locale].lang:"en"} key={p.slug}><div className={`article-art article-${p.image}`}><span className="article-symbol">{p.image==="todo"?"✓":p.image==="sync"?"↔":p.image==="privacy"?"♡":p.image==="memory"?"✳":"∞"}</span></div><div className="article-card-content">{!p.translated&&<span className="guide-language">{copy.english}</span>}<span className="mini-label">{copy.categories[p.category]}</span><div lang={p.translated?localeInfo[locale].lang:"en"} dir={p.translated?localeInfo[locale].dir:"ltr"}><h3>{p.title}</h3><p>{p.description}</p></div><span className="card-link">{copy.read} ↗</span></div></Link>)}</div>;
 return <section className="section container"><div className="filterbar"><div className="filter-pills">{["all",...categories].map(c=><button key={c} data-analytics-label="guide category filter" data-destination={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c==="all"?copy.all:copy.categories[c]}</button>)}</div><label className="search-label"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={copy.search} aria-label={copy.search}/></label></div><p className="results-count" aria-live="polite">{eligible.length}</p>{translated.length>0&&cards(translated)}{english.length>0&&<div style={{marginTop:translated.length?45:0}}><div className="section-heading"><h2>{copy.englishTitle}</h2><p>{copy.englishBody}</p></div>{cards(english)}</div>}{!eligible.length&&<p className="empty-state">{copy.noResults}</p>}</section>;
}
