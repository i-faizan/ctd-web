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
        "relative overflow-hidden bg-slate-950 border-t border-slate-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Decorative SaaS backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#F05A22_0%,transparent_70%)] opacity-20"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#F05A22]/10 blur-[80px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-blue-500/10 blur-[80px]"
      />

      <div className="relative mx-auto max-w-5xl px-6 py-32 text-center lg:px-8 lg:py-40 z-10">
        {/* Headline */}
        <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tighter text-white sm:text-6xl lg:text-7xl">
          {headline}
        </h2>

        {/* Subtext */}
        <p className="mx-auto mt-8 max-w-2xl text-xl font-medium text-slate-400">
          {subtext}
        </p>

        {/* Store badges */}
        <div className="mt-12 flex flex-col items-center gap-5">
          <StoreBadges size="lg" className="justify-center drop-shadow-xl" />
          <p className="text-sm font-medium tracking-wide text-slate-500">
            iOS &amp; Android · 30-second setup · No credit card
          </p>
        </div>

        {/* Trust row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-400">
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 text-[#F05A22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Free forever
          </span>
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 text-[#F05A22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> No ads
          </span>
          <span className="flex items-center gap-2">
            <svg className="h-4 w-4 text-[#F05A22]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg> Private &amp; invite-only
          </span>
        </div>
      </div>
    </section>
  );
}
