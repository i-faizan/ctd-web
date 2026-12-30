import { allPosts } from "@/lib/blog";
import { SITE_URL,siteDescription } from "@/lib/site";
const esc=(s:string)=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
export const dynamic="force-static";
export function GET(){
 const items=allPosts().map(p=>`<item><title>${esc(p.title)}</title><description>${esc(p.description)}</description><link>${esc(SITE_URL+"/blog/"+p.slug)}</link><guid isPermaLink="true">${esc(SITE_URL+"/blog/"+p.slug)}</guid><pubDate>${new Date(p.date+"T12:00:00Z").toUTCString()}</pubDate></item>`).join("");
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Memvey Guides</title><link>${esc(SITE_URL+"/blog")}</link><description>${esc(siteDescription)}</description>${items}</channel></rss>`,{headers:{"Content-Type":"application/rss+xml; charset=utf-8"}});
}
