import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getAllPostSlugs, getRelatedPosts } from "@/lib/blog";
import { buildArticleMetadata } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { mdxComponents, extractHeadings } from "@/components/blog/mdx-components";
import AuthorBio from "@/components/blog/author-bio";
import TOC from "@/components/blog/toc";
import PostCard from "@/components/blog/post-card";
import CtaBanner from "@/components/sections/cta-banner";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return buildArticleMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    ogImage: post.ogImage,
    publishedAt: post.publishedAt,
    modifiedAt: post.modifiedAt,
    authorName: post.author,
  });
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const relatedPosts = getRelatedPosts(slug, post.relatedSlugs ?? []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleSchema({
              title: post.title,
              description: post.description,
              url: `/blog/${slug}`,
              imageUrl: post.ogImage,
              datePublished: post.publishedAt,
              dateModified: post.modifiedAt,
              authorName: post.author,
            }),
            breadcrumbSchema([
              { name: "Home", url: "/" },
              { name: "Blog", url: "/blog" },
              { name: post.title, url: `/blog/${slug}` },
            ]),
          ]),
        }}
      />

      {/* Article header */}
      <header className="border-b border-line bg-card px-6 pb-10 pt-32 lg:pt-40">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />

          <p className="mb-5 inline-block rounded-full bg-ember/10 px-3.5 py-1 text-sm font-bold text-ember">
            {post.category}
          </p>

          <h1 className="mb-6 max-w-4xl font-display text-display font-semibold text-balance text-ink">
            {post.title}
          </h1>
          <p className="mb-8 max-w-3xl text-lede font-medium text-pretty text-soft">{post.description}</p>
          <AuthorBio name={post.author} date={post.publishedAt} readingTime={post.readingTime} />
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12 lg:py-16">
        <div className="relative flex gap-16">
          {/* Main content */}
          <article className="min-w-0 flex-1">
            <div className="prose max-w-none">
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>
          </article>

          {/* TOC sidebar */}
          {headings.length > 0 && (
            <aside className="hidden w-64 shrink-0 xl:block">
              <TOC headings={headings} />
            </aside>
          )}
        </div>

        {/* Author bio footer */}
        <div className="mt-16 border-t border-line pt-10">
          <div className="flex items-start gap-4 rounded-3xl border border-line bg-card p-6 shadow-card">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ember font-display text-lg font-semibold italic text-white">
              {post.author.charAt(0).toUpperCase()}
            </span>
            <div>
              <p className="font-bold text-ink">{post.author}</p>
              <p className="mt-1 text-sm font-medium text-soft">
                Writing about couple organization, shared households, and the tools
                that make relationships smoother.
              </p>
            </div>
          </div>
        </div>

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-articles-heading" className="mt-16">
            <h2 id="related-articles-heading" className="mb-8 font-display text-2xl font-semibold tracking-tight text-ink">
              Related articles
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedPosts.map((p) => (
                <PostCard key={p.slug} {...p} />
              ))}
            </div>
          </section>
        )}
      </div>

      <CtaBanner />
    </>
  );
}
