import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, siteDescription, STORE_URLS } from "./site";
import { languageAlternates } from "./i18n/routes";

export function meta(title: string, description: string, path: string, article?: {date: string; image?: string}): Metadata {
  const branded = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonical = new URL(path, SITE_URL).toString();
  return {
    title: {absolute: branded}, description, alternates: {canonical, languages:languageAlternates(SITE_URL,path)},
    openGraph: {
      title: branded, description, url: canonical, siteName: SITE_NAME, locale:"en_US",
      type: article ? "article" : "website",
      images: [{url:article?.image || "/images/og.webp", width:1200, height:630, alt:"Memvey – couples journal and shared to-do list"}],
      ...(article ? {publishedTime:article.date, authors:["Memvey"]} : {})
    },
    twitter:{card:"summary_large_image",title:branded,description,images:[article?.image || "/images/og.webp"]},
  };
}
export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default:"Memvey — Couples Journal & Shared To-Do List",template:"%s | Memvey"},
  description:siteDescription,
  applicationName:SITE_NAME,
  robots:{index:true,follow:true},
  alternates:{types:{"application/rss+xml":"/blog/rss.xml"}},
  openGraph:{type:"website",siteName:SITE_NAME,description:siteDescription,images:[{url:"/images/og.webp",width:1200,height:630}]},
};
export function crumbs(items: {name:string;path:string}[]) {
  return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((x,i)=>({"@type":"ListItem",position:i+1,name:x.name,item:new URL(x.path,SITE_URL).toString()}))};
}
export function webpage(name:string, description:string, path:string) {
  return {"@context":"https://schema.org","@type":"WebPage",name,description,url:new URL(path,SITE_URL).toString(),isPartOf:{"@type":"WebSite",name:SITE_NAME,url:SITE_URL}};
}
export function appSchema() {
  return {"@context":"https://schema.org","@type":"SoftwareApplication",name:SITE_NAME,description:siteDescription,applicationCategory:"LifestyleApplication",operatingSystem:"iOS, Android",downloadUrl:STORE_URLS.apple,installUrl:STORE_URLS.google,offers:{"@type":"Offer",price:0,priceCurrency:"USD",description:"Free download and shared to-do list; optional premium subscription."}};
}
export function faqSchema(items: {q:string;a:string}[]) {
  return {"@context":"https://schema.org","@type":"FAQPage",mainEntity:items.map(x=>({"@type":"Question",name:x.q,acceptedAnswer:{"@type":"Answer",text:x.a}}))};
}
