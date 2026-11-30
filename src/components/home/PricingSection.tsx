"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowUpRight } from "lucide-react";
import { PRICING_PLANS } from "@/data/brickz";

export function PricingSection() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="bg-[#F6F6F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
            <span className="h-2 w-2 rounded-full bg-[#FED403]" />
            Our Flexible Pricing Plan
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl lg:text-[44px]">
            Affordable Solutions For Every Project
          </h2>
          <p className="mt-3 text-base text-[#59585D]">
            Transparent pre-construction, consulting, and turnkey management
            tiers scaled for residential, commercial, and industrial builds.
          </p>

          {/* Toggle */}
          <div className="mt-7 inline-flex items-center rounded-lg border border-[#E5E5E7] bg-white p-1.5">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`rounded-md px-5 py-2 text-sm font-semibold transition ${
                !yearly
                  ? "bg-[#1C1C1D] text-white"
                  : "text-[#59585D] hover:text-[#1C1C1D]"
              }`}
            >
              Monthly Retainer
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`flex items-center gap-2 rounded-md px-5 py-2 text-sm font-semibold transition ${
                yearly
                  ? "bg-[#1C1C1D] text-white"
                  : "text-[#59585D] hover:text-[#1C1C1D]"
              }`}
            >
              <span>Annual Program</span>
              <span className="rounded bg-[#FED403] px-1.5 py-0.5 text-[11px] font-bold text-[#1C1C1D]">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            const featured = Boolean(plan.featured);
            return (
              <div
                key={plan.name}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 transition hover:-translate-y-1 ${
                  featured
                    ? "border-[#1C1C1D] bg-[#1C1C1D] text-white shadow-2xl"
                    : "border-[#E5E5E7] bg-white text-[#1C1C1D] shadow-xs"
                }`}
              >
                {featured && (
                  <span className="absolute -top-3.5 right-8 rounded-full bg-[#FED403] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      featured ? "text-neutral-300" : "text-[#59585D]"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1 border-b border-current/10 pb-6">
                    <span className="font-display text-5xl font-bold">
                      ${price}
                    </span>
                    <span
                      className={`text-sm ${
                        featured ? "text-neutral-400" : "text-[#59585D]"
                      }`}
                    >
                      / month
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 text-sm"
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            featured
                              ? "bg-[#FED403] text-[#1C1C1D]"
                              : "bg-[#FED403]/25 text-[#1C1C1D]"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span
                          className={featured ? "text-neutral-200" : "text-[#313131]"}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link
                    href="/appointment"
                    className={
                      featured ? "btn-brickz w-full" : "btn-brickz-dark w-full"
                    }
                  >
                    Choose {plan.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
