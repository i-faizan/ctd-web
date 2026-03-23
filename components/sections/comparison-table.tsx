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
    <section className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F05A22]">
            Why not just use Todoist?
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Built for couples. Not converted for them.
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Generic to-do apps were designed for individuals. Couple Todo was
            designed for two.
          </p>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-sm">
          {/* Header */}
          <div className="grid grid-cols-[1fr_auto_auto] border-b border-slate-100 bg-slate-50">
            <div className="px-6 py-4 text-sm font-semibold text-slate-500">
              Feature
            </div>
            {/* Couple Todo header — highlighted */}
            <div className="relative min-w-[140px] bg-[#F05A22] px-6 py-4 text-center">
              {/* Top rounded corners */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-1 rounded-t-sm bg-[#F05A22]"
              />
              <p className="text-sm font-bold text-white">Couple Todo</p>
              <p className="text-[10px] font-medium text-orange-200">
                Built for two ❤️
              </p>
            </div>
            <div className="min-w-[140px] px-6 py-4 text-center text-sm font-semibold text-slate-500">
              Generic Apps
            </div>
          </div>

          {/* Rows */}
          {ROWS.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-[1fr_auto_auto] items-center border-b border-slate-50 last:border-0 ${
                i % 2 === 0 ? "bg-white" : "bg-slate-50/50"
              }`}
            >
              {/* Feature label */}
              <div className="px-6 py-4 text-sm font-medium text-slate-700">
                {row.feature}
              </div>

              {/* Couple Todo — always ✓ */}
              <div className="min-w-[140px] bg-orange-50/40 px-6 py-4 text-center">
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F05A22] text-xs font-bold text-white shadow-sm"
                  aria-label="Yes"
                >
                  ✓
                </span>
              </div>

              {/* Generic app */}
              <div className="min-w-[140px] px-6 py-4 text-center">
                <GenericCell value={row.generic} />
              </div>
            </div>
          ))}
        </div>

        {/* CTA below table */}
        <div className="mt-10 text-center">
          <Link
            href="/download"
            className="inline-flex h-13 items-center justify-center rounded-full bg-[#F05A22] px-10 text-base font-semibold text-white shadow-md transition-all hover:bg-[#D94F1E] hover:shadow-lg active:scale-[0.98]"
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
      <span className="inline-flex items-center rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600 ring-1 ring-amber-200">
        Limited
      </span>
    );
  }
  return (
    <span
      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-400"
      aria-label="No"
    >
      ✕
    </span>
  );
}
