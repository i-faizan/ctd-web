const TESTIMONIALS = [
  {
    quote:
      "We finally stopped arguing about whose turn it was to buy milk. Couple Todo made it obvious who owns what.",
    names: "Sarah & James",
    years: 3,
  },
  {
    quote:
      "The grocery mode is genuinely life-changing. We shop separately now and never buy duplicates.",
    names: "Priya & Dev",
    years: 5,
  },
  {
    quote:
      "I love that I can nudge my partner without it feeling passive-aggressive. The tone options are perfect.",
    names: "Emma & Chris",
    years: 2,
  },
] as const;

export default function Testimonials() {
  return (
    <section className="bg-slate-50 dark:bg-slate-950/50 py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              Real couples, real results
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Couples who use it, love it.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.names} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Testimonial = (typeof TESTIMONIALS)[number];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex flex-col justify-between gap-6 rounded-[24px] border border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl p-8 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_2px_10px_-4px_rgba(0,0,0,0.5)] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-white dark:hover:bg-slate-900">
      {/* Stars */}
      <div aria-label="5 stars" className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} aria-hidden="true" className="text-amber-400 text-lg drop-shadow-sm">
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="flex-1">
        <p className="text-base leading-relaxed text-slate-800 dark:text-slate-200 font-medium">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Attribution */}
      <figcaption className="flex items-center gap-4 pt-6">
        {/* Avatar placeholder */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ff6d38] to-[#F05A22] text-sm font-bold text-white shadow-sm ring-2 ring-white dark:ring-slate-800">
          {testimonial.names.charAt(0)}
        </div>
        <div className="flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {testimonial.names}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
            Together for {testimonial.years}{" "}
            {(testimonial.years as number) === 1 ? "year" : "years"}
          </p>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-sm" aria-hidden="true">
          <span className="drop-shadow-sm">💑</span>
        </div>
      </figcaption>
    </figure>
  );
}
