import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getAllPosts, getFeaturedPost, BLOG_CATEGORIES } from "@/lib/blog";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/schema";
import PostCard from "@/components/blog/post-card";
import CtaBanner from "@/components/sections/cta-banner";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Couple Todo",
  description:
    "Practical advice on shared household management, chore division, couple communication, and the best apps for couples. Written for real couples.",
  path: "/blog",
});

export default function BlogPage() {
  const allPosts = getAllPosts();
  const featured = getFeaturedPost();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Blog", url: "/blog" },
            ]),
            collectionPageSchema(
              allPosts.map((p) => ({
                title: p.title,
                slug: p.slug,
                description: p.description,
              }))
            ),
          ]),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-[#020617] pt-32 pb-20 px-6 lg:pt-48 lg:pb-32 border-b border-slate-200/50 dark:border-slate-800/80">
        <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-gradient-to-b from-[#10B981]/10 to-transparent blur-[120px] rounded-full pointer-events-none mix-blend-multiply dark:mix-blend-screen -z-10"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#10B981] to-[#047857] animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-slate-300">
              The Couple Todo Blog
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
            Practical advice <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#10B981] to-[#047857]">for couples.</span>
          </h1>
          <p className="mt-8 text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Guides on splitting chores, managing shared households, reducing friction,
            and finding the best tools — written for real people, not productivity robots.
          </p>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="py-20 px-6 border-b border-slate-200/50 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200 dark:to-slate-800"></div>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-4 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                Featured Article
              </p>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200 dark:to-slate-800"></div>
            </div>
            <PostCard {...featured} variant="featured" />
          </div>
        </section>
      )}

      {/* All posts */}
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-3 mb-16 justify-center">
            {BLOG_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-all ${
                  cat === "All"
                    ? "bg-gradient-to-b from-[#10B981] to-[#047857] text-white shadow-md shadow-[#10B981]/20 border border-[#047857]"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-[#10B981]/50 hover:text-[#10B981] hover:shadow-md"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>

          {allPosts.length === 0 ? (
            <div className="text-center py-32 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/20">
              <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
                Posts coming soon. Check back shortly.
              </p>
            </div>
          ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {allPosts.map((post) => (
                <PostCard key={post.slug} {...post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        headline="Ready to stop texting grocery lists?"
        subtext="Free forever. Download Couple Todo in 30 seconds."
      />
    </>
  );
}
