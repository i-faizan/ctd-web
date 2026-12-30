import { notFound } from "next/navigation";
import { features,featureBySlug } from "@/lib/product";
import { meta,crumbs,webpage,faqSchema } from "@/lib/metadata";
import { Breadcrumbs,FeatureVisual,DownloadButton,CTA,FAQ,SectionTitle,RelatedFeatures,JsonLd } from "@/components/ui";
import { ArticleCards } from "@/components/articles";
import { postsForFeature } from "@/lib/blog";
type Params=Promise<{slug:string}>;
export const dynamicParams=false;
export function generateStaticParams(){return features.map(f=>({slug:f.slug}));}
export async function generateMetadata({params}:{params:Params}){const f=featureBySlug((await params).slug);return f?meta(f.keyword,f.summary,`/features/${f.slug}`):{};}
export default async function FeaturePage({params}:{params:Params}){const f=featureBySlug((await params).slug);if(!f)notFound();
return <><JsonLd data={[crumbs([{name:"Home",path:"/"},{name:"Features",path:"/features"},{name:f.title,path:`/features/${f.slug}`}]),webpage(f.keyword,f.summary,`/features/${f.slug}`),faqSchema(f.faq)]}/><section className="container detail-hero"><Breadcrumbs items={[{name:"Features",href:"/features"},{name:f.title}]}/><div className="detail-grid"><div><p className="kicker">{f.title}</p><h1>{f.keyword}</h1><p style={{fontWeight:800,fontSize:"1.3rem",marginBottom:12}}>{f.headline}</p><p className="lede">{f.summary}</p><span className="mini-label">{f.note}</span><div><DownloadButton placement={`feature_${f.slug}`}/></div></div><div className="detail-visual"><FeatureVisual feature={f}/></div></div></section><section className="section section-muted"><div className="container"><SectionTitle title={`What ${f.title.toLowerCase()} makes possible`}/><div className="steps">{f.points.map((p,i)=><article className="step-card" key={p.title}><div className="step-index">{i+1}</div><h3>{p.title}</h3><p>{p.body}</p></article>)}</div></div></section><section className="section container faq-layout"><SectionTitle title="Good to know."/><FAQ items={f.faq}/></section><section className="section container"><SectionTitle title="More ways to use Memvey"/><RelatedFeatures slugs={features.filter(x=>x.slug!==f.slug).slice(0,4).map(x=>x.slug)}/></section><section className="section section-muted"><div className="container"><SectionTitle title="Helpful guides"/><ArticleCards posts={postsForFeature(f.slug)}/></div></section><CTA campaign={`feature-${f.slug}`}/></>;}
