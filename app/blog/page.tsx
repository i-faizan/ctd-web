import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getAllPosts, getFeaturedPost } from "@/lib/blog";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/schema";
import PostCard from "@/components/blog/post-card";
import CtaBanner from "@/components/sections/cta-banner";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = buildMetadata({
  title: "Blog — Couple Todo",
  description:
    "Practical advice on shared household management, chore division, couple communication, and the best apps for couples. Written for real couples.",
  path: "/blog",
});

export default function BlogPage() {
  const allPosts = getAllPosts();
  const featured = getFeaturedPost();
  const rest = featured ? allPosts.filter((p) => p.slug !== featured.slug) : allPosts;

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

      <PageHero
        eyebrow="The Couple Todo blog"
        accent="var(--leaf)"
        title={
          <>
            Advice for running
            <br />
            <em className="underline-swash italic text-leaf">one life, together.</em>
          </>
        }
        lede="Guides on splitting chores, managing a shared household, reducing friction, and finding the right tools — written for real people, not productivity robots."
      />

      {/* Featured post */}
      {featured && (
        <section aria-label="Featured article" className="pb-16">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <Reveal>
              <PostCard {...featured} variant="featured" />
            </Reveal>
          </div>
        </section>
      )}

      {/* All posts */}
      <section aria-label="All articles" className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          {rest.length === 0 && !featured ? (
            <div className="rounded-3xl border border-dashed border-line-strong bg-card py-28 text-center">
              <p className="font-display text-xl italic text-soft">Posts coming soon. Check back shortly.</p>
            </div>
          ) : (
            <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {rest.map((post) => (
                <StaggerItem key={post.slug} className="h-full">
                  <PostCard {...post} />
                </StaggerItem>
              ))}
            </Stagger>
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
