import { PageHero,JsonLd } from "./ui";
import { crumbs } from "@/lib/metadata";
export function Legal({title,path,description,sections}:{title:string;path:string;description:string;sections:{title:string;body:string}[]}){
return <><JsonLd data={crumbs([{name:"Home",path:"/"},{name:title,path}])}/><PageHero eyebrow="Memvey legal" title={title} description={description}/><section className="section container"><article className="legal-content prose"><p><strong>Last updated: December 30, 2026</strong></p>{sections.map(s=><section key={s.title}><h2>{s.title}</h2>{s.body.split("\n\n").map((p,i)=><p style={{whiteSpace:"pre-line"}} key={i}>{p}</p>)}</section>)}</article></section></>;
}
