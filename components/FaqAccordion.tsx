"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { TourFaq } from "@/lib/types";

export function FaqAccordion({ faqs }: { faqs: TourFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-sand-200 overflow-hidden rounded-2xl border border-sand-200 bg-white">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-sand-50"
            >
              <span className="font-display text-sm font-semibold text-charcoal sm:text-base">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-amberx transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm leading-relaxed text-charcoal/70">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
