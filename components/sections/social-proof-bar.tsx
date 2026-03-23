const ITEMS = [
  { icon: "⭐⭐⭐⭐⭐", text: "Loved by couples" },
  { icon: "🔒", text: "Private & invite-only" },
  { icon: "📱", text: "iOS & Android" },
  { icon: "💸", text: "Free forever" },
] as const;

export default function SocialProofBar() {
  return (
    <div className="border-y border-slate-100 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-0 divide-x divide-slate-200 sm:flex-nowrap">
          {ITEMS.map((item) => (
            <li
              key={item.text}
              className="flex items-center gap-2 px-5 py-1 text-sm font-medium text-slate-500 first:pl-0 last:pr-0"
            >
              <span className="text-base leading-none">{item.icon}</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
