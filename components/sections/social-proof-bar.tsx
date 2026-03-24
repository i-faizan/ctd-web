const ITEMS = [
  { icon: "⭐⭐⭐⭐⭐", text: "Loved by couples" },
  { icon: "🔒", text: "Private & invite-only" },
  { icon: "📱", text: "iOS & Android" },
  { icon: "💸", text: "Free forever" },
] as const;

export default function SocialProofBar() {
  return (
    <div className="border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-0 divide-x divide-slate-200 dark:divide-slate-800 sm:flex-nowrap">
          {ITEMS.map((item) => (
            <li
              key={item.text}
              className="flex items-center gap-3 px-6 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 first:pl-0 last:pr-0 transition-colors hover:text-slate-900 dark:hover:text-slate-200"
            >
              <span className="text-lg leading-none opacity-80">{item.icon}</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
