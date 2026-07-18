import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/constants";

type BadgeSize = "sm" | "md" | "lg";
type BadgeVariant = "dark" | "light";

interface StoreBadgesProps {
  className?: string;
  size?: BadgeSize;
  /** "dark" = ink badge for paper backgrounds; "light" = white badge for colored backgrounds. */
  variant?: BadgeVariant;
}

const UTM = "?utm_source=website&utm_medium=organic";

const sizeConfig: Record<BadgeSize, { wrapper: string; badge: string; logo: string; titleSize: string; subtitleSize: string }> = {
  sm: {
    wrapper: "gap-3",
    badge: "px-4 py-2 gap-2.5 rounded-xl min-w-35",
    logo: "w-5 h-5",
    titleSize: "text-[9px]",
    subtitleSize: "text-sm",
  },
  md: {
    wrapper: "gap-4",
    badge: "px-4 py-2.5 gap-3 rounded-2xl min-w-40",
    logo: "w-6 h-6",
    titleSize: "text-[10px]",
    subtitleSize: "text-base",
  },
  lg: {
    wrapper: "gap-4",
    badge: "px-5 py-3 gap-3.5 rounded-2xl min-w-45",
    logo: "w-7 h-7",
    titleSize: "text-xs",
    subtitleSize: "text-lg",
  },
};

const variantConfig: Record<BadgeVariant, { badge: string; caption: string }> = {
  dark: {
    badge: "bg-ink text-paper hover:opacity-90 shadow-card hover:shadow-pop",
    caption: "opacity-70",
  },
  light: {
    badge: "bg-white text-[#211a14] hover:bg-white/90 shadow-pop",
    caption: "opacity-60",
  },
};

function AppleLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function GooglePlayLogo({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M3.18 23.76c.3.17.64.24.99.2L15.55 12 12 8.43 3.18 23.76zM20.45 10.61l-2.92-1.67-3.94 3.94 3.94 3.94 2.95-1.69c.84-.48.84-1.62-.03-2.52zM2.01 1.04C1.7 1.38 1.5 1.89 1.5 2.56v18.88c0 .67.2 1.18.51 1.52L2.1 23l10.55-10.56v-.25L2.1 1.63l-.09-.59z" />
    </svg>
  );
}

export function StoreBadges({ className = "", size = "md", variant = "dark" }: StoreBadgesProps) {
  const config = sizeConfig[size];
  const look = variantConfig[variant];

  const badgeClasses = [
    "flex items-center transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0",
    config.badge,
    look.badge,
  ].join(" ");

  return (
    <div className={["flex flex-wrap items-center", config.wrapper, className].filter(Boolean).join(" ")}>
      <a
        href={`${APP_STORE_URL}${UTM}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
        className={badgeClasses}
      >
        <AppleLogo className={config.logo} />
        <span className="flex flex-col leading-none">
          <span className={[config.titleSize, "font-semibold uppercase tracking-wider", look.caption].join(" ")}>
            Download on the
          </span>
          <span className={[config.subtitleSize, "mt-0.5 font-bold tracking-tight"].join(" ")}>App Store</span>
        </span>
      </a>

      <a
        href={`${PLAY_STORE_URL}${UTM}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className={badgeClasses}
      >
        <GooglePlayLogo className={config.logo} />
        <span className="flex flex-col leading-none">
          <span className={[config.titleSize, "font-semibold uppercase tracking-wider", look.caption].join(" ")}>
            Get it on
          </span>
          <span className={[config.subtitleSize, "mt-0.5 font-bold tracking-tight"].join(" ")}>Google Play</span>
        </span>
      </a>
    </div>
  );
}
