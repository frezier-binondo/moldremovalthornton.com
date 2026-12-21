"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { FaqItem } from "@/data/faq-contact-data";
import { renderTextParts } from "./RichContent";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(items.map((i) => i.id));

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpen = openIds.length === items.length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink-950 pb-4">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink-700">
          Index // {items.length} Answered Thornton Questions
        </p>
        <button
          type="button"
          onClick={() => setOpenIds(allOpen ? [] : items.map((i) => i.id))}
          className="rounded-full border-2 border-ink-950 bg-sand-100 px-4 py-1.5 font-mono text-xs font-bold text-ink-950 transition-colors hover:bg-amber-300"
        >
          {allOpen ? "Collapse All Answers" : "Expand All 10 Answers"}
        </button>
      </div>

      <div className="divide-y-2 divide-ink-950/15 border-b-2 border-ink-950">
        {items.map((item, idx) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div key={item.id} className="bg-transparent">
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                className="group flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-md border border-ink-950 bg-amber-300 font-mono text-xs font-bold text-ink-950">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-lg font-bold text-ink-950 group-hover:text-copper-600 sm:text-xl">
                    {item.question}
                  </span>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink-950 bg-white text-ink-950 transition-colors group-hover:bg-ink-950 group-hover:text-amber-300">
                  {isOpen ? (
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`panel-${item.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 pl-0 sm:pl-13">
                      <div className="space-y-3 rounded-2xl border border-ink-950/12 bg-white p-5 text-[15.5px] leading-relaxed text-ink-800">
                        {item.answer.map((para, pIdx) => (
                          <p key={pIdx}>{renderTextParts(para)}</p>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
