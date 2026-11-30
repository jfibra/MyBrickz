import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfficesStrip } from "@/components/OfficesStrip";
import { INDUSTRIES } from "@/data/brickz";

export const metadata: Metadata = {
  title: "Industries We Serve",
};

export default function IndustriesPage() {
  return (
    <>
      <PageBanner
        title="Industries We Serve"
        breadcrumb="Industries"
        background="/images/brickz/inner_banner_03.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Sector Expertise
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
              Building The Future With Strength &amp; Precision
            </h2>
            <p className="mt-3 text-base text-[#59585D]">
              Specialized engineering, compliance, and construction teams
              tailored to six high-impact sectors.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.title}
                className="group overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 rounded bg-[#FED403] px-3 py-1 text-xs font-bold text-[#1C1C1D]">
                    {ind.projectsCount}
                  </span>
                </div>
                <div className="p-7">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#59585D]">
                    {ind.subtitle}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#1C1C1D]">
                    {ind.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#59585D]">
                    {ind.description}
                  </p>
                  <Link
                    href="/projects"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1C1D] transition hover:text-[#59585D]"
                  >
                    Explore Sector Builds
                    <ArrowUpRight className="h-4 w-4 text-[#FED403]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OfficesStrip />
    </>
  );
}
