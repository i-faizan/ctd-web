import { Reveal } from "@/components/motion";

const BUBBLES = [
  { type: "them", time: "You · 2:14 PM", text: "Wait, did you want almond milk or oat milk?", me: true },
  { type: "them", time: "Sam · 2:30 PM", text: "Oat! Sorry, didn't see this." },
  { type: "them", time: "You · 2:31 PM", text: "Too late. Bought almond.", me: true },
  { type: "break", text: "or the classic…" },
  { type: "them", time: "Sam · 8:00 AM", text: "I thought you were taking out the trash?" },
  { type: "them", time: "You · 8:05 AM", text: "You never reminded me!", me: true },
  { type: "break", text: "sound familiar?" },
] as const;

export default function ProblemSolution() {
  return (
    <section aria-labelledby="problem-heading" className="border-b border-line py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-14 lg:flex-row lg:gap-24">
          {/* Sticky narrative */}
          <div className="lg:sticky lg:top-32 lg:flex lg:w-1/2 lg:flex-col lg:justify-center lg:self-start">
            <Reveal>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-rose">The problem</p>
              <h2 id="problem-heading" className="font-display text-display font-semibold text-balance text-ink">
                Text threads are{" "}
                <em className="italic text-rose">terrible</em> teammates.
              </h2>
              <p className="mt-7 max-w-lg text-lede font-medium text-pretty text-soft">
                Grocery lists buried under memes. Chores nobody officially owns.
                Date ideas that die in the chat. Generic to-do apps were built
                for solo workers — not two people sharing a life.
              </p>
              <p className="mt-4 max-w-lg text-lede font-medium text-pretty text-soft">
                Little misses like these add up. Not to disaster — just to a
                low hum of friction you don&apos;t need.
              </p>
            </Reveal>
          </div>

          {/* The receipts */}
          <div className="flex flex-col gap-5 lg:w-1/2 lg:py-16">
            <div
              className="flex flex-col gap-5"
              role="img"
              aria-label="A text message conversation between partners showing a grocery mix-up and a forgotten chore"
            >
            {BUBBLES.map((bubble, i) =>
              bubble.type === "break" ? (
                <Reveal key={i} delay={0.05}>
                  <div aria-hidden className="my-4 flex items-center gap-4 opacity-70">
                    <span className="h-px flex-1 bg-line-strong" />
                    <span className="font-display text-base italic text-faint">{bubble.text}</span>
                    <span className="h-px flex-1 bg-line-strong" />
                  </div>
                </Reveal>
              ) : (
                <Reveal key={i} delay={0.05} className={`flex w-full ${"me" in bubble && bubble.me ? "justify-end" : "justify-start"}`}>
                  <div aria-hidden className="flex max-w-[85%] flex-col gap-1 sm:max-w-[75%]">
                    <span
                      className={`px-2 text-[11px] font-bold uppercase tracking-wider text-faint ${
                        "me" in bubble && bubble.me ? "text-right" : "text-left"
                      }`}
                    >
                      {bubble.time}
                    </span>
                    <span
                      className={`px-5 py-3.5 text-base font-medium leading-relaxed shadow-card md:text-lg ${
                        "me" in bubble && bubble.me
                          ? "rounded-[22px] rounded-tr-md bg-ember text-white"
                          : "rounded-[22px] rounded-tl-md border border-line bg-card text-ink"
                      }`}
                    >
                      {bubble.text}
                    </span>
                  </div>
                </Reveal>
              )
            )}
            </div>

            <Reveal delay={0.1}>
              <a
                href="#see-it-work"
                className="group mt-6 flex items-center justify-between rounded-3xl border border-line bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pop"
              >
                <div>
                  <p className="font-display text-xl font-semibold text-ink">
                    There&apos;s a better way.
                  </p>
                  <p className="mt-1 text-sm font-medium text-soft">
                    One shared list, clear owners, zero &ldquo;did you see my text?&rdquo;
                  </p>
                </div>
                <span
                  aria-hidden
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ember text-lg text-white transition-transform duration-300 group-hover:translate-y-1"
                >
                  ↓
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
