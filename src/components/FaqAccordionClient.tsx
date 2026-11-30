"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/brickz";

export function FaqAccordionClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {FAQS.map((faq, idx) => {
        const open = openIndex === idx;
        return (
          <div
            key={faq.q}
            className={`overflow-hidden rounded-xl border transition ${
              open
                ? "border-[#1C1C1D] bg-white shadow-md"
                : "border-[#E5E5E7] bg-[#F6F6F6]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#59585D]">
                  {faq.category}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold text-[#1C1C1D]">
                  {faq.q}
                </h3>
              </div>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition ${
                  open
                    ? "bg-[#FED403] text-[#1C1C1D]"
                    : "bg-[#1C1C1D] text-white"
                }`}
              >
                {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {open && (
              <div className="border-t border-[#E5E5E7] px-6 py-5 text-sm leading-relaxed text-[#59585D]">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
