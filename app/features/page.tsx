/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { FEATURES } from "@/lib/constants";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";
import { FeatureGraphic } from "@/components/ui/feature-graphic";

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

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] pt-32 pb-20 px-6 lg:pt-48 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#F05A22]/10 to-transparent blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#F05A22] to-[#ff3883] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              Every detail matters
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            Built for two, <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-slate-400 to-slate-600 dark:from-slate-300 dark:to-slate-600">not twenty.</span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Every feature in Couple Todo is designed for exactly two people
            managing a shared life. No enterprise bloat. No features you'll
            never use.
          </p>
        </div>
      </section>

      {/* Features list */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-32">
          {FEATURES.map((feature, i) => {
            const details = featureDetails[feature.slug];
            const isEven = i % 2 === 0;
            return (
              <div
                key={feature.slug}
                className={`flex flex-col gap-16 lg:gap-24 items-center ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Visual card */}
                <div className="flex-1 w-full relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#F05A22]/0 to-[#F05A22]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl rounded-[40px] -z-10"></div>
                  
                  <div
                    className="relative overflow-hidden rounded-[40px] p-12 flex flex-col items-center justify-center min-h-[400px] border border-slate-200/50 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl shadow-xl transition-transform duration-700 hover:scale-[1.02]"
                  >
                    {/* Abstract Decorative Background */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 pointer-events-none translate-x-1/3 -translate-y-1/3" style={{ backgroundColor: feature.color }}></div>
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3" style={{ backgroundColor: feature.color }}></div>
                    
                    {/* Floating Mock UI Showcase */}
                    <div className="relative z-10 w-[95%] sm:w-[85%] rounded-[32px] bg-slate-50/50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center p-12 transition-all duration-1000 group-hover:scale-105 group-hover:-rotate-2 group-hover:translate-y-2">
                       <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none rounded-[32px]"></div>
                       <div className="relative z-10 scale-[1.15] md:scale-[1.4] transform origin-center transition-transform duration-1000 group-hover:scale-[1.2] md:group-hover:scale-[1.5]">
                         <FeatureGraphic slug={feature.slug} color={feature.color} />
                       </div>
                    </div>
                  </div>
                </div>

                {/* Text & Content */}
                <div className="flex-1 max-w-xl mx-auto lg:mx-0">
                  <div
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-slate-200/50 dark:border-slate-700/50 shadow-sm uppercase tracking-widest"
                    style={{
                      background: `${feature.color}15`,
                      color: feature.color,
                    }}
                  >
                    <span>{feature.icon}</span>
                    <span>{feature.title}</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]">
                    {feature.headline}
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 font-medium mb-10 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {details && (
                    <div className="bg-slate-50 dark:bg-slate-900/60 rounded-3xl p-8 border border-slate-100 dark:border-slate-800">
                      <ul className="space-y-4 mb-8">
                        {details.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#10B981]/10 flex items-center justify-center mt-0.5 border border-[#10B981]/20">
                              <span className="text-[#10B981] font-bold text-xs">✓</span>
                            </div>
                            <span className="text-slate-800 dark:text-slate-200 font-medium">
                              {b}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="relative pl-6 py-2">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#F05A22] to-transparent rounded-full"></div>
                        <p className="text-sm italic text-slate-500 dark:text-slate-400 font-medium">
                          <span className="font-semibold not-italic block mb-1 text-slate-700 dark:text-slate-300">Why it matters</span>
                          "{details.why}"
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-10">
                    <Link
                      href={`/features/${feature.slug}`}
                      className="inline-flex items-center gap-2 text-[#F05A22] font-bold text-lg hover:gap-3 transition-all group"
                    >
                      Learn more about {feature.title} 
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner headline="Ready to elevate your everyday?" subtext="Free forever. Set up in 30 seconds." />
    </>
  );
}
