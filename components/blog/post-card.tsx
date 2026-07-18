import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";

const CATEGORY_COLORS: Record<string, string> = {
  Relationships: "var(--ember)",
  Organization: "var(--violet)",
  "Apps & Tools": "var(--leaf)",
  Lifestyle: "var(--rose)",
  General: "var(--soft)",
};

function categoryColor(category: string) {
  return CATEGORY_COLORS[category] ?? "var(--ember)";
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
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
  const accent = categoryColor(category);
  const isFeatured = variant === "featured";

  const thumb = (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-3xl bg-raise/70 ${
        isFeatured ? "h-64 shrink-0 md:h-auto md:w-1/2" : "h-48 w-full sm:h-52"
      }`}
    >
      {ogImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={ogImage}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <span aria-hidden className="font-display text-7xl italic opacity-15" style={{ color: accent }}>
          {category.charAt(0)}
        </span>
      )}
    </div>
  );

  const meta = (
    <p className="flex items-center gap-3 text-xs font-bold text-faint sm:text-sm">
      <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      <span aria-hidden className="h-1 w-1 rounded-full bg-line-strong" />
      {readingTime}
    </p>
  );

  if (isFeatured) {
    return (
      <article className="group relative flex flex-col gap-8 rounded-4xl border border-line bg-card p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-pop md:flex-row md:p-10 lg:gap-12">
        {thumb}
        <div className="relative flex flex-col justify-center md:w-1/2">
          <p
            className="mb-5 w-fit rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-widest"
            style={{ backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`, color: accent }}
          >
            {category}
          </p>
          <h2 className="mb-5 font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-ink transition-colors group-hover:text-ember md:text-4xl">
            <Link href={`/blog/${slug}`} className="after:absolute after:inset-0">
              {title}
            </Link>
          </h2>
          <p className="mb-7 text-lg font-medium leading-relaxed text-soft">{description}</p>
          {meta}
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col rounded-[1.75rem] border border-line bg-card p-6 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-pop sm:p-7">
      {thumb}
      <p
        className="mb-3 mt-6 w-fit rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest"
        style={{ backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`, color: accent }}
      >
        {category}
      </p>
      <h3 className="mb-3 line-clamp-2 font-display text-xl font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-ember sm:text-2xl">
        <Link href={`/blog/${slug}`} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
      <p className="mb-6 line-clamp-3 flex-1 font-medium leading-relaxed text-soft">{description}</p>
      <div className="flex items-center justify-between border-t border-line pt-5">
        {meta}
        <span
          aria-hidden
          className="text-ember transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </div>
    </article>
  );
}
