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
    <section id="how-it-works" className="scroll-mt-20 bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F05A22]">
            Getting started
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Up and running in under a minute.
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            No tutorials. No onboarding calls. Just download, invite, and go.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-10 hidden h-0.5 w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-orange-200 to-transparent lg:block"
            style={{ width: "calc(100% - 160px)", left: "80px" }}
          />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step) => (
              <Step key={step.number} step={step} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/download"
            className="inline-flex h-13 items-center justify-center rounded-full bg-[#F05A22] px-10 text-base font-semibold text-white shadow-md transition-all hover:bg-[#D94F1E] hover:shadow-lg active:scale-[0.98]"
          >
            Download Free — It Takes 30 Seconds
          </Link>
          <p className="mt-3 text-sm text-slate-400">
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
    <div className="flex flex-col items-center gap-5 text-center lg:items-center">
      {/* Number circle */}
      <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#F05A22] shadow-lg shadow-orange-200">
        <span className="text-2xl font-extrabold text-white">
          {step.number}
        </span>
        {/* Icon badge */}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm ring-2 ring-orange-100 text-base"
        >
          {step.icon}
        </span>
      </div>

      {/* Text */}
      <div className="max-w-xs">
        <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          {step.description}
        </p>
      </div>
    </div>
  );
}
