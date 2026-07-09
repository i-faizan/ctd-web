import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { LegalDocument } from "./legal-document";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy & Terms of Service — HourStory" },
  description:
    "Privacy Policy and Terms of Service for the HourStory app: what we collect, how it's shared, and the rules for using the app.",
  alternates: {
    canonical: `${SITE_URL}/hourstory/privacy`,
  },
  openGraph: {
    siteName: "HourStory",
    type: "website",
  },
};

export default function HourStoryPrivacyPage() {
  return <LegalDocument />;
}
