"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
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
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">
          Showing all <strong className="text-slate-900">{items.length}</strong> answered Thornton
          mold questions
        </p>
        <button
          type="button"
          onClick={() => setOpenIds(allOpen ? [] : items.map((i) => i.id))}
          className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-blue-300 hover:bg-sky-50 hover:text-blue-700"
        >
          {allOpen ? "Collapse All Answers" : "Expand All 10 Answers"}
        </button>
      </div>

      <div className="space-y-3.5">
        {items.map((item, idx) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-xs transition-all hover:border-blue-200 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${item.id}`}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-50 font-display text-xs font-bold text-blue-700 ring-1 ring-blue-600/15">
                    {idx + 1}
                  </span>
                  <span className="font-display text-base font-bold text-slate-950 sm:text-lg">
                    {item.question}
                  </span>
                </div>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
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
                    <div className="border-t border-slate-100 bg-surface/60 px-6 pb-6 pt-4 sm:pl-16">
                      <div className="space-y-3 text-[15px] leading-relaxed text-slate-600">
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
