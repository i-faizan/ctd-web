import type { ReactNode } from "react";

type CalloutType = "tip" | "warning" | "info" | "cta";

interface CalloutProps {
  type: CalloutType;
  children: ReactNode;
  title?: string;
}

const CALLOUT_STYLES: Record<
  CalloutType,
  {
    wrapper: string;
    border: string;
    iconBg: string;
    titleColor: string;
    icon: string;
    defaultTitle: string;
  }
> = {
  tip: {
    wrapper: "bg-green-50 border-green-200",
    border: "border-l-4 border-l-green-500",
    iconBg: "bg-green-100 text-green-700",
    titleColor: "text-green-800",
    icon: "💡",
    defaultTitle: "Tip",
  },
  warning: {
    wrapper: "bg-amber-50 border-amber-200",
    border: "border-l-4 border-l-amber-500",
    iconBg: "bg-amber-100 text-amber-700",
    titleColor: "text-amber-800",
    icon: "⚠️",
    defaultTitle: "Heads up",
  },
  info: {
    wrapper: "bg-blue-50 border-blue-200",
    border: "border-l-4 border-l-blue-500",
    iconBg: "bg-blue-100 text-blue-700",
    titleColor: "text-blue-800",
    icon: "ℹ️",
    defaultTitle: "Good to know",
  },
  cta: {
    wrapper: "bg-[#F05A22] border-transparent",
    border: "",
    iconBg: "bg-white/20 text-white",
    titleColor: "text-white",
    icon: "📲",
    defaultTitle: "Try it free",
  },
};

export default function Callout({ type, children, title }: CalloutProps) {
  const styles = CALLOUT_STYLES[type];
  const resolvedTitle = title ?? styles.defaultTitle;
  const isCTA = type === "cta";

  return (
    <aside
      role={type === "warning" ? "alert" : "note"}
      className={[
        "not-prose my-6 rounded-xl border p-5",
        styles.wrapper,
        styles.border,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex gap-3">
        {/* Icon bubble */}
        <span
          aria-hidden="true"
          className={[
            "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-base",
            styles.iconBg,
          ].join(" ")}
        >
          {styles.icon}
        </span>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <p
            className={[
              "mb-1 text-sm font-semibold",
              isCTA ? "text-white" : styles.titleColor,
            ].join(" ")}
          >
            {resolvedTitle}
          </p>
          <div
            className={[
              "text-sm leading-relaxed [&_a]:underline [&_a]:underline-offset-2",
              isCTA
                ? "text-white/90 [&_a]:text-white"
                : "text-slate-700 [&_a]:text-[#F05A22]",
            ].join(" ")}
          >
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
