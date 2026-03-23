const BUBBLES = [
  {
    type: "problem",
    sender: "You",
    time: "2:14 PM",
    text: "Wait, did you want almond milk or oat milk?",
  },
  {
    type: "problem",
    sender: "Partner",
    time: "2:30 PM",
    text: "Oat! Sorry didn't see this.",
  },
  {
    type: "problem",
    sender: "You",
    time: "2:31 PM",
    text: "Too late, bought almond.",
  },
  {
    type: "break",
    text: "Or the classic...",
  },
  {
    type: "problem",
    sender: "Partner",
    time: "8:00 AM",
    text: "I thought you were taking out the trash?",
  },
  {
    type: "problem",
    sender: "You",
    time: "8:05 AM",
    text: "You didn't remind me!",
  },
  {
    type: "break",
    text: "These moments erode relationships.",
  },
] as const;

export default function ProblemSolution() {
  return (
    <section className="bg-zinc-50 dark:bg-zinc-950 py-32 relative overflow-visible border-b border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Sticky Left: The narrative text */}
          <div className="lg:w-1/2 font-sans tracking-tight lg:sticky lg:top-40 lg:self-start lg:h-[calc(100vh-10rem)] flex flex-col justify-center">
            <h2 className="text-4xl font-extrabold text-zinc-900 dark:text-white sm:text-5xl lg:text-[4rem] px-2 leading-[1.1]">
              Because text threads <br className="hidden sm:block" />
              <span className="text-[#F05A22]">are terrible</span> <br />
              for teamwork.
            </h2>
            <p className="mt-8 text-xl text-zinc-600 dark:text-zinc-400 font-medium max-w-lg px-2">
              Forgotten tasks create tension. Unbalanced chores build resentment.
              Generic apps were built for solo workers, not couples sharing a life.
            </p>
            <p className="mt-4 text-xl text-zinc-600 dark:text-zinc-400 font-medium max-w-lg px-2">
              It&apos;s time to graduate from scattered notes and endless text chains.
            </p>
          </div>

          {/* Scrolling Right: The Chat bubbles */}
          <div className="lg:w-1/2 flex flex-col gap-6 py-10 lg:py-40">
            {BUBBLES.map((bubble, i) => {
              if (bubble.type === "break") {
                return (
                  <div key={i} className="flex items-center gap-4 my-8 opacity-60">
                    <div className="flex-1 h-px bg-zinc-300 dark:bg-zinc-700"></div>
                    <p className="text-sm font-semibold tracking-widest uppercase text-zinc-500 dark:text-zinc-400">{bubble.text}</p>
                    <div className="flex-1 h-px bg-zinc-300 dark:bg-zinc-700"></div>
                  </div>
                );
              }

              const isPartner = bubble.sender === "Partner";
              return (
                <div key={i} className={`flex w-full ${isPartner ? "justify-start" : "justify-end"}`}>
                  <div className={`flex flex-col gap-1 max-w-[80%]`}>
                    <span className={`text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 px-2 leading-none ${isPartner ? "text-left" : "text-right"}`}>
                      {bubble.sender} • {bubble.time}
                    </span>
                    <div className={`px-5 py-3.5 rounded-[24px] shadow-sm text-base md:text-lg font-medium leading-relaxed ${
                      isPartner 
                      ? "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-tl-[4px]" 
                      : "bg-[#F05A22] text-white rounded-tr-[4px] shadow-[#F05A22]/20"
                    }`}>
                      {bubble.text}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
