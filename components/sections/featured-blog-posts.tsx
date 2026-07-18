import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

interface PostSummary {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
}

interface FeaturedBlogPostsProps {
  posts: PostSummary[];
}

export default function FeaturedBlogPosts({ posts }: FeaturedBlogPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="blog-heading" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-leaf">From the blog</p>
            <h2 id="blog-heading" className="font-display text-display font-semibold text-ink">
              Practical advice
              <br />
              <span className="text-soft">for two.</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden items-center gap-2 font-bold text-ember transition-all hover:gap-3 sm:inline-flex"
          >
            View all articles <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {posts.map((post) => (
            <StaggerItem key={post.slug} className="h-full">
              <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-line bg-card p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop">
                <p className="mb-4 self-start rounded-full bg-leaf/10 px-3 py-1 text-xs font-bold text-leaf">
                  {post.category}
                </p>
                <h3 className="mb-3 font-display text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-ember">
                  <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                    {post.title}
                  </Link>
                </h3>
                <p className="mb-6 flex-1 text-sm font-medium leading-relaxed text-soft">
                  {post.description}
                </p>
                <p className="flex items-center justify-between text-xs font-bold text-faint">
                  {post.readingTime}
                  <span aria-hidden className="text-ember transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-10 text-center sm:hidden">
          <Link href="/blog" className="inline-flex items-center gap-2 font-bold text-ember">
            View all articles <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
