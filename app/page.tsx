import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import {
  softwareApplicationSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import Hero from "@/components/sections/hero";
import SocialProofBar from "@/components/sections/social-proof-bar";
import ProblemSolution from "@/components/sections/problem-solution";
import FeaturesGrid from "@/components/sections/features-grid";
import HowItWorks from "@/components/sections/how-it-works";
import Testimonials from "@/components/sections/testimonials";
import ComparisonTable from "@/components/sections/comparison-table";
import CtaBanner from "@/components/sections/cta-banner";

export const metadata: Metadata = buildMetadata({
  title: "Couple Todo — The Shared To-Do List Built for Two",
  description:
    "Assign tasks, share grocery lists, plan dates, and tackle chores together. The beautifully simple to-do app built exclusively for couples. Free forever.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            softwareApplicationSchema(),
            organizationSchema(),
            websiteSchema(),
          ]),
        }}
      />
      <Hero />
      <SocialProofBar />
      <ProblemSolution />
      <FeaturesGrid />
      <HowItWorks />
      <Testimonials />
      <ComparisonTable />
      <CtaBanner />
    </>
  );
}
