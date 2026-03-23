import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FEATURES } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, softwareApplicationSchema, faqSchema } from "@/lib/schema";
import CtaBanner from "@/components/sections/cta-banner";
import { StoreBadges } from "@/components/store-badges";

type Params = Promise<{ slug: string }>;

const featureContent: Record<
  string,
  {
    sections: Array<{ heading: string; body: string }>;
    faq: Array<{ question: string; answer: string }>;
    relatedFeatures: string[];
    relatedPosts: Array<{ title: string; slug: string }>;
  }
> = {
  "shared-todo-list": {
    sections: [
      {
        heading: "Assign tasks to Me, Partner, or Both",
        body: "Every task has a clear owner. Assign it to yourself, your partner, or mark it as a shared task. The Today screen filters by scope so you only see what's relevant to you right now.",
      },
      {
        heading: "Priority levels that actually get used",
        body: "Four priority levels — Urgent, High, Normal, Low — plus a smart 'Do Now' section that surfaces your top 3 highest-priority tasks. No more wondering what to tackle first.",
      },
      {
        heading: "Due dates, overdue alerts, and snooze",
        body: "Set due dates and get notified before tasks slip. Snooze tasks to later today, tomorrow, or next week. The Planner view shows your week at a glance so nothing falls through.",
      },
      {
        heading: "Activity log and per-task comments",
        body: "Every task has its own comment thread and activity log. Context stays with the task — not buried in a group chat. See who created it, who changed it, and when it was done.",
      },
    ],
    faq: [
      {
        question: "Can both partners see each other's tasks?",
        answer: "Yes. By default the Today view shows tasks assigned to you, your partner, or both. You can filter by scope — Ours, Mine, or Yours — depending on what you want to see.",
      },
      {
        question: "What happens when a task is completed?",
        answer: "The task moves to the Completed section with a 4-second undo window. Your partner gets a notification, and you can react with appreciation emojis.",
      },
      {
        question: "Can I add notes to a task?",
        answer: "Yes. Each task has a notes field and a dedicated comment thread. You and your partner can have a full conversation attached to any task.",
      },
    ],
    relatedFeatures: ["chore-tracker", "nudges-appreciation", "real-time-sync"],
    relatedPosts: [
      { title: "How to Split Chores Fairly with Your Partner", slug: "how-to-split-chores-fairly" },
      { title: "The Mental Load in Relationships", slug: "mental-load-in-relationships" },
    ],
  },
  "grocery-list": {
    sections: [
      {
        heading: "Smart categories keep shopping fast",
        body: "Items are automatically organized into Produce, Dairy, Pantry, Frozen, Household, and Drinks. No more zigzagging around the store. Work through one section at a time.",
      },
      {
        heading: "Quantity tracking with + and - controls",
        body: "Adding 2 liters of oat milk or 3 avocados? Tap + to adjust quantities without creating duplicate items. The count stays clear for both partners.",
      },
      {
        heading: "Real-time sync while you shop",
        body: "If your partner adds milk while you're already at the store, it appears on your screen instantly. No need to call. No need to refresh. The list just updates.",
      },
      {
        heading: "One-tap check-off, no accidental clears",
        body: "Tap an item to check it off. Checked items move to the bottom so you can see what's left without any clutter. Accidentally checked something? Tap again to uncheck.",
      },
    ],
    faq: [
      {
        question: "Can we both add to the grocery list at the same time?",
        answer: "Yes. Both partners can add, edit, and check off items simultaneously. Changes sync in real time so you always have the same list.",
      },
      {
        question: "Does the grocery list have a recipe or meal planning feature?",
        answer: "Not yet. The grocery list is focused on shopping — clean, fast, and collaborative. Meal planning support is on the roadmap.",
      },
      {
        question: "Can I clear all checked items at once?",
        answer: "Yes. Once you're done shopping, you can clear all completed items with one tap to start fresh for the next trip.",
      },
    ],
    relatedFeatures: ["shared-todo-list", "real-time-sync", "chore-tracker"],
    relatedPosts: [
      { title: "Best Shared Grocery List Apps for Couples", slug: "best-shared-grocery-list-apps" },
      { title: "Meal Planning for Two: A Simple System", slug: "meal-planning-for-couples" },
    ],
  },
  "chore-tracker": {
    sections: [
      {
        heading: "Organized by room, not a random list",
        body: "Chores are grouped by where they happen — Kitchen, Bathroom, Bedroom, Living Room, Outdoor. Add a chore once, assign it a frequency, and it lives exactly where it belongs.",
      },
      {
        heading: "See who has done what this week",
        body: "The Today dashboard shows a split of completed tasks between you and your partner. You can see who's been pulling their weight at a glance — no spreadsheet required.",
      },
      {
        heading: "Streaks make consistency rewarding",
        body: "Every day you and your partner get things done together, your streak grows. It turns a mundane chore routine into something worth keeping alive.",
      },
      {
        heading: "Nudges, not nagging",
        body: "If a chore is overdue, send a gentle nudge to your partner. Choose from tones like 'Just a reminder ❤️' or 'Today if possible'. Stays kind. Stays collaborative.",
      },
    ],
    faq: [
      {
        question: "Can I set recurring chores?",
        answer: "Recurring tasks are on the roadmap and coming soon. Currently you can set due dates and use the snooze feature to push tasks forward.",
      },
      {
        question: "How do I split chores fairly between partners?",
        answer: "Assign tasks using the Me / Partner / Both selector. The Today screen shows each partner's task count so the workload split is visible to both of you.",
      },
      {
        question: "Can I see chores my partner completed?",
        answer: "Yes. The Inbox shows Recent Wins — recently completed tasks by either partner. You can also see completions in the activity log of any task.",
      },
    ],
    relatedFeatures: ["shared-todo-list", "nudges-appreciation", "real-time-sync"],
    relatedPosts: [
      { title: "How to Split Chores Fairly with Your Partner", slug: "how-to-split-chores-fairly" },
      { title: "Why Couples Fight About Housework (And How to Stop)", slug: "reduce-chore-arguments" },
    ],
  },
  "date-planner": {
    sections: [
      {
        heading: "A shared bucket list for your relationship",
        body: "Add date ideas as they come to you — a restaurant you saw, a hike you want to try, a movie you've both been meaning to watch. They live in one shared list you can browse together.",
      },
      {
        heading: "Turn ideas into actual plans with due dates",
        body: "Set a date for a planned evening out. Add reminders so neither of you forgets. Dates with actual due dates are far more likely to happen than ones left as 'we should do that sometime'.",
      },
      {
        heading: "Notes and details for every plan",
        body: "Add the reservation link, the address, what to bring, or any other notes. Everything is attached to the plan — not scattered across DMs.",
      },
      {
        heading: "Both partners can add and edit",
        body: "Your partner adds a date idea at 11pm. You see it in the morning. You add details. The plan builds itself without a single text needed.",
      },
    ],
    faq: [
      {
        question: "Can I use this for trip planning too?",
        answer: "Yes. The Dates list is flexible — use it for date nights, weekend trips, special occasions, or any plan you want to track together.",
      },
      {
        question: "Can I add photos to a date plan?",
        answer: "You can add notes and links to any task, including date plans. Photo attachments are on the roadmap.",
      },
      {
        question: "Does it integrate with Google Calendar?",
        answer: "Calendar integration is coming. For now, set a due date and Couple Todo will send you a push notification reminder.",
      },
    ],
    relatedFeatures: ["shared-todo-list", "nudges-appreciation", "real-time-sync"],
    relatedPosts: [
      { title: "Date Night Ideas and How to Actually Plan Them", slug: "date-night-planning-guide" },
    ],
  },
  "nudges-appreciation": {
    sections: [
      {
        heading: "Gentle reminders with kind tones",
        body: "When a task is overdue and your partner hasn't gotten to it, you can send a nudge. Choose from preset tones: 'Just a reminder ❤️', 'Whenever you can', or 'Today if possible'. Each one signals urgency without sounding demanding.",
      },
      {
        heading: "Rate-limited to 3 per day",
        body: "Nudges are limited to 3 per day by design. Enough to communicate genuine urgency. Not enough to turn into a harassment tool. It keeps the feature respectful.",
      },
      {
        heading: "React to completions with appreciation",
        body: "When your partner checks something off, you get notified. React with ❤️, 🙌, or 😂 to acknowledge their effort. Small moments of appreciation have a big cumulative effect.",
      },
      {
        heading: "Keep collaboration positive",
        body: "The feature is designed to maintain a collaborative tone in your relationship. Accountability tools can quickly become sources of tension — this one is built to avoid that.",
      },
    ],
    faq: [
      {
        question: "Can my partner turn off nudges?",
        answer: "Notification preferences can be adjusted in Settings. Each partner can control which notification categories they receive.",
      },
      {
        question: "Is there a limit on appreciation reactions?",
        answer: "No. Appreciation has no limit — only nudges are rate-limited. Send as many positive reactions as you like.",
      },
      {
        question: "What happens when I send a nudge?",
        answer: "Your partner receives a push notification with your chosen tone. The nudge also appears in their Inbox so they can see it even if they miss the notification.",
      },
    ],
    relatedFeatures: ["shared-todo-list", "chore-tracker", "real-time-sync"],
    relatedPosts: [
      { title: "How to Stop Nagging Your Partner Without Giving Up", slug: "stop-nagging-partner" },
      { title: "Teamwork in Relationships: Why It Matters More Than Romance", slug: "teamwork-in-relationships" },
    ],
  },
  "real-time-sync": {
    sections: [
      {
        heading: "Changes appear instantly on both phones",
        body: "The moment you check off a task, add a grocery item, or update a due date — your partner's app reflects it. No refresh button. No 'did you see my update?' texts.",
      },
      {
        heading: "Cloud-backed across any device",
        body: "Everything is stored securely in the cloud via Firebase. Switch from your phone to a tablet and your data is exactly where you left it. Your partner's changes sync too.",
      },
      {
        heading: "Partner activity in the Today dashboard",
        body: "A banner in the Today view shows when your partner completes tasks. You see their wins in real time. It creates a subtle sense of working together even when you're apart.",
      },
      {
        heading: "Private and invite-only",
        body: "Your data is only shared with your partner — no one else. No social feeds, no public profiles. Couple Todo is a private space for two.",
      },
    ],
    faq: [
      {
        question: "Does it work offline?",
        answer: "Couple Todo requires an internet connection for real-time sync. Tasks load from the cloud when you open the app. Offline support is on the roadmap.",
      },
      {
        question: "How secure is the data?",
        answer: "Data is stored in Firebase with security rules that enforce couple isolation. Only you and your partner can see your shared data. No third parties have access.",
      },
      {
        question: "What happens if my partner and I both edit the same task at the same time?",
        answer: "Firebase handles concurrent edits gracefully. The last write wins for field-level changes, and the activity log records all changes so nothing is lost.",
      },
    ],
    relatedFeatures: ["shared-todo-list", "grocery-list", "nudges-appreciation"],
    relatedPosts: [],
  },
};

export async function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  if (!feature) return {};
  return buildMetadata({
    title: feature.metaTitle,
    description: feature.metaDescription,
    path: `/features/${slug}`,
  });
}

export default async function FeaturePage({ params }: { params: Params }) {
  const { slug } = await params;
  const feature = FEATURES.find((f) => f.slug === slug);
  if (!feature) notFound();

  const content = featureContent[slug];
  const related = FEATURES.filter((f) => content?.relatedFeatures.includes(f.slug));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Features", url: "/features" },
              { name: feature.title, url: `/features/${slug}` },
            ]),
            softwareApplicationSchema(),
            ...(content?.faq ? [faqSchema(content.faq)] : []),
          ]),
        }}
      />

      {/* Hero */}
      <section className="pt-24 pb-16 px-4 bg-white dark:bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-[#64748B] mb-8">
            <Link href="/" className="hover:text-[#F05A22]">Home</Link>
            <span>/</span>
            <Link href="/features" className="hover:text-[#F05A22]">Features</Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white">{feature.title}</span>
          </nav>

          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6"
                style={{ background: `${feature.color}15`, color: feature.color }}
              >
                <span>{feature.icon}</span>
                <span>{feature.title}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6">
                {feature.headline}
              </h1>
              <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] mb-8">
                {feature.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <StoreBadges size="md" />
              </div>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div
                className="w-full max-w-sm rounded-3xl p-16 flex items-center justify-center"
                style={{ background: `${feature.color}12`, border: `1px solid ${feature.color}25` }}
              >
                <span className="text-9xl" role="img" aria-label={feature.title}>
                  {feature.icon}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep dive sections */}
      {content && (
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto space-y-16">
            {content.sections.map((section, i) => (
              <div key={i} className="border-l-4 pl-8" style={{ borderColor: feature.color }}>
                <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-4">
                  {section.heading}
                </h2>
                <p className="text-lg text-[#64748B] dark:text-[#A1A1AA] leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      {content?.faq && content.faq.length > 0 && (
        <section className="py-16 px-4 bg-[#F8FAFC] dark:bg-[#0D0D0F]">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-[#0F172A] dark:text-white mb-10 text-center">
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

      {/* Related features */}
      {related.length > 0 && (
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-8">
              Related features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((f) => (
                <Link
                  key={f.slug}
                  href={`/features/${f.slug}`}
                  className="group bg-white dark:bg-[#121214] rounded-2xl p-6 border border-[#E2E8F0] dark:border-[#222226] hover:border-[#F05A22]/40 hover:shadow-md transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                    style={{ background: `${f.color}15` }}
                  >
                    {f.icon}
                  </div>
                  <h3 className="font-semibold text-[#0F172A] dark:text-white mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-[#A1A1AA]">
                    {f.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}
