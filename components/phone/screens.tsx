"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/motion";

/** Advances 0..steps-1 on a timer; freezes at `frozen` when motion is reduced. */
function useLoopStep(steps: number, ms: number, frozen: number) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStep((s) => (s + 1) % steps), ms);
    return () => clearInterval(id);
  }, [steps, ms, reduce]);

  return reduce ? frozen : step;
}

/* ── Shared atoms ─────────────────────────────────────────── */

const OWNERS = {
  you: { label: "You", className: "bg-ember text-white" },
  sam: { label: "Sam", className: "bg-rose text-white" },
  both: { label: "Both", className: "bg-linear-to-r from-ember to-rose text-white" },
} as const;

type OwnerKey = keyof typeof OWNERS;

function Owner({ who }: { who: OwnerKey }) {
  const o = OWNERS[who];
  return (
    <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold tracking-wide ${o.className}`}>
      {o.label}
    </span>
  );
}

function Check({ done, tint = "var(--ember)" }: { done: boolean; tint?: string }) {
  return (
    <span
      className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-300"
      style={{
        borderColor: done ? tint : "var(--line-strong)",
        backgroundColor: done ? tint : "transparent",
      }}
    >
      <motion.svg
        viewBox="0 0 12 12"
        className="h-2.5 w-2.5"
        initial={false}
        animate={{ scale: done ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      >
        <path d="M2 6.5L4.5 9L10 3" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    </span>
  );
}

function ScreenShell({
  title,
  caption,
  children,
}: {
  title: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col px-4 pt-2">
      <div className="mb-3 flex items-center justify-between px-1">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-faint">{caption}</p>
          <p className="font-display text-[19px] font-semibold tracking-tight text-ink">{title}</p>
        </div>
        <div className="flex -space-x-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ember text-[10px] font-bold text-white ring-2 ring-card">Y</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose text-[10px] font-bold text-white ring-2 ring-card">S</span>
        </div>
      </div>
      <div className="relative flex-1">{children}</div>
    </div>
  );
}

function Row({
  children,
  dim = false,
  className = "",
}: {
  children: ReactNode;
  dim?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: dim ? 0.35 : 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`flex items-center gap-2.5 rounded-2xl border border-line bg-card px-3 py-2.5 shadow-card ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── 1. Shared to-do list: assign + filter ─────────────────── */

const TODO_FILTERS = [
  { key: "ours", label: "Ours" },
  { key: "you", label: "Mine" },
  { key: "sam", label: "Sam's" },
] as const;

const TODO_TASKS: { text: string; owner: OwnerKey; done?: boolean }[] = [
  { text: "Buy oat milk", owner: "you" },
  { text: "Call the plumber", owner: "sam" },
  { text: "Plan Friday date", owner: "both" },
  { text: "Water the plants", owner: "you", done: true },
];

export function TodoScreen() {
  const step = useLoopStep(3, 2600, 0);
  const filter = TODO_FILTERS[step].key;

  const matches = (owner: OwnerKey) =>
    filter === "ours" || owner === filter || owner === "both";

  return (
    <ScreenShell title="Today" caption="Thursday · together">
      <div className="mb-3 flex gap-1.5">
        {TODO_FILTERS.map((f) => (
          <span
            key={f.key}
            className={`relative rounded-full px-3 py-1 text-[11px] font-bold transition-colors duration-300 ${
              filter === f.key ? "text-white" : "text-soft"
            }`}
          >
            {filter === f.key && (
              <motion.span
                layoutId="todo-filter-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{f.label}</span>
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {TODO_TASKS.map((t) => (
          <Row key={t.text} dim={!matches(t.owner)}>
            <Check done={!!t.done} />
            <span
              className={`flex-1 text-[12px] font-semibold ${
                t.done ? "text-faint line-through" : "text-ink"
              }`}
            >
              {t.text}
            </span>
            <Owner who={t.owner} />
          </Row>
        ))}
      </div>
      <p className="mt-3 px-1 text-[10px] font-medium text-faint">
        Everyone knows who&apos;s doing what.
      </p>
    </ScreenShell>
  );
}

/* ── 2. Grocery list: categories, quantities, check-off ────── */

export function GroceryScreen() {
  const step = useLoopStep(4, 2200, 3);
  const qty = step >= 1 ? 4 : 2;
  const milkDone = step >= 2;
  const breadDone = step >= 3;
  const inCart = (milkDone ? 1 : 0) + (breadDone ? 1 : 0);

  return (
    <ScreenShell title="Groceries" caption={`${4 - inCart} to get`}>
      <p className="mb-1.5 px-1 text-[9px] font-bold uppercase tracking-[0.14em] text-leaf">🥬 Produce</p>
      <div className="mb-3 flex flex-col gap-2">
        <Row>
          <Check done={false} tint="var(--leaf)" />
          <span className="flex-1 text-[12px] font-semibold text-ink">Avocados</span>
          <motion.span
            key={qty}
            initial={{ scale: 1.4, color: "#10b981" }}
            animate={{ scale: 1, color: "var(--soft)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="rounded-lg bg-raise px-2 py-0.5 text-[11px] font-bold"
          >
            ×{qty}
          </motion.span>
        </Row>
        <Row>
          <Check done={false} tint="var(--leaf)" />
          <span className="flex-1 text-[12px] font-semibold text-ink">Baby spinach</span>
        </Row>
      </div>

      <p className="mb-1.5 px-1 text-[9px] font-bold uppercase tracking-[0.14em] text-sky">🥛 Dairy &amp; Bakery</p>
      <div className="flex flex-col gap-2">
        <Row dim={milkDone}>
          <Check done={milkDone} tint="var(--sky)" />
          <span className={`flex-1 text-[12px] font-semibold ${milkDone ? "text-faint line-through" : "text-ink"}`}>
            Oat milk
          </span>
          <Owner who="sam" />
        </Row>
        <Row dim={breadDone}>
          <Check done={breadDone} tint="var(--sky)" />
          <span className={`flex-1 text-[12px] font-semibold ${breadDone ? "text-faint line-through" : "text-ink"}`}>
            Sourdough loaf
          </span>
        </Row>
      </div>

      <AnimatePresence>
        {inCart > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute inset-x-0 bottom-3 mx-1 flex items-center justify-between rounded-2xl bg-ink px-4 py-2.5 text-paper shadow-pop"
          >
            <span className="text-[11px] font-bold">🛒 In the cart</span>
            <motion.span
              key={inCart}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              className="flex h-5 w-5 items-center justify-center rounded-full bg-leaf text-[10px] font-bold text-white"
            >
              {inCart}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenShell>
  );
}

/* ── 3. Chore tracker: rooms, split, streak ────────────────── */

export function ChoreScreen() {
  const step = useLoopStep(3, 2400, 2);
  const kitchenDone = step >= 1 ? 3 : 2;
  const streak = step >= 2 ? 13 : 12;
  const yourShare = step >= 1 ? 6 : 5;

  return (
    <ScreenShell title="Chores" caption="This week at home">
      <div className="mb-3 grid grid-cols-2 gap-2">
        {[
          { room: "🍳 Kitchen", done: kitchenDone, total: 4, tint: "var(--ember)" },
          { room: "🛁 Bathroom", done: 2, total: 2, tint: "var(--leaf)" },
        ].map((r) => (
          <div key={r.room} className="rounded-2xl border border-line bg-card p-3 shadow-card">
            <p className="text-[11px] font-bold text-ink">{r.room}</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-raise">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: r.tint }}
                animate={{ width: `${(r.done / r.total) * 100}%` }}
                transition={{ duration: 0.6, ease: EASE }}
              />
            </div>
            <p className="mt-1.5 text-[10px] font-semibold text-faint">
              {r.done}/{r.total} {r.done === r.total ? "· done ✓" : "done"}
            </p>
          </div>
        ))}
      </div>

      <Row dim={step >= 1} className="mb-3">
        <Check done={step >= 1} />
        <span className={`flex-1 text-[12px] font-semibold ${step >= 1 ? "text-faint line-through" : "text-ink"}`}>
          Wipe the counters
        </span>
        <Owner who="you" />
      </Row>

      <div className="mb-3 rounded-2xl border border-line bg-card p-3 shadow-card">
        <div className="mb-2 flex items-center justify-between text-[10px] font-bold">
          <span className="text-ember">You · {yourShare}</span>
          <span className="text-faint">fair split</span>
          <span className="text-rose">Sam · 5</span>
        </div>
        <div className="flex h-2 overflow-hidden rounded-full bg-raise">
          <motion.div
            className="h-full bg-ember"
            animate={{ width: `${(yourShare / (yourShare + 5)) * 100}%` }}
            transition={{ duration: 0.7, ease: EASE }}
          />
          <div className="h-full flex-1 bg-rose" />
        </div>
      </div>

      <div className="flex items-center justify-between rounded-2xl bg-linear-to-r from-ember to-rose px-4 py-3 text-white shadow-pop">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] opacity-80">Couple streak</p>
          <p className="font-display text-[20px] font-semibold leading-tight">
            <motion.span
              key={streak}
              initial={{ scale: 1.35 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="inline-block"
            >
              {streak}
            </motion.span>{" "}
            days
          </p>
        </div>
        <motion.span
          className="text-2xl"
          animate={{ scale: streak === 13 ? [1, 1.4, 1] : 1, rotate: streak === 13 ? [0, -10, 0] : 0 }}
          transition={{ duration: 0.6 }}
        >
          🔥
        </motion.span>
      </div>
    </ScreenShell>
  );
}

/* ── 4. Date planner: ideas → plans with reminders ─────────── */

export function DateScreen() {
  const step = useLoopStep(3, 2400, 2);
  const planned = step >= 1;

  return (
    <ScreenShell title="Date nights" caption="Ideas & plans">
      <div className="flex flex-col gap-2">
        <motion.div
          layout
          className={`rounded-2xl border p-3 shadow-card transition-colors duration-500 ${
            planned ? "border-rose/40 bg-rose/10" : "border-line bg-card"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold text-ink">🍝 That pasta place on 5th</span>
            <AnimatePresence>
              {planned && (
                <motion.span
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="text-sm"
                >
                  🔔
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <AnimatePresence>
            {planned && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="rounded-full bg-rose px-2.5 py-0.5 text-[10px] font-bold text-white">
                    Fri · 7:30 PM
                  </span>
                  <span className="text-[10px] font-semibold text-soft">added by Sam</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {["🥾 Sunset hike at the ridge", "🎬 Movie night — no phones", "🖼️ New museum wing"].map((idea) => (
          <div key={idea} className="rounded-2xl border border-line bg-card p-3 shadow-card">
            <span className="text-[12px] font-semibold text-ink">{idea}</span>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-x-0 bottom-3 mx-1 flex items-center gap-2.5 rounded-2xl bg-ink px-4 py-3 text-paper shadow-pop"
          >
            <span className="text-base">💌</span>
            <div>
              <p className="text-[11px] font-bold leading-tight">Reminder set for both of you</p>
              <p className="text-[10px] font-medium opacity-70">Friday, 6:30 PM — one hour before</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenShell>
  );
}

/* ── 5. Nudges & appreciation ──────────────────────────────── */

const TONES = ["Just a reminder ❤️", "Whenever you can", "Today if possible"];

export function NudgeScreen() {
  const step = useLoopStep(4, 2300, 3);
  const done = step >= 3;

  return (
    <ScreenShell title="Recycling day" caption="A kind nudge">
      <Row dim={done}>
        <Check done={done} />
        <span className={`flex-1 text-[12px] font-semibold ${done ? "text-faint line-through" : "text-ink"}`}>
          Take out the recycling
        </span>
        <Owner who="sam" />
      </Row>
      {!done ? (
        <p className="mt-1.5 px-1 text-[10px] font-bold text-honey">Due yesterday</p>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 16 }}
          className="mt-1.5 flex gap-1 px-1"
        >
          {["❤️", "🙌"].map((e, i) => (
            <motion.span
              key={e}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 * i, type: "spring", stiffness: 400, damping: 18 }}
              className="rounded-full border border-line bg-card px-2 py-0.5 text-[12px] shadow-card"
            >
              {e}
            </motion.span>
          ))}
        </motion.div>
      )}

      <div className="mt-4">
        <p className="mb-2 px-1 text-[9px] font-bold uppercase tracking-[0.14em] text-faint">
          Pick a tone — never naggy
        </p>
        <div className="flex flex-col gap-1.5">
          {TONES.map((tone, i) => {
            const active = step >= 1 && i === 0;
            return (
              <motion.span
                key={tone}
                animate={{
                  backgroundColor: active ? "var(--ember)" : "var(--card)",
                  color: active ? "#ffffff" : "var(--soft)",
                  scale: active && step === 1 ? 1.03 : 1,
                }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border border-line px-3 py-2 text-[11px] font-bold shadow-card"
              >
                {tone}
              </motion.span>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="absolute inset-x-0 bottom-3 mx-1 rounded-2xl bg-ink px-4 py-3 text-paper shadow-pop"
          >
            <p className="text-[11px] font-bold">
              {done ? "Sam finished it 🎉 — send some love" : "Nudge sent to Sam · gently"}
            </p>
            <p className="mt-0.5 text-[10px] font-medium opacity-70">
              {done ? "Appreciation keeps it positive" : "Max 3 per day. Kindness enforced."}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </ScreenShell>
  );
}

/* ── 6. Real-time sync: two phones, one list ───────────────── */

function MiniPhone({
  who,
  tint,
  showNew,
  typing,
}: {
  who: string;
  tint: string;
  showNew: boolean;
  typing?: boolean;
}) {
  return (
    <div className="flex-1 rounded-2xl border border-line bg-card p-2.5 shadow-card">
      <p className="mb-2 text-center text-[9px] font-bold uppercase tracking-[0.14em]" style={{ color: tint }}>
        {who}
      </p>
      <div className="flex flex-col gap-1.5">
        <div className="rounded-lg bg-raise px-2 py-1.5 text-[10px] font-semibold text-ink">Eggs ×12</div>
        <div className="rounded-lg bg-raise px-2 py-1.5 text-[10px] font-semibold text-ink">Coffee beans</div>
        <AnimatePresence>
          {showNew && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className="rounded-lg px-2 py-1.5 text-[10px] font-bold text-white"
              style={{ backgroundColor: tint }}
            >
              Oat milk {typing ? "|" : "✓"}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function SyncScreen() {
  const step = useLoopStep(3, 2400, 2);
  const typed = step >= 1;
  const synced = step >= 2;

  return (
    <ScreenShell title="One list" caption="Two phones · zero texts">
      <div className="relative flex gap-2.5">
        <MiniPhone who="Your phone" tint="var(--ember)" showNew={typed} typing={!synced} />
        <MiniPhone who="Sam's phone" tint="var(--rose)" showNew={synced} />

        {/* Sync pulse travelling between the phones */}
        <AnimatePresence>
          {typed && !synced && (
            <motion.span
              initial={{ left: "30%", opacity: 0 }}
              animate={{ left: "64%", opacity: [0, 1, 1, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut", repeat: Infinity }}
              className="absolute top-[58%] z-10 h-2.5 w-2.5 rounded-full bg-ember shadow-[0_0_16px_var(--ember)]"
            />
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex justify-center">
        <motion.span
          animate={{
            backgroundColor: synced ? "rgba(16,185,129,0.12)" : "var(--raise)",
            color: synced ? "#10b981" : "var(--faint)",
          }}
          className="rounded-full px-3.5 py-1.5 text-[11px] font-bold"
        >
          {synced ? "✓ Synced instantly" : typed ? "Syncing…" : "Waiting for changes"}
        </motion.span>
      </div>

      <p className="mt-4 px-1 text-center text-[10px] font-medium leading-relaxed text-faint">
        Sam added oat milk from the office.
        <br />
        You saw it in the dairy aisle. That&apos;s it.
      </p>
    </ScreenShell>
  );
}

/** Registry used by the feature showcase + feature pages. */
export const FEATURE_SCREENS: Record<string, () => ReactNode> = {
  "shared-todo-list": TodoScreen,
  "grocery-list": GroceryScreen,
  "chore-tracker": ChoreScreen,
  "date-planner": DateScreen,
  "nudges-appreciation": NudgeScreen,
  "real-time-sync": SyncScreen,
};

/** Slug-based lookup that server components can render directly. */
export function FeatureDemo({ slug }: { slug: string }) {
  const Screen = FEATURE_SCREENS[slug];
  return Screen ? <Screen /> : null;
}
