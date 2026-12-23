"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { FAQItem } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface FAQAccordionProps {
  items: FAQItem[];
  locale: Locale;
  categoryLabels: Record<FAQItem["category"], string>;
}

export function FAQAccordion({
  items,
  locale,
  categoryLabels,
}: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y editorial-rule border-y editorial-rule bg-soft-white">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id} className="px-5 sm:px-6">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(item.id)}
                className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-coffee-brown"
              >
                <span className="flex flex-col gap-2 pr-2">
                  <Badge variant="outline" className="w-fit text-[10px]">
                    {categoryLabels[item.category]}
                  </Badge>
                  <span className="font-display text-base font-medium leading-snug text-espresso sm:text-lg">
                    {item.question[locale]}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`mt-1 h-5 w-5 shrink-0 text-coffee-brown transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm leading-relaxed text-ink-secondary sm:text-base"
            >
              {item.answer[locale]}
            </div>
          </div>
        );
      })}
    </div>
  );
}
