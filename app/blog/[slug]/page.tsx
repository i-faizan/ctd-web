import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getAllPostSlugs, getRelatedPosts } from "@/lib/blog";
import { buildArticleMetadata } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { mdxComponents, extractHeadings } from "@/components/blog/mdx-components";
import AuthorBio from "@/components/blog/author-bio";
import TOC from "@/components/blog/toc";
import PostCard from "@/components/blog/post-card";
import CtaBanner from "@/components/sections/cta-banner";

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

      <div className="pt-20 pb-4 px-4 bg-white dark:bg-[#0A0A0A] border-b border-[#E2E8F0] dark:border-[#222226]">
        <div className="max-w-5xl mx-auto">
          <nav className="flex items-center gap-2 text-sm text-[#64748B] mb-8">
            <Link href="/" className="hover:text-[#F05A22]">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#F05A22]">Blog</Link>
            <span>/</span>
            <span className="text-[#0F172A] dark:text-white line-clamp-1">{post.title}</span>
          </nav>

          <div className="mb-4">
            <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-[#F05A22]/10 text-[#F05A22]">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-[#0F172A] dark:text-white leading-tight mb-6 max-w-4xl">
            {post.title}
          </h1>
          <p className="text-xl text-[#64748B] dark:text-[#A1A1AA] mb-8 max-w-3xl">
            {post.description}
          </p>
          <AuthorBio
            name={post.author}
            date={post.publishedAt}
            readingTime={post.readingTime}
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex gap-16 relative">
          {/* Main content */}
          <article className="flex-1 min-w-0">
            <div className="prose max-w-none">
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>
          </article>

          {/* TOC sidebar */}
          {headings.length > 0 && (
            <aside className="hidden xl:block w-64 flex-shrink-0">
              <TOC headings={headings} />
            </aside>
          )}
        </div>

        {/* Author bio footer */}
        <div className="mt-16 pt-8 border-t border-[#E2E8F0] dark:border-[#222226]">
          <div className="flex items-start gap-4 bg-[#F8FAFC] dark:bg-[#121214] rounded-2xl p-6">
            <div className="w-12 h-12 rounded-full bg-[#F05A22] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              {post.author.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-[#0F172A] dark:text-white">{post.author}</p>
              <p className="text-sm text-[#64748B] dark:text-[#A1A1AA]">
                Writing about couple organization, shared households, and the tools that make relationships smoother.
              </p>
            </div>
          </div>
        </div>

        {/* Related posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white mb-8">
              Related articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((p) => (
                <PostCard key={p.slug} {...p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <CtaBanner />
    </>
  );
}
