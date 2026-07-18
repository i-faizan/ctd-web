import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { USE_CASES } from "@/lib/constants";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";
import { UseCaseGraphic } from "@/components/ui/use-case-graphic";
import { PageHero } from "@/components/ui/page-hero";
import { Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = buildMetadata({
  title: "Who It's For — Couple Todo",
  description:
    "Whether you're moving in together, newly married, long-distance, or just busy — Couple Todo is built for how you actually live.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Use Cases", url: "/use-cases" },
            ]),
            itemListSchema(
              "Who Couple Todo Is For",
              USE_CASES.map((uc, i) => ({
                name: uc.title,
                url: `/use-cases/${uc.slug}`,
                position: i + 1,
              }))
            ),
          ]),
        }}
      />

      <PageHero
        eyebrow="For every couple"
        accent="var(--violet)"
        title={
          <>
            Works however
            <br />
            <em className="underline-swash italic text-violet">you live.</em>
          </>
        }
        lede="Whether you're unpacking boxes together or coordinating across an ocean — the challenges change, but the need for one shared system stays the same."
      />

      <div className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {USE_CASES.map((uc) => (
              <StaggerItem key={uc.slug} className="h-full">
                <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-line bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop lg:p-9">
                  <div className="relative mb-7 flex h-52 items-center justify-center overflow-hidden rounded-3xl bg-raise/60">
                    <div aria-hidden className="transition-transform duration-700 group-hover:scale-105">
                      <UseCaseGraphic slug={uc.slug} />
                    </div>
                  </div>

                  <p aria-hidden className="mb-3 text-2xl">
                    {uc.icon}
                  </p>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-ember lg:text-3xl">
                    <Link href={`/use-cases/${uc.slug}`} className="after:absolute after:inset-0">
                      {uc.title}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-lg font-medium leading-relaxed text-soft">
                    {uc.description}
                  </p>

                  <p className="mt-8 inline-flex items-center gap-2 font-bold text-ember">
                    Read the story
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>

      <CtaBanner headline="Ready to get on the same page?" subtext="Free forever. No ads. 30-second setup." />
    </>
  );
}
