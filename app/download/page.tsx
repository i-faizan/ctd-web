import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { StoreBadges } from "@/components/store-badges";
import { FEATURES } from "@/lib/constants";
import { breadcrumbSchema, howToSchema, softwareApplicationSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Download Couple Todo — Free for iOS & Android",
  description:
    "Download Couple Todo free on iOS and Android. Share tasks, grocery lists, and chores with your partner. No ads, no subscription, free forever.",
  path: "/download",
});

export default function DownloadPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Download", url: "/download" },
            ]),
            softwareApplicationSchema(),
            howToSchema(),
          ]),
        }}
      />
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#020617] pt-32 pb-24 px-6">
        {/* Ambient Lights */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-[#F05A22]/20 via-[#ec4899]/10 to-transparent blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10 animate-in fade-in duration-1000"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-t from-[#10B981]/10 to-transparent blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10"></div>
        
        {/* Dot pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none -z-10"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#F05A22] to-[#ec4899] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              Get the app
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-slate-900 dark:text-white leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#F05A22] via-[#ec4899] to-[#8B5CF6]">Download</span> <br className="hidden sm:block" />
            Couple Todo
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 leading-relaxed">
            The shared to-do list built for two. Free forever. No ads. Available on iOS and Android.
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 flex justify-center mb-16 relative">
             <div className="absolute inset-0 bg-white/20 dark:bg-white/5 blur-3xl rounded-full scale-150 pointer-events-none"></div>
             <StoreBadges size="lg" className="relative z-10 scale-110 md:scale-125 origin-center transition-transform" />
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm md:text-base font-bold text-slate-500 dark:text-slate-400 animate-in fade-in duration-1000 delay-700">
            {[
              "✓ Free forever",
              "✓ No ads",
              "✓ No credit card",
              "✓ Private by design",
            ].map((t) => (
              <span key={t} className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 shadow-sm">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-24 px-6 bg-slate-50/50 dark:bg-[#080B13] border-t border-slate-200/50 dark:border-slate-800/80 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
              Everything included
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto">
              No premium subscriptions. No locked features. You get it all.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((f) => (
              <div
                key={f.slug}
                className="group relative flex items-center gap-6 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl rounded-[32px] p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundImage: `linear-gradient(to bottom right, transparent, ${f.color}15)` }}></div>
                
                <div 
                  className="relative z-10 w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center text-3xl shadow-sm border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500"
                  style={{ color: f.color }}
                >
                  <div className="absolute inset-0 opacity-10 rounded-2xl" style={{ backgroundColor: f.color }}></div>
                  {f.icon}
                </div>
                
                <div className="relative z-10">
                  <h3 
                    className="text-xl font-bold text-slate-900 dark:text-white transition-colors duration-300 group-hover:text-[var(--feature-color)]"
                    style={{ "--feature-color": f.color } as React.CSSProperties}
                  >
                    {f.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Setup Steps */}
      <section className="py-32 px-6 relative overflow-hidden bg-white dark:bg-[#050810] border-t border-slate-200/50 dark:border-slate-800/80">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#10B981]/10 to-[#3B82F6]/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="relative rounded-[40px] md:rounded-[64px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-3xl shadow-2xl p-10 md:p-20 overflow-hidden group">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none opacity-50"></div>
            
            <h2 className="relative z-10 text-4xl md:text-5xl font-extrabold text-center text-slate-900 dark:text-white mb-16">
              Up and running in 3 steps
            </h2>
            
            <div className="relative z-10 space-y-12">
              {[
                {
                  step: "1",
                  title: "Download the app",
                  desc: "Free on the App Store and Google Play. No account needed to browse.",
                  color: "#F05A22"
                },
                {
                  step: "2",
                  title: "Create your account",
                  desc: "Sign up with email, Apple, or Google. Takes exactly 30 seconds.",
                  color: "#ec4899"
                },
                {
                  step: "3",
                  title: "Invite your partner",
                  desc: "Share a simple invite code. They join in one tap. You're paired.",
                  color: "#8B5CF6"
                },
              ].map((s, i, arr) => (
                <div key={s.step} className="relative flex items-start gap-8 group/step">
                  {/* Connection Line */}
                  {i !== arr.length - 1 && (
                    <div className="absolute left-6 top-16 bottom-[-3rem] w-0.5 bg-slate-200 dark:bg-slate-800 -translate-x-1/2 z-0"></div>
                  )}
                  
                  <div 
                    className="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center font-extrabold text-xl md:text-2xl flex-shrink-0 text-white shadow-lg transition-transform duration-500 group-hover/step:scale-110"
                    style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}dd)` }}
                  >
                    {s.step}
                  </div>
                  
                  <div className="pt-2 md:pt-4">
                    <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3 transition-colors duration-300" style={{ '--hover-color': s.color } as any}>
                      <span className="group-hover/step:text-[var(--hover-color)]">{s.title}</span>
                    </p>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
