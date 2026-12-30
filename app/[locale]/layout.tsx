import "../globals.css";
import { notFound } from "next/navigation";
import { defaultMetadata } from "@/lib/metadata";
import { dictionary } from "@/lib/i18n/dictionaries";
import { isLocale } from "@/lib/i18n/routes";
import { LocalizedShell } from "@/components/localized-shell";
export const metadata=defaultMetadata;
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale)||locale==="en")notFound();
 return <LocalizedShell locale={locale} copy={dictionary(locale)}>{children}</LocalizedShell>;
}
