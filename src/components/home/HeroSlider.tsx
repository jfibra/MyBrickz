"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  HardHat,
  Compass,
} from "lucide-react";
import { HERO_SLIDES, HERO_HIGHLIGHTS } from "@/data/brickz";

const HIGHLIGHT_ICONS = [ShieldCheck, Compass, HardHat];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[current];

  return (
    <section className="relative bg-[#1C1C1D]">
      {/* Hero Banner */}
      <div className="relative min-h-[620px] overflow-hidden lg:min-h-[720px]">
        {HERO_SLIDES.map((item, idx) => (
          <div
            key={item.title}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === current ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1D]/92 via-[#1C1C1D]/72 to-[#1C1C1D]/35" />
          </div>
        ))}

        <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6 lg:min-h-[720px] lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#FED403]/45 bg-[#FED403]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              {slide.badge}
            </div>

            <h1 className="font-display text-4xl leading-[1.06] font-bold text-white sm:text-6xl lg:text-7xl">
              {slide.title}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg">
              {slide.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href={slide.ctaHref} className="btn-brickz px-7 py-4 text-base">
                {slide.ctaLabel}
                <ArrowUpRight className="h-4.5 w-4.5" />
              </Link>
              <Link
                href={slide.secondaryHref}
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-7 py-4 text-base font-semibold text-white backdrop-blur-xs transition hover:border-[#FED403] hover:bg-[#FED403] hover:text-[#1C1C1D]"
              >
                {slide.secondaryLabel}
                <ArrowUpRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>

          {/* Slide Controls */}
          <div className="mt-12 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === current
                      ? "w-10 bg-[#FED403]"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setCurrent(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                aria-label="Previous slide"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white backdrop-blur-xs transition hover:border-[#FED403] hover:bg-[#FED403] hover:text-[#1C1C1D]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-white/25 bg-white/10 text-white backdrop-blur-xs transition hover:border-[#FED403] hover:bg-[#FED403] hover:text-[#1C1C1D]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Feature Highlights Bar */}
      <div className="border-t border-white/10 bg-[#1C1C1D]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {HERO_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx];
            return (
              <div
                key={item.title}
                className="group flex items-start gap-4 py-7 transition md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#FED403] text-[#1C1C1D] transition group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#FED403]">
                      {item.number}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
