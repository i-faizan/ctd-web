"use client";

import { useState } from "react";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={[
        "shrink-0 transition-transform duration-300",
        open ? "rotate-180" : "rotate-0",
      ].join(" ")}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export function Accordion({ items, className = "" }: AccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <div className={["divide-y divide-slate-200 dark:divide-slate-800", className].filter(Boolean).join(" ")}>
      {items.map((item, index) => {
        const isOpen = openIndexes.has(index);
        const itemId = `accordion-item-${index}`;
        const headingId = `${itemId}-heading`;
        const panelId = `${itemId}-panel`;

        return (
          <div key={index} className="group">
            <h3>
              <button
                id={headingId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-slate-900 dark:text-white transition-colors duration-150 hover:text-[#F05A22] dark:hover:text-[#F05A22] focus-visible:outline-none focus-visible:text-[#F05A22]"
              >
                <span>{item.question}</span>
                <ChevronIcon open={isOpen} />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={headingId}
              className={[
                "overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0",
              ].join(" ")}
            >
              <p className="pb-5 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
