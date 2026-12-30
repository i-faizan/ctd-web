import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR=path.join(process.cwd(),"content/blog");
export type Post = {slug:string; title:string; description:string; category:string; date:string; feature:string; image:string; content:string; readingTime:string; keywords:string[]};
export type PostMeta=Omit<Post,"content">;
export function getPost(slug:string):Post|undefined {
 if(!/^[a-z0-9-]+$/.test(slug))return;
 const file=path.join(DIR,slug+".mdx");if(!fs.existsSync(file))return;
 const {data,content}=matter(fs.readFileSync(file,"utf8"));
 return {slug,title:String(data.title),description:String(data.description),date:String(data.date),category:String(data.category),feature:String(data.feature),image:String(data.image||"journal"),keywords:Array.isArray(data.keywords)?data.keywords.map(String):[],content,readingTime:`${Math.max(1,Math.ceil(content.trim().split(/\s+/).length/220))} min read`};
}
export function allPosts():PostMeta[]{return fs.readdirSync(DIR).filter(x=>x.endsWith(".mdx")).map(x=>getPost(x.slice(0,-4))!).filter(Boolean).map(p=>{const meta={...p};delete (meta as Partial<Post>).content;return meta;}).sort((a,b)=>a.category.localeCompare(b.category)||a.title.localeCompare(b.title));}
export function postsForFeature(feature:string,limit=3){const posts=allPosts();return [...posts.filter(p=>p.feature===feature),...posts.filter(p=>p.feature!==feature)].slice(0,limit);}
export function relatedPosts(post:Post,limit=3){const all=allPosts().filter(p=>p.slug!==post.slug);return [...all.filter(p=>p.feature===post.feature),...all.filter(p=>p.feature!==post.feature&&p.category===post.category),...all.filter(p=>p.feature!==post.feature&&p.category!==post.category)].slice(0,limit);}
export const slugify=(title:string)=>title.toLowerCase().replace(/[^a-z0-9\s-]/g,"").trim().replace(/\s+/g,"-");
export function headings(content:string){return Array.from(content.matchAll(/^## (.+)$/gm),m=>({title:m[1],id:slugify(m[1])}));}
