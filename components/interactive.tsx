"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { nav } from "@/lib/site";
import { Brand, DownloadButton } from "./ui";
import { LanguageSwitcher } from "./language-switcher";
import { pathFor, type Locale } from "@/lib/i18n/routes";

export type HeaderCopy={features:string;how:string;couples:string;pricing:string;guides:string;download:string;language:string;menuOpen:string;menuClose:string;navigation:string;themeLight:string;themeDark:string;home:string};
export function Header({locale="en",copy}:{locale?:Locale;copy?:HeaderCopy}={}){
 const [open,setOpen]=useState(false);const pathname=usePathname();
 const links=nav.map((n,i)=>({href:pathFor(locale,n.href),label:copy?[copy.features,copy.how,copy.couples,copy.pricing,copy.guides][i]:n.label}));
 return <header className="site-header"><div className="container header-inner"><Brand href={pathFor(locale,"/")} label={copy?.home}/><nav className="desktop-nav" aria-label={copy?.navigation||"Main navigation"}>{links.map(n=><Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href)?"page":undefined}>{n.label}</Link>)}</nav><div className="header-actions"><LanguageSwitcher locale={locale} label={copy?.language}/><ThemeToggle light={copy?.themeLight} darkLabel={copy?.themeDark}/><DownloadButton href={pathFor(locale,"/download")} placement="header">{copy?.download||"Get the app"}</DownloadButton><button className="menu-toggle" data-analytics-label="mobile menu toggle" aria-label={open?(copy?.menuClose||"Close navigation"):(copy?.menuOpen||"Open navigation")} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"×":"☰"}</button></div></div>{open&&<nav className="mobile-nav" aria-label={copy?.navigation||"Mobile navigation"}>{links.map(n=><Link key={n.href} href={n.href} onClick={()=>setOpen(false)}>{n.label}</Link>)}<Link href={pathFor(locale,"/download")} onClick={()=>setOpen(false)} data-analytics="download_cta_click" data-placement="mobile_nav">{copy?.download||"Download Memvey"} ↗</Link></nav>}</header>;
}
function ThemeToggle({light="Switch to light theme",darkLabel="Switch to dark theme"}:{light?:string;darkLabel?:string}){
 const [dark,setDark]=useState(false);
 useEffect(()=>{
   let saved:string|null=null;try{saved=localStorage.getItem("memvey-theme");}catch{}const initial=saved==="dark"||(!saved&&matchMedia("(prefers-color-scheme: dark)").matches);
   document.documentElement.dataset.theme=initial?"dark":"light";
   // eslint-disable-next-line react-hooks/set-state-in-effect
   setDark(initial);
 },[]);
 function toggle(){const value=!dark;setDark(value);document.documentElement.dataset.theme=value?"dark":"light";try{localStorage.setItem("memvey-theme",value?"dark":"light");}catch{}}
 return <button className="theme-toggle" data-analytics-label="theme toggle" onClick={toggle} aria-label={dark?light:darkLabel} title={dark?light:darkLabel}>{dark?"☀":"☾"}</button>;
}

const initialTasks=[{id:1,name:"Pick up groceries",time:"Today, 6 PM",owner:"A",done:false},{id:2,name:"Book Friday dinner",time:"Tomorrow",owner:"S",done:false},{id:3,name:"Water the plants",time:"Done by Sara",owner:"S",done:true}];
export function DayDemo({compact=false}:{compact?:boolean}){
 const [tab,setTab]=useState<"day"|"todos">("day");const [tasks,setTasks]=useState(initialTasks);const [heart,setHeart]=useState(false);const [newTask,setNewTask]=useState("");
 const count=tasks.filter(x=>x.done).length;
 return <div className={`demo-device ${compact?"compact":""}`} id="try-demo">
 <div className="demo-top"><span>9:41</span><span className="demo-notch"/><span>● ▰</span></div>
 <div className="demo-tabs" role="group" aria-label="Preview app views"><button onClick={()=>setTab("day")} aria-pressed={tab==="day"} data-analytics="demo_cta_click" data-placement="demo_tabs" data-destination="journal">Today</button><button onClick={()=>setTab("todos")} aria-pressed={tab==="todos"} data-analytics="demo_cta_click" data-placement="demo_tabs" data-destination="todo">To-dos</button></div>
 {tab==="day"?<div className="demo-timeline">
 <div className="demo-names"><span><i className="avatar you">A</i> Alex</span><span>Sara <i className="avatar partner">S</i></span></div>
 <div className="demo-line">
 <div className="snap-photo coffee"><span>Morning coffee</span></div><time>9 AM</time><div className="snap-text violet"><span>On my way ✨</span></div>
 <div className="snap-text peach"><span>Lunch break</span><small>Thinking of you</small></div><time>12 PM</time><div className="snap-photo lake"><button onClick={()=>setHeart(!heart)} aria-label={heart?"Remove heart":"Heart Sara’s moment"} aria-pressed={heart} data-analytics="demo_cta_click" data-placement="demo_timeline" data-destination="heart">{heart?"♥":"♡"}</button></div>
 <div className="snap-text neutral"><span>Nothing special</span></div><time>2 PM</time><div className="snap-text violet"><span>Almost home</span><small>See you soon</small></div></div>
 </div>:<div className="demo-tasks"><div className="demo-tasks-title"><strong>Our to-dos</strong><small>{count} of {tasks.length} done</small></div><div className="demo-progress"><div style={{width:`${count/tasks.length*100}%`}}/></div>{tasks.map(t=><button key={t.id} className={`demo-task ${t.done?"completed":""}`} onClick={()=>setTasks(old=>old.map(x=>x.id===t.id?{...x,done:!x.done}:x))} aria-pressed={t.done} data-analytics="demo_cta_click" data-placement="demo_todo" data-destination="toggle_task"><span className="check-mini">{t.done?"✓":""}</span><span><b>{t.name}</b><small>{t.done?"Complete":t.time}</small></span><i className={`avatar tiny ${t.owner==="A"?"you":"partner"}`}>{t.owner}</i></button>)}<form className="demo-add" data-analytics-label="demo add task" onSubmit={e=>{e.preventDefault();const title=newTask.trim();if(title){setTasks(old=>[...old,{id:Date.now(),name:title,time:"Anytime",owner:"A",done:false}]);setNewTask("");}}}><input value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Add a to-do" aria-label="Demo task title" maxLength={70}/><button type="submit" aria-label="Add demo task" data-analytics="demo_cta_click" data-placement="demo_todo" data-destination="add_task">+</button></form></div>}
 <div className="demo-bottom"><span>▤<small>Memories</small></span><strong>Memvey</strong><span>⚙<small>Settings</small></span></div>
 <p className="demo-caption">Interactive preview · changes stay on this page</p>
 </div>;
}
export function HeroVisual(){
 return <div className="hero-visual dotted"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
 <div className="hero-phone"><Image src="/images/today.webp" alt="Memvey Today screen with Alex and Sara’s hourly photos side by side" width={800} height={1738} priority unoptimized sizes="(max-width: 700px) 270px, 330px"/></div>
 <div className="float-card float-left"><div className="float-avatars"><span className="avatar you">A</span><span className="avatar partner">S</span></div><strong>Two days, one timeline.</strong><small>Always a little closer.</small></div>
 <div className="float-card float-right"><span className="float-check">✓</span><div><strong>Book Friday dinner</strong><small>Done by your partner</small></div></div>
 <div className="hero-visual-note"><span className="live-dot"/> Private space for two</div></div>;
}
export function BlogFilter({categories,posts}:{categories:string[];posts:{slug:string;title:string;description:string;category:string;image:string;readingTime:string}[]}){
 const [category,setCategory]=useState("All");const [query,setQuery]=useState("");
 const filtered=posts.filter(p=>(category==="All"||p.category===category)&&(`${p.title} ${p.description}`).toLowerCase().includes(query.trim().toLowerCase()));
 return <><div className="filterbar"><div className="filter-pills">{["All",...categories].map(c=><button key={c} data-analytics-label="guide category filter" data-destination={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search-label"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search guides" aria-label="Search guides"/></label></div><p className="results-count" aria-live="polite">{filtered.length} {filtered.length===1?"guide":"guides"}</p><div className="article-grid">{filtered.map(p=><Link className="article-card" href={`/blog/${p.slug}`} key={p.slug}><div className={`article-art article-${p.image}`}><span className="article-symbol">{p.image==="todo"?"✓":p.image==="sync"?"↔":p.image==="privacy"?"♡":p.image==="memory"?"✳":"∞"}</span></div><div className="article-card-content"><span className="mini-label">{p.category} · {p.readingTime}</span><h3>{p.title}</h3><p>{p.description}</p><span className="card-link">Read guide ↗</span></div></Link>)}</div>{filtered.length===0&&<p className="empty-state">No guides match your search. Try a different search or category.</p>}</>;
}
