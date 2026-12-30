export const localeCodes = ["en","fr","es","de","zh","ar","ja"] as const;
export type Locale = typeof localeCodes[number];
export type TranslatedLocale = Exclude<Locale,"en">;
export const translatedLocales = localeCodes.filter((l):l is TranslatedLocale=>l!=="en");
export const localeInfo: Record<Locale,{name:string;lang:string;og:string;dir:"ltr"|"rtl"}> = {
 en:{name:"English",lang:"en",og:"en_US",dir:"ltr"},
 fr:{name:"Français",lang:"fr",og:"fr_FR",dir:"ltr"},
 es:{name:"Español",lang:"es",og:"es_ES",dir:"ltr"},
 de:{name:"Deutsch",lang:"de",og:"de_DE",dir:"ltr"},
 zh:{name:"简体中文",lang:"zh-Hans",og:"zh_CN",dir:"ltr"},
 ar:{name:"العربية",lang:"ar",og:"ar_SA",dir:"rtl"},
 ja:{name:"日本語",lang:"ja",og:"ja_JP",dir:"ltr"},
};
export const featureSlugs = ["shared-journal","shared-todo-list","grocery-list","chore-tracker","date-planner","long-distance-sync","private-chat","memories","privacy","personalization","location-sharing"] as const;
export const useCaseSlugs = ["long-distance","living-together","busy-couples","newlyweds","different-shifts","travel-work","military-deployment","new-relationship","married-busy"] as const;
export const guideSlugs = ["best-couple-apps","making-long-distance-feel-close","how-to-split-chores-fairly"] as const;
export const localizedPaths = [
 "/","/features","/how-it-works","/use-cases","/pricing","/blog","/about","/download","/support","/delete-account",
 ...featureSlugs.map(s=>"/features/"+s), ...useCaseSlugs.map(s=>"/use-cases/"+s),...guideSlugs.map(s=>"/blog/"+s)
];
const supportedPaths = new Set(localizedPaths);
export const isLocale = (value:string):value is Locale=>localeCodes.includes(value as Locale);
export function splitLocale(path:string):{locale:Locale;path:string}{
 const clean=path.replace(/\/$/,"")||"/";
 const parts=clean.split("/");
 const first=parts[1];
 return first&&isLocale(first)?{locale:first,path:"/"+parts.slice(2).join("/")}:{locale:"en",path:clean};
}
export function hasTranslation(path:string){return supportedPaths.has(splitLocale(path).path);}
export function pathFor(locale:Locale,path:string){
 const base=splitLocale(path).path;
 if(locale==="en"||!supportedPaths.has(base))return base;
 return "/"+locale+(base==="/"?"":base);
}
export function switchPath(locale:Locale,path:string){
 const base=splitLocale(path).path;
 if(locale==="en"||hasTranslation(base))return pathFor(locale,base);
 if(base.startsWith("/blog/"))return pathFor(locale,"/blog");
 if(base==="/privacy"||base==="/terms")return pathFor(locale,"/support");
 return pathFor(locale,"/");
}
export function languageAlternates(origin:string,path:string){
 const base=splitLocale(path).path;
 if(!hasTranslation(base))return undefined;
 return Object.fromEntries([...localeCodes.map(locale=>[localeInfo[locale].lang,new URL(pathFor(locale,base),origin).toString()]),["x-default",new URL(base,origin).toString()]]);
}
