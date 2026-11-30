"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

const TABS = [
  {
    id: "mission",
    label: "Mission",
    text: "Our mission is to engineer durable, sustainable structures through disciplined project governance, innovative BIM technology, and an uncompromising zero-incident safety culture.",
    bullets: ["Structural Safety & Code Compliance", "On-Time Milestone Governance"],
    image: "/images/brickz/about_tab00001.jpg",
  },
  {
    id: "vision",
    label: "Vision",
    text: "Our vision is to be the most trusted and impactful modern construction firm globally—recognized for transforming skylines and resilient civil infrastructure.",
    bullets: ["Net-Zero & LEED Gold Leadership", "Long-Term Client Partnerships"],
    image: "/images/brickz/tab_01.jpg",
  },
  {
    id: "values",
    label: "Core Value",
    text: "Every beam, foundation, and finish reflects our core values: transparent communication, master craftsmanship, and accountability from pre-construction to warranty.",
    bullets: ["Open-Book Cost Transparency", "Master Trade Craftsmanship"],
    image: "/images/brickz/tab_02.jpg",
  },
];

export function AboutSection() {
  const [active, setActive] = useState("mission");
  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Image + 25 Years Badge */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-2xl">
              <img
                src="/images/brickz/hm_00002.jpg"
                alt="Brickz Construction Engineering Team"
                className="h-[460px] w-full object-cover lg:h-[540px]"
              />
            </div>

            <div className="absolute right-6 -bottom-6 rounded-xl bg-[#FED403] p-6 text-[#1C1C1D] shadow-xl sm:right-8">
              <div className="font-display text-5xl leading-none font-bold">
                25+
              </div>
              <div className="mt-1.5 text-sm font-semibold">
                Years Of Experience
              </div>
            </div>
          </div>

          {/* Right Content + Interactive Tabs */}
          <div className="lg:col-span-7 lg:pl-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              About Brickz Construction
            </span>

            <h2 className="mt-3 font-display text-3xl leading-tight font-bold text-[#1C1C1D] sm:text-4xl lg:text-[44px]">
              Experts Modern Construction Service &amp; Solutions
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#59585D]">
              Our engineering and pre-construction teams turn complex
              architectural blueprints into resilient commercial, residential,
              and civil landmarks that perform for generations.
            </p>

            {/* Tabs */}
            <div className="mt-7 flex flex-wrap gap-2 border-b border-[#E5E5E7] pb-4">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActive(tab.id)}
                  className={`rounded-md px-5 py-2.5 text-sm font-semibold transition ${
                    active === tab.id
                      ? "bg-[#1C1C1D] text-white"
                      : "bg-[#F6F6F6] text-[#313131] hover:bg-[#FED403] hover:text-[#1C1C1D]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Active Tab Body */}
            <div className="mt-6 grid items-center gap-6 sm:grid-cols-12">
              <div className="overflow-hidden rounded-xl sm:col-span-5">
                <img
                  src={current.image}
                  alt={current.label}
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="sm:col-span-7">
                <p className="text-sm leading-relaxed text-[#59585D]">
                  {current.text}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {current.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#1C1C1D]"
                    >
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#FED403] fill-[#1C1C1D]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/about-us" className="btn-brickz">
                Discover More
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/mission-vision"
                className="text-sm font-semibold text-[#1C1C1D] underline decoration-[#FED403] decoration-2 underline-offset-4 transition hover:text-[#59585D]"
              >
                Explore Mission &amp; Vision
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
