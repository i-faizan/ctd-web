import { StoreBadges } from "@/components/store-badges";
import { Reveal } from "@/components/motion";

interface CtaBannerProps {
  headline?: string;
  subtext?: string;
  className?: string;
}

export default function CtaBanner({
  headline = "Your relationship deserves better than a shared note.",
  subtext = "Free forever. No ads. No sign-up wall.",
  className = "",
}: CtaBannerProps) {
  return (
    <section aria-labelledby="cta-heading" className={`px-4 py-16 sm:px-6 lg:py-24 ${className}`}>
      <Reveal>
        <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-linear-to-br from-ember-deep via-ember to-rose px-6 py-20 text-center sm:rounded-[48px] lg:py-28">
          {/* Soft glows */}
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-rose/40 blur-3xl" />
          {/* Giant watermark heart */}
          <p aria-hidden className="pointer-events-none absolute -bottom-14 left-1/2 -translate-x-1/2 select-none font-display text-[16rem] italic leading-none text-white/8">
            ♥
          </p>

          <div className="relative z-10 mx-auto max-w-3xl">
            <h2 id="cta-heading" className="font-display text-display font-semibold text-balance text-white">
              {headline}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lede font-medium text-white/85">{subtext}</p>

            <div className="mt-10 flex flex-col items-center gap-6">
              <StoreBadges size="lg" variant="light" className="justify-center" />
              <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
                {["Free forever", "No ads", "Private & invite-only"].map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm font-bold text-white/80">
                    <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
