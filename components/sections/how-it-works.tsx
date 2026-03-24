import Link from "next/link";

const STEPS = [
  {
    number: 1,
    title: "Create your account",
    description:
      "Sign up in 30 seconds. No credit card, no setup fee — just your email and a password.",
    icon: "👤",
  },
  {
    number: 2,
    title: "Invite your partner",
    description:
      "Send a human-friendly invite code. They join in one tap. Your shared space is ready instantly.",
    icon: "💌",
  },
  {
    number: 3,
    title: "Get things done together",
    description:
      "Add tasks, assign them, check them off. Build streaks. Appreciate each other. Keep the momentum going.",
    icon: "🎉",
  },
] as const;

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-slate-50 dark:bg-[#020617] py-32 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-[#F05A22]/5 to-transparent blur-[120px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-24 max-w-3xl text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#F05A22] to-[#ff3883] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              Getting started
            </span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.05]">
            Up and running <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-slate-400 to-slate-600 dark:from-slate-300 dark:to-slate-600">in under a minute.</span>
          </h2>
          <p className="mt-8 text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl">
            No tutorials. No onboarding calls. Just download, invite, and go.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-20">
          {/* Animated Glowing Connector line — desktop only */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-300 dark:via-slate-800 to-transparent hidden lg:block -translate-y-1/2 z-0">
            <div className="absolute top-0 left-1/4 w-1/4 h-full bg-gradient-to-r from-transparent via-[#F05A22] to-transparent opacity-50 blur-sm"></div>
            <div className="absolute top-0 left-1/4 w-1/4 h-full bg-gradient-to-r from-transparent via-[#F05A22] to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12 relative z-10">
            {STEPS.map((step, idx) => (
              <Step key={step.number} step={step} isMiddle={idx === 1} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <Link
            href="/download"
            className="inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-b from-[#ff6d38] to-[#F05A22] px-10 text-base font-semibold text-white shadow-[0_4px_24px_0_rgba(240,90,34,0.3)] transition-all hover:shadow-[0_8px_32px_rgba(240,90,34,0.4)] hover:-translate-y-0.5 border border-[#d94f1e]/80"
          >
            Download Free — It Takes 30 Seconds
          </Link>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-slate-500 dark:text-slate-500">
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-slate-400 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> iOS & Android
            </span>
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-slate-400 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Free forever
            </span>
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-slate-400 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> No credit card
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  isMiddle,
}: {
  step: (typeof STEPS)[number];
  isMiddle: boolean;
}) {
  return (
    <div className={`group relative flex flex-col p-10 rounded-[32px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:bg-white dark:hover:bg-slate-900 overflow-hidden ${isMiddle ? 'lg:-translate-y-8' : 'lg:translate-y-8'}`}>
      
      {/* Abstract Animated Glow on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F05A22]/0 to-[#F05A22]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

      {/* Giant Background Number */}
      <div className="absolute -top-10 -right-4 text-[180px] font-black leading-none text-slate-100 dark:text-slate-800/30 transition-all duration-700 group-hover:scale-110 group-hover:-translate-x-2 group-hover:translate-y-2 group-hover:dark:text-slate-800/50 pointer-events-none select-none z-0">
        {step.number}
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Header (Badge + Icon) */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center justify-center w-12 h-12 rounded-[16px] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 border border-slate-200/50 dark:border-slate-700/50 shadow-sm group-hover:scale-110 transition-transform duration-500">
            <span className="text-xl font-bold text-slate-900 dark:text-white">{step.number}</span>
          </div>
          
          <div className="flex items-center justify-center w-12 h-12 rounded-[16px] bg-white dark:bg-slate-950 shadow-sm border border-slate-100 dark:border-slate-800/80 text-xl group-hover:rotate-12 transition-transform duration-500">
            {step.icon}
          </div>
        </div>

        {/* Text */}
        <div className="mt-auto">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{step.title}</h3>
          <p className="text-base text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
}
