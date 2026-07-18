import Link from "next/link";
import { Reveal } from "@/components/motion";

const ROWS = [
  { feature: "Built exclusively for 2 people", generic: false },
  { feature: "Assign tasks to Me / Partner / Both", generic: false },
  { feature: "Shared grocery mode with categories", generic: "limited" },
  { feature: "Gentle nudges & appreciation", generic: false },
  { feature: "Couple streaks & motivation", generic: false },
  { feature: "Pre-built lists for real couple life", generic: false },
  { feature: "Private & invite-only", generic: "limited" },
  { feature: "Free forever", generic: "limited" },
] as const;

function YesCell() {
  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-leaf text-white">
      <svg aria-hidden className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <span className="sr-only">Yes</span>
    </span>
  );
}

function GenericCell({ value }: { value: false | "limited" }) {
  if (value === "limited") {
    return (
      <span className="inline-flex items-center rounded-full bg-raise px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-soft">
        Limited
      </span>
    );
  }
  return (
    <span className="inline-flex text-faint">
      <svg aria-hidden className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
      <span className="sr-only">No</span>
    </span>
  );
}

export default function ComparisonTable() {
  return (
    <section aria-labelledby="comparison-heading" className="border-t border-line bg-card py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-ember">
            &ldquo;Why not just use Todoist?&rdquo;
          </p>
          <h2 id="comparison-heading" className="font-display text-display font-semibold text-balance text-ink">
            Built for couples.
            <br />
            <span className="text-soft">Not converted for them.</span>
          </h2>
          <p className="mt-6 text-lede font-medium text-soft">
            Generic to-do apps were designed for individuals and retrofitted for
            sharing. Couple Todo starts from two.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-x-auto rounded-[1.75rem] border border-line bg-paper shadow-card contain-content">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Feature comparison between Couple Todo and generic to-do apps
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="min-w-55 px-5 py-5 text-sm font-bold text-soft sm:px-8">
                    Feature
                  </th>
                  <th scope="col" className="min-w-32.5 bg-ember px-4 py-5 text-center sm:min-w-37.5">
                    <span className="block text-sm font-bold text-white">Couple Todo</span>
                    <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-wider text-white/80">
                      Built for two ♥
                    </span>
                  </th>
                  <th scope="col" className="min-w-32.5 px-4 py-5 text-center text-sm font-bold text-soft sm:min-w-37.5">
                    Generic apps
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.feature} className="border-b border-line transition-colors last:border-0 hover:bg-raise/50">
                    <th scope="row" className="px-5 py-4 text-[15px] font-medium leading-snug text-ink sm:px-8">
                      {row.feature}
                    </th>
                    <td className="border-x border-ember/15 bg-ember/6 px-4 py-4 text-center">
                      <YesCell />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <GenericCell value={row.generic} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 text-center">
          <Link
            href="/download"
            className="inline-flex h-13 items-center justify-center rounded-full border border-line-strong bg-paper px-8 text-base font-bold text-ink shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-pop"
          >
            Try Couple Todo — it&apos;s free
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
