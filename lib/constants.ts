export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://coupletodo.com";
export const SITE_NAME = "Couple Todo";
export const SITE_TAGLINE = "The To-Do List Built for Two";
export const SITE_DESCRIPTION =
  "Assign tasks, share grocery lists, plan dates, and tackle chores together. The beautifully simple to-do app built exclusively for couples.";

export const APP_STORE_URL =
  process.env.NEXT_PUBLIC_APP_STORE_URL ||
  "https://apps.apple.com/app/couple-todo";
export const PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
  "https://play.google.com/store/apps/details?id=com.coupletodo.app";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const FEATURES = [
  {
    slug: "shared-todo-list",
    title: "Shared To-Do List",
    headline: "Share Your To-Do List with Your Partner",
    description:
      "Assign tasks to yourself, your partner, or both. Everyone knows who's doing what — no more 'I thought you were doing that.'",
    icon: "✅",
    color: "#3B82F6",
    metaTitle: "Shared To-Do List for Couples — Couple Todo",
    metaDescription:
      "Assign tasks to yourself, your partner, or both. The shared to-do list app built for two people managing a life together.",
  },
  {
    slug: "grocery-list",
    title: "Grocery List",
    headline: "Shared Grocery List for Couples",
    description:
      "Shop smarter together. Smart categories, quantity tracking, and real-time sync so you both see updates the moment they happen.",
    icon: "🛒",
    color: "#10B981",
    metaTitle: "Shared Grocery List App for Couples — Couple Todo",
    metaDescription:
      "Stop texting grocery lists. A dedicated grocery mode with categories, quantities, and real-time sync for couples.",
  },
  {
    slug: "chore-tracker",
    title: "Chore Tracker",
    headline: "Chore Tracker for Couples",
    description:
      "Organize chores by room, see who's done what, build streaks together, and send gentle nudges — not nagging texts.",
    icon: "🏠",
    color: "#F05A22",
    metaTitle: "Chore Tracker for Couples — Couple Todo",
    metaDescription:
      "A chore tracker built for two. Divide household tasks fairly, track progress together, and keep each other accountable.",
  },
  {
    slug: "date-planner",
    title: "Date Planner",
    headline: "Plan Date Nights Together",
    description:
      "A shared list for date ideas, upcoming plans, and trips. Add notes, set reminders, and never forget a plan you made.",
    icon: "💑",
    color: "#EC4899",
    metaTitle: "Couple Date Planner App — Couple Todo",
    metaDescription:
      "Plan date nights together with a shared date list, due date reminders, and notes. Never forget a date plan again.",
  },
  {
    slug: "nudges-appreciation",
    title: "Nudges & Appreciation",
    headline: "Nudges & Appreciation",
    description:
      "Send gentle reminders with kind tones — not nagging. React to completed tasks with appreciation. Keep collaboration positive.",
    icon: "💬",
    color: "#8B5CF6",
    metaTitle: "Couple Nudge & Appreciation Feature — Couple Todo",
    metaDescription:
      "Send gentle reminders and appreciation reactions. Keep household coordination kind, not combative.",
  },
  {
    slug: "real-time-sync",
    title: "Real-Time Sync",
    headline: "Real-Time Sync for Couples",
    description:
      "Any change either of you makes appears on the other's screen instantly. One app, always in sync, everywhere.",
    icon: "⚡",
    color: "#F59E0B",
    metaTitle: "Real-Time Sync for Couples — Couple Todo",
    metaDescription:
      "See your partner's updates instantly. Couple Todo syncs in real time so both of you always have the latest view.",
  },
] as const;

export const USE_CASES = [
  {
    slug: "living-together",
    title: "Moving In Together",
    headline: "Finally Moving In Together? Start Organized.",
    description:
      "Set up shared routines, split household duties fairly from day one, and avoid the biggest source of early-relationship friction.",
    icon: "🏡",
    metaTitle: "Best App for Couples Moving In Together — Couple Todo",
    metaDescription:
      "Moving in together is exciting — and hectic. Couple Todo helps you split chores, share grocery lists, and stay organized from day one.",
  },
  {
    slug: "newlyweds",
    title: "Newlyweds",
    headline: "Newlyweds: Get Your Shared Life Organized",
    description:
      "Merge two lives into one organized household. From thank-you notes to home improvements, tackle it all together.",
    icon: "💍",
    metaTitle: "Best Organization App for Newlyweds — Couple Todo",
    metaDescription:
      "The best app for newlyweds to organize shared tasks, chores, grocery lists, and home projects as you build your life together.",
  },
  {
    slug: "long-distance",
    title: "Long Distance",
    headline: "Stay Connected and Coordinated Across Distance",
    description:
      "Plan visits, share grocery lists for your next stay, track shared goals, and feel closer even when miles apart.",
    icon: "✈️",
    metaTitle: "Best App for Long-Distance Couples — Couple Todo",
    metaDescription:
      "Stay organized as a long-distance couple. Share task lists, plan visits, and keep your shared life in sync across any distance.",
  },
  {
    slug: "busy-couples",
    title: "Busy Couples",
    headline: "Two Careers, One Household — Without the Chaos",
    description:
      "When both of you are busy, clear ownership of tasks is everything. No reminders. No arguing. Just a shared list that works.",
    icon: "⚡",
    metaTitle: "Best App for Busy Dual-Income Couples — Couple Todo",
    metaDescription:
      "Busy couples need efficiency. Couple Todo gives both partners a clear view of who owns what, so nothing falls through the cracks.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Features", href: "/features" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
] as const;

export const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "/features" },
    { label: "Shared Tasks", href: "/features/shared-todo-list" },
    { label: "Grocery List", href: "/features/grocery-list" },
    { label: "Chore Tracker", href: "/features/chore-tracker" },
    { label: "Date Planner", href: "/features/date-planner" },
    { label: "Download", href: "/download" },
  ],
  "Use Cases": [
    { label: "Moving In Together", href: "/use-cases/living-together" },
    { label: "Newlyweds", href: "/use-cases/newlyweds" },
    { label: "Long Distance", href: "/use-cases/long-distance" },
    { label: "Busy Couples", href: "/use-cases/busy-couples" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
    { label: "Support", href: "/support" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
