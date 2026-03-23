import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";

// Maps category names to a consistent color scheme for badges
const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  Relationships: { bg: "bg-pink-100", text: "text-pink-700" },
  Organization: { bg: "bg-blue-100", text: "text-blue-700" },
  "Apps & Tools": { bg: "bg-purple-100", text: "text-purple-700" },
  Lifestyle: { bg: "bg-green-100", text: "text-green-700" },
  General: { bg: "bg-slate-100", text: "text-slate-600" },
};

function getCategoryColors(category: string) {
  return (
    CATEGORY_COLORS[category] ?? { bg: "bg-orange-100", text: "text-[#F05A22]" }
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
        className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      >
        {/* Full-width image placeholder */}
        <div className="relative h-56 w-full overflow-hidden bg-gradient-to-br from-orange-50 to-orange-100 sm:h-72">
          {ogImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={ogImage}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-6xl opacity-20">✍️</span>
            </div>
          )}
          {/* Category badge overlaid on image */}
          <div className="absolute left-4 top-4">
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colors.bg} ${colors.text}`}
            >
              {category}
            </span>
          </div>
        </div>

        {/* Card body */}
        <div className="p-6">
          <h2 className="mb-2 line-clamp-2 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#F05A22] sm:text-2xl">
            {title}
          </h2>
          <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-500 sm:text-base">
            {description}
          </p>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
            <span aria-hidden="true">·</span>
            <span>{readingTime}</span>
          </div>
        </div>
      </Link>
    );
  }

  // Default card
  return (
    <Link
      href={`/blog/${slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      {/* Optional image strip */}
      {ogImage && (
        <div className="relative h-40 w-full overflow-hidden bg-orange-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ogImage}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category badge */}
        <span
          className={`mb-3 inline-block w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors.bg} ${colors.text}`}
        >
          {category}
        </span>

        {/* Title */}
        <h3 className="mb-2 line-clamp-2 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#F05A22] sm:text-lg">
          {title}
        </h3>

        {/* Description */}
        <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-500">
          {description}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-400">
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime}</span>
        </div>
      </div>
    </Link>
  );
}
