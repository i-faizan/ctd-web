const PAIRS = [
  {
    problem: {
      icon: "😤",
      headline: '"I thought you were doing that"',
      detail: "Forgotten tasks create tension and erode trust over time.",
    },
    solution: {
      headline: "Assign every task — Me, Partner, or Both",
      detail: "Every item has a clear owner. No ambiguity, no dropped balls.",
    },
  },
  {
    problem: {
      icon: "📱",
      headline: "Grocery lists buried in 20 texts",
      detail: "By the time you're at the store, you can't find what you need.",
    },
    solution: {
      headline: "Dedicated grocery mode with categories",
      detail:
        "One shared list, organized by section. Always current, always in sync.",
    },
  },
  {
    problem: {
      icon: "🧠",
      headline: "One partner carries all the mental load",
      detail: "Keeping track of everything is exhausting — and invisible.",
    },
    solution: {
      headline: "See who owns what at a glance",
      detail:
        "A clear shared dashboard means both partners carry the load equally.",
    },
  },
  {
    problem: {
      icon: "😬",
      headline: "Nudging feels like nagging",
      detail: "Reminders create resentment when they come across the wrong way.",
    },
    solution: {
      headline: "Send gentle nudges with kind tones",
      detail:
        "Choose your tone — playful, warm, or matter-of-fact. Keep it constructive.",
    },
  },
] as const;

export default function ProblemSolution() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section headings */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F05A22]">
            Sound familiar?
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Here&apos;s how Couple Todo fixes it.
          </h2>
        </div>

        {/* Column headers — desktop only */}
        <div className="mb-6 hidden grid-cols-2 gap-8 lg:grid">
          <div className="flex items-center gap-3 rounded-2xl bg-red-50 px-6 py-4">
            <span className="text-xl">😩</span>
            <span className="font-semibold text-red-700">The Problem</span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-green-50 px-6 py-4">
            <span className="text-xl">✅</span>
            <span className="font-semibold text-green-700">The Fix</span>
          </div>
        </div>

        {/* Pairs */}
        <div className="flex flex-col gap-4">
          {PAIRS.map((pair, i) => (
            <div
              key={i}
              className="grid grid-cols-1 gap-0 overflow-hidden rounded-2xl border border-slate-100 shadow-sm lg:grid-cols-2"
            >
              {/* Problem */}
              <div className="flex items-start gap-4 bg-red-50/60 p-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-lg"
                >
                  {pair.problem.icon}
                </span>
                <div>
                  <p className="font-semibold text-red-800">
                    {pair.problem.headline}
                  </p>
                  <p className="mt-1 text-sm text-red-600/80">
                    {pair.problem.detail}
                  </p>
                </div>
              </div>

              {/* Divider arrow — visible on mobile only */}
              <div className="flex items-center justify-center bg-slate-50 py-2 lg:hidden">
                <span className="text-lg text-slate-400">↓</span>
              </div>

              {/* Solution */}
              <div className="flex items-start gap-4 bg-green-50/60 p-6">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg"
                >
                  ✅
                </span>
                <div>
                  <p className="font-semibold text-green-800">
                    {pair.solution.headline}
                  </p>
                  <p className="mt-1 text-sm text-green-700/80">
                    {pair.solution.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
