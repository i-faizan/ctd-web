import { type ReactNode } from "react";
import { Reveal } from "@/components/motion";

interface PageHeroProps {
  eyebrow: string;
  /** Accent color for the eyebrow + background wash. Defaults to brand ember. */
  accent?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Extra content under the lede (CTAs, badges…). */
  children?: ReactNode;
  align?: "center" | "left";
}

/** Standard inner-page hero: eyebrow, serif display title, lede. */
export function PageHero({
  eyebrow,
  accent = "var(--ember)",
  title,
  lede,
  children,
  align = "center",
}: PageHeroProps) {
  const centered = align === "center";

  return (
    <section className="relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full opacity-[0.12] blur-3xl"
        style={{ background: `radial-gradient(ellipse, ${accent} 0%, transparent 65%)` }}
      />
      <div
        className={`relative z-10 mx-auto max-w-7xl px-6 lg:px-8 ${
          centered ? "flex flex-col items-center text-center" : ""
        }`}
      >
        <Reveal className={centered ? "flex max-w-3xl flex-col items-center" : "max-w-3xl"}>
          <p
            className="mb-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em]"
            style={{ color: accent }}
          >
            <span aria-hidden className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
            {eyebrow}
          </p>
          <h1 className="font-display text-hero font-semibold text-balance text-ink">{title}</h1>
          {lede && <p className="mt-7 max-w-2xl text-lede font-medium text-pretty text-soft">{lede}</p>}
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
