"use client";

import React, { useState } from "react";
import { Phone, Clock, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/brickz";

export function HomeContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      className="relative overflow-hidden bg-[#1C1C1D] py-20 text-white lg:py-28"
      style={{
        backgroundImage: "url('/images/brickz/contact_bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[#1C1C1D]/90" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Info + Van Graphic */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Let&apos;s Work Together
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Your Trusted Partner in Construction.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              Share your project drawings, timeline, or renovation goals. Our
              estimating engineers respond within one business day with a clear
              action plan.
            </p>

            <div className="mt-7 space-y-4">
              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FED403] text-[#1C1C1D]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Phone Number
                  </div>
                  <a
                    href={`tel:${SITE_INFO.phone}`}
                    className="mt-0.5 block font-display text-lg font-bold text-white hover:text-[#FED403]"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FED403] text-[#1C1C1D]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Opening Hours
                  </div>
                  <div className="mt-0.5 font-medium text-white">
                    {SITE_INFO.hours}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FED403] text-[#1C1C1D]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Office Location
                  </div>
                  <div className="mt-0.5 text-sm text-white">
                    {SITE_INFO.address}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 hidden sm:block">
              <img
                src="/images/brickz/van.png"
                alt="Brickz Fleet Van"
                className="h-28 w-auto object-contain"
              />
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white p-8 text-[#1C1C1D] shadow-2xl sm:p-10">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Have Any Questions?
              </h3>
              <p className="mt-2 text-sm text-[#59585D]">
                Fill out the form below to request a free construction estimate
                or speak directly with our project directors.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-[#FED403] bg-[#FED403]/15 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#1C1C1D]" />
                  <h4 className="mt-3 font-display text-xl font-bold text-[#1C1C1D]">
                    Inquiry Received!
                  </h4>
                  <p className="mt-1.5 text-sm text-[#59585D]">
                    Thank you for contacting Brickz Construction. Our estimating
                    team will get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-brickz-dark mt-5"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      className="w-full rounded-md border border-[#E5E5E7] bg-[#F6F6F6] px-4 py-3.5 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D] focus:bg-white"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      className="w-full rounded-md border border-[#E5E5E7] bg-[#F6F6F6] px-4 py-3.5 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D] focus:bg-white"
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full rounded-md border border-[#E5E5E7] bg-[#F6F6F6] px-4 py-3.5 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D] focus:bg-white"
                    />
                    <select
                      defaultValue="General Contracting"
                      className="w-full rounded-md border border-[#E5E5E7] bg-[#F6F6F6] px-4 py-3.5 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D] focus:bg-white"
                    >
                      <option>General Contracting</option>
                      <option>Planning, Design &amp; Build</option>
                      <option>Renovation &amp; Remodeling</option>
                      <option>Project Management</option>
                      <option>Structural &amp; Civil Works</option>
                      <option>Finishing Services</option>
                    </select>
                  </div>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your project scope, location, and target schedule..."
                    className="w-full rounded-md border border-[#E5E5E7] bg-[#F6F6F6] px-4 py-3.5 text-sm text-[#1C1C1D] outline-none focus:border-[#1C1C1D] focus:bg-white"
                  />
                  <button type="submit" className="btn-brickz w-full py-4 text-base">
                    Send Project Request
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
