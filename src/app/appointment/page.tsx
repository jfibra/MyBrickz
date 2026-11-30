"use client";

import React, { useState } from "react";
import { Calendar, Clock, CheckCircle2, ArrowUpRight, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfficesStrip } from "@/components/OfficesStrip";
import { SERVICES } from "@/data/brickz";

export default function AppointmentPage() {
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <>
      <PageBanner
        title="Book an Appointment"
        breadcrumb="Appointment"
        background="/images/brickz/inner_banner_06.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Free Pre-Construction Consultation
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
                Schedule Your Site Walk or Project Estimate
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#59585D]">
                Meet with a licensed Brickz Project Director to review site
                feasibility, preliminary budgets, and construction timelines.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Calendar,
                    title: "Flexible Consultation Slots",
                    desc: "On-site walkthroughs or virtual BIM blueprint reviews Monday through Saturday.",
                  },
                  {
                    icon: Clock,
                    title: "24-Hour Confirmation",
                    desc: "Receive calendar confirmation and a dedicated estimator assigned to your sector.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Confidential NDA Ready",
                    desc: "Your architectural plans, budgets, and land acquisitions remain strictly private.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-[#E5E5E7] bg-[#F6F6F6] p-5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FED403] text-[#1C1C1D]">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#1C1C1D]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#59585D]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-8 sm:p-10">
                <h3 className="font-display text-2xl font-bold text-[#1C1C1D]">
                  Request Your Free Quote &amp; Consultation
                </h3>

                {booked ? (
                  <div className="mt-8 rounded-xl border border-[#FED403] bg-white p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#1C1C1D]" />
                    <h4 className="mt-4 font-display text-2xl font-bold text-[#1C1C1D]">
                      Appointment Requested!
                    </h4>
                    <p className="mt-2 text-sm text-[#59585D]">
                      Our pre-construction director has received your request
                      and will confirm your time slot shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBooked(false)}
                      className="btn-brickz mt-6"
                    >
                      Book Another Consultation
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="John Carter"
                          className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="john@company.com"
                          className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 012-3456"
                          className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                          Service Required
                        </label>
                        <select className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]">
                          {SERVICES.map((s) => (
                            <option key={s.slug}>{s.title}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          required
                          className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                          Estimated Budget
                        </label>
                        <select className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]">
                          <option>$100K – $500K</option>
                          <option>$500K – $2M</option>
                          <option>$2M – $10M</option>
                          <option>$10M+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                        Project Details
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Describe your site location, building type, square footage, and target timeline..."
                        className="w-full rounded-md border border-[#E5E5E7] bg-white px-4 py-3 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D]"
                      />
                    </div>

                    <button type="submit" className="btn-brickz w-full py-4 text-base">
                      Confirm Appointment Request
                      <ArrowUpRight className="h-4.5 w-4.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <OfficesStrip />
    </>
  );
}
