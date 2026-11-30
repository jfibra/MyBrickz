"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/brickz";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      className="relative overflow-hidden bg-white py-20 lg:py-28"
      style={{
        backgroundImage: "url('/images/brickz/testimonial-bg-shape.png')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right center",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Visual + 98% Satisfaction Badge */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brickz/image0022.jpg"
                alt="Brickz Satisfied Construction Clients"
                className="h-[440px] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-6 rounded-xl bg-[#1C1C1D] p-6 text-white shadow-xl">
              <div className="font-display text-5xl leading-none font-bold text-[#FED403]">
                98%
              </div>
              <div className="mt-1.5 text-sm font-medium text-neutral-300">
                Customers Satisfaction
              </div>
            </div>
          </div>

          {/* Right Testimonial Slider */}
          <div className="lg:col-span-7 lg:pl-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Our Clients Testimonials
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl lg:text-[44px]">
              What Our Customers Say?
            </h2>

            <div className="mt-8 rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-block rounded-full bg-[#FED403] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                  {current.topic}
                </span>
                <div className="flex items-center gap-1 text-[#FED403]">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-[#FED403]" />
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <Quote className="hidden h-9 w-9 shrink-0 text-[#FED403] sm:block" />
                <p className="text-lg leading-relaxed font-medium text-[#1C1C1D]">
                  &ldquo;{current.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E7] pt-6">
                <div className="flex items-center gap-4">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-[#FED403]"
                  />
                  <div>
                    <div className="font-display text-lg font-bold text-[#1C1C1D]">
                      {current.name}
                    </div>
                    <div className="text-sm text-[#59585D]">
                      {current.role}, {current.company}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E7] bg-white text-[#1C1C1D] transition hover:border-[#1C1C1D] hover:bg-[#1C1C1D] hover:text-white"
                  >
                    <ChevronLeft className="h-4.5 w-4.5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E7] bg-white text-[#1C1C1D] transition hover:border-[#1C1C1D] hover:bg-[#1C1C1D] hover:text-white"
                  >
                    <ChevronRight className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
