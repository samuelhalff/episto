import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { MarketingBody } from "./typography";

export type FaqAccordionItem = {
  id?: string;
  question: string;
  answer: string;
  /** Optional extra below the answer (e.g. a link). */
  after?: ReactNode;
};

/**
 * The single FAQ accordion of the marketing pages (pricing, help, guides):
 * plain editorial rows on a hairline divider, chevron that turns on open,
 * row of at least 48 px, visible focus ring, native details/summary (works
 * without JavaScript, answers stay in the server HTML and match the FAQPage
 * JSON-LD built from the same items). No cards, shadows or per-item icons.
 */
export function FaqAccordion({ items, large = false }: { items: FaqAccordionItem[]; large?: boolean }) {
  return (
    <div>
      {items.map((faq) => (
        <details
          key={faq.id ?? faq.question}
          id={faq.id}
          data-faq
          className="hairline group scroll-mt-24 border-t first:border-t-0"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 [&::-webkit-details-marker]:hidden">
            <MarketingBody
              as="span"
              tone="emphasis"
              className={`text-base font-semibold tracking-[-0.01em]${large ? " sm:text-lg" : ""}`}
            >
              {faq.question}
            </MarketingBody>
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[var(--app-muted)] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
            />
          </summary>
          <MarketingBody tone="soft" className="max-w-2xl pb-4 text-sm leading-7">
            {faq.answer}
          </MarketingBody>
          {faq.after}
        </details>
      ))}
    </div>
  );
}
