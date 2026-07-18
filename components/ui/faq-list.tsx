import { Reveal } from "@/components/motion";

interface FaqItem {
  question: string;
  answer: string;
}

/** Native-details FAQ accordion — interactive with zero JS, crawlable answers. */
export function FaqList({ items, heading = "Frequently asked questions" }: { items: FaqItem[]; heading?: string }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="faq-heading" className="border-t border-line bg-card py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Reveal className="mb-12 text-center">
          <h2 id="faq-heading" className="font-display text-title font-semibold text-ink">
            {heading}
          </h2>
        </Reveal>
        <div className="flex flex-col gap-4">
          {items.map((item, i) => (
            <Reveal key={item.question} delay={i * 0.05}>
              <details className="group rounded-3xl border border-line bg-paper shadow-card transition-shadow open:shadow-pop">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
                    {item.question}
                  </h3>
                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-raise text-ember transition-transform duration-300 group-open:rotate-45"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="px-6 pb-6 font-medium leading-relaxed text-soft">{item.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
