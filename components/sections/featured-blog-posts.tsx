import Link from "next/link";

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
    <section className="py-24 px-6 bg-slate-100/50 dark:bg-[#0B0F19] border-t border-slate-200 dark:border-slate-800/80">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#10B981] mb-3">
              From the blog
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Practical advice for couples
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-bold text-[#F05A22] hover:gap-3 transition-all"
          >
            View all articles <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-[32px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl p-8 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-1 hover:bg-white dark:hover:bg-slate-900 overflow-hidden"
            >
              <span className="inline-block self-start px-3 py-1 rounded-full text-xs font-bold bg-[#10B981]/10 text-[#10B981] mb-4">
                {post.category}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-[#F05A22] transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3 flex-1">
                {post.description}
              </p>
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                {post.readingTime}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#F05A22]"
          >
            View all articles <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
