import { type ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
  /** Accessible description of what the demo screen shows. */
  label: string;
  /**
   * When true, the screen contains real controls (buttons the visitor can
   * press), so it stays exposed to assistive tech. Decorative demos keep the
   * default: role="img" with the fake UI hidden.
   */
  interactive?: boolean;
  className?: string;
}

/** Reusable device shell for app demos. */
export function PhoneFrame({ children, label, interactive = false, className = "" }: PhoneFrameProps) {
  return (
    <div
      role={interactive ? "group" : "img"}
      aria-label={label}
      className={[
        "relative w-[min(302px,80vw)] shrink-0 rounded-[52px] bg-[#211a14] dark:bg-[#0c0a09] p-[10px]",
        "ring-1 ring-black/20 dark:ring-white/10 shadow-phone",
        className,
      ].join(" ")}
    >
      {/* Side buttons */}
      <span aria-hidden className="absolute -left-[2px] top-24 h-9 w-[3px] rounded-l-md bg-black/50" />
      <span aria-hidden className="absolute -left-[2px] top-36 h-9 w-[3px] rounded-l-md bg-black/50" />
      <span aria-hidden className="absolute -right-[2px] top-28 h-14 w-[3px] rounded-r-md bg-black/50" />

      {/* Screen */}
      <div
        aria-hidden={interactive ? undefined : true}
        className="relative aspect-[9/19] w-full overflow-hidden rounded-[42px] bg-paper"
      >
        {/* Dynamic island */}
        <span aria-hidden className="absolute left-1/2 top-2.5 z-30 h-[24px] w-[92px] -translate-x-1/2 rounded-full bg-black" />
        {/* Status bar */}
        <div aria-hidden className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-7 pt-3.5 text-[11px] font-semibold text-ink">
          <span>9:41</span>
          <span className="tracking-tighter">●●●</span>
        </div>
        <div className="absolute inset-0 overflow-hidden pt-12">{children}</div>
      </div>
    </div>
  );
}
