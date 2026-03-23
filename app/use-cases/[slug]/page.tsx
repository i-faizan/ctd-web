import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { USE_CASES, FEATURES } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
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
            ...(content?.faq ? [faqSchema(content.faq)] : []),
          ]),
        }}
      />

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 bg-white dark:bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-[#64748B] mb-8">
            <Link href="/" className="hover:text-[#F05A22]">Home</Link>
            <span>/</span>
            <Link href="/use-cases" className="hover:text-[#F05A22]">Use Cases</Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white">{useCase.title}</span>
          </nav>
          <div className="text-6xl mb-6">{useCase.icon}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6">
            {useCase.headline}
          </h1>
          <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] mb-8 max-w-2xl">
            {useCase.description}
          </p>
          <StoreBadges size="md" />
        </div>
      </section>

      {content && (
        <>
          {/* The Challenge */}
          <section className="py-16 px-4 bg-[#F8FAFC] dark:bg-[#0D0D0F]">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-6">
                The challenge
              </h2>
              <p className="text-lg text-[#64748B] dark:text-[#A1A1AA] leading-relaxed">
                {content.challenge}
              </p>
            </div>
          </section>

          {/* Solutions */}
          <section className="py-16 px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-10">
                How Couple Todo helps
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {content.solutions.map(({ featureSlug, how }) => {
                  const feature = FEATURES.find((f) => f.slug === featureSlug);
                  if (!feature) return null;
                  return (
                    <div
                      key={featureSlug}
                      className="bg-white dark:bg-[#121214] rounded-2xl p-6 border border-[#E2E8F0] dark:border-[#222226]"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                        style={{ background: `${feature.color}15` }}
                      >
                        {feature.icon}
                      </div>
                      <h3 className="font-semibold text-[#0F172A] dark:text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-[#64748B] dark:text-[#A1A1AA] mb-4">
                        {how}
                      </p>
                      <Link
                        href={`/features/${featureSlug}`}
                        className="text-sm text-[#F05A22] font-medium hover:underline"
                      >
                        Learn more →
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Day in the life */}
          <section className="py-16 px-4 bg-[#F8FAFC] dark:bg-[#0D0D0F]">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-8">
                {content.scenario.title}
              </h2>
              <div className="space-y-4">
                {content.scenario.body.map((para, i) => (
                  <p key={i} className="text-[#64748B] dark:text-[#A1A1AA] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          {content.faq.length > 0 && (
            <section className="py-16 px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-8">
                  Common questions
                </h2>
                <div className="space-y-6">
                  {content.faq.map((item, i) => (
                    <div
                      key={i}
                      className="bg-white dark:bg-[#121214] rounded-2xl p-6 border border-[#E2E8F0] dark:border-[#222226]"
                    >
                      <h3 className="font-semibold text-[#0F172A] dark:text-white mb-3">
                        {item.question}
                      </h3>
                      <p className="text-[#64748B] dark:text-[#A1A1AA]">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      <CtaBanner />
    </>
  );
}
