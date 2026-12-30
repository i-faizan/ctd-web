import { useCases } from "@/lib/product";
import { meta,crumbs,webpage } from "@/lib/metadata";
import { PageHero,UseCaseCard,CTA,JsonLd } from "@/components/ui";
export const metadata=meta("Memvey for Every Kind of Couple","Find a private couples app for long distance, busy schedules, living together, newlyweds, travel and different work shifts.","/use-cases");
export default function UseCases(){return <><JsonLd data={[crumbs([{name:"Home",path:"/"},{name:"For couples",path:"/use-cases"}]),webpage("Memvey for couples","Memvey for different relationship routines","/use-cases")]}/><PageHero eyebrow="For couples" title={<>Together, <span className="highlight">your way.</span></>} description="You don't have to share a home, a time zone or a schedule to share the everyday. Find a way to make Memvey fit your life."/><section className="section container"><div className="use-grid">{useCases.map(u=><UseCaseCard key={u.slug} useCase={u}/>)}</div></section><CTA campaign="use-cases"/></>;}
