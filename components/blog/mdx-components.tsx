import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import Link from "next/link";
import type { ReactNode, AnchorHTMLAttributes } from "react";
import Callout from "./callout";
import { FEATURES } from "@/lib/constants";

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

/** Convert a heading string to a URL-safe id slug. */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ---------------------------------------------------------------------------
// Anchor link icon (shown on hover next to headings)
// ---------------------------------------------------------------------------

function AnchorIcon() {
  return (
    <span
      aria-hidden="true"
      className="ml-2 inline-block opacity-0 transition-opacity duration-150 group-hover:opacity-100 text-slate-400 hover:text-[#F05A22]"
    >
      #
    </span>
  );
}

// ---------------------------------------------------------------------------
// Custom heading renderers
// ---------------------------------------------------------------------------

function H2({ children }: { children?: ReactNode }) {
  const text = typeof children === "string" ? children : "";
  const id = slugify(text);
  return (
    <h2
      id={id}
      className="group scroll-mt-24 text-2xl font-bold text-slate-900 sm:text-3xl mt-10 mb-4"
    >
      <a href={`#${id}`} className="no-underline">
        {children}
        <AnchorIcon />
      </a>
    </h2>
  );
}

function H3({ children }: { children?: ReactNode }) {
  const text = typeof children === "string" ? children : "";
  const id = slugify(text);
  return (
    <h3
      id={id}
      className="group scroll-mt-24 text-xl font-semibold text-slate-900 mt-8 mb-3"
    >
      <a href={`#${id}`} className="no-underline">
        {children}
        <AnchorIcon />
      </a>
    </h3>
  );
}

// ---------------------------------------------------------------------------
// Smart anchor: external → new tab, internal → next/link
// ---------------------------------------------------------------------------

function SmartAnchor({
  href,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }) {
  if (!href) return <a {...rest}>{children}</a>;

  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#F05A22] underline underline-offset-2 decoration-[#F05A22]/40 hover:decoration-[#F05A22] transition-colors"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className="text-[#F05A22] underline underline-offset-2 decoration-[#F05A22]/40 hover:decoration-[#F05A22] transition-colors"
      {...rest}
    >
      {children}
    </Link>
  );
}

// ---------------------------------------------------------------------------
// InternalCTA
// ---------------------------------------------------------------------------

type FeatureSlug = (typeof FEATURES)[number]["slug"];

interface InternalCTAProps {
  feature: FeatureSlug;
}

function InternalCTA({ feature }: InternalCTAProps) {
  const found = (FEATURES as ReadonlyArray<(typeof FEATURES)[number]>).find(
    (f) => f.slug === feature
  );

  if (!found) return null;

  return (
    <aside className="not-prose my-8 overflow-hidden rounded-2xl bg-[#F05A22] px-6 py-6 text-white shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-lg font-bold leading-snug">
            {found.icon} {found.headline}
          </p>
          <p className="text-sm text-white/80 leading-relaxed max-w-md">
            {found.description}
          </p>
        </div>
        <Link
          href={`/features/${found.slug}`}
          className="inline-flex flex-shrink-0 items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#F05A22] shadow transition-all hover:bg-orange-50 hover:shadow-md active:scale-[0.98]"
        >
          Learn more →
        </Link>
      </div>
    </aside>
  );
}

// ---------------------------------------------------------------------------
// ComparisonTable
// ---------------------------------------------------------------------------

interface ComparisonTableProps {
  /** Column header labels, e.g. ["Feature", "Couple Todo", "Other Apps"] */
  headers: string[];
  /** 2-D array of cell values. First column is the feature name. */
  rows: string[][];
  /**
   * Optional: index of the "our app" column (1-based, defaults to 1).
   * That column gets the orange highlight treatment.
   */
  highlightCol?: number;
}

function ComparisonTable({
  headers,
  rows,
  highlightCol = 1,
}: ComparisonTableProps) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {headers.map((h, i) => (
              <th
                key={i}
                scope="col"
                className={[
                  "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider",
                  i === highlightCol
                    ? "bg-orange-50 text-[#F05A22]"
                    : "text-slate-500",
                ].join(" ")}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="transition-colors even:bg-slate-50/50 hover:bg-orange-50/30"
            >
              {row.map((cell, colIdx) => (
                <td
                  key={colIdx}
                  className={[
                    "px-4 py-3 align-middle",
                    colIdx === 0 ? "font-medium text-slate-800" : "text-slate-600",
                    colIdx === highlightCol ? "font-semibold text-[#F05A22]" : "",
                  ].join(" ")}
                >
                  {/* Render ✓ / ✗ with colour coding */}
                  {cell === "✓" ? (
                    <span className="font-bold text-green-600">✓</span>
                  ) : cell === "✗" ? (
                    <span className="font-bold text-red-400">✗</span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Exported components map
// ---------------------------------------------------------------------------

export const mdxComponents: MDXRemoteProps["components"] = {
  h2: H2,
  h3: H3,
  a: SmartAnchor,
  Callout,
  InternalCTA,
  ComparisonTable,
};

// ---------------------------------------------------------------------------
// extractHeadings — parses H2/H3 headings from raw MDX string
// ---------------------------------------------------------------------------

export interface HeadingEntry {
  id: string;
  text: string;
  level: number;
}

/**
 * Extracts H2 and H3 headings from a raw MDX/Markdown string.
 * Ignores headings that are inside fenced code blocks.
 */
export function extractHeadings(content: string): HeadingEntry[] {
  const headings: HeadingEntry[] = [];

  // Strip fenced code blocks so we don't pick up headings inside them
  const stripped = content.replace(/```[\s\S]*?```/g, "");

  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  let match: RegExpExecArray | null;

  while ((match = headingRegex.exec(stripped)) !== null) {
    const level = match[1].length; // 2 or 3
    const text = match[2].trim().replace(/\*\*|__|\*|_|`/g, ""); // strip inline markdown
    const id = slugify(text);
    if (id) {
      headings.push({ id, text, level });
    }
  }

  return headings;
}
