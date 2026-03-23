import { type ReactNode } from "react";

interface PhoneMockupProps {
  children?: ReactNode;
  className?: string;
}

export function PhoneMockup({ children, className = "" }: PhoneMockupProps) {
  return (
    <div
      className={[
        "relative mx-auto",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ width: "280px" }}
    >
      {/* Phone outer frame */}
      <div
        className="relative rounded-[44px] bg-[#0F172A] shadow-2xl shadow-black/50 ring-1 ring-white/10"
        style={{ padding: "10px" }}
      >
        {/* Side buttons — volume up */}
        <div
          className="absolute left-[-3px] bg-[#1E293B] rounded-l-sm"
          style={{ top: "96px", width: "3px", height: "32px" }}
          aria-hidden="true"
        />
        {/* Side buttons — volume down */}
        <div
          className="absolute left-[-3px] bg-[#1E293B] rounded-l-sm"
          style={{ top: "140px", width: "3px", height: "32px" }}
          aria-hidden="true"
        />
        {/* Side buttons — power */}
        <div
          className="absolute right-[-3px] bg-[#1E293B] rounded-r-sm"
          style={{ top: "120px", width: "3px", height: "56px" }}
          aria-hidden="true"
        />

        {/* Inner screen bezel */}
        <div className="relative overflow-hidden rounded-[36px] bg-slate-900">
          {/* Notch / dynamic island */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center" aria-hidden="true">
            <div className="h-6 w-20 rounded-full bg-[#0F172A]" />
          </div>

          {/* Status bar spacer */}
          <div className="h-12 w-full bg-transparent" aria-hidden="true" />

          {/* Screen content */}
          <div className="relative min-h-[520px] w-full overflow-hidden bg-white dark:bg-slate-950">
            {children}
          </div>

          {/* Home indicator */}
          <div className="flex items-center justify-center bg-white dark:bg-slate-950 pb-2 pt-1" aria-hidden="true">
            <div className="h-1 w-24 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
        </div>
      </div>

      {/* Subtle reflection */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[44px] bg-gradient-to-br from-white/5 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
