import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const STEPS = [
  {
    number: "01",
    title: "Download the app",
    description: "Free on the App Store and Google Play. Sign up with email, Apple, or Google in about 30 seconds.",
    accent: "var(--ember)",
  },
  {
    number: "02",
    title: "Invite your person",
    description: "Send one human-friendly invite code. They tap it, and your private shared space is ready.",
    accent: "var(--rose)",
  },
  {
    number: "03",
    title: "Run life together",
    description: "Add it, assign it, check it off. Build streaks, send nudges, appreciate each other. That's the whole system.",
    accent: "var(--violet)",
  },
] as const;

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 border-t border-line bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-ember">Getting started</p>
          <h2 id="how-heading" className="font-display text-display font-semibold text-balance text-ink">
            Set up in under{" "}
            <em className="underline-swash italic">a minute.</em>
          </h2>
          <p className="mt-6 text-lede font-medium text-soft">
            No tutorials, no onboarding calls. Download, invite, go.
          </p>
        </Reveal>

        <Stagger className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-20 lg:gap-8">
          {STEPS.map((step) => (
            <StaggerItem key={step.number}>
              <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-paper p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop lg:p-10">
                <p
                  aria-hidden
                  className="pointer-events-none absolute -right-3 -top-7 font-display text-[7rem] font-semibold italic leading-none opacity-[0.08] transition-all duration-500 group-hover:opacity-[0.16] lg:text-[8.5rem]"
                  style={{ color: step.accent }}
                >
                  {step.number}
                </p>
                <p aria-hidden className="font-display text-sm italic" style={{ color: step.accent }}>
                  Step {step.number}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink lg:text-[1.75rem]">
                  {step.title}
                </h3>
                <p className="mt-4 font-medium leading-relaxed text-soft">{step.description}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-16 text-center">
          <Link
            href="/download"
            className="inline-flex h-14 items-center justify-center rounded-full bg-ember px-10 text-base font-bold text-white shadow-[0_8px_24px_-8px_var(--ember)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ember-deep hover:shadow-[0_14px_32px_-8px_var(--ember)] active:translate-y-0"
          >
            Get started — it&apos;s free
          </Link>
          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {["iOS & Android", "No credit card", "30-second setup"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-semibold text-faint">
                <svg aria-hidden className="h-4 w-4 text-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
