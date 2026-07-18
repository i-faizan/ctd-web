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
    wrapper: "bg-leaf/8 border-leaf/25",
    border: "border-l-4 border-l-leaf",
    iconBg: "bg-leaf/15 text-leaf",
    titleColor: "text-leaf",
    icon: "💡",
    defaultTitle: "Tip",
  },
  warning: {
    wrapper: "bg-honey/8 border-honey/25",
    border: "border-l-4 border-l-honey",
    iconBg: "bg-honey/15 text-honey",
    titleColor: "text-honey",
    icon: "⚠️",
    defaultTitle: "Heads up",
  },
  info: {
    wrapper: "bg-sky/8 border-sky/25",
    border: "border-l-4 border-l-sky",
    iconBg: "bg-sky/15 text-sky",
    titleColor: "text-sky",
    icon: "ℹ️",
    defaultTitle: "Good to know",
  },
  cta: {
    wrapper: "bg-ember border-transparent",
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
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-base",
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
                : "text-soft [&_a]:text-ember",
            ].join(" ")}
          >
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}
