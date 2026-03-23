import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  modifiedAt?: string;
  category: string;
  readingTime: string;
  author: string;
  ogImage?: string;
  featured?: boolean;
  relatedSlugs?: string[];
  content: string;
}

export interface BlogPostMeta extends Omit<BlogPost, "content"> {}

function estimateReadingTime(content: string): string {
  const words = content.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    publishedAt: data.publishedAt ?? new Date().toISOString().split("T")[0],
    modifiedAt: data.modifiedAt,
    category: data.category ?? "General",
    readingTime: estimateReadingTime(content),
    author: data.author ?? "Couple Todo Team",
    ogImage: data.ogImage,
    featured: data.featured ?? false,
    relatedSlugs: data.relatedSlugs ?? [],
    content,
  };
}

export function getAllPosts(): BlogPostMeta[] {
  const slugs = getAllPostSlugs();
  return slugs
    .map((slug) => {
      const post = getPostBySlug(slug);
      if (!post) return null;
      const { content: _content, ...meta } = post;
      return meta;
    })
    .filter((p): p is BlogPostMeta => p !== null)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getPostsByCategory(category: string): BlogPostMeta[] {
  return getAllPosts().filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

export function getFeaturedPost(): BlogPostMeta | null {
  return getAllPosts().find((p) => p.featured) ?? getAllPosts()[0] ?? null;
}

export function getRelatedPosts(
  currentSlug: string,
  relatedSlugs: string[]
): BlogPostMeta[] {
  if (relatedSlugs.length > 0) {
    return relatedSlugs
      .map((slug) => {
        const post = getPostBySlug(slug);
        if (!post) return null;
        const { content: _content, ...meta } = post;
        return meta;
      })
      .filter((p): p is BlogPostMeta => p !== null);
  }
  // Fallback: return 3 recent posts excluding current
  return getAllPosts()
    .filter((p) => p.slug !== currentSlug)
    .slice(0, 3);
}

export const BLOG_CATEGORIES = [
  "All",
  "Relationships",
  "Organization",
  "Apps & Tools",
  "Lifestyle",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];
