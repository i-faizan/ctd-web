import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { features,useCases } from "@/lib/product";
import { allPosts } from "@/lib/blog";
export default function sitemap():MetadataRoute.Sitemap{
 const fixed=["","/features","/how-it-works","/use-cases","/pricing","/blog","/about","/download","/support","/privacy","/terms","/delete-account"];
 return [...fixed.map(p=>({url:SITE_URL+p,changeFrequency:p==="/blog"?"weekly" as const:"monthly" as const,priority:p===""?1:.8})),...features.map(f=>({url:SITE_URL+"/features/"+f.slug,changeFrequency:"monthly" as const,priority:.85})),...useCases.map(u=>({url:SITE_URL+"/use-cases/"+u.slug,changeFrequency:"monthly" as const,priority:.75})),...allPosts().map(p=>({url:SITE_URL+"/blog/"+p.slug,lastModified:p.date,changeFrequency:"monthly" as const,priority:.7}))];
}
