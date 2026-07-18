import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { USE_CASES, FEATURES } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, useCasePageSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";
import { StoreBadges } from "@/components/store-badges";
import { UseCaseGraphic } from "@/components/ui/use-case-graphic";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { FaqList } from "@/components/ui/faq-list";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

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
  const accent = "var(--violet)";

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
      <section className="relative overflow-hidden border-b border-line pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-120 w-200 -translate-x-1/2 rounded-full opacity-[0.12] blur-3xl"
          style={{ background: `radial-gradient(ellipse, ${accent} 0%, transparent 65%)` }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Use Cases", href: "/use-cases" },
              { label: useCase.title },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <Reveal>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-violet">
                <span aria-hidden>{useCase.icon}</span>
                {useCase.title}
              </p>
              <h1 className="font-display text-display font-semibold text-balance text-ink">
                {useCase.headline}
              </h1>
              <p className="mt-6 max-w-xl text-lede font-medium text-pretty text-soft">
                {useCase.description}
              </p>
              <div className="mt-9">
                <StoreBadges size="lg" />
              </div>
            </Reveal>

            <Reveal delay={0.12} className="flex justify-center">
              <div className="flex h-72 w-full max-w-md items-center justify-center rounded-[36px] border border-line bg-card shadow-card">
                <div aria-hidden>
                  <UseCaseGraphic slug={useCase.slug} />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {content && (
        <>
          {/* The challenge */}
          <section aria-labelledby="challenge-heading" className="py-20 lg:py-28">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
              <Reveal>
                <h2 id="challenge-heading" className="mb-7 font-display text-title font-semibold text-ink">
                  The challenge
                </h2>
                <p className="border-l-2 border-rose pl-6 font-display text-xl italic leading-relaxed text-soft md:text-2xl">
                  {content.challenge}
                </p>
              </Reveal>
            </div>
          </section>

          {/* How it helps */}
          <section aria-labelledby="solutions-heading" className="border-t border-line bg-card py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-6 lg:px-8">
              <Reveal className="mb-14 text-center">
                <h2 id="solutions-heading" className="font-display text-title font-semibold text-ink">
                  How Couple Todo helps
                </h2>
              </Reveal>
              <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                {content.solutions.map(({ featureSlug, how }) => {
                  const feature = FEATURES.find((f) => f.slug === featureSlug);
                  if (!feature) return null;
                  return (
                    <StaggerItem key={featureSlug} className="h-full">
                      <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-line bg-paper p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop lg:p-10">
                        <span
                          aria-hidden
                          className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-2xl"
                          style={{ backgroundColor: `${feature.color}1a` }}
                        >
                          {feature.icon}
                        </span>
                        <h3 className="mb-3 font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-ember">
                          <Link href={`/features/${featureSlug}`} className="after:absolute after:inset-0">
                            {feature.title}
                          </Link>
                        </h3>
                        <p className="flex-1 font-medium leading-relaxed text-soft">{how}</p>
                        <p className="mt-6 inline-flex items-center gap-2 text-sm font-bold" style={{ color: feature.color }}>
                          See the feature
                          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </p>
                      </article>
                    </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          </section>

          {/* Day in the life */}
          <section aria-labelledby="scenario-heading" className="py-20 lg:py-28">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
              <Reveal>
                <div className="rounded-[1.75rem] border border-line bg-card p-8 shadow-card md:p-14">
                  <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-leaf">A day in the life</p>
                  <h2 id="scenario-heading" className="mb-10 font-display text-title font-semibold text-ink">
                    {content.scenario.title}
                  </h2>
                  <ol className="relative flex flex-col gap-8 border-l-2 border-line pl-8">
                    {content.scenario.body.map((para, i) => (
                      <li key={i} className="relative">
                        <span
                          aria-hidden
                          className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-card bg-leaf"
                        />
                        <p className="text-lg font-medium leading-relaxed text-soft">{para}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>
          </section>

          {content.faq.length > 0 && <FaqList items={content.faq} />}
        </>
      )}

      <CtaBanner headline="Ready to end the chaos?" subtext="Free forever. No ads. 30-second setup." />
    </>
  );
}
