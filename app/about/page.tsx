/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import CtaBanner from "@/components/sections/cta-banner";

export const metadata: Metadata = buildMetadata({
  title: "About — Couple Todo",
  description:
    "Couple Todo was built by a couple who were tired of texting grocery lists. Here's why we built it and what we believe about relationship tools.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] pt-32 pb-20 px-6 lg:pt-48 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#3B82F6]/10 to-transparent blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#0ea5e9] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              Our story
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            Built by a couple, <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#3B82F6] to-[#0ea5e9]">for couples.</span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Couple Todo started because we were tired of texting grocery lists, arguing
            about forgotten chores, and juggling a shared life across notes apps, group
            chats, and sticky notes.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/0 to-[#3B82F6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl rounded-[40px] -z-10"></div>
          
          <div className="relative rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl shadow-xl p-10 md:p-16 overflow-hidden transition-all duration-700 hover:shadow-2xl">
            {/* Dot pattern background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none"></div>
             
            {/* Ambient hover glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/0 to-[#3B82F6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
            
            <div className="relative z-10 prose prose-lg prose-slate dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              <p className="text-2xl text-slate-900 dark:text-white font-semibold mb-8 leading-snug">
                We tried every to-do app on the market. They were built for teams, for
                projects, for individuals. Not for two people managing one shared life.
              </p>
              <p className="mb-6">
                The language was wrong. The features were either too complex or too simple.
                Nothing was built for exactly two people.
              </p>
              <p className="mb-6 font-bold text-2xl text-[#3B82F6] dark:text-[#60A5FA]">
                So we built it ourselves.
              </p>
              <p className="mb-6">
                Couple Todo is a shared task manager designed from the ground up for two
                people. Every feature — the assign-to Me/Partner/Both toggle, the
                grocery mode with smart categories, the gentle nudge system, the
                appreciation reactions — exists because we needed it ourselves or heard
                from other couples that they did.
              </p>
              <p className="mb-6">
                The app is free. It has no ads. It's invite-only and private by design.
                We think the best relationship tool is one that quietly helps, never
                gets in the way, and earns your attention rather than demanding it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 overflow-hidden bg-slate-100/50 dark:bg-[#0B0F19] border-t border-slate-200 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
                Core principles
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              What we believe
            </h2>
            <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto">
              The foundational ideas that guide how we build Couple Todo.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔒",
                title: "Privacy first",
                body: "Your relationship is private. Couple Todo is invite-only — no public profiles, no social feeds, no strangers in your space.",
              },
              {
                icon: "✂️",
                title: "Simplicity wins",
                body: "Every feature should earn its place. We cut anything that doesn't directly help two people get things done together.",
              },
              {
                icon: "💑",
                title: "Built for two",
                body: "Not for teams, not for families, not for roommates. For exactly two people in a committed relationship managing a shared life.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="group relative flex flex-col p-10 lg:p-12 rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:bg-white dark:hover:bg-slate-900 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/0 to-[#3B82F6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white dark:bg-slate-950 text-4xl shadow-md border border-slate-100 dark:border-slate-800 ring-1 ring-slate-900/5 dark:ring-white/5 mb-8 group-hover:scale-110 group-hover:rotate-[8deg] transition-transform duration-500">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <span className="relative z-10">{v.icon}</span>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4 group-hover:text-[#3B82F6] transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                    {v.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner 
        headline="Try it with your partner" 
        subtext="Free forever. No ads. 30-second setup." 
      />
    </>
  );
}
