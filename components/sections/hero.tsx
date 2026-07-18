"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PhoneFrame } from "@/components/phone/frame";
import { EASE } from "@/components/motion";

export default function Hero() {
  const reduce = useReducedMotion();

  const enter = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:pt-44 lg:pb-24">
      {/* Warm background washes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-15%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,var(--ember)_0%,transparent_65%)] opacity-[0.13] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-[-15%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,var(--rose)_0%,transparent_65%)] opacity-[0.1] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8">
        {/* ── Copy ── */}
        <div className="max-w-2xl">
          <motion.p
            {...enter(0)}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 px-4 py-1.5 shadow-card backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-soft">
              Free on iOS &amp; Android
            </span>
          </motion.p>

          <motion.h1
            {...enter(0.08)}
            className="font-display text-hero font-semibold text-balance text-ink"
          >
            The shared to‑do list built for{" "}
            <em className="underline-swash font-medium italic text-ember">two</em>
            <span className="text-ember">.</span>
          </motion.h1>

          <motion.p {...enter(0.16)} className="mt-7 max-w-xl text-lede font-medium text-pretty text-soft">
            Groceries, chores, date nights — one list you both actually see.
            Assign it, sync it, done. No more{" "}
            <span className="text-ink italic">&ldquo;I thought you were doing that.&rdquo;</span>
          </motion.p>

          <motion.div {...enter(0.24)} className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/download"
              className="inline-flex h-13 items-center justify-center rounded-full bg-ember px-8 text-base font-bold text-white shadow-[0_8px_24px_-8px_var(--ember)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ember-deep hover:shadow-[0_14px_32px_-8px_var(--ember)] active:translate-y-0 active:scale-[0.98]"
            >
              Download free
            </Link>
            <a
              href="#see-it-work"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line-strong bg-card px-7 text-base font-bold text-ink shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-pop"
            >
              See it in action
              <span aria-hidden className="text-ember">↓</span>
            </a>
          </motion.div>

          <motion.ul {...enter(0.32)} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2">
            {["Free forever", "No ads", "Private & invite‑only"].map((t) => (
              <li key={t} className="flex items-center gap-2 text-sm font-semibold text-faint">
                <svg aria-hidden className="h-4 w-4 text-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* ── Interactive phone ── */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="relative mx-auto lg:mx-0 lg:justify-self-center"
        >
          <HeroPhoneDemo />
        </motion.div>
      </div>
    </section>
  );
}

/* ── The tappable demo ─────────────────────────────────────── */

interface DemoTask {
  id: string;
  emoji: string;
  text: string;
  owner: "you" | "sam" | "both";
  done: boolean;
}

const START_TASKS: DemoTask[] = [
  { id: "milk", emoji: "🥛", text: "Buy oat milk", owner: "you", done: false },
  { id: "recycle", emoji: "♻️", text: "Take out recycling", owner: "sam", done: false },
  { id: "dinner", emoji: "🍝", text: "Book Friday dinner", owner: "both", done: false },
  { id: "plants", emoji: "🪴", text: "Water the plants", owner: "you", done: true },
];

const OWNER_STYLE = {
  you: "bg-ember text-white",
  sam: "bg-rose text-white",
  both: "bg-linear-to-r from-ember to-rose text-white",
} as const;

const OWNER_LABEL = { you: "You", sam: "Sam", both: "Both" } as const;

function HeroPhoneDemo() {
  const reduce = useReducedMotion();
  const [tasks, setTasks] = useState(START_TASKS);
  const [toastFor, setToastFor] = useState<DemoTask | null>(null);
  const [reactedIds, setReactedIds] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const lastTouch = useRef(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  function toggle(id: string, fromUser: boolean) {
    if (fromUser) {
      lastTouch.current = Date.now();
      setTouched(true);
    }
    setTasks((prev) => {
      const target = prev.find((t) => t.id === id);
      if (!target) return prev;
      const completing = !target.done;
      if (completing) {
        setToastFor(target);
        timers.current.push(
          setTimeout(() => setReactedIds((r) => (r.includes(id) ? r : [...r, id])), 900),
          setTimeout(() => setToastFor((cur) => (cur?.id === id ? null : cur)), 2800)
        );
      } else {
        setReactedIds((r) => r.filter((x) => x !== id));
      }
      return prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    });
  }

  // Idle autoplay so the demo sells itself before anyone taps.
  useEffect(() => {
    if (reduce) return;
    const interval = setInterval(() => {
      if (Date.now() - lastTouch.current < 6000) return;
      setTasks((prev) => {
        const next = prev.find((t) => !t.done);
        if (next) {
          toggle(next.id, false);
          return prev;
        }
        setReactedIds([]);
        return prev.map((t) => ({ ...t, done: t.id === "plants" }));
      });
    }, 4200);
    return () => clearInterval(interval);
  }, [reduce]);

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="relative">
      {/* Tap hint */}
      <AnimatePresence>
        {!touched && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="absolute -top-11 left-1/2 z-20 w-max -translate-x-1/2 rounded-full border border-line bg-card px-4 py-1.5 text-xs font-bold text-soft shadow-card"
          >
            👆 It&apos;s live — tap a task
          </motion.p>
        )}
      </AnimatePresence>

      <PhoneFrame label="Interactive demo of the Couple Todo app — tap a task to check it off and watch it sync to your partner's phone" interactive>
        <div className="flex h-full flex-col px-4 pt-1">
          {/* App header */}
          <div className="mb-3 flex items-center justify-between px-1">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-faint">Good morning</p>
              <p className="font-display text-[19px] font-semibold tracking-tight text-ink">Our Today</p>
            </div>
            <div className="flex -space-x-2" aria-hidden>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ember text-[10px] font-bold text-white ring-2 ring-card">Y</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose text-[10px] font-bold text-white ring-2 ring-card">S</span>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-3 px-1">
            <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold">
              <span className="text-soft">
                {doneCount} of {tasks.length} done today
              </span>
              {doneCount === tasks.length && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-ember">
                  Team effort 🎉
                </motion.span>
              )}
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-raise">
              <motion.div
                className="h-full rounded-full bg-linear-to-r from-ember to-rose"
                animate={{ width: `${(doneCount / tasks.length) * 100}%` }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            </div>
          </div>

          {/* Tasks */}
          <ul className="flex flex-col gap-2">
            {tasks.map((t) => (
              <li key={t.id} className="relative">
                <motion.button
                  type="button"
                  onClick={() => toggle(t.id, true)}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  aria-pressed={t.done}
                  className={`flex w-full items-center gap-2.5 rounded-2xl border border-line bg-card px-3 py-3 text-left shadow-card transition-opacity duration-300 ${
                    t.done ? "opacity-60" : ""
                  }`}
                >
                  <span
                    className={`flex h-4.75 w-4.75 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-200 ${
                      t.done ? "border-ember bg-ember" : "border-line-strong"
                    }`}
                  >
                    <motion.svg
                      viewBox="0 0 12 12"
                      className="h-2.5 w-2.5"
                      initial={false}
                      animate={{ scale: t.done ? 1 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 24 }}
                    >
                      <path d="M2 6.5L4.5 9L10 3" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </span>
                  <span aria-hidden className="text-sm">
                    {t.emoji}
                  </span>
                  <span
                    className={`flex-1 text-[12px] font-semibold ${
                      t.done ? "text-faint line-through" : "text-ink"
                    }`}
                  >
                    {t.text}
                  </span>
                  <span aria-hidden className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${OWNER_STYLE[t.owner]}`}>
                    {OWNER_LABEL[t.owner]}
                  </span>
                </motion.button>

                {/* Partner reaction */}
                <AnimatePresence>
                  {t.done && reactedIds.includes(t.id) && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.3, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ type: "spring", stiffness: 420, damping: 18 }}
                      className="absolute -right-1.5 -top-2 rounded-full border border-line bg-card px-1.5 py-0.5 text-[11px] shadow-card"
                      aria-hidden
                    >
                      ❤️
                    </motion.span>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          <p className="mt-auto mb-4 px-1 text-center text-[10px] font-medium text-faint">
            Whatever you tap, Sam sees instantly ↓
          </p>
        </div>
      </PhoneFrame>

      {/* Partner sync toast */}
      <AnimatePresence>
        {toastFor && (
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="absolute -right-3 top-24 z-20 w-56 rounded-2xl border border-line bg-card/95 p-3.5 shadow-pop backdrop-blur sm:-right-16"
            role="status"
          >
            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-rose">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden />
              Sam&apos;s phone
            </p>
            <p className="text-xs font-bold leading-snug text-ink">
              &ldquo;{toastFor.text}&rdquo; — done ✓
            </p>
            <p className="mt-1 text-[10px] font-semibold text-faint">Synced in real time · just now</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating streak card */}
      <div
        aria-hidden
        className="absolute -left-6 bottom-16 z-20 hidden animate-float rounded-2xl border border-line bg-card/95 px-4 py-3 shadow-pop backdrop-blur sm:block lg:-left-14"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-faint">Couple streak</p>
        <p className="mt-0.5 font-display text-lg font-semibold text-ink">12 days 🔥</p>
      </div>
    </div>
  );
}
