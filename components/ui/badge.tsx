import { type ReactNode } from "react";

type BadgeVariant = "default" | "primary" | "green" | "blue" | "purple" | "pink";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  primary:
    "bg-[#F05A22]/12 text-[#F05A22]",
  green:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400",
  blue:
    "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-400",
  purple:
    "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-400",
  pink:
    "bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-400",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide leading-none",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
