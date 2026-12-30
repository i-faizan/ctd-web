import type { Metadata } from "next";
import "../globals.css";
import { Header } from "@/components/interactive";
import { Footer } from "@/components/footer";
import { Analytics } from "@/components/analytics";
import { defaultMetadata } from "@/lib/metadata";
export const metadata:Metadata=defaultMetadata;
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><body><a href="#main" className="skip-link">Skip to main content</a><Header/><main id="main">{children}</main><Footer/><Analytics/></body></html>;
}
