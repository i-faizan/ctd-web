import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import sharp from "sharp";
const root=process.cwd(), content=path.join(root,"content/blog"), out=path.join(root,"public/images/og");
await fs.mkdir(out,{recursive:true});
const icon="data:image/png;base64,"+(await fs.readFile("public/images/logo.png")).toString("base64");
const sources={journal:"today",sync:"sync",privacy:"private",memory:"memories",todo:"today"};
const previews={};
for(const [k,v] of Object.entries(sources))previews[k]="data:image/png;base64,"+(await sharp(`public/images/${v}.webp`).resize({width:340}).png().toBuffer()).toString("base64");
for(const file of (await fs.readdir(content)).filter(f=>f.endsWith(".mdx"))){
 const {data}=matter(await fs.readFile(path.join(content,file),"utf8"));
 const slug=file.replace(/\.mdx$/,"");
 const title=String(data.title);
 const element=h("div",{style:{display:"flex",width:"100%",height:"100%",background:"linear-gradient(125deg, #f9f6f7, #ffe0d4 55%, #eae2fa)",padding:52,color:"#0f172a",alignItems:"center",gap:34}},
   h("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",width:800,height:"100%"}},
    h("div",{style:{display:"flex",alignItems:"center",gap:14}},h("img",{src:icon,width:62,height:62,style:{borderRadius:16}}),h("span",{style:{fontSize:31,fontWeight:800}},"Memvey")),
    h("div",{style:{display:"flex",flexDirection:"column",gap:18}},h("div",{style:{fontSize:23,color:"#c93d0e",fontWeight:800,textTransform:"uppercase",letterSpacing:2}},String(data.category)),h("div",{style:{fontSize:title.length>75?45:54,lineHeight:1.15,fontWeight:800,letterSpacing:-1.8}},title)),
    h("div",{style:{display:"flex",alignItems:"center",gap:12,fontSize:24,color:"#55627a"}},"Couples journal & shared to-do list")),
   data.image==="todo"?h("div",{style:{display:"flex",flexDirection:"column",width:248,height:380,background:"#f9f6f7",borderRadius:28,padding:16,justifyContent:"center",gap:10,boxShadow:"0px 20px 40px rgba(40,30,65,.2)"}},h("div",{style:{fontSize:26,fontWeight:800,color:"#0f172a",marginBottom:12}},"Our to-dos"),...["Pick up groceries","Book Friday dinner","Water the plants"].map((t,i)=>h("div",{key:t,style:{display:"flex",alignItems:"center",gap:8,borderRadius:16,background:"#ffffff",padding:12,height:67,fontSize:15}},h("span",{style:{display:"flex",justifyContent:"center",alignItems:"center",width:22,height:22,borderRadius:6,border:"2px solid #7c4de0",color:"#7c4de0",background:i===0?"#7c4de0":"#ffffff"}}),h("span",null,t))),h("span",{style:{fontSize:15,color:"#7c4de0",marginTop:13}},"Shared with your partner")):h("img",{src:previews[data.image]||previews.journal,width:225,height:489,style:{borderRadius:25,boxShadow:"0px 20px 40px rgba(40,30,65,.2)"}}));
 const res=new ImageResponse(element,{width:1200,height:630});
 await sharp(Buffer.from(await res.arrayBuffer())).webp({quality:80}).toFile(path.join(out,slug+".webp"));
}
console.log("Created", (await fs.readdir(out)).length, "article social images");
