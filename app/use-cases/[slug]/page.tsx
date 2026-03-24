import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { USE_CASES, FEATURES } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, useCasePageSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";
import { StoreBadges } from "@/components/store-badges";

type Params = Promise<{ slug: string }>;

const useCaseContent: Record<
  string,
  {
    challenge: string;
    solutions: Array<{ featureSlug: string; how: string }>;
    scenario: { title: string; body: string[] };
    faq: Array<{ question: string; answer: string }>;
    relatedPosts: Array<{ title: string; slug: string }>;
  }
> = {
  "living-together": {
    challenge:
      "Moving in together is one of the biggest transitions a couple faces. Suddenly you're sharing a fridge, a bathroom, a grocery budget — and a completely different idea of whose turn it is to do the dishes. Without a system, the first few months are full of small friction that builds into big resentment.",
    solutions: [
      {
        featureSlug: "chore-tracker",
        how: "Set up your household chores together in the first week. Assign them clearly so no one has to ask who's doing what.",
      },
      {
        featureSlug: "grocery-list",
        how: "Replace the 'what do we need?' text thread with a shared grocery list you both add to throughout the week.",
      },
      {
        featureSlug: "shared-todo-list",
        how: "Tackle the 100 moving-in tasks together — from setting up utilities to buying furniture — with clear ownership for each.",
      },
      {
        featureSlug: "nudges-appreciation",
        how: "When something slips, send a gentle nudge. When they do something great, send an appreciation. Keep the tone kind.",
      },
    ],
    scenario: {
      title: "A typical Sunday with Couple Todo",
      body: [
        "Sunday morning. You open the app and see 4 tasks assigned to you this week — two chores, one grocery run, and one errand. Your partner has 5.",
        "You notice they've already done the laundry and the bathroom. You react with ❤️. They get a notification.",
        "You open the grocery list, add oat milk and pasta while you're thinking about it. Your partner sees it update in real time from across the apartment.",
        "By Sunday evening, your streak is at 12 days. You've got a system. It just works.",
      ],
    },
    faq: [
      {
        question: "How do we get started when we first move in together?",
        answer: "Sign up, create an account, and send your partner an invite code. Once paired, add your household chores to the Chores list, set up your grocery list, and assign the first wave of moving-in tasks. It takes about 10 minutes.",
      },
      {
        question: "Can we customize the chore list for our specific home?",
        answer: "Yes. The default lists are a starting point. You can add, rename, or remove any task. You can also create custom lists for things specific to your household.",
      },
    ],
    relatedPosts: [
      { title: "The Ultimate Moving In Together Checklist", slug: "moving-in-together-checklist" },
      { title: "How to Split Chores Fairly with Your Partner", slug: "how-to-split-chores-fairly" },
    ],
  },
  "newlyweds": {
    challenge:
      "Getting married is a celebration. The week after is a mountain of logistics. Thank-you notes, name change paperwork, home purchases, merging finances, setting up new routines — all at the same time you're trying to enjoy being newlyweds. Having one place for all of it makes everything calmer.",
    solutions: [
      {
        featureSlug: "shared-todo-list",
        how: "Create a post-wedding task list and work through it together. Thank-you notes, insurance, address changes — check them off as you go.",
      },
      {
        featureSlug: "chore-tracker",
        how: "Establish your household routines early. Couples who split chores clearly from the start have fewer arguments about it later.",
      },
      {
        featureSlug: "date-planner",
        how: "Don't let the romance disappear into logistics. Keep a shared list of date ideas and actually plan them.",
      },
      {
        featureSlug: "grocery-list",
        how: "Merge two grocery habits into one organized list. Shopping for a new household is a lot simpler with categories and real-time sync.",
      },
    ],
    scenario: {
      title: "The first 30 days of married life",
      body: [
        "Week 1: You open Couple Todo and create a 'Post-Wedding' list. 23 items. You split them down the middle — your partner takes legal paperwork, you take insurance updates.",
        "Week 2: The chores list gets set up. You agree on who does what. No more 'I thought you were cleaning the bathroom this week.'",
        "Week 3: You add three date ideas you read about on Instagram. Your partner adds two more. You plan the first one for the following Saturday.",
        "Week 4: Your streak is at 18 days. The post-wedding chaos has a system. You can actually relax.",
      ],
    },
    faq: [
      {
        question: "Can we use Couple Todo for wedding planning?",
        answer: "Absolutely. Many couples start using it during engagement. Create lists for vendors, tasks, and research. It's flexible enough to handle anything.",
      },
      {
        question: "Is there an anniversary reminder feature?",
        answer: "You can set your anniversary date in the couple profile, and you can create a reminder task in the Dates list with a due date.",
      },
    ],
    relatedPosts: [
      { title: "Newlywed Organization: Setting Up Your Shared Life", slug: "newlywed-organization-guide" },
      { title: "How to Manage Finances as a Couple", slug: "couple-finance-management" },
    ],
  },
  "long-distance": {
    challenge:
      "Long-distance relationships run on communication and intentionality. You can't rely on bumping into each other in the kitchen to coordinate. You need a system that works asynchronously — one where both of you can contribute without being online at the same time.",
    solutions: [
      {
        featureSlug: "shared-todo-list",
        how: "Track shared goals and plans together even across time zones. Both partners can add, update, and complete tasks independently.",
      },
      {
        featureSlug: "date-planner",
        how: "Plan your next visit together. Track flights to book, things to do, restaurants to try. Build excitement before you're reunited.",
      },
      {
        featureSlug: "real-time-sync",
        how: "Any update either of you makes syncs instantly. The app bridges the distance without requiring you both to be online simultaneously.",
      },
      {
        featureSlug: "nudges-appreciation",
        how: "Send appreciation when your partner completes something they mentioned. Stay emotionally connected across the distance.",
      },
    ],
    scenario: {
      title: "Planning the next visit from 3,000 miles away",
      body: [
        "It's Tuesday. You're in London, your partner is in Toronto. You open Couple Todo and add three restaurants you want to try during their visit next month.",
        "An hour later, they see the list and add two more. They also create a 'Toronto Visit' checklist — things to pack, flights to confirm, a museum they want to show you.",
        "The week of the visit, you both check items off in real time. By the time you land, everything is organized.",
        "Distance is hard. Having a shared system makes the logistics invisible so you can focus on each other.",
      ],
    },
    faq: [
      {
        question: "Does Couple Todo work across different time zones?",
        answer: "Yes. Everything is cloud-synced and works asynchronously. You can add tasks at 2am your time and your partner sees them when they wake up.",
      },
      {
        question: "Can we chat through the app?",
        answer: "Yes. Couple Todo has a built-in chat with text messages, images, and voice notes. You can also leave comments on individual tasks.",
      },
    ],
    relatedPosts: [
      { title: "How to Build Better Habits as a Couple", slug: "couple-habits-guide" },
    ],
  },
  "busy-couples": {
    challenge:
      "Two careers. One household. Zero extra mental bandwidth. When both of you are busy, the last thing you have time for is arguing about who forgot to buy coffee or whose turn it is to call the plumber. You need a system that runs in the background — clear ownership, instant visibility, no coordination overhead.",
    solutions: [
      {
        featureSlug: "shared-todo-list",
        how: "Every task has a name on it. No ambiguity. No checking in. You both know exactly what you're responsible for this week.",
      },
      {
        featureSlug: "grocery-list",
        how: "Whoever passes the store on the way home can handle the list. Real-time sync means you don't need to communicate the list — it's always current.",
      },
      {
        featureSlug: "nudges-appreciation",
        how: "A quick nudge costs 3 seconds and avoids a 20-minute conversation. It keeps things moving without requiring a meeting.",
      },
      {
        featureSlug: "real-time-sync",
        how: "Both partners always have the same picture. No 'did you see my message?' No 'I thought you were handling that.' Just a shared, live list.",
      },
    ],
    scenario: {
      title: "A Wednesday with two full-time careers",
      body: [
        "7am: You open Couple Todo. Your partner added 'call the electrician' last night. You add it to your day. They see it's assigned to you.",
        "12pm: You realize you can swing by the grocery store. The list has 8 items. You grab them, check them off. Your partner sees the list update.",
        "6pm: You're both home. The week's tasks are mostly done. No 'what still needs to happen?' conversation needed.",
        "Busy couples don't have time to coordinate. Couple Todo does the coordinating for you.",
      ],
    },
    faq: [
      {
        question: "Can I add tasks quickly without opening the full app?",
        answer: "The Today screen has a quick-add bar at the top. Type a task name and hit enter — no need to go through the full form for simple items.",
      },
      {
        question: "Can I set priorities so the most urgent tasks are obvious?",
        answer: "Yes. Set any task as Urgent, High, Normal, or Low priority. The Today view surfaces your top 3 priority tasks in a 'Do Now' section at the top.",
      },
    ],
    relatedPosts: [
      { title: "The Mental Load in Relationships", slug: "mental-load-in-relationships" },
      { title: "Teamwork in Relationships: Why It Matters More Than Romance", slug: "teamwork-in-relationships" },
    ],
  },
};

export async function generateStaticParams() {
  return USE_CASES.map((uc) => ({ slug: uc.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const uc = USE_CASES.find((u) => u.slug === slug);
  if (!uc) return {};
  return buildMetadata({
    title: uc.metaTitle,
    description: uc.metaDescription,
    path: `/use-cases/${slug}`,
  });
}

export default async function UseCasePage({ params }: { params: Params }) {
  const { slug } = await params;
  const useCase = USE_CASES.find((u) => u.slug === slug);
  if (!useCase) notFound();

  const content = useCaseContent[slug];

  const color = "#8B5CF6"; // Standard primary color for use cases
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Use Cases", url: "/use-cases" },
              { name: useCase.title, url: `/use-cases/${slug}` },
            ]),
            useCasePageSchema({
              title: useCase.title,
              slug,
              description: useCase.description,
            }),
            ...(content?.faq ? [faqSchema(content.faq)] : []),
          ]),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] pt-32 pb-20 px-6 lg:pt-40 lg:pb-32 border-b border-slate-200/50 dark:border-slate-800/80">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10 animate-in fade-in duration-1000"
          style={{ background: `linear-gradient(to bottom, ${color}30, transparent)` }}
        ></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <nav className="flex items-center gap-2 text-sm font-semibold text-slate-500 mb-10 animate-in fade-in slide-in-from-left-4 duration-700">
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <Link href="/use-cases" className="hover:text-slate-900 dark:hover:text-white transition-colors">Use Cases</Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <span className="text-slate-900 dark:text-white">{useCase.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-current shadow-sm"
                style={{ background: `${color}15`, color: color }}
              >
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }}></div>
                <span>{useCase.title}</span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-8">
                {useCase.headline}
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-10 max-w-xl">
                {useCase.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <StoreBadges size="lg" />
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative group animate-in fade-in zoom-in-95 duration-1000 delay-300">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl rounded-full" style={{ backgroundColor: `${color}30` }}></div>
              <div
                className="relative w-full aspect-square max-w-lg rounded-[40px] md:rounded-[64px] flex items-center justify-center border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl shadow-xl overflow-hidden transition-transform duration-700 group-hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none opacity-50"></div>
                
                <div 
                  className="absolute inset-0 opacity-10 transition-opacity duration-700 group-hover:opacity-20"
                  style={{ backgroundImage: `linear-gradient(to bottom right, transparent, ${color})` }}
                ></div>

                <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 rounded-full bg-white dark:bg-slate-950 flex items-center justify-center shadow-2xl border border-slate-100 dark:border-slate-800 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700">
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-700 delay-100" style={{ backgroundColor: color }}></div>
                  <span className="text-8xl md:text-9xl drop-shadow-md" role="img" aria-label={useCase.title}>
                    {useCase.icon}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {content && (
        <>
          {/* The Challenge */}
          <section className="py-24 px-6 relative">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-start">
                <div className="md:w-1/3">
                  <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sticky top-12">
                    The challenge
                  </h2>
                </div>
                <div className="md:w-2/3">
                  <div className="relative rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl shadow-sm p-8 md:p-12 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 blur-[50px] rounded-full pointer-events-none"></div>
                    <p className="relative z-10 text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                      {content.challenge}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Solutions / How it helps */}
          <section className="py-24 px-6 bg-slate-100/50 dark:bg-[#0B0F19] border-y border-slate-200 dark:border-slate-800/80 overflow-hidden">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  How Couple Todo helps
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {content.solutions.map(({ featureSlug, how }) => {
                  const feature = FEATURES.find((f) => f.slug === featureSlug);
                  if (!feature) return null;
                  return (
                    <div
                      key={featureSlug}
                      className="group relative flex flex-col p-10 rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl shadow-sm transition-all duration-500 hover:shadow-2xl dark:hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:bg-white dark:hover:bg-slate-900 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/0 to-[#8B5CF6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      <div 
                        className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-8 border border-slate-100 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-950 group-hover:scale-110 group-hover:rotate-[8deg] transition-transform duration-500"
                        style={{ color: feature.color }}
                      >
                        <div className="absolute inset-0 opacity-10 rounded-2xl" style={{ backgroundColor: feature.color }}></div>
                        {feature.icon}
                      </div>

                      <h3 
                        className="relative z-10 text-2xl font-extrabold text-slate-900 dark:text-white mb-4 transition-colors duration-300 group-hover:text-[var(--feature-color)]"
                        style={{ "--feature-color": feature.color } as React.CSSProperties}
                      >
                        {feature.title}
                      </h3>
                      
                      <p className="relative z-10 text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-8 flex-1">
                        {how}
                      </p>
                      
                      <Link
                        href={`/features/${featureSlug}`}
                        className="relative z-10 inline-flex w-fit items-center gap-2 text-sm font-bold uppercase tracking-widest transition-all group-hover:gap-3"
                        style={{ color: feature.color }}
                      >
                        Explore feature 
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Day in the life */}
          <section className="py-24 px-6 relative">
            <div className="max-w-4xl mx-auto relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-[#10B981]/0 to-[#10B981]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl rounded-[40px] -z-10"></div>
              
              <div className="relative rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl shadow-xl p-10 md:p-16 overflow-hidden transition-all duration-700 hover:shadow-2xl">
                {/* Dot pattern background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none opacity-50"></div>
                
                <h2 className="relative z-10 text-3xl font-extrabold text-slate-900 dark:text-white mb-8 group-hover:text-[#10B981] transition-colors">
                  {content.scenario.title}
                </h2>
                
                <div className="relative z-10 space-y-6">
                  {content.scenario.body.map((para, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-3 shrink-0"></div>
                      <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                        {para}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* FAQ */}
          {content.faq.length > 0 && (
            <section className="py-24 px-6 bg-slate-100/50 dark:bg-[#0B0F19] border-t border-slate-200 dark:border-slate-800/80">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Frequently asked questions
                  </h2>
                </div>
                <div className="grid gap-6">
                  {content.faq.map((item, i) => (
                    <div
                      key={i}
                      className="group bg-white/80 dark:bg-slate-900/80 rounded-[32px] p-8 md:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1 backdrop-blur-xl"
                    >
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-[#8B5CF6] transition-colors">
                        {item.question}
                      </h3>
                      <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      <CtaBanner 
        headline="Ready to end the chaos?" 
        subtext="Free forever. No ads. 30-second setup." 
      />
    </>
  );
}
