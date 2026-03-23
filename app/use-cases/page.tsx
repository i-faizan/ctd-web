import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { USE_CASES } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";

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
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Use Cases", url: "/use-cases" },
            ])
          ),
        }}
      />

      <section className="bg-white dark:bg-[#0A0A0A] pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#F05A22] font-semibold text-sm uppercase tracking-wider mb-4">
            For every couple
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6">
            Couple Todo works however you live
          </h1>
          <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] max-w-2xl mx-auto">
            Whether you're just moving in together or have been managing a household
            for years — the challenges change, but the need for a shared system stays the same.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {USE_CASES.map((uc) => (
            <Link
              key={uc.slug}
              href={`/use-cases/${uc.slug}`}
              className="group bg-white dark:bg-[#121214] rounded-3xl p-8 border border-[#E2E8F0] dark:border-[#222226] hover:border-[#F05A22]/50 hover:shadow-lg transition-all"
            >
              <div className="text-5xl mb-6">{uc.icon}</div>
              <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-3 group-hover:text-[#F05A22] transition-colors">
                {uc.title}
              </h2>
              <p className="text-[#64748B] dark:text-[#A1A1AA] mb-6 leading-relaxed">
                {uc.description}
              </p>
              <span className="text-[#F05A22] font-semibold text-sm group-hover:gap-2 flex items-center gap-1 transition-all">
                Read more →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
