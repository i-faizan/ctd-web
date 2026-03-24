/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { USE_CASES } from "@/lib/constants";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";
import { UseCaseGraphic } from "@/components/ui/use-case-graphic";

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

      <section className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] pt-32 pb-20 px-6 lg:pt-48 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#8B5CF6]/10 to-transparent blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#F05A22] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              For every couple
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            Works however <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#8B5CF6] to-[#F05A22]">you live.</span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Whether you're just moving in together or have been managing a household
            for years — the challenges change, but the need for a shared system stays the same.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 auto-rows-[minmax(360px,auto)]">
          {USE_CASES.map((uc) => (
            <Link
              key={uc.slug}
              href={`/use-cases/${uc.slug}`}
              className="group flex flex-col justify-between rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl p-10 lg:p-12 shadow-sm transition-all duration-500 hover:shadow-2xl dark:hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:bg-white dark:hover:bg-slate-900 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/0 to-[#8B5CF6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out z-0 pointer-events-none"></div>

              <div className="relative z-10 flex flex-col gap-6">
                <div className="relative h-56 w-full rounded-3xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800 overflow-hidden mb-4 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-500">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none"></div>
                  <div className="relative z-10 transform scale-90 sm:scale-100 transition-transform duration-700 group-hover:scale-105">
                    <UseCaseGraphic slug={uc.slug} />
                  </div>
                </div>
                
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-4 transition-colors">
                  {uc.title}
                </h2>
                <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
                  {uc.description}
                </p>
              </div>

              <div className="relative z-10 mt-12">
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800 px-5 py-2.5 text-sm font-bold text-slate-900 dark:text-white transition-all group-hover:bg-[#F05A22] group-hover:text-white">
                  Read the story
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner headline="Ready to get on the same page?" subtext="Free forever. No ads. 30-second setup." />
    </>
  );
}
