/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Support — HourStory" },
  description:
    "Get help with HourStory. Answers to common questions about pairing, Snaps, Private mode, subscriptions, notifications, and your data.",
  alternates: {
    canonical: `${SITE_URL}/hourstory/support`,
  },
  openGraph: {
    siteName: "HourStory",
    type: "website",
  },
};

const CONTACT_EMAIL = "fyizannn@gmail.com";

const FAQ_SECTIONS = [
  {
    title: "Getting Started",
    faqs: [
      {
        q: "What is HourStory?",
        a: "HourStory is a private, two-person journal. You and one paired partner capture small moments — a photo, a short video, a voice note, a few words — throughout the day, and see each other's day unfold hour by hour. There is no public feed, no stranger discovery, and no advertising.",
      },
      {
        q: "How do I pair with my partner?",
        a: "Every account has a unique invite code. Share yours with your partner (or enter theirs) and you're paired. You can only be paired with one person at a time, and they must not already be paired with someone else.",
      },
      {
        q: "Is HourStory free?",
        a: "Yes — HourStory is free to use, with limited access to certain features (such as a capped number of videos and edits). Premium plans unlock everything, and newly paired couples can try all premium features free for 14 days with the Honeymoon trial.",
      },
      {
        q: "Which platforms does HourStory support?",
        a: "HourStory is available on iOS and Android, downloadable from the Apple App Store and Google Play Store.",
      },
    ],
  },
  {
    title: "Snaps & Sharing",
    faqs: [
      {
        q: "What is a Snap?",
        a: "A Snap is a moment you capture — a photo, short video, voice note, or text entry — tied to a specific hour of your day. Your partner sees your Snaps on an hourly timeline, lined up with your local time even if you're in different time zones.",
      },
      {
        q: "What is Private mode?",
        a: "Snaps marked as Private are visible only to you — never to your partner, regardless of pairing status. Use it for entries you want to keep just for yourself.",
      },
      {
        q: "Who can see my Snaps and messages?",
        a: "Only you and your paired partner — no one else. There is no public feed, explore page, or search that surfaces your content to anyone outside your pair, and our backend security rules enforce this at the database level.",
      },
      {
        q: "What happens if I unpair from my partner?",
        a: "You can unpair at any time from Settings. Your partner immediately loses access to your future content. Previously shared Snaps and the shared chat thread are only fully removed if either of you deletes your account.",
      },
    ],
  },
  {
    title: "Subscriptions & Billing",
    faqs: [
      {
        q: "What is the Honeymoon trial?",
        a: "Newly paired couples can start a 14-day full-feature trial called Honeymoon. It requires no payment method, only begins when you explicitly tap Start, automatically ends after 14 days, and never charges you anything. It can be started once per pairing.",
      },
      {
        q: "What premium plans are available?",
        a: "Yearly at $49.99/year (auto-renewing), Monthly at $8.99/month (auto-renewing), and Lifetime at $99.99 as a one-time purchase. Actual prices are set by the App Store or Google Play for your region and currency.",
      },
      {
        q: "Does my partner get premium too?",
        a: "Yes. If one partner in a pair has an active paid subscription, both accounts receive premium access for as long as the pairing and the subscription remain active.",
      },
      {
        q: "How do I cancel my subscription?",
        a: "Subscriptions are billed and managed by Apple or Google, not by HourStory directly. On iOS: Settings → your name → Subscriptions. On Android: Google Play Store → Profile → Payments & subscriptions → Subscriptions. Turn off auto-renew at least 24 hours before the end of the current billing period.",
      },
      {
        q: "How do refunds work?",
        a: "All purchases are subject to the refund policies of the App Store or Google Play, as applicable. We do not process refunds directly — request a refund through Apple or Google.",
      },
    ],
  },
  {
    title: "Notifications & Security",
    faqs: [
      {
        q: "What notifications does HourStory send?",
        a: "If you allow notifications, we notify you when your partner captures a Snap, reacts to one of yours, or sends a message. You can disable notifications at any time in your device settings.",
      },
      {
        q: "What is App Lock?",
        a: "App Lock lets you protect HourStory with Face ID, Touch ID, or your device passcode. Authentication is handled entirely by your device's operating system — HourStory never receives, transmits, or stores your biometric data.",
      },
      {
        q: "I'm not receiving notifications. What should I check?",
        a: "Make sure notifications are enabled for HourStory in your device settings. If they are and the problem persists, try signing out and back in to refresh your notification token, or email us for help.",
      },
    ],
  },
  {
    title: "Privacy & Your Data",
    faqs: [
      {
        q: "What data does HourStory collect?",
        a: "Only what's needed to run the app: your account info (name, email), the content you create, pairing data, your time-zone offset, a push-notification token, and your subscription status. We collect no location data, no advertising identifiers, no contacts, and we run no analytics SDKs. See our Privacy Policy for full details.",
      },
      {
        q: "Does HourStory sell my data or show ads?",
        a: "No. We never sell your data, never use it for advertising, never use it to train third-party AI models, and there are no ads in the app.",
      },
      {
        q: "How do I delete my account?",
        a: "Go to Settings → Delete Account in the app. This immediately and permanently deletes every Snap you created (including stored media), your profile, and your shared chat thread, and unpairs you from your partner. This action cannot be undone.",
      },
      {
        q: "How do I request a copy of my data?",
        a: `Email us at ${CONTACT_EMAIL} and we'll respond within the time required by applicable law — generally within 30 days.`,
      },
    ],
  },
];

export default function HourStorySupportPage() {
  return (
    <section className="pt-16 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
          HourStory Support
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
          Find answers to common questions below, or email us at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-slate-900 dark:text-white underline underline-offset-4 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            {CONTACT_EMAIL}
          </a>{" "}
          — we typically reply within 24 hours.
        </p>

        <div className="flex flex-wrap gap-3 mb-12">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            ✉️ Contact support
          </a>
          <Link
            href="/hourstory/privacy"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            🔒 Privacy Policy
          </Link>
          <Link
            href="/hourstory/terms"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
          >
            📄 Terms of Service
          </Link>
        </div>

        <div className="space-y-12">
          {FAQ_SECTIONS.map((section) => (
            <div key={section.title}>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-5">
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.faqs.map((faq) => (
                  <details
                    key={faq.q}
                    className="group border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
                  >
                    <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none select-none font-semibold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                      {faq.q}
                      <span className="flex-shrink-0 text-slate-400 group-open:rotate-45 transition-transform duration-200">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M7 1v12M1 7h12"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </summary>
                    <p className="px-5 pb-5 pt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Still need help?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Can't find what you're looking for? Send us an email and we'll get
            back to you within 24 hours.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:opacity-90 transition-opacity"
          >
            Email {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
