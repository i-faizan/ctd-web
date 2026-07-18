"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { FEATURES } from "@/lib/constants";
import { PhoneFrame } from "@/components/phone/frame";
import { FEATURE_SCREENS } from "@/components/phone/screens";
import { Reveal, EASE } from "@/components/motion";

/** Action-focused "watch it happen" copy per feature. */
const HOW: Record<string, { tag: string; how: string[] }> = {
  "shared-todo-list": {
    tag: "Assign it to Me, Sam, or Both — then filter by whose day it is.",
    how: [
      "Add a task once — it lands on both phones",
      "Tag the owner: you, your partner, or both of you",
      "Flip between Ours / Mine / Theirs in one tap",
    ],
  },
  "grocery-list": {
    tag: "A live list organized by aisle, with quantities that stay in sync.",
    how: [
      "Items sort themselves into Produce, Dairy, Pantry…",
      "Tap +/− for quantities — no duplicate \"milk ×3\"",
      "Check things off while your partner shops another aisle",
    ],
  },
  "chore-tracker": {
    tag: "Chores by room, a visible fair split, and a streak you build together.",
    how: [
      "Group chores by Kitchen, Bathroom, Living Room…",
      "See the week's split — who did what, at a glance",
      "Keep the couple streak alive for extra motivation",
    ],
  },
  "date-planner": {
    tag: "Ideas go in whenever; reminders make sure they actually happen.",
    how: [
      "Save date ideas the moment they come up",
      "Give one a day and time when you're ready",
      "Both of you get the reminder — nobody forgets",
    ],
  },
  "nudges-appreciation": {
    tag: "Remind each other without the nagging energy.",
    how: [
      "Pick a kind tone — \"Just a reminder ❤️\"",
      "Capped at 3 nudges a day, by design",
      "React to finished tasks with ❤️ 🙌 😂",
    ],
  },
  "real-time-sync": {
    tag: "Change it on one phone, it's on the other before you look up.",
    how: [
      "Every edit syncs the moment it happens",
      "Works across devices, backed by the cloud",
      "Private to exactly two people — invite only",
    ],
  },
};

const AUTOPLAY_MS = 6500;

export default function FeatureShowcase() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-25% 0px -25% 0px" });
  const [active, setActive] = useState(0);
  const [locked, setLocked] = useState(false);

  const autoplaying = inView && !locked && !reduce;

  useEffect(() => {
    if (!autoplaying) return;
    const id = setInterval(() => setActive((a) => (a + 1) % FEATURES.length), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [autoplaying]);

  function select(i: number) {
    setActive(i);
    setLocked(true);
  }

  const feature = FEATURES[active];
  const Screen = FEATURE_SCREENS[feature.slug];

  return (
    <section
      ref={sectionRef}
      id="see-it-work"
      aria-labelledby="see-it-work-heading"
      className="scroll-mt-24 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-ember">
            See it in action
          </p>
          <h2 id="see-it-work-heading" className="font-display text-display font-semibold text-balance text-ink">
            Six features.
            <br />
            <span className="text-soft">Watch each one work.</span>
          </h2>
          <p className="mt-6 text-lede font-medium text-pretty text-soft">
            No feature tours, no screenshots from 2019 — these are live demos of
            exactly what the app does for the two of you.
          </p>
        </Reveal>

        {/* Mobile selector — horizontal snap chips */}
        <div className="mt-10 -mx-6 overflow-x-auto px-6 pb-2 lg:hidden" role="tablist" aria-label="Features">
          <div className="flex w-max gap-2">
            {FEATURES.map((f, i) => (
              <button
                key={f.slug}
                role="tab"
                id={`showcase-tab-${f.slug}`}
                aria-selected={i === active}
                aria-controls="showcase-panel"
                onClick={() => select(i)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-bold transition-colors duration-300 ${
                  i === active
                    ? "border-transparent bg-ink text-paper shadow-pop"
                    : "border-line bg-card text-soft"
                }`}
              >
                <span aria-hidden>{f.icon}</span>
                {f.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* ── Phone stage ── */}
          <div className="order-1 flex justify-center lg:sticky lg:top-28">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 scale-110 rounded-full opacity-20 blur-3xl transition-colors duration-700"
                style={{ backgroundColor: feature.color }}
              />
              <PhoneFrame label={`Animated demo of the ${feature.title} feature`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={feature.slug}
                    initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, y: -16, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="h-full"
                  >
                    <Screen />
                  </motion.div>
                </AnimatePresence>
              </PhoneFrame>
            </div>
          </div>

          {/* ── Feature list (desktop accordion) ── */}
          <div className="order-2">
            {/* Mobile: active feature detail */}
            <div id="showcase-panel" role="tabpanel" aria-labelledby={`showcase-tab-${feature.slug}`} className="lg:hidden">
              <h3 className="font-display text-2xl font-semibold text-ink">{feature.title}</h3>
              <p className="mt-2 font-medium text-soft">{HOW[feature.slug].tag}</p>
              <ul className="mt-5 flex flex-col gap-3">
                {HOW[feature.slug].how.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                    <span
                      aria-hidden
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: feature.color }}
                    />
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={`/features/${feature.slug}`}
                className="mt-6 inline-flex items-center gap-2 font-bold text-ember transition-all hover:gap-3"
              >
                Go deeper on {feature.title}
                <span aria-hidden>→</span>
              </Link>
            </div>

            {/* Desktop: full accordion */}
            <div className="hidden flex-col lg:flex" role="list">
              {FEATURES.map((f, i) => {
                const isActive = i === active;
                const meta = HOW[f.slug];
                return (
                  <div key={f.slug} role="listitem" className="border-b border-line first:border-t">
                    <h3>
                      <button
                        type="button"
                        onClick={() => select(i)}
                        aria-expanded={isActive}
                        aria-controls={`showcase-detail-${f.slug}`}
                        className="group relative flex w-full items-baseline gap-5 py-5 text-left"
                      >
                        <span
                          className={`font-display text-sm italic transition-colors duration-300 ${
                            isActive ? "text-ember" : "text-faint"
                          }`}
                          aria-hidden
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-[1.7rem] font-semibold tracking-tight transition-colors duration-300 ${
                            isActive ? "text-ink" : "text-faint group-hover:text-soft"
                          }`}
                        >
                          {f.title}
                        </span>
                        <span aria-hidden className="ml-auto self-center text-xl">
                          {f.icon}
                        </span>
                        {/* Autoplay progress */}
                        {isActive && autoplaying && (
                          <motion.span
                            key={`progress-${active}`}
                            aria-hidden
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                            className="absolute bottom-0 left-0 h-px w-full origin-left"
                            style={{ backgroundColor: f.color }}
                          />
                        )}
                      </button>
                    </h3>
                    <motion.div
                      id={`showcase-detail-${f.slug}`}
                      initial={false}
                      animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 pl-11 pr-4">
                        <p className="font-medium text-soft">{meta.tag}</p>
                        <ul className="mt-4 flex flex-col gap-2.5">
                          {meta.how.map((h) => (
                            <li key={h} className="flex items-start gap-3 text-[15px] font-medium text-ink">
                              <span
                                aria-hidden
                                className="mt-[7px] h-2 w-2 shrink-0 rounded-full"
                                style={{ backgroundColor: f.color }}
                              />
                              {h}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={`/features/${f.slug}`}
                          className="mt-5 inline-flex items-center gap-2 text-[15px] font-bold text-ember transition-all hover:gap-3"
                        >
                          Go deeper on {f.title}
                          <span aria-hidden>→</span>
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
