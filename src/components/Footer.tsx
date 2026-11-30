"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, Mail, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/brickz";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      className="relative overflow-hidden bg-[#1C1C1D] text-neutral-300"
      style={{
        backgroundImage: "url('/images/brickz/footer_01bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-[#1C1C1D]/90" />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 lg:px-8">
        {/* Newsletter Top Strip */}
        <div className="mb-16 flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/10 bg-[#252527]/90 p-8 md:flex-row md:items-center lg:p-10">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Stay Updated
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Subscribe to Our Construction Insights
            </h3>
          </div>
          {subscribed ? (
            <div className="flex items-center gap-2.5 rounded-lg bg-[#FED403]/15 px-5 py-3.5 text-sm font-medium text-[#FED403]">
              <CheckCircle2 className="h-5 w-5" />
              <span>Thanks for subscribing to Brickz updates!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-md border border-white/15 bg-[#1C1C1D] px-4 py-3 text-sm text-white placeholder-neutral-400 outline-none focus:border-[#FED403]"
              />
              <button type="submit" className="btn-brickz shrink-0">
                Subscribe
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>

        {/* 4 Footer Columns */}
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: About Company */}
          <div>
            <Link href="/" className="inline-block">
              <img
                src={SITE_INFO.footerLogo}
                alt="MyBricz Construction"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-neutral-400">
              MyBricz specializes in helping enterprises, developers, and public
              agencies deliver modern construction solutions built with strength
              and precision.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={`tel:${SITE_INFO.phone}`}
                className="flex items-center gap-2.5 font-medium text-white transition hover:text-[#FED403]"
              >
                <Phone className="h-4 w-4 text-[#FED403]" />
                <span>Call us: {SITE_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="flex items-center gap-2.5 font-medium text-white transition hover:text-[#FED403]"
              >
                <Mail className="h-4 w-4 text-[#FED403]" />
                <span>Say hi: {SITE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Industries */}
          <div>
            <h4 className="font-display text-lg font-bold text-white">
              Industries
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "Residential", href: "/industries-we-serve" },
                { label: "Commercial", href: "/industries-we-serve" },
                { label: "Industrial", href: "/industries-we-serve" },
                { label: "Civil Works", href: "/industries-we-serve" },
                { label: "Healthcare & Education", href: "/industries-we-serve" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-neutral-400 transition hover:translate-x-1 hover:text-[#FED403]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#FED403]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Useful Link */}
          <div>
            <h4 className="font-display text-lg font-bold text-white">
              Useful Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "About Us", href: "/about-us" },
                { label: "Our Team", href: "/our-team" },
                { label: "Projects", href: "/projects" },
                { label: "Pricing Plan", href: "/pricing-plan" },
                { label: "Equipment Shop", href: "/shop" },
                { label: "Contact Us", href: "/contact-us" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-neutral-400 transition hover:translate-x-1 hover:text-[#FED403]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#FED403]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Core Services */}
          <div>
            <h4 className="font-display text-lg font-bold text-white">
              Core Services
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: "General Contracting", href: "/services/general-contracting" },
                { label: "Planning, Design & Build", href: "/services/planning-design-build" },
                { label: "Renovation & Remodeling", href: "/services/renovation-remodeling" },
                { label: "Project Management", href: "/services/project-management" },
                { label: "Structural & Civil Works", href: "/services/structural-civil-works" },
                { label: "Finishing Services", href: "/services/finishing-services" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-neutral-400 transition hover:translate-x-1 hover:text-[#FED403]"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#FED403]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-neutral-400 sm:flex-row">
          <p>© 2026 MyBricz Construction. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/faq" className="transition hover:text-[#FED403]">
              FAQ
            </Link>
            <Link href="/mission-vision" className="transition hover:text-[#FED403]">
              Mission & Vision
            </Link>
            <Link href="/appointment" className="transition hover:text-[#FED403]">
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
