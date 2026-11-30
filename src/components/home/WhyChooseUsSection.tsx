"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    id: "construction",
    label: "Construction Quality",
    image: "/images/brickz/post_02.jpg",
    summary:
      "Every structural pour, steel weld, and waterproofing detail is verified against our 120-point digital QA inspection checklist before concealment.",
  },
  {
    id: "process",
    label: "Process Quality",
    image: "/images/brickz/post_01.jpg",
    summary:
      "Integrated 4D BIM scheduling, open-book subcontractor procurement, and weekly executive dashboards eliminate surprises from day one.",
  },
  {
    id: "safety",
    label: "Safety & Trust Quality",
    image: "/images/brickz/post_04.jpg",
    summary:
      "OSHA-30 site leadership, daily safety huddles, and industry-leading EMR scores protect workers, adjacent properties, and client investments.",
  },
];

const CHECKS = [
  "Outstanding Performance",
  "Strategy Meets Technology",
  "Global Support Network",
  "Exceptional Communication",
  "Certified Engineering Talent",
  "24/7 Site Telemetry & Support",
];

export function WhyChooseUsSection() {
  const [active, setActive] = useState("construction");
  const current = PILLARS.find((p) => p.id === active) ?? PILLARS[0];

  return (
    <section
      className="relative overflow-hidden bg-[#1C1C1D] py-20 text-white lg:py-28"
      style={{
        backgroundImage: "url('/images/brickz/choose-bg1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[#1C1C1D]/90" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Why Choose Us
            </span>
            <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-white sm:text-4xl lg:text-[44px]">
              Your Trusted Construction Partner
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-300">
              We believe every site and architectural vision is unique—our
              engineering approach is never one-size-fits-all.
            </p>

            {/* Pillar Selector */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActive(p.id)}
                  className={`rounded-md px-4 py-2.5 text-sm font-semibold transition ${
                    active === p.id
                      ? "bg-[#FED403] text-[#1C1C1D]"
                      : "border border-white/15 bg-white/5 text-neutral-200 hover:border-[#FED403]/50"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <p className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5 text-sm leading-relaxed text-neutral-200">
              {current.summary}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {CHECKS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-neutral-200"
                >
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#FED403]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/work-process" className="btn-brickz">
                Explore Our Process
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Dynamic Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/15">
              <img
                src={current.image}
                alt={current.label}
                className="h-[440px] w-full object-cover transition duration-500 lg:h-[520px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1C1D] via-[#1C1C1D]/60 to-transparent p-6">
                <span className="inline-block rounded bg-[#FED403] px-3 py-1 text-xs font-bold uppercase text-[#1C1C1D]">
                  {current.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
