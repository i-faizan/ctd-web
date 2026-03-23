import Link from "next/link";
import { FEATURES } from "@/lib/constants";

export default function FeaturesGrid() {
  return (
    <section className="bg-zinc-50 dark:bg-zinc-950 py-32 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-[#F05A22]/5 blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        {/* Storytelling Heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#F05A22] to-[#ff3883]"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-900 dark:text-锌-300">
              The Solution
            </span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            Meet Couple Todo.<br />
            <span className="text-zinc-400 dark:text-zinc-500">The single source of truth for your relationship.</span>
          </h2>
          <p className="mt-8 text-xl text-zinc-600 dark:text-zinc-400 font-medium max-w-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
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
  return (
    <div className={`group flex flex-col justify-between rounded-[32px] border border-zinc-200/80 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/40 backdrop-blur-2xl p-8 lg:p-10 shadow-sm transition-all duration-500 hover:shadow-xl dark:hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-1 hover:bg-white dark:hover:bg-zinc-900 relative overflow-hidden ${spanClass}`}>
      {/* Decorative gradient blur inside card on hover */}
      <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out z-0" style={{ background: `radial-gradient(circle at 100% 0%, ${feature.color}15, transparent 50%)` }}></div>

      {/* Top half: Icon & Text */}
      <div className="relative z-10 flex flex-col gap-6">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-[20px] text-3xl shadow-sm ring-1 ring-zinc-900/5 dark:ring-white/10"
          style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
          aria-hidden="true"
        >
          {feature.icon}
        </div>
        
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">{feature.title}</h3>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 font-medium max-w-sm">
            {feature.description}
          </p>
        </div>
      </div>

      {/* Bottom half: Link */}
      <div className="relative z-10 mt-8">
        <Link
          href={`/features/${feature.slug}`}
          className="inline-flex items-center gap-2 rounded-full bg-zinc-100 dark:bg-zinc-800 px-4 py-2 text-sm font-semibold text-zinc-900 dark:text-white transition-all group-hover:bg-[#F05A22] group-hover:text-white"
          aria-label={`Learn more about ${feature.title}`}
        >
          Explore
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
}
