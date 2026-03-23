"use client";

import { useEffect, useRef, useState } from "react";

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TOCProps {
  headings: Heading[];
}

export default function TOC({ headings }: TOCProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (headings.length === 0) return;

    // Track which headings are currently intersecting
    const visibleHeadings = new Map<string, number>();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleHeadings.set(entry.target.id, entry.intersectionRatio);
        });

        // Pick the heading with the highest intersection ratio that is > 0
        // Fall back to the last scrolled-past heading when none are visible
        let topVisible = "";
        let topRatio = 0;

        visibleHeadings.forEach((ratio, id) => {
          if (ratio > topRatio) {
            topRatio = ratio;
            topVisible = id;
          }
        });

        if (topVisible) {
          setActiveId(topVisible);
        }
      },
      {
        // Fire when a heading enters/leaves the top 20% of the viewport
        rootMargin: "-80px 0px -75% 0px",
        threshold: [0, 1],
      }
    );

    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observerRef.current!.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, [headings]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // Update active manually so it feels instant
      setActiveId(id);
      // Close mobile panel after clicking
      setIsOpen(false);
    }
  };

  if (headings.length === 0) return null;

  const tocList = (
    <ul className="space-y-0.5" role="list">
      {headings.map(({ id, text, level }) => {
        const isActive = activeId === id;
        const isH3 = level === 3;

        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => handleClick(e, id)}
              className={[
                "block rounded-md py-1 text-sm transition-colors duration-150 leading-snug",
                isH3 ? "pl-4 text-[0.8125rem]" : "pl-2",
                isActive
                  ? "font-semibold text-[#F05A22]"
                  : "text-slate-500 hover:text-slate-900",
              ].join(" ")}
              aria-current={isActive ? "location" : undefined}
            >
              {/* Active indicator bar */}
              <span className="flex items-center gap-2">
                {!isH3 && (
                  <span
                    className={[
                      "inline-block h-4 w-0.5 rounded-full flex-shrink-0 transition-colors duration-150",
                      isActive ? "bg-[#F05A22]" : "bg-transparent",
                    ].join(" ")}
                    aria-hidden="true"
                  />
                )}
                {text}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {/* ── Desktop: sticky sidebar ── */}
      <nav
        aria-label="Table of contents"
        className="hidden xl:block sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          On this page
        </p>
        {tocList}
      </nav>

      {/* ── Mobile: collapsible panel ── */}
      <nav
        aria-label="Table of contents"
        className="xl:hidden mb-8 rounded-xl border border-slate-200 bg-white"
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-slate-700"
        >
          <span className="flex items-center gap-2">
            <span className="text-[#F05A22]" aria-hidden="true">☰</span>
            On this page
          </span>
          <svg
            className={[
              "h-4 w-4 text-slate-400 transition-transform duration-200",
              isOpen ? "rotate-180" : "",
            ].join(" ")}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {isOpen && (
          <div className="border-t border-slate-100 px-4 pb-4 pt-3">
            {tocList}
          </div>
        )}
      </nav>
    </>
  );
}
