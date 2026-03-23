import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Subtle orange tint top-right glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[600px] w-[600px] rounded-full opacity-[0.07]"
        style={{
          background:
            "radial-gradient(circle, #F05A22 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* ── Left: copy ── */}
          <div className="flex flex-col gap-8">
            {/* Eyebrow badge */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm font-medium text-[#F05A22]">
              <span className="h-2 w-2 rounded-full bg-[#F05A22]" />
              Free forever · No ads
            </div>

            {/* H1 */}
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Stop Texting
              <br />
              <span className="text-[#F05A22]">Grocery Lists.</span>
              <br />
              Start Getting Things
              <br />
              Done Together.
            </h1>

            {/* Subheadline */}
            <p className="max-w-lg text-lg leading-relaxed text-slate-600 sm:text-xl">
              The to-do list built for two. Assign tasks, share groceries,
              plan dates — one simple app for couples.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/download"
                className="inline-flex h-13 items-center justify-center rounded-full bg-[#F05A22] px-8 text-base font-semibold text-white shadow-md transition-all hover:bg-[#D94F1E] hover:shadow-lg active:scale-[0.98]"
              >
                Download Free
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex h-13 items-center justify-center rounded-full border-2 border-slate-200 bg-white px-8 text-base font-semibold text-slate-700 transition-all hover:border-[#F05A22] hover:text-[#F05A22] active:scale-[0.98]"
              >
                See How It Works
              </a>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="text-[#F05A22]">✓</span> Free forever
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#F05A22]">✓</span> No ads
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#F05A22]">✓</span> 30-second setup
              </span>
            </div>
          </div>

          {/* ── Right: phone mock ── */}
          <div className="flex justify-center lg:justify-end">
            <PhoneMock />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneMock() {
  return (
    /* Phone outer shell */
    <div className="relative h-[580px] w-[280px] rounded-[44px] bg-slate-900 p-3 shadow-2xl ring-1 ring-slate-800">
      {/* Side buttons */}
      <div className="absolute -right-1 top-24 h-12 w-1 rounded-r-full bg-slate-700" />
      <div className="absolute -left-1 top-20 h-8 w-1 rounded-l-full bg-slate-700" />
      <div className="absolute -left-1 top-32 h-8 w-1 rounded-l-full bg-slate-700" />

      {/* Screen bezel */}
      <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-[#F9F6F7]">
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-3 z-10 h-7 w-24 -translate-x-1/2 rounded-full bg-slate-900" />

        {/* App content */}
        <div className="flex h-full flex-col pt-14">
          {/* App header */}
          <div className="flex items-center justify-between px-5 pb-3">
            <div>
              <p className="text-[10px] font-medium text-slate-400">
                Good morning
              </p>
              <p className="text-sm font-bold text-slate-800">
                Today&apos;s Tasks
              </p>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F05A22] text-sm font-bold text-white shadow">
              3
            </div>
          </div>

          {/* Section label */}
          <div className="px-5 pb-2">
            <span className="rounded-md bg-orange-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#F05A22]">
              Groceries
            </span>
          </div>

          {/* Task cards */}
          <div className="flex flex-col gap-2 px-4">
            <TaskCard
              emoji="🥛"
              label="Whole milk × 2"
              assignee="Her"
              done={true}
              color="#10B981"
            />
            <TaskCard
              emoji="🥑"
              label="Avocados × 4"
              assignee="Him"
              done={false}
              color="#3B82F6"
            />
            <TaskCard
              emoji="🍞"
              label="Sourdough bread"
              assignee="Both"
              done={false}
              color="#F05A22"
            />
          </div>

          {/* Divider + second section */}
          <div className="mt-4 px-5 pb-2">
            <span className="rounded-md bg-blue-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-blue-600">
              Chores
            </span>
          </div>

          <div className="flex flex-col gap-2 px-4">
            <TaskCard
              emoji="🧺"
              label="Do the laundry"
              assignee="Him"
              done={true}
              color="#8B5CF6"
            />
            <TaskCard
              emoji="🍽️"
              label="Unload dishwasher"
              assignee="Her"
              done={false}
              color="#EC4899"
            />
          </div>

          {/* Bottom nudge bubble */}
          <div className="mx-4 mt-4 flex items-center gap-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100">
            <span className="text-base">💬</span>
            <p className="text-[11px] leading-tight text-slate-600">
              <strong className="font-semibold text-slate-800">
                Gentle nudge:
              </strong>{" "}
              Avocados still on the list! 🥑
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskCard({
  emoji,
  label,
  assignee,
  done,
  color,
}: {
  emoji: string;
  label: string;
  assignee: string;
  done: boolean;
  color: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 shadow-sm ring-1 ring-slate-100 ${done ? "opacity-60" : ""}`}
    >
      <span className="text-base">{emoji}</span>
      <p
        className={`flex-1 text-[12px] font-medium ${done ? "line-through text-slate-400" : "text-slate-700"}`}
      >
        {label}
      </p>
      <span
        className="rounded-full px-2 py-0.5 text-[9px] font-semibold text-white"
        style={{ backgroundColor: color }}
      >
        {assignee}
      </span>
      {done && (
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[8px] font-bold text-white">
          ✓
        </span>
      )}
    </div>
  );
}
