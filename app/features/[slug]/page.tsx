import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { FEATURES } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, softwareApplicationSchema, faqSchema, featurePageSchema } from "@/lib/schema";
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
            featurePageSchema({
              title: feature.title,
              slug,
              description: feature.description,
            }),
            ...(content?.faq ? [faqSchema(content.faq)] : []),
          ]),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] pt-32 pb-20 px-6 lg:pt-40 lg:pb-32 border-b border-slate-200/50 dark:border-slate-800/80">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10 animate-in fade-in duration-1000"
          style={{ background: `linear-gradient(to bottom, ${feature.color}30, transparent)` }}
        ></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <nav className="flex items-center gap-2 text-sm font-semibold text-slate-500 mb-10 animate-in fade-in slide-in-from-left-4 duration-700">
            <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <Link href="/features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <span className="text-slate-900 dark:text-white">{feature.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="flex-1 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-current shadow-sm"
                style={{ background: `${feature.color}15`, color: feature.color }}
              >
                <span>{feature.icon}</span>
                <span>{feature.title}</span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-8">
                {feature.headline}
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-10 max-w-xl">
                {feature.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <StoreBadges size="lg" />
              </div>
            </div>
            
            <div className="flex-1 flex items-center justify-center relative group animate-in fade-in zoom-in-95 duration-1000 delay-300">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl rounded-full" style={{ backgroundColor: `${feature.color}30` }}></div>
              <div
                className="relative w-full aspect-square max-w-lg rounded-[40px] md:rounded-[64px] flex items-center justify-center border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl shadow-xl overflow-hidden transition-transform duration-700 group-hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none opacity-50"></div>
                
                <div 
                  className="absolute inset-0 opacity-10 transition-opacity duration-700 group-hover:opacity-20"
                  style={{ backgroundImage: `linear-gradient(to bottom right, transparent, ${feature.color})` }}
                ></div>

                <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 rounded-full bg-white dark:bg-slate-950 flex items-center justify-center shadow-2xl border border-slate-100 dark:border-slate-800 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700">
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-700 delay-100" style={{ backgroundColor: feature.color }}></div>
                  <span className="text-8xl md:text-9xl drop-shadow-md" role="img" aria-label={feature.title}>
                    {feature.icon}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep dive sections */}
      {content && (
        <section className="py-24 px-6 relative">
          <div className="max-w-6xl mx-auto space-y-12 md:space-y-16">
            {content.sections.map((section, i) => (
              <div 
                key={i} 
                className="group relative flex flex-col md:flex-row items-center gap-10 md:gap-16 p-8 md:p-12 rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl shadow-sm transition-all duration-500 hover:shadow-xl dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-1 hover:bg-white dark:hover:bg-slate-900 overflow-hidden"
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none opacity-30 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-700 ease-out z-0 pointer-events-none"
                  style={{ backgroundImage: `linear-gradient(to right, transparent, ${feature.color})` }}
                ></div>

                <div 
                  className="hidden md:flex flex-shrink-0 w-20 h-20 rounded-3xl items-center justify-center text-3xl font-bold shadow-sm border border-slate-100 dark:border-slate-800 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500 relative z-10 bg-white dark:bg-slate-950"
                  style={{ color: feature.color }}
                >
                  {i + 1}
                </div>

                <div className="relative z-10">
                  <h2 
                    className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6 transition-colors duration-300 group-hover:text-[var(--feature-color)] flex items-center" 
                    style={{ "--feature-color": feature.color } as React.CSSProperties}
                  >
                    <span className="md:hidden text-2xl mr-3" style={{ color: feature.color }}>{i + 1}.</span>
                    <span>{section.heading}</span>
                  </h2>
                  <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                    {section.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      {content?.faq && content.faq.length > 0 && (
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
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-[#F05A22] transition-colors">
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

      {/* Related features */}
      {related.length > 0 && (
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-12">
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                Explore related features
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-slate-200 dark:from-slate-800 to-transparent"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((f) => (
                <Link
                  key={f.slug}
                  href={`/features/${f.slug}`}
                  className="group relative flex flex-col p-8 rounded-[32px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl shadow-sm transition-all duration-500 hover:shadow-xl dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:bg-white dark:hover:bg-slate-900 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#F05A22]/0 to-[#F05A22]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div
                    className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 border border-current shadow-sm group-hover:scale-110 group-hover:rotate-[8deg] transition-transform duration-500 bg-white dark:bg-slate-950"
                    style={{ color: f.color }}
                  >
                    <div className="absolute inset-0 opacity-10 rounded-2xl" style={{ backgroundColor: f.color }}></div>
                    {f.icon}
                  </div>
                  <h3 className="relative z-10 text-xl font-extrabold text-slate-900 dark:text-white mb-3 group-hover:text-[#F05A22] transition-colors">
                    {f.title}
                  </h3>
                  <p className="relative z-10 text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                    {f.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner 
        headline="Ready to elevate your everyday?" 
        subtext="Free forever. No ads. 30-second setup." 
      />
    </>
  );
}
