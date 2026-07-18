import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { FEATURES } from "@/lib/constants";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";
import { PageHero } from "@/components/ui/page-hero";
import { PhoneFrame } from "@/components/phone/frame";
import { FeatureDemo } from "@/components/phone/screens";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = buildMetadata({
  title: "Features — Couple Todo",
  description:
    "Shared to-do lists, grocery mode, chore tracker, date planner, nudges, and real-time sync. Every feature in Couple Todo is built for two people managing life together.",
  path: "/features",
});

const featureDetails: Record<string, { bullets: string[]; why: string }> = {
  "shared-todo-list": {
    bullets: [
      "Assign every task: Me, Partner, or Both",
      "Priority levels: Urgent, High, Normal, Low",
      "Due dates with overdue alerts",
      "Activity log and comments per task",
      "Swipe to complete with 4-second undo",
    ],
    why: "When both people can see who owns what, the 'I thought you were doing it' argument disappears.",
  },
  "grocery-list": {
    bullets: [
      "Smart categories: Produce, Dairy, Pantry, Frozen, and more",
      "Quantity tracking with +/- controls",
      "One-tap check-off while shopping",
      "Real-time sync while you're in different aisles",
    ],
    why: "No more duplicate purchases. No more showing up without half the list.",
  },
  "chore-tracker": {
    bullets: [
      "Organize by room: Kitchen, Bathroom, Living Room, Outdoor",
      "See clearly who has done what this week",
      "Build streaks together for consistent wins",
      "Gentle nudge reminders (never naggy)",
    ],
    why: "Fair chore division is one of the most common relationship friction points. This makes it visible.",
  },
  "date-planner": {
    bullets: [
      "Shared list of date ideas and planned events",
      "Add notes, details, and reminders",
      "Set due dates so plans don't slip",
      "Both partners can add and edit ideas",
    ],
    why: "Good relationships require intentional time together. A shared list keeps plans from staying ideas.",
  },
  "nudges-appreciation": {
    bullets: [
      "Send gentle reminders with preset kind tones",
      "Limited to 3 nudges per day — no spam",
      "React to completed tasks with ❤️ 🙌 😂",
      "Keep the tone collaborative, not combative",
    ],
    why: "Accountability doesn't have to feel like nagging. The right tone makes all the difference.",
  },
  "real-time-sync": {
    bullets: [
      "Changes appear on your partner's screen instantly",
      "Cloud-backed — works across any device",
      "See partner activity in the Today dashboard",
      "No manual refresh needed",
    ],
    why: "One app, always in sync. Wherever you are, whatever device — you both have the same picture.",
  },
};

export default function FeaturesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Features", url: "/features" },
            ]),
            itemListSchema(
              "Couple Todo Features",
              FEATURES.map((f, i) => ({
                name: f.title,
                url: `/features/${f.slug}`,
                position: i + 1,
              }))
            ),
          ]),
        }}
      />

      <PageHero
        eyebrow="Every detail matters"
        title={
          <>
            Built for two,
            <br />
            <em className="underline-swash italic text-soft">not twenty.</em>
          </>
        }
        lede="Every feature is designed for exactly two people managing a shared life. No enterprise bloat, no features you'll never use — and every demo below is the real behavior."
      />

      {/* On-page nav for the six features */}
      <nav aria-label="Features on this page" className="border-y border-line bg-card">
        <div className="mx-auto max-w-7xl overflow-x-auto px-6 lg:px-8">
          <ul className="flex w-max items-center gap-1 py-3 lg:w-full lg:justify-center">
            {FEATURES.map((f) => (
              <li key={f.slug}>
                <a
                  href={`#${f.slug}`}
                  className="flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold text-soft transition-colors hover:bg-raise hover:text-ink"
                >
                  <span aria-hidden>{f.icon}</span>
                  {f.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Feature deep-dives with live demos */}
      <div className="overflow-hidden py-20 lg:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-24 px-6 lg:gap-36 lg:px-8">
          {FEATURES.map((feature, i) => {
            const details = featureDetails[feature.slug];
            const flip = i % 2 === 1;
            return (
              <section
                key={feature.slug}
                id={feature.slug}
                aria-labelledby={`${feature.slug}-heading`}
                className={`grid scroll-mt-28 grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20`}
              >
                {/* Live demo */}
                <Reveal className={`flex justify-center ${flip ? "lg:order-2" : ""}`}>
                  <div className="relative">
                    <div
                      aria-hidden
                      className="absolute inset-0 -z-10 scale-110 rounded-full opacity-15 blur-3xl"
                      style={{ backgroundColor: feature.color }}
                    />
                    <PhoneFrame label={`Animated demo of the ${feature.title} feature`}>
                      <FeatureDemo slug={feature.slug} />
                    </PhoneFrame>
                  </div>
                </Reveal>

                {/* Copy */}
                <Reveal delay={0.1} className={flip ? "lg:order-1" : ""}>
                  <p
                    className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em]"
                    style={{ backgroundColor: `${feature.color}1a`, color: feature.color }}
                  >
                    <span aria-hidden>{feature.icon}</span>
                    {feature.title}
                  </p>
                  <h2
                    id={`${feature.slug}-heading`}
                    className="font-display text-title font-semibold text-balance text-ink"
                  >
                    {feature.headline}
                  </h2>
                  <p className="mt-5 text-lg font-medium leading-relaxed text-soft">
                    {feature.description}
                  </p>

                  {details && (
                    <>
                      <ul className="mt-8 flex flex-col gap-3">
                        {details.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3 font-medium text-ink">
                            <span
                              aria-hidden
                              className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                              style={{ backgroundColor: feature.color }}
                            >
                              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                            {b}
                          </li>
                        ))}
                      </ul>
                      <blockquote
                        className="mt-8 border-l-2 py-1 pl-5"
                        style={{ borderColor: feature.color }}
                      >
                        <p className="font-display text-lg italic leading-relaxed text-soft">
                          {details.why}
                        </p>
                      </blockquote>
                    </>
                  )}

                  <Link
                    href={`/features/${feature.slug}`}
                    className="mt-8 inline-flex items-center gap-2 text-lg font-bold text-ember transition-all hover:gap-3"
                  >
                    Everything about {feature.title}
                    <span aria-hidden>→</span>
                  </Link>
                </Reveal>
              </section>
            );
          })}
        </div>
      </div>

      <CtaBanner headline="Ready to run life as a team?" subtext="Free forever. Set up in 30 seconds." />
    </>
  );
}
