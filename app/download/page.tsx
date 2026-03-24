import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { StoreBadges } from "@/components/store-badges";
import { FEATURES } from "@/lib/constants";

export const metadata: Metadata = buildMetadata({
  title: "Download Couple Todo — Free for iOS & Android",
  description:
    "Download Couple Todo free on iOS and Android. Share tasks, grocery lists, and chores with your partner. No ads, no subscription, free forever.",
  path: "/download",
});

export default function DownloadPage() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-4 py-24 bg-gradient-to-br from-[#F9F6F7] via-white to-[#FFF1EC] dark:from-[#020617] dark:via-[#0A0A0A] dark:to-[#0F0805]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-7xl mb-8">💑</div>
          <h1 className="text-4xl md:text-6xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6">
            Download Couple Todo
          </h1>
          <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] max-w-2xl mx-auto mb-10">
            The shared to-do list built for two. Free forever. No ads.
            Available on iOS and Android.
          </p>

          <StoreBadges size="lg" className="justify-center mb-10" />

          {/* Trust signals */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#64748B] dark:text-[#A1A1AA]">
            {[
              "✓ Free forever",
              "✓ No ads",
              "✓ No credit card",
              "✓ Invite-only & private",
              "✓ iOS & Android",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          {/* What's included */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-10">
              Everything is included, free
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {FEATURES.map((f) => (
                <div
                  key={f.slug}
                  className="flex items-center gap-3 bg-white dark:bg-[#121214] rounded-xl p-4 border border-[#E2E8F0] dark:border-[#222226] text-left"
                >
                  <span className="text-2xl flex-shrink-0">{f.icon}</span>
                  <span className="text-sm font-medium text-[#0F172A] dark:text-white">
                    {f.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Setup steps */}
          <div className="mt-20 max-w-lg mx-auto text-left">
            <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-8 text-center">
              Up and running in 3 steps
            </h2>
            <ol className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Download the app",
                  desc: "Free on the App Store and Google Play. No account needed to browse.",
                },
                {
                  step: "2",
                  title: "Create your account",
                  desc: "Sign up with email or Google. Takes 30 seconds.",
                },
                {
                  step: "3",
                  title: "Invite your partner",
                  desc: "Share a simple invite code. They join in one tap. You're paired.",
                },
              ].map((s) => (
                <li key={s.step} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#F05A22] text-white flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                    {s.step}
                  </div>
                  <div>
                    <p className="font-semibold text-[#0F172A] dark:text-white">{s.title}</p>
                    <p className="text-sm text-[#64748B] dark:text-[#A1A1AA]">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
