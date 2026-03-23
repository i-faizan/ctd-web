import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getAllPosts, getFeaturedPost, BLOG_CATEGORIES } from "@/lib/blog";
import { breadcrumbSchema } from "@/lib/schema";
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
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Blog", url: "/blog" },
            ])
          ),
        }}
      />

      {/* Header */}
      <section className="bg-white dark:bg-[#0A0A0A] pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#F05A22] font-semibold text-sm uppercase tracking-wider mb-4">
            The Couple Todo Blog
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6">
            Practical advice for couples
          </h1>
          <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] max-w-2xl mx-auto">
            Guides on splitting chores, managing shared households, reducing friction,
            and finding the best tools — written for real couples, not productivity gurus.
          </p>
        </div>
      </section>

      {/* Featured post */}
      {featured && (
        <section className="py-12 px-4 border-b border-[#E2E8F0] dark:border-[#222226]">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-semibold text-[#F05A22] uppercase tracking-wider mb-6">
              Featured
            </p>
            <PostCard {...featured} variant="featured" />
          </div>
        </section>
      )}

      {/* All posts */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {BLOG_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                  cat === "All"
                    ? "bg-[#F05A22] text-white"
                    : "bg-[#F1F5F9] dark:bg-[#1E1E22] text-[#64748B] dark:text-[#A1A1AA] hover:bg-[#F05A22]/10 hover:text-[#F05A22]"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>

          {allPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#64748B] dark:text-[#A1A1AA] text-lg">
                Posts coming soon. Check back shortly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
