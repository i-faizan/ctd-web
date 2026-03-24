import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";

// Maps category names to a consistent color scheme for badges
const CATEGORY_COLORS: Record<string, { bg: string; text: string; hex: string }> = {
  Relationships: { bg: "bg-[#F05A22]/10", text: "text-[#F05A22] dark:text-[#F05A22]", hex: "#F05A22" },
  Organization: { bg: "bg-[#8B5CF6]/10", text: "text-[#8B5CF6] dark:text-[#8B5CF6]", hex: "#8B5CF6" },
  "Apps & Tools": { bg: "bg-[#10B981]/10", text: "text-[#10B981] dark:text-[#10B981]", hex: "#10B981" },
  Lifestyle: { bg: "bg-pink-500/10", text: "text-pink-600 dark:text-pink-400", hex: "#ec4899" },
  General: { bg: "bg-slate-500/10", text: "text-slate-600 dark:text-slate-400", hex: "#64748b" },
};

function getCategoryColors(category: string) {
  return (
    CATEGORY_COLORS[category] ?? { bg: "bg-[#F05A22]/10", text: "text-[#F05A22]", hex: "#F05A22" }
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface PostCardProps extends BlogPostMeta {
  variant?: "default" | "featured";
}

export default function PostCard({
  slug,
  title,
  description,
  publishedAt,
  category,
  readingTime,
  ogImage,
  variant = "default",
}: PostCardProps) {
  const colors = getCategoryColors(category);
  const isFeatured = variant === "featured";

  if (isFeatured) {
    return (
      <Link
        href={`/blog/${slug}`}
        className="group relative flex flex-col md:flex-row gap-8 lg:gap-12 overflow-hidden rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl p-8 md:p-12 shadow-sm transition-all duration-500 hover:shadow-2xl dark:hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-1 hover:bg-white dark:hover:bg-slate-900"
      >
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] dark:group-hover:opacity-10 transition-opacity duration-500 ease-out z-0 pointer-events-none"
          style={{ backgroundImage: `linear-gradient(to bottom right, transparent, ${colors.hex})` }}
        ></div>
        
        {/* Full-width image placeholder */}
        <div className="relative h-64 md:h-auto md:w-1/2 overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800 flex items-center justify-center shrink-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none"></div>

          {ogImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={ogImage}
              alt={title}
              className="relative z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="relative z-10 flex h-full w-full items-center justify-center transition-transform duration-700 group-hover:scale-110">
              <span className="text-6xl sm:text-8xl opacity-20">✍️</span>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className="flex flex-col justify-center relative z-10 md:w-1/2">
          <div className="mb-6">
            <span
              className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${colors.bg} ${colors.text} border border-current shadow-sm opacity-80`}
            >
              {category}
            </span>
          </div>

          <h2 className="mb-6 text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white transition-colors group-hover:text-[#10B981]">
            {title}
          </h2>
          <p className="mb-8 text-lg font-medium leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>
          <div className="flex items-center gap-4 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <span>{readingTime}</span>
            </div>
          </div>
          
          <div className="mt-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 dark:bg-slate-800 px-6 py-3 text-sm font-bold text-slate-900 dark:text-white transition-all group-hover:bg-[#10B981] group-hover:text-white">
              Read article
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </span>
          </div>
        </div>
      </Link>
    );
  }

  // Default card
  return (
    <Link
      href={`/blog/${slug}`}
      className="group relative flex flex-col justify-between rounded-[32px] sm:rounded-[40px] border border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-2xl p-6 sm:p-10 shadow-sm transition-all duration-500 hover:shadow-2xl dark:hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] hover:-translate-y-2 hover:bg-white dark:hover:bg-slate-900 overflow-hidden"
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] dark:group-hover:opacity-10 transition-opacity duration-500 ease-out z-0 pointer-events-none"
        style={{ backgroundImage: `linear-gradient(to bottom right, transparent, ${colors.hex})` }}
      ></div>

      <div className="relative z-10 flex flex-col gap-6">
        <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-[24px] sm:rounded-3xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800 flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none"></div>

          {ogImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={ogImage}
              alt={title}
              className="relative z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="relative z-10 flex h-full w-full items-center justify-center transition-transform duration-700 group-hover:scale-110">
              <span className="text-5xl opacity-20">✍️</span>
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <span
            className={`mb-4 inline-block w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${colors.bg} ${colors.text} border border-current shadow-sm opacity-80`}
          >
            {category}
          </span>

          <h3 className="mb-4 line-clamp-2 text-2xl font-extrabold tracking-tight leading-snug text-slate-900 dark:text-white transition-colors group-hover:text-[#10B981]">
            {title}
          </h3>

          <p className="mb-6 line-clamp-3 text-base sm:text-lg font-medium leading-relaxed text-slate-600 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-4 sm:mt-8 flex items-center justify-between border-t border-slate-200/50 dark:border-slate-800/80 pt-6">
        <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          <span aria-hidden="true" className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
          <span>{readingTime}</span>
        </div>
        
        <span className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white transition-all group-hover:bg-[#10B981] group-hover:text-white">
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
}

