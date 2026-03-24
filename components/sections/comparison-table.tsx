import Link from "next/link";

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

type GenericValue = false | "limited";

export default function ComparisonTable() {
  return (
    <section className="bg-white dark:bg-slate-950 py-24 relative overflow-hidden">
      {/* Decorative gradient blur */}
      <div className="absolute left-1/2 bottom-0 w-[500px] h-[300px] -translate-x-1/2 translate-y-1/2 bg-[#F05A22]/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="mx-auto max-w-4xl px-4 lg:px-8 relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F05A22]">
            Why not just use Todoist?
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Built for couples.
            <br className="hidden sm:inline" /> Not converted for them.
          </h2>
          <p className="mt-5 text-lg text-slate-600 dark:text-slate-400">
            Generic to-do apps were designed for individuals. Couple Todo was
            designed for two.
          </p>
        </div>

        {/* Table container */}
        <div className="overflow-hidden rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 backdrop-blur-md">
          {/* Header */}
          <div className="grid grid-cols-[1fr_auto_auto] items-stretch border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 h-full">
            <div className="px-5 sm:px-8 py-5 text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400 flex items-center">
              Feature
            </div>
            {/* Couple Todo header — highlighted */}
            <div className="relative min-w-[120px] sm:min-w-[160px] bg-gradient-to-b from-[#ff6d38] to-[#F05A22] px-4 sm:px-6 py-5 text-center flex flex-col justify-center">
              {/* Highlight bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-white/30"
              />
              <p className="text-sm sm:text-base font-bold text-white shadow-sm font-sans tracking-tight">Couple Todo</p>
              <p className="text-[10px] sm:text-xs font-medium text-white/90 mt-1 uppercase tracking-wider">
                Built for two ❤️
              </p>
            </div>
            <div className="min-w-[120px] sm:min-w-[160px] px-4 sm:px-6 py-5 text-center text-sm sm:text-base font-medium text-slate-500 dark:text-slate-400 flex items-center justify-center bg-slate-100 dark:bg-slate-900/50">
              Generic Apps
            </div>
          </div>

          {/* Rows */}
          {ROWS.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-[1fr_auto_auto] items-stretch border-b border-slate-100 dark:border-slate-800 tracking-tight transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                i === ROWS.length - 1 ? "border-0" : ""
              } ${i % 2 === 0 ? "bg-white dark:bg-slate-900" : "bg-slate-50/50 dark:bg-slate-950/50"}`}
            >
              {/* Feature label */}
              <div className="px-5 sm:px-8 py-4 sm:py-5 text-sm sm:text-base leading-snug font-medium text-slate-800 dark:text-slate-200 flex items-center">
                {row.feature}
              </div>

              {/* Couple Todo — always ✓ */}
              <div className="min-w-[120px] sm:min-w-[160px] bg-[#F05A22]/5 dark:bg-[#F05A22]/10 px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-center border-x border-[#F05A22]/10 dark:border-[#F05A22]/20">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#10B981] to-[#047857] text-sm font-bold text-white shadow-sm shadow-[#10B981]/30 dark:shadow-[#10B981]/10"
                  aria-label="Yes"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </span>
              </div>

              {/* Generic app */}
              <div className="min-w-[120px] sm:min-w-[160px] px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-center bg-slate-50/50 dark:bg-slate-900/30">
                <GenericCell value={row.generic} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA below table */}
        <div className="mt-12 text-center">
          <Link
            href="/download"
            className="inline-flex h-14 items-center justify-center rounded-[14px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-8 text-base font-medium text-slate-900 dark:text-white transition-all shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:-translate-y-0.5"
          >
            Try Couple Todo — It&apos;s Free
          </Link>
        </div>
      </div>
    </section>
  );
}

function GenericCell({ value }: { value: GenericValue }) {
  if (value === "limited") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-400 ring-1 ring-inset ring-slate-300 dark:ring-slate-700 tracking-wide uppercase">
        Limited
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center justify-center font-bold text-slate-400 dark:text-slate-600"
      aria-label="No"
    >
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
    </span>
  );
}
