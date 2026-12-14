"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/Reveal";

/**
 * 9. Accessible FAQ Accordion
 * Keyboard-navigable buttons with aria-expanded and aria-controls.
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            {clinicConfig.faqSection.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {clinicConfig.faqSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {clinicConfig.faqSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-10 space-y-3">
          {clinicConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const buttonId = `faq-trigger-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <Reveal key={faq.question} delayMs={idx * 40}>
                <div
                  className={`overflow-hidden rounded-2xl border shadow-xs transition-colors ${
                    isOpen
                      ? "border-primary/35 bg-primary/[0.06]"
                      : "border-primary/20 bg-primary/[0.03]"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleIndex(idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-primary/[0.06] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-6 sm:py-5 sm:text-base"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="border-t border-primary/15 bg-white/80 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600 sm:px-6"
                  >
                    {faq.answer}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
