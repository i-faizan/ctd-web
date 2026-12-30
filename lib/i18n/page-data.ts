import {dictionary,type Dictionary} from "./dictionaries";
import {featureSlugs,useCaseSlugs,guideSlugs,pathFor,localeInfo,languageAlternates,type TranslatedLocale} from "./routes";
import {meta} from "../metadata";
import {SITE_URL} from "../site";
import type {Metadata} from "next";
export function message(d:Dictionary,key:string):string {
 const value=(d as Record<string,string>)[key];
 if(!value)throw new Error("Missing localization key: "+key);
 return value;
}
export function pageCopy(d:Dictionary,path:string):{title:string;description:string;eyebrow:string}{
 if(path==="/")return {title:d.homeTitle,description:d.homeBody,eyebrow:d.homeKicker};
 const map:Record<string,[string,string,string]>={"/features":["featuresTitle","featuresBody","features"],"/use-cases":["useTitle","useBody","couples"],"/how-it-works":["howTitle","howBody","how"],"/pricing":["priceTitle","priceBody","pricing"],"/download":["downloadTitle","downloadBody","platforms"],"/about":["aboutTitle","aboutBody","about"],"/support":["supportTitle","supportBody","support"],"/delete-account":["deleteTitle","deleteBody","delete"],"/blog":["guidesTitle","guidesBody","guides"]};
 if(map[path]){const [title,description,eyebrow]=map[path];return {title:message(d,title),description:message(d,description),eyebrow:message(d,eyebrow)};}
 const [,,slug]=path.split("/");
 if(path.startsWith("/features/")&&featureSlugs.some(s=>s===slug))return {title:message(d,"f."+slug+".title"),description:message(d,"f."+slug+".summary"),eyebrow:d.features};
 if(path.startsWith("/use-cases/")&&useCaseSlugs.some(s=>s===slug))return {title:message(d,"u."+slug+".title"),description:message(d,"u."+slug+".summary"),eyebrow:d.couples};
 if(path.startsWith("/blog/")&&guideSlugs.some(s=>s===slug))return {title:message(d,"g."+slug+".title"),description:message(d,"g."+slug+".summary"),eyebrow:d.guides};
 throw new Error("No localized page for "+path);
}
export function localizedMeta(locale:TranslatedLocale,path:string):Metadata{
 const d=dictionary(locale),page=pageCopy(d,path);
 const target=pathFor(locale,path);
 const title=path==="/"?d.homeKicker:path==="/features"?d.featuresTitle:path==="/pricing"?d.pricing+" – "+d.priceTitle:path==="/blog"?d.guides+" – "+d.guidesTitle:page.title;
 const base=meta(title,page.description,target,path.startsWith("/blog/")?{date:"2026-12-30",image:"/images/og.webp"}:undefined);
 return {...base,alternates:{canonical:new URL(target,SITE_URL).toString(),languages:languageAlternates(SITE_URL,path)},openGraph:{...base.openGraph,locale:localeInfo[locale].og,alternateLocale:Object.values(localeInfo).filter(v=>v.og!==localeInfo[locale].og).map(v=>v.og),images:[{url:"/images/og.webp",width:1200,height:630,alt:d.homeKicker}]}};
}
