import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const TESTIMONIALS = [
  {
    quote: "We finally stopped arguing about whose turn it was to buy milk. It's just obvious now who owns what.",
    names: "Sarah & James",
    years: 3,
    tilt: "md:-rotate-1",
  },
  {
    quote: "Grocery mode is genuinely life-changing. We split up in the store and never buy duplicates anymore.",
    names: "Priya & Dev",
    years: 5,
    tilt: "md:rotate-1 md:translate-y-4",
  },
  {
    quote: "I can nudge my partner without it feeling passive-aggressive. The tone options are weirdly perfect.",
    names: "Emma & Chris",
    years: 2,
    tilt: "md:-rotate-[0.5deg]",
  },
] as const;

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center lg:mb-20">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-rose">Real couples</p>
          <h2 id="testimonials-heading" className="font-display text-display font-semibold text-balance text-ink">
            Less friction,
            <br />
            <span className="text-soft">more Friday nights.</span>
          </h2>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {TESTIMONIALS.map((t) => (
            <StaggerItem key={t.names} className={t.tilt}>
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-line bg-card p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-pop">
                <p aria-hidden className="font-display text-6xl italic leading-none text-ember/30">
                  &ldquo;
                </p>
                <blockquote className="mt-2 flex-1">
                  <p className="font-display text-xl font-medium leading-relaxed tracking-tight text-ink">
                    {t.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3.5 border-t border-line pt-6">
                  <span aria-hidden className="flex -space-x-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember text-xs font-bold text-white ring-2 ring-card">
                      {t.names.charAt(0)}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose text-xs font-bold text-white ring-2 ring-card">
                      {t.names.split("& ")[1]?.charAt(0)}
                    </span>
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{t.names}</span>
                    <span className="mt-0.5 block text-xs font-semibold text-faint">
                      Together {t.years} years
                    </span>
                  </span>
                  <span aria-hidden className="ml-auto animate-heartbeat text-lg text-rose">
                    ♥
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
