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
    <section id="how-it-works" className="scroll-mt-20 bg-white dark:bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F05A22]">
            Getting started
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Up and running in under a minute.
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
            No tutorials. No onboarding calls. Just download, invite, and go.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-10 hidden h-0.5 w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-500/20 dark:via-orange-500/20 to-transparent lg:block"
            style={{ width: "calc(100% - 160px)", left: "80px" }}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8 relative z-10">
            {STEPS.map((step) => (
              <Step key={step.number} step={step} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/download"
            className="inline-flex h-14 items-center justify-center rounded-[14px] bg-gradient-to-b from-[#ff6d38] to-[#F05A22] px-10 text-base font-semibold text-white shadow-[0_4px_14px_0_rgba(240,90,34,0.39)] transition-all hover:shadow-[0_6px_20px_rgba(240,90,34,0.4)] hover:-translate-y-0.5 border border-[#d94f1e]/80"
          >
            Download Free — It Takes 30 Seconds
          </Link>
          <p className="mt-4 text-sm font-medium text-slate-500 dark:text-slate-400">
            iOS &amp; Android · Free forever · No credit card
          </p>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
}: {
  step: (typeof STEPS)[number];
}) {
  return (
    <div className="flex flex-col items-center gap-6 text-center lg:items-center p-6 rounded-2xl transition hover:bg-slate-50/50 dark:hover:bg-slate-900/40">
      {/* Number circle */}
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] bg-gradient-to-b from-[#ff6d38] to-[#F05A22] shadow-[0_8px_30px_rgb(240,90,34,0.3)]">
        <span className="text-2xl font-black text-white">
          {step.number}
        </span>
        {/* Icon badge */}
        <span
          aria-hidden="true"
          className="absolute -bottom-2 -right-2 flex h-10 w-10 items-center justify-center rounded-[12px] bg-white dark:bg-slate-800 shadow-md ring-1 ring-slate-200 dark:ring-slate-700 text-lg"
        >
          {step.icon}
        </span>
      </div>

      {/* Text */}
      <div className="max-w-xs mt-2">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{step.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
          {step.description}
        </p>
      </div>
    </div>
  );
}
