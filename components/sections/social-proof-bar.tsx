const PHRASES = [
  "Stop texting grocery lists",
  "No more “I thought you were doing that”",
  "Free forever · no ads",
  "Private & invite-only",
  "Built by a couple, for couples",
  "Get things done together",
];

function Track({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {PHRASES.map((p) => (
        <li key={p} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-6 font-display text-lg italic text-soft sm:px-8 sm:text-xl">
            {p}
          </span>
          <span aria-hidden className="text-sm text-ember">
            ♥
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Marquee of the promises the app makes — duplicated track for a seamless loop. */
export default function SocialProofBar() {
  return (
    <div className="overflow-hidden border-y border-line bg-card py-4">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}
