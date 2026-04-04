/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Support — Couple Todo",
  description:
    "Get help with Together - Couple Todo. Find answers to common questions about pairing, tasks, notifications, privacy, and more.",
  path: "/support",
});

const CONTACT_EMAIL = "i.faizan9562@gmail.com";

const FAQ_CATEGORIES = [
  {
    category: "Getting Started",
    icon: "🚀",
    color: "#F05A22",
    faqs: [
      {
        q: "How do I get started with Couple Todo?",
        a: "Download the app for free on the App Store or Google Play. Create an account with your email, Apple, or Google — it takes about 30 seconds. Then generate an invite code and share it with your partner. Once they join, you're instantly paired and can start adding tasks together.",
      },
      {
        q: "Is Couple Todo free?",
        a: "Yes — Couple Todo is completely free, forever. There are no ads, no premium tiers, and no credit card required. Every feature is available to all users at no cost.",
      },
      {
        q: "Which platforms does the app support?",
        a: "Couple Todo is available on iOS (iPhone and iPad) and Android. You can download it from the Apple App Store or Google Play Store.",
      },
      {
        q: "Can I use the app without a partner?",
        a: "You can create an account and add tasks solo, but the app is designed to be used as a pair. To unlock syncing, shared views, nudges, and appreciation reactions, you'll need to pair with a partner using an invite code.",
      },
    ],
  },
  {
    category: "Account & Pairing",
    icon: "💑",
    color: "#EC4899",
    faqs: [
      {
        q: "How do I pair with my partner?",
        a: "Go to Settings inside the app and tap 'Pair with Partner'. You'll see an invite code — share it with your partner via any messaging app. Your partner opens the app, enters the code, and you're paired instantly.",
      },
      {
        q: "What happens if I enter the wrong invite code?",
        a: "Nothing permanent — the pairing simply won't connect. Double-check the code with your partner and try again. Codes are case-sensitive, so make sure it's entered exactly as shown.",
      },
      {
        q: "How do I unpair from my partner?",
        a: "Go to Settings > Partner > Unpair. This removes the connection between your accounts. Tasks you've already created remain in your account, but new tasks will no longer sync between you.",
      },
      {
        q: "Can I change my email address or display name?",
        a: "Yes. Go to Settings > Account to update your display name. For email address changes, contact us at i.faizan9562@gmail.com and we'll assist you.",
      },
      {
        q: "How do I delete my account?",
        a: "Go to Settings > Account > Delete Account. This permanently removes your account and all associated data within 30 days. This action cannot be undone. If you're having trouble, email us at i.faizan9562@gmail.com.",
      },
    ],
  },
  {
    category: "Tasks & Lists",
    icon: "✅",
    color: "#3B82F6",
    faqs: [
      {
        q: "How do I assign a task to my partner?",
        a: "When creating or editing a task, tap the assignee field and select your partner's name. They'll see it in their task list and receive a notification (if enabled). You can also assign tasks to yourself, your partner, or both of you.",
      },
      {
        q: "Can I set due dates and priorities?",
        a: "Yes. Every task supports a due date, priority level (low, medium, high), notes, and a category. Due dates can trigger reminders via push notification.",
      },
      {
        q: "What is Grocery Mode?",
        a: "Grocery Mode is a dedicated view for shopping lists. Items are organized into smart categories (produce, dairy, bakery, etc.), support quantity tracking, and sync in real time. When your partner checks something off at the store, you see it instantly.",
      },
      {
        q: "How do I add categories to tasks?",
        a: "When creating or editing a task, tap the Category field. You can choose from existing categories or create your own. Categories help you filter and organize tasks by area of your life (chores, errands, dates, etc.).",
      },
      {
        q: "Can I add notes or comments to a task?",
        a: "Yes. Open any task and scroll to the Notes or Comments section. Notes are free-form text attached to the task. Comments are a back-and-forth thread between you and your partner, visible to both.",
      },
    ],
  },
  {
    category: "Nudges & Appreciation",
    icon: "💬",
    color: "#8B5CF6",
    faqs: [
      {
        q: "What is a nudge?",
        a: "A nudge is a friendly reminder you send to your partner about a pending task — no need to send a text. You can choose the tone (gentle, playful, urgent) so it never feels like nagging.",
      },
      {
        q: "What is appreciation?",
        a: "When your partner completes a task, you can react with an appreciation — a positive emoji reaction that lets them know their effort was noticed. It keeps teamwork feeling good.",
      },
      {
        q: "Will my partner know I nudged them?",
        a: "Yes — they'll receive a push notification (if enabled) and see the nudge in the task's activity feed. Nudges are always visible to both partners.",
      },
    ],
  },
  {
    category: "Notifications",
    icon: "🔔",
    color: "#10B981",
    faqs: [
      {
        q: "What kinds of push notifications does the app send?",
        a: "Couple Todo sends notifications for: task due date reminders, nudges from your partner, appreciation reactions, new comments on tasks, and partner activity updates (when they complete or create a task).",
      },
      {
        q: "How do I turn off notifications?",
        a: "You can manage notification preferences in two ways: (1) Go to Settings > Notifications inside the app to control which types of notifications you receive. (2) Go to your device's system Settings > Notifications > Couple Todo to disable all notifications for the app.",
      },
      {
        q: "I'm not receiving notifications. What should I check?",
        a: "First, make sure notifications are enabled in your device settings for the app. Then check in-app under Settings > Notifications to confirm individual notification types are on. If the problem persists, try signing out and back in to refresh your notification token, or contact us.",
      },
    ],
  },
  {
    category: "Privacy & Data",
    icon: "🔒",
    color: "#F59E0B",
    faqs: [
      {
        q: "What data does Couple Todo collect?",
        a: "We collect your account info (name, email), task content you create, usage data to improve the app, and crash reports. We do not collect your location, contacts, camera, or payment information. See our Privacy Policy for full details.",
      },
      {
        q: "Who can see my tasks?",
        a: "Only you and your paired partner can see your tasks and data. We do not share your task content with anyone else or use it for advertising.",
      },
      {
        q: "Where is my data stored?",
        a: "Your data is stored securely on Google Firebase servers, which comply with ISO 27001 and SOC 2 standards. All data is encrypted at rest and in transit using TLS.",
      },
      {
        q: "How do I request a copy of my data or have it deleted?",
        a: "Email us at privacy@coupletodo.com with your request. We will respond within 30 days. You can also delete your account directly within the app under Settings > Account > Delete Account.",
      },
    ],
  },
];

// Flatten all FAQs for schema
const ALL_FAQS = FAQ_CATEGORIES.flatMap((cat) =>
  cat.faqs.map((faq) => ({ question: faq.q, answer: faq.a }))
);

export default function SupportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Support", url: "/support" },
            ]),
            faqSchema(ALL_FAQS),
          ]),
        }}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden bg-slate-50 dark:bg-[#020617]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#F05A22]/15 via-[#ec4899]/8 to-transparent blur-[100px] rounded-full pointer-events-none -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none -z-10" />

        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
            <span className="text-base">💬</span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              Support
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-slate-900 dark:text-white mb-6 leading-tight">
            How can we{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F05A22] to-[#ec4899]">
              help?
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 font-medium max-w-xl mx-auto mb-10 leading-relaxed">
            Find answers to common questions, or reach out directly and we'll
            get back to you quickly.
          </p>

          {/* Contact card */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl px-8 py-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F05A22] to-[#ec4899] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                @
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">
                  Email support
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-base font-bold text-slate-900 dark:text-white hover:text-[#F05A22] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-slate-200 dark:bg-slate-700" />
            <p className="text-sm text-slate-500 dark:text-slate-400">
              We typically reply within 24 hours
            </p>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="py-12 px-6 bg-white dark:bg-[#050810] border-t border-slate-200/50 dark:border-slate-800/80">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Download the app", href: "/download", icon: "📱" },
              { label: "Privacy Policy", href: "/privacy", icon: "🔒" },
              { label: "Terms & Conditions", href: "/terms", icon: "📄" },
              { label: "Contact us", href: `mailto:${CONTACT_EMAIL}`, icon: "✉️" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 hover:border-[#F05A22]/40 hover:bg-orange-50/30 dark:hover:bg-slate-800/50 transition-all duration-200 text-center group"
              >
                <span className="text-2xl">{link.icon}</span>
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-[#F05A22] transition-colors">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ sections */}
      <section className="py-24 px-6 bg-slate-50/50 dark:bg-[#080B13] border-t border-slate-200/50 dark:border-slate-800/80">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
              Frequently asked questions
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
              Everything you need to know about Couple Todo.
            </p>
          </div>

          <div className="space-y-14">
            {FAQ_CATEGORIES.map((cat) => (
              <div key={cat.category}>
                {/* Category header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ backgroundColor: `${cat.color}18` }}
                  >
                    {cat.icon}
                  </div>
                  <h3
                    className="text-xl font-bold"
                    style={{ color: cat.color }}
                  >
                    {cat.category}
                  </h3>
                </div>

                {/* FAQs */}
                <div className="space-y-4">
                  {cat.faqs.map((faq) => (
                    <details
                      key={faq.q}
                      className="group bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
                    >
                      <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none select-none hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <span className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                          {faq.q}
                        </span>
                        <span
                          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-slate-400 group-open:rotate-45 transition-transform duration-200"
                          style={{ backgroundColor: `${cat.color}18` }}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M6 1v10M1 6h10"
                              stroke={cat.color}
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </summary>
                      <div className="px-6 pb-5 pt-1">
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                          {faq.a}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still need help CTA */}
      <section className="py-24 px-6 bg-white dark:bg-[#050810] border-t border-slate-200/50 dark:border-slate-800/80">
        <div className="max-w-2xl mx-auto text-center">
          <div className="relative rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 backdrop-blur-3xl shadow-xl p-12 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-gradient-to-b from-[#F05A22]/10 to-transparent blur-[80px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <div className="text-4xl mb-4">🤝</div>
              <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
                Still need help?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                Can't find what you're looking for? Send us an email and we'll
                get back to you within 24 hours.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#F05A22] to-[#ec4899] text-white font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                Email us
              </a>
              <p className="mt-4 text-sm text-slate-400 dark:text-slate-500">
                {CONTACT_EMAIL}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
