import Link from "next/link";
/* eslint-disable react/no-unescaped-entities */
import { FEATURES } from "@/lib/constants";

export default function FeaturesGrid() {
  return (
    <section className="bg-slate-50 dark:bg-slate-950 py-32 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-[#F05A22]/5 blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        {/* Storytelling Heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#F05A22] to-[#ff3883]"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-锌-300">
              The Solution
            </span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            Meet Couple Todo.<br />
            <span className="text-slate-400 dark:text-slate-500">The single source of truth for your relationship.</span>
          </h2>
          <p className="mt-8 text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Everything you need to run your shared life smoothly. Designed beautifully, so you&apos;ll actually want to use it.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 auto-rows-[minmax(280px,auto)]">
          {FEATURES.map((feature, i) => {
            const isWide = i === 0 || i === 3 || i === 4;
            const spanClass = isWide ? "md:col-span-2" : "md:col-span-1";
            
            return (
              <FeatureBentoCard 
                key={feature.slug} 
                feature={feature} 
                spanClass={spanClass} 
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

type Feature = (typeof FEATURES)[number];

function FeatureBentoCard({ feature, spanClass }: { feature: Feature, spanClass: string }) {
  const isWide = spanClass === "md:col-span-2";

  return (
    <div className={`group flex flex-col rounded-[32px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm transition-all duration-500 hover:shadow-xl dark:hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-1 relative overflow-hidden ${spanClass}`}>
      
      {/* Decorative gradient blur inside card on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/0 to-slate-800/20 dark:from-slate-800/0 dark:to-slate-800/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out z-0 pointer-events-none"></div>

      {/* Internal Layout: If wide, flex-row on md. If normal, flex-col */}
      <div className={`relative z-10 flex h-full ${isWide ? 'flex-col sm:flex-row' : 'flex-col'}`}>
        
        {/* Left/Top Content Area */}
        <div className={`flex flex-col justify-center p-8 lg:p-10 ${isWide ? 'sm:w-1/2' : 'w-full'} z-20`}>
          <div
            className="flex h-12 w-12 items-center justify-center rounded-[14px] text-2xl shadow-sm ring-1 ring-slate-900/5 dark:ring-white/10 mb-6"
            style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
            aria-hidden="true"
          >
            {feature.icon}
          </div>
          
          <div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">{feature.title}</h3>
            <p className="text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-400 font-medium">
              {feature.description}
            </p>
          </div>

          <div className="mt-8">
            <Link
              href={`/features/${feature.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-900 dark:text-white transition-all group-hover:bg-[#F05A22] group-hover:text-white"
            >
              Explore
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </div>
        </div>

        {/* Right/Bottom Graphic Area */}
        <div className={`relative flex items-center justify-center min-h-[200px] bg-slate-50 dark:bg-slate-950/50 overflow-hidden ${isWide ? 'sm:w-1/2 border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-slate-800' : 'w-full flex-1 border-t border-slate-100 dark:border-slate-800 p-6'}`}>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none"></div>
          
          {/* Render specific graphic based on slug */}
          <div className="relative z-10 w-full h-full flex items-center justify-center transform transition-transform duration-700 group-hover:scale-105">
            <FeatureGraphic slug={feature.slug} color={feature.color} />
          </div>
        </div>

      </div>
    </div>
  );
}

// Map slugs to tiny CSS art components
function FeatureGraphic({ slug, color }: { slug: string, color: string }) {
  switch (slug) {
    case "shared-todo-list":
      return (
        <div className="flex flex-col gap-3 w-3/4 max-w-[240px]">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800">
            <div className="w-5 h-5 rounded-md border-2 border-slate-300 dark:border-slate-600 flex-shrink-0"></div>
            <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center text-[10px] text-white font-bold">Her</div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 shadow-md border border-slate-100 dark:border-slate-800 opacity-50">
            <div className="w-5 h-5 rounded-md bg-[#F05A22] flex items-center justify-center text-white text-xs">✓</div>
            <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-700 line-through"></div>
            <div className="w-6 h-6 rounded-full bg-[#3B82F6] flex items-center justify-center text-[10px] text-white font-bold">Him</div>
          </div>
        </div>
      );
    case "grocery-list":
      return (
        <div className="flex gap-2 flex-wrap justify-center p-4">
          <span className="px-3 py-1.5 rounded-lg bg-[#cefaeb] dark:bg-[#10B981]/20 text-[#10B981] text-xs font-bold border border-[#10B981]/30">Avocados x4</span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold border border-slate-200 dark:border-slate-700 line-through">Oat Milk</span>
          <span className="px-3 py-1.5 rounded-lg bg-orange-50 dark:bg-[#F05A22]/20 text-[#F05A22] text-xs font-bold border border-[#F05A22]/30">Sourdough Bread</span>
        </div>
      );
    case "chore-tracker":
      return (
        <div className="w-24 h-24 rounded-full border-[6px] border-slate-200 dark:border-slate-800 relative flex flex-col items-center justify-center">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="transparent" stroke={color} strokeWidth="8" strokeDasharray="289" strokeDashoffset="80" strokeLinecap="round" />
          </svg>
          <span className="text-xl font-black text-slate-900 dark:text-white">72%</span>
          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wide">Done</span>
        </div>
      );
    case "date-planner":
      return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 p-4 w-[200px]">
          <div className="flex justify-between items-center mb-3">
            <div className="h-3 w-16 bg-pink-100 dark:bg-pink-500/20 rounded-full"></div>
            <div className="h-4 w-4 rounded-full bg-pink-500"></div>
          </div>
          <div className="grid grid-cols-7 gap-1.5 mb-2">
            {[...Array(14)].map((_, i) => (
              <div key={i} className={`h-4 rounded-sm ${i === 9 ? 'bg-[#F05A22]' : 'bg-slate-100 dark:bg-slate-800'}`}></div>
            ))}
          </div>
          <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-3"></div>
          <div className="h-2 w-2/3 bg-slate-100 dark:bg-slate-800 rounded-full mt-1.5"></div>
        </div>
      );
    case "nudges-appreciation":
      return (
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-[60%] -translate-y-[80%] bg-white dark:bg-slate-800 rounded-2xl rounded-br-sm px-4 py-2.5 shadow-lg border border-slate-100 dark:border-slate-700 z-10 animate-bounce" style={{ animationDuration: '3s' }}>
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Avocados! 🥑</span>
          </div>
          <div className="absolute top-1/2 left-1/2 translate-x-[-20%] translate-y-[-10%] bg-[#8B5CF6] rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-lg shadow-[#8B5CF6]/30 border border-[#8B5CF6] z-20">
            <span className="text-xs font-semibold text-white">Got 'em! ❤️</span>
          </div>
        </div>
      );
    case "real-time-sync":
      return (
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border border-amber-500/30 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full border-[1.5px] border-amber-500/50 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.5)]"></div>
            </div>
          </div>
          {/* Subtle orbiting dot */}
          <div className="absolute w-2 h-2 rounded-full bg-amber-400 top-0 animate-ping"></div>
        </div>
      );
    default:
      return null;
  }
}
