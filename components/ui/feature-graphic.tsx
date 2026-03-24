/* eslint-disable react/no-unescaped-entities */
export function FeatureGraphic({ slug, color }: { slug: string; color: string }) {
  switch (slug) {
    case "shared-todo-list":
      return (
        <div className="flex flex-col gap-3 w-full max-w-[280px]">
          <div className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800">
            <div className="w-6 h-6 rounded-md border-2 border-slate-300 dark:border-slate-600 flex-shrink-0"></div>
            <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <div className="w-8 h-8 rounded-full bg-[#10B981] flex items-center justify-center text-xs text-white font-bold">Her</div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800 opacity-50">
            <div className="w-6 h-6 rounded-md bg-[#F05A22] flex items-center justify-center text-white text-sm font-bold">✓</div>
            <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 line-through"></div>
            <div className="w-8 h-8 rounded-full bg-[#3B82F6] flex items-center justify-center text-xs text-white font-bold">Him</div>
          </div>
        </div>
      );
    case "grocery-list":
      return (
        <div className="flex gap-3 flex-wrap justify-center p-4">
          <span className="px-4 py-2 rounded-lg bg-[#cefaeb] dark:bg-[#10B981]/20 text-[#10B981] text-sm font-bold border border-[#10B981]/30">Avocados x4</span>
          <span className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 text-sm font-bold border border-slate-200 dark:border-slate-700 line-through">Oat Milk</span>
          <span className="px-4 py-2 rounded-lg bg-orange-50 dark:bg-[#F05A22]/20 text-[#F05A22] text-sm font-bold border border-[#F05A22]/30">Sourdough Bread</span>
        </div>
      );
    case "chore-tracker":
      return (
        <div className="relative flex flex-col items-center justify-center">
          <div className="w-32 h-32 rounded-full border-[8px] border-slate-200 dark:border-slate-800 relative flex flex-col items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill="transparent" stroke={color} strokeWidth="8" strokeDasharray="289" strokeDashoffset="80" strokeLinecap="round" />
            </svg>
            <span className="text-3xl font-black text-slate-900 dark:text-white">72%</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Done</span>
          </div>
        </div>
      );
    case "date-planner":
      return (
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-6 w-[260px]">
          <div className="flex justify-between items-center mb-4">
            <div className="h-4 w-20 bg-pink-100 dark:bg-pink-500/20 rounded-full"></div>
            <div className="h-5 w-5 rounded-full bg-pink-500"></div>
          </div>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {[...Array(14)].map((_, i) => (
              <div key={i} className={`h-5 rounded-sm ${i === 9 ? 'bg-[#F05A22]' : 'bg-slate-100 dark:bg-slate-800'}`}></div>
            ))}
          </div>
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-4"></div>
          <div className="h-3 w-2/3 bg-slate-100 dark:bg-slate-800 rounded-full mt-2"></div>
        </div>
      );
    case "nudges-appreciation":
      return (
        <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[160px]">
          <div className="absolute top-1/2 left-1/2 -translate-x-[60%] -translate-y-[90%] bg-white dark:bg-slate-800 rounded-2xl rounded-br-sm px-5 py-3 shadow-lg border border-slate-100 dark:border-slate-700 z-10 animate-bounce" style={{ animationDuration: '3s' }}>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Avocados! 🥑</span>
          </div>
          <div className="absolute top-1/2 left-1/2 translate-x-[-20%] translate-y-[-10%] bg-[#8B5CF6] rounded-2xl rounded-bl-sm px-5 py-3 shadow-lg shadow-[#8B5CF6]/30 border border-[#8B5CF6] z-20">
            <span className="text-sm font-semibold text-white">Got 'em! ❤️</span>
          </div>
        </div>
      );
    case "real-time-sync":
      return (
        <div className="relative flex items-center justify-center w-full h-full min-h-[160px]">
          <div className="w-24 h-24 rounded-full border border-amber-500/30 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full border-[2px] border-amber-500/50 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 shadow-[0_0_30px_rgba(245,158,11,0.6)]"></div>
            </div>
          </div>
          <div className="absolute w-3 h-3 rounded-full bg-amber-400 top-[20%] animate-ping"></div>
        </div>
      );
    default:
      return null;
  }
}
