/* eslint-disable react/no-unescaped-entities */
export function UseCaseGraphic({ slug }: { slug: string }) {
  switch (slug) {
    case "living-together":
      return (
        <div className="flex flex-col gap-3 w-[220px]">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center text-lg">🏠</div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">Our Home</div>
                <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Shared Space</div>
              </div>
            </div>
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-[#3B82F6] border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] text-white font-bold z-10">M</div>
              <div className="w-8 h-8 rounded-full bg-[#F05A22] border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] text-white font-bold z-20">S</div>
              <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white dark:border-slate-900 flex items-center justify-center text-[10px] text-slate-400 font-bold z-30">+</div>
            </div>
          </div>
        </div>
      );
    case "newlyweds":
      return (
        <div className="flex flex-col gap-2 w-[240px]">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-100 dark:border-slate-800 p-3 flex items-center gap-3">
            <div className="w-5 h-5 rounded border border-slate-300 dark:border-slate-600 flex-shrink-0"></div>
            <div className="flex-1">
              <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full"></div>
            </div>
            <span className="text-[10px] font-bold text-slate-400">💍 Ring resized</span>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-100 dark:border-slate-800 p-3 flex items-center gap-3 opacity-60">
            <div className="w-5 h-5 rounded bg-rose-500 flex items-center justify-center text-white text-xs">✓</div>
            <div className="flex-1">
               <div className="h-2 w-3/4 bg-slate-200 dark:bg-slate-700 rounded-full line-through"></div>
            </div>
             <span className="text-[10px] font-bold text-slate-400 line-through">Thank you notes</span>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-100 dark:border-slate-800 p-3 flex items-center gap-3 opacity-40">
            <div className="w-5 h-5 rounded bg-rose-500 flex items-center justify-center text-white text-xs">✓</div>
            <div className="flex-1">
               <div className="h-2 w-1/2 bg-slate-200 dark:bg-slate-700 rounded-full line-through"></div>
            </div>
          </div>
        </div>
      );
    case "long-distance":
      return (
        <div className="flex items-center gap-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-4 w-[110px] text-center">
            <div className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mb-1">NYC</div>
            <div className="text-xl font-black text-slate-900 dark:text-white">8:00<span className="text-xs text-slate-500 block uppercase pt-0.5">PM</span></div>
          </div>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-200 dark:bg-indigo-500/30"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-300 dark:bg-indigo-500/60"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-4 w-[110px] text-center">
            <div className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-1">LON</div>
            <div className="text-xl font-black text-slate-900 dark:text-white">1:00<span className="text-xs text-slate-500 block uppercase pt-0.5">AM</span></div>
          </div>
        </div>
      );
    case "busy-couples":
      return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-4 w-[240px]">
          <div className="flex gap-2 border-b border-slate-100 dark:border-slate-800 pb-2 mb-3">
             <div className="flex-1 text-center font-bold text-[10px] text-slate-400">MON</div>
             <div className="flex-1 text-center font-bold text-[10px] text-slate-800 dark:text-slate-200">TUE</div>
             <div className="flex-1 text-center font-bold text-[10px] text-slate-400">WED</div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col gap-1.5">
               <div className="h-6 rounded bg-slate-100 dark:bg-slate-800"></div>
               <div className="h-12 rounded bg-red-100 dark:bg-red-500/20 border border-red-200 dark:border-red-500/30"></div>
            </div>
            <div className="flex flex-col gap-1.5">
               <div className="h-10 rounded bg-blue-100 dark:bg-blue-500/20 border border-blue-200 dark:border-blue-500/30"></div>
               <div className="h-8 rounded bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center"><span className="text-[10px] font-bold text-emerald-600">Us</span></div>
            </div>
            <div className="flex flex-col gap-1.5">
               <div className="h-8 rounded bg-slate-100 dark:bg-slate-800"></div>
               <div className="h-10 rounded bg-amber-100 dark:bg-amber-500/20 border border-amber-200 dark:border-amber-500/30"></div>
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
}
