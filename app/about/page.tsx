import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import CtaBanner from "@/components/sections/cta-banner";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = buildMetadata({
  title: "About — Couple Todo",
  description:
    "Couple Todo was built by a couple who were tired of texting grocery lists. Here's why we built it and what we believe about relationship tools.",
  path: "/about",
});

const VALUES = [
  {
    icon: "🔒",
    title: "Privacy first",
    body: "Your relationship is private. Couple Todo is invite-only — no public profiles, no social feeds, no strangers in your space.",
    accent: "var(--sky)",
  },
  {
    icon: "✂️",
    title: "Simplicity wins",
    body: "Every feature should earn its place. We cut anything that doesn't directly help two people get things done together.",
    accent: "var(--leaf)",
  },
  {
    icon: "💑",
    title: "Built for two",
    body: "Not for teams, not for families, not for roommates. For exactly two people in a committed relationship managing a shared life.",
    accent: "var(--rose)",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        accent="var(--rose)"
        title={
          <>
            Built by a couple,
            <br />
            <em className="underline-swash italic text-rose">for couples.</em>
          </>
        }
        lede="Couple Todo started because we were tired of texting grocery lists, arguing about forgotten chores, and juggling a shared life across notes apps, group chats, and sticky notes."
      />

      {/* Story */}
      <section aria-label="Why we built Couple Todo" className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <Reveal>
            <div className="prose mx-auto">
              <p className="font-display text-2xl font-medium leading-snug tracking-tight text-ink md:text-3xl">
                We tried every to-do app on the market. They were built for teams,
                for projects, for individuals — not for two people managing one
                shared life.
              </p>
              <p>
                The language was wrong. The features were either too complex or too
                simple. Nothing was built for exactly two people.
              </p>
              <p className="font-display text-2xl italic text-ember">So we built it ourselves.</p>
              <p>
                Couple Todo is a shared task manager designed from the ground up for
                two people. Every feature — the assign-to Me/Partner/Both toggle,
                the grocery mode with smart categories, the gentle nudge system, the
                appreciation reactions — exists because we needed it ourselves or
                heard from other couples that they did.
              </p>
              <p>
                The app is free. It has no ads. It&apos;s invite-only and private by
                design. We think the best relationship tool is one that quietly
                helps, never gets in the way, and earns your attention rather than
                demanding it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="border-t border-line bg-card py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-leaf">Core principles</p>
            <h2 id="values-heading" className="font-display text-display font-semibold text-ink">
              What we believe.
            </h2>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {VALUES.map((v) => (
              <StaggerItem key={v.title} className="h-full">
                <article className="flex h-full flex-col rounded-[1.75rem] border border-line bg-paper p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop lg:p-10">
                  <span
                    aria-hidden
                    className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
                    style={{ backgroundColor: `color-mix(in srgb, ${v.accent} 12%, transparent)` }}
                  >
                    {v.icon}
                  </span>
                  <h3 className="mb-4 font-display text-2xl font-semibold tracking-tight text-ink">
                    {v.title}
                  </h3>
                  <p className="font-medium leading-relaxed text-soft">{v.body}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner headline="Try it with your partner." subtext="Free forever. No ads. 30-second setup." />
    </>
  );
}
