import {notFound} from "next/navigation";
import {localizedPaths,translatedLocales,isLocale,hasTranslation} from "@/lib/i18n/routes";
import {localizedMeta} from "@/lib/i18n/page-data";
import {LocalizedPage} from "@/components/localized-page";
type Params=Promise<{locale:string;segments?:string[]}>;
export const dynamicParams=false;
export function generateStaticParams(){return translatedLocales.flatMap(locale=>localizedPaths.map(path=>({locale,segments:path==="/"?[]:path.slice(1).split("/")})));}
function resolve(input:{locale:string;segments?:string[]}){
 const path="/"+(input.segments||[]).join("/");
 if(!isLocale(input.locale)||input.locale==="en"||!hasTranslation(path)||!localizedPaths.includes(path))notFound();
 return {locale:input.locale,path};
}
export async function generateMetadata({params}:{params:Params}){const {locale,path}=resolve(await params);return localizedMeta(locale,path);}
export default async function Page({params}:{params:Params}){const {locale,path}=resolve(await params);return <LocalizedPage locale={locale} path={path}/>;}
