import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { FaqAccordionClient } from "@/components/FaqAccordionClient";
import { OfficesStrip } from "@/components/OfficesStrip";

export const metadata: Metadata = {
  title: "FAQ",
};

export default function FaqPage() {
  return (
    <>
      <PageBanner
        title="Frequently Asked Questions"
        breadcrumb="FAQ"
        background="/images/brickz/inner_banner_05.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Common Questions
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
                Everything You Need to Know Before Building
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#59585D]">
                Have a specific engineering, permitting, or bonding question?
                Our pre-construction team is happy to walk through your scope.
              </p>
              <div className="mt-7 overflow-hidden rounded-2xl">
                <img
                  src="/images/brickz/faq_05.jpg"
                  alt="Brickz Construction FAQ"
                  className="h-72 w-full object-cover"
                />
              </div>
              <div className="mt-6 rounded-2xl bg-[#1C1C1D] p-7 text-white">
                <h3 className="font-display text-xl font-bold">
                  Still Have Questions?
                </h3>
                <p className="mt-2 text-sm text-neutral-300">
                  Talk directly with our project estimators for tailored advice.
                </p>
                <Link href="/contact-us" className="btn-brickz mt-5">
                  Contact Support
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FaqAccordionClient />
            </div>
          </div>
        </div>
      </section>

      <OfficesStrip />
    </>
  );
}
