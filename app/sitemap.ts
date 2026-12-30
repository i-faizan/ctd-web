import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { features,useCases } from "@/lib/product";
import { allPosts } from "@/lib/blog";
import {localizedPaths, translatedLocales, languageAlternates,pathFor} from "@/lib/i18n/routes";
export default function sitemap():MetadataRoute.Sitemap{
 const fixed=["","/features","/how-it-works","/use-cases","/pricing","/blog","/about","/download","/support","/privacy","/terms","/delete-account"];
 const english:MetadataRoute.Sitemap=[...fixed.map(p=>({url:SITE_URL+p,changeFrequency:p==="/blog"?"weekly" as const:"monthly" as const,priority:p===""?1:.8})),...features.map(f=>({url:SITE_URL+"/features/"+f.slug,changeFrequency:"monthly" as const,priority:.85})),...useCases.map(u=>({url:SITE_URL+"/use-cases/"+u.slug,changeFrequency:"monthly" as const,priority:.75})),...allPosts().map(p=>({url:SITE_URL+"/blog/"+p.slug,lastModified:p.date,changeFrequency:"monthly" as const,priority:.7}))];
 const entries=english.map(e=>({...e,alternates:{languages:languageAlternates(SITE_URL,new URL(e.url).pathname)}}));
 const localized=translatedLocales.flatMap(locale=>localizedPaths.map(path=>({url:SITE_URL+pathFor(locale,path),alternates:{languages:languageAlternates(SITE_URL,path)},changeFrequency:path==="/blog"?"weekly" as const:"monthly" as const,priority:path==="/"?1:.8})));
 return [...entries,...localized];
}
