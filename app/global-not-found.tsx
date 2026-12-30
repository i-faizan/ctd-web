import "./globals.css";
import type {Metadata} from "next";
import NotFound from "./(english)/not-found";
import {Brand} from "@/components/ui";
import Link from "next/link";
import {localeCodes,localeInfo,pathFor} from "@/lib/i18n/routes";
export const metadata:Metadata={title:"Page not found | Memvey",robots:{index:false,follow:false}};
export default function GlobalNotFound(){
 return <html lang="en"><body><header className="site-header"><div className="container header-inner"><Brand/></div></header><main id="main"><NotFound/><section className="container section"><nav className="an-404-languages" aria-label="Language">{localeCodes.map(locale=><Link className="button secondary" key={locale} href={pathFor(locale,"/")} hrefLang={localeInfo[locale].lang} lang={localeInfo[locale].lang}>{localeInfo[locale].name}</Link>)}</nav></section></main></body></html>;
}
