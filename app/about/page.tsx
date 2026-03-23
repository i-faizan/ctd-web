import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import CtaBanner from "@/components/sections/cta-banner";
import { StoreBadges } from "@/components/store-badges";

export const metadata: Metadata = buildMetadata({
  title: "About — Couple Todo",
  description:
    "Couple Todo was built by a couple who were tired of texting grocery lists. Here's why we built it and what we believe about relationship tools.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-24 pb-16 px-4 bg-white dark:bg-[#0A0A0A]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[#F05A22] font-semibold text-sm uppercase tracking-wider mb-4">
            Our story
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6">
            Built by a couple, for couples
          </h1>
          <p className="text-xl text-[#64748B] dark:text-[#A1A1AA]">
            Couple Todo started because we were tired of texting grocery lists, arguing
            about forgotten chores, and juggling a shared life across notes apps, group
            chats, and sticky notes.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto space-y-8 text-lg text-[#64748B] dark:text-[#A1A1AA] leading-relaxed">
          <p>
            We tried every to-do app on the market. They were built for teams, for
            projects, for individuals. Not for two people managing one shared life.
            The language was wrong. The features were either too complex or too simple.
            Nothing was built for exactly two people.
          </p>
          <p>
            So we built it ourselves.
          </p>
          <p>
            Couple Todo is a shared task manager designed from the ground up for two
            people. Every feature — the assign-to Me/Partner/Both toggle, the
            grocery mode with smart categories, the gentle nudge system, the
            appreciation reactions — exists because we needed it ourselves or heard
            from other couples that they did.
          </p>
          <p>
            The app is free. It has no ads. It's invite-only and private by design.
            We think the best relationship tool is one that quietly helps, never
            gets in the way, and earns your attention rather than demanding it.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-[#F8FAFC] dark:bg-[#0D0D0F]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white mb-12 text-center">
            What we believe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔒",
                title: "Privacy first",
                body: "Your relationship is private. Couple Todo is invite-only — no public profiles, no social feeds, no strangers in your space.",
              },
              {
                icon: "✂️",
                title: "Simplicity wins",
                body: "Every feature should earn its place. We cut anything that doesn't directly help two people get things done together.",
              },
              {
                icon: "💑",
                title: "Built for two",
                body: "Not for teams, not for families, not for roommates. For exactly two people in a committed relationship managing a shared life.",
              },
            ].map((v) => (
              <div key={v.title} className="text-center">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-[#0F172A] dark:text-white mb-3">
                  {v.title}
                </h3>
                <p className="text-[#64748B] dark:text-[#A1A1AA] text-sm leading-relaxed">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white mb-4">
            Try it with your partner
          </h2>
          <p className="text-[#64748B] dark:text-[#A1A1AA] mb-8">
            Free forever. No ads. 30-second setup.
          </p>
          <StoreBadges size="lg" className="justify-center" />
        </div>
      </section>
    </>
  );
}
