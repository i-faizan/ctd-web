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
    <section className="bg-[#F9F6F7] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F05A22]">
            Real couples, real results
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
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
    <figure className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
      {/* Stars */}
      <div aria-label="5 stars" className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} aria-hidden="true" className="text-amber-400 text-lg">
            ★
          </span>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="flex-1">
        <p className="text-base leading-relaxed text-slate-700">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Attribution */}
      <figcaption className="flex items-center gap-3 border-t border-slate-50 pt-5">
        {/* Avatar placeholder */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-pink-400 text-sm font-bold text-white">
          {testimonial.names.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">
            {testimonial.names}
          </p>
          <p className="text-xs text-slate-400">
            Together for {testimonial.years}{" "}
            {(testimonial.years as number) === 1 ? "year" : "years"}
          </p>
        </div>
        <span className="ml-auto text-lg" aria-hidden="true">
          💑
        </span>
      </figcaption>
    </figure>
  );
}
