import { StoreBadges } from "@/components/store-badges";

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
    <section
      className={[
        "relative overflow-hidden",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        background:
          "linear-gradient(135deg, #F05A22 0%, #e03f00 40%, #c43600 100%)",
      }}
    >
      {/* Decorative background circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-white/[0.04]"
      />

      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center lg:px-8 lg:py-24">
        {/* Headline */}
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {headline}
        </h2>

        {/* Subtext */}
        <p className="mx-auto mt-5 max-w-xl text-lg font-medium text-white/80">
          {subtext}
        </p>

        {/* Store badges */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <StoreBadges size="lg" className="justify-center" />
          <p className="text-sm text-white/60">
            iOS &amp; Android · 30-second setup · No credit card
          </p>
        </div>

        {/* Trust row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-medium text-white/70">
          <span className="flex items-center gap-1.5">
            <span className="font-bold text-white">✓</span> Free forever
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-bold text-white">✓</span> No ads
          </span>
          <span className="flex items-center gap-1.5">
            <span className="font-bold text-white">✓</span> Private &amp;
            invite-only
          </span>
        </div>
      </div>
    </section>
  );
}
