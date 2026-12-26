"use client";

import { useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faqs";
import { HeadingReveal } from "@/components/motion/StaggerReveal";
import { FadeInSection } from "@/components/motion/FadeInSection";

interface FaqAccordionProps {
  faqs: FaqItem[];
  heading?: string;
  subtitle?: string;
  bgClassName?: string;
}

export function FaqAccordion({
  faqs,
  heading = "Frequently Asked Questions",
  subtitle = "Quick answers about booking a cab in Mangalore with TSM Travels.",
  bgClassName = "bg-mist",
}: FaqAccordionProps) {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`${bgClassName} py-14 sm:py-18`}
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <HeadingReveal className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-heading text-2xl font-bold text-ink sm:text-[32px]"
            >
              {heading}
            </h2>
            <p className="mt-2 max-w-[42ch] text-base text-ink-muted">
              {subtitle}
            </p>
          </HeadingReveal>

          <FadeInSection className="lg:col-span-8">
            <div className="divide-y divide-border-subtle overflow-hidden rounded-2xl border border-transparent bg-white shadow-[var(--shadow-card)]">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${idx}`;
                const buttonId = `faq-button-${idx}`;

                return (
                  <div key={item.question}>
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-ink transition-colors hover:bg-mist/55 sm:px-6"
                      >
                        <span>{item.question}</span>
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border-subtle transition-colors ${
                            isOpen
                              ? "border-navy-950 bg-navy-950 text-white"
                              : "bg-white text-navy-950"
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown
                            strokeWidth={2}
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: 0.22,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 pt-0.5 text-sm leading-relaxed text-ink-muted sm:px-6 sm:text-base">
                            {item.answer}
                          </p>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
