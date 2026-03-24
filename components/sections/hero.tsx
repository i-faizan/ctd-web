/* eslint-disable react/no-unescaped-entities */
"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] dark:text-white pt-32 pb-24 lg:pt-48 lg:pb-32 flex items-center min-h-[90vh]">
      {/* Background gradients for abstract Apple-style depth */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[1000px] h-[800px] bg-gradient-to-bl from-[#F05A22]/20 via-[#F05A22]/5 to-transparent blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen opacity-80 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -translate-y-1/4 -translate-x-1/4 w-[800px] h-[800px] bg-slate-400/5 dark:bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-[90rem] px-6 lg:px-12 xl:px-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-16 lg:gap-24">
          
          {/* ── Left: Copy ── */}
          <div className="flex flex-col items-start text-left max-w-2xl lg:max-w-none">
            
            {/* SaaS Pill Badge */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl px-4 py-1.5 shadow-sm transition-all hover:bg-white dark:hover:bg-slate-900 mb-8">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F05A22] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F05A22]"></span>
              </span>
              <span className="text-[11px] font-semibold tracking-widest text-slate-900 dark:text-slate-300 uppercase">Available for iOS & Android</span>
            </div>

            {/* Epic H1 */}
            <h1 className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 text-5xl sm:text-7xl lg:text-[6rem] xl:text-[7.5rem] font-extrabold leading-[0.95] tracking-tighter text-slate-900 dark:text-white">
              Life runs <br/> smoother <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#F05A22] to-[#ff3883] italic font-serif font-black pr-4">together.</span>
            </h1>

            {/* Subheadline */}
            <p className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 mt-10 text-xl lg:text-2xl leading-relaxed text-slate-600 dark:text-slate-400 font-medium max-w-xl">
              Generic apps and group texts were never meant for couples. Meet the beautifully designed, single source of truth for your shared life.
            </p>

            {/* CTA buttons */}
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 flex flex-wrap items-center gap-5 mt-10">
              <Link
                href="/download"
                className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-b from-slate-900 to-slate-800 dark:from-white dark:to-slate-200 px-8 text-base font-semibold text-white dark:text-slate-950 shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] transition-all hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:scale-105 active:scale-95"
              >
                Get Started
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-14 items-center justify-center rounded-full bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 px-8 text-base font-medium text-slate-900 dark:text-white transition-all shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:-translate-y-0.5 backdrop-blur-md"
              >
                See the Story
              </a>
            </div>

            {/* Trust signals */}
            <div className="animate-in fade-in duration-1000 delay-700 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mt-12">
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Free forever
              </span>
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> No ads
              </span>
            </div>
          </div>

          {/* ── Right: Floating Phone Mock ── */}
          <div className="animate-in fade-in slide-in-from-right-12 duration-[1.5s] delay-300 flex justify-center lg:justify-end relative items-center mt-12 lg:mt-0">
            {/* Depth shadow under the phone */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-[#F05A22]/30 blur-[100px] rounded-full mix-blend-multiply dark:mix-blend-screen -z-10 animate-pulse"></div>
            
            <div className="relative transform perspective-1000 rotate-x-[5deg] -rotate-y-[15deg] rotate-z-[2deg] hover:rotate-x-0 hover:rotate-y-0 hover:rotate-z-0 transition-transform duration-1000 hover:scale-[1.02] shadow-2xl rounded-[56px] shadow-slate-900/50 dark:shadow-black">
              <PhoneMock />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneMock() {
  return (
    /* Phone outer shell */
    <div className="relative h-[680px] w-[320px] rounded-[56px] bg-slate-950 p-3 shadow-2xl ring-1 ring-slate-800">
      {/* Side buttons */}
      <div className="absolute -right-1 top-28 h-16 w-1 rounded-r-md bg-slate-800" />
      <div className="absolute -left-1 top-24 h-10 w-1 rounded-l-md bg-slate-800" />
      <div className="absolute -left-1 top-36 h-10 w-1 rounded-l-md bg-slate-800" />

      {/* Screen bezel */}
      <div className="relative h-full w-full overflow-hidden rounded-[44px] bg-[#F9F6F7] dark:bg-black">
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-3 z-10 h-7 w-28 -translate-x-1/2 rounded-full bg-black" />

        {/* App content */}
        <div className="flex h-full flex-col pt-16 bg-slate-50 dark:bg-[#0f172a]">
          {/* App header */}
          <div className="flex items-center justify-between px-6 pb-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-500 uppercase tracking-wider">
                Good morning
              </p>
              <p className="text-xl font-bold text-slate-900 dark:text-white mt-1 tracking-tight">
                Our Dashboard
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ff6d38] to-[#F05A22] text-sm font-bold text-white shadow-md shadow-[#F05A22]/20">
              3
            </div>
          </div>

          {/* Section label */}
          <div className="px-6 pb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 dark:bg-orange-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#F05A22] dark:text-[#ff6d38]">
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span> Groceries
            </span>
          </div>

          {/* Task cards */}
          <div className="flex flex-col gap-3 px-5">
            <TaskCard emoji="🥛" label="Whole milk × 2" assignee="Her" done={true} color="#10B981" />
            <TaskCard emoji="🥑" label="Avocados × 4" assignee="Him" done={false} color="#3B82F6" />
            <TaskCard emoji="🍞" label="Sourdough bread" assignee="Both" done={false} color="#F05A22" />
          </div>

          {/* Divider + second section */}
          <div className="mt-6 px-6 pb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 dark:bg-indigo-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span> Chores
            </span>
          </div>

          <div className="flex flex-col gap-3 px-5">
            <TaskCard emoji="🧺" label="Do the laundry" assignee="Him" done={true} color="#8B5CF6" />
            <TaskCard emoji="🍽️" label="Unload dishwasher" assignee="Her" done={false} color="#EC4899" />
          </div>

          {/* Bottom nudge bubble */}
          <div className="mx-5 mt-auto mb-8 flex items-start gap-3 rounded-[20px] bg-white dark:bg-slate-900 p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.5)] border border-slate-100 dark:border-slate-800">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F05A22]/10 text-[#F05A22] text-sm">
              ✨
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-500 mb-0.5">Gentle Nudge</p>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 font-medium">
                Avocados are still on the list! Need 'em for tacos tonight 🌮
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskCard({ emoji, label, assignee, done, color }: { emoji: string; label: string; assignee: string; done: boolean; color: string; }) {
  return (
    <div className={`flex items-center gap-3.5 rounded-[18px] bg-white dark:bg-slate-900 px-4 py-3.5 shadow-sm border border-slate-100 dark:border-slate-800/80 transition-opacity ${done ? "opacity-50" : "opacity-100"}`}>
      <span className="text-xl bg-slate-50 dark:bg-slate-800 w-10 h-10 flex items-center justify-center rounded-xl">{emoji}</span>
      <p className={`flex-1 text-sm font-semibold tracking-tight ${done ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-900 dark:text-slate-100"}`}>
        {label}
      </p>
      <span className="rounded-full px-2.5 py-1 text-[10px] font-bold text-white tracking-wide" style={{ backgroundColor: color }}>
        {assignee}
      </span>
      {done && (
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-[10px] font-bold text-white shadow-sm shadow-green-500/20">
          ✓
        </span>
      )}
    </div>
  );
}
