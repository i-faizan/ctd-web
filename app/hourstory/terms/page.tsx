import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { LegalDocument } from "../privacy/legal-document";

export const metadata: Metadata = {
  title: { absolute: "Terms of Service — HourStory" },
  description:
    "Terms of Service for the HourStory app, including subscriptions, partner pairing, and acceptable use.",
  alternates: {
    canonical: `${SITE_URL}/hourstory/privacy`,
  },
  openGraph: {
    siteName: "HourStory",
    type: "website",
  },
};

export default function HourStoryTermsPage() {
  return <LegalDocument />;
}
