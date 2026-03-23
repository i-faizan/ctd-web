import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { FEATURES } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";

export const metadata: Metadata = buildMetadata({
  title: "Features — Couple Todo",
  description:
    "Shared to-do lists, grocery mode, chore tracker, date planner, nudges, and real-time sync. Every feature in Couple Todo is built for two people managing life together.",
  path: "/features",
});

const featureDetails: Record<
  string,
  { bullets: string[]; why: string }
> = {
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
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Features", url: "/features" },
            ])
          ),
        }}
      />

      {/* Hero */}
      <section className="bg-white dark:bg-[#0A0A0A] pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#F05A22] font-semibold text-sm uppercase tracking-wider mb-4">
            Every feature
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6">
            Built for two, not twenty
          </h1>
          <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] max-w-2xl mx-auto">
            Every feature in Couple Todo is designed for exactly two people
            managing a shared life. No enterprise bloat. No features you'll
            never use.
          </p>
        </div>
      </section>

      {/* Features list */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-24">
          {FEATURES.map((feature, i) => {
            const details = featureDetails[feature.slug];
            const isEven = i % 2 === 0;
            return (
              <div
                key={feature.slug}
                className={`flex flex-col gap-12 items-center ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Visual card */}
                <div className="flex-1 w-full">
                  <div
                    className="rounded-3xl p-10 flex items-center justify-center min-h-[280px]"
                    style={{
                      background: `${feature.color}15`,
                      border: `1px solid ${feature.color}30`,
                    }}
                  >
                    <span className="text-8xl" role="img" aria-label={feature.title}>
                      {feature.icon}
                    </span>
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1">
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
                    style={{
                      background: `${feature.color}15`,
                      color: feature.color,
                    }}
                  >
                    <span>{feature.icon}</span>
                    <span>{feature.title}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white mb-4">
                    {feature.headline}
                  </h2>
                  <p className="text-[#64748B] dark:text-[#A1A1AA] mb-6">
                    {feature.description}
                  </p>
                  {details && (
                    <>
                      <ul className="space-y-2 mb-6">
                        {details.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-3">
                            <span className="text-[#10B981] font-bold mt-0.5 flex-shrink-0">✓</span>
                            <span className="text-[#0F172A] dark:text-[#E2E8F0] text-sm">
                              {b}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-sm italic text-[#64748B] dark:text-[#A1A1AA] mb-6 border-l-2 border-[#F05A22] pl-4">
                        {details.why}
                      </p>
                    </>
                  )}
                  <Link
                    href={`/features/${feature.slug}`}
                    className="inline-flex items-center gap-1 text-[#F05A22] font-semibold hover:gap-2 transition-all"
                  >
                    Learn more about {feature.title} →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner headline="Ready to try every feature?" subtext="Free forever. Set up in 30 seconds." />
    </>
  );
}
