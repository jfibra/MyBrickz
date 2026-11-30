import type { Metadata } from "next";
import { Target, Eye, Compass, ShieldCheck, Lightbulb, Users } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfficesStrip } from "@/components/OfficesStrip";

export const metadata: Metadata = {
  title: "Mission & Vision",
};

const TIMELINE = [
  {
    year: "2001",
    title: "Started Operation",
    desc: "Founded in New York as a structural concrete and commercial general contracting firm.",
  },
  {
    year: "2008",
    title: "Strategic Growth",
    desc: "Expanded into Design-Build and heavy civil infrastructure across the Northeast.",
  },
  {
    year: "2014",
    title: "Excellence Award",
    desc: "Recognized with National Construction Safety & Structural Innovation honors.",
  },
  {
    year: "2019",
    title: "Market Expansion",
    desc: "Opened regional offices in Toronto, Washington D.C., and Mexico City.",
  },
  {
    year: "2025",
    title: "Net-Zero Leadership",
    desc: "Surpassed 7,800 completed builds with dedicated mass-timber and LEED Platinum divisions.",
  },
];

const PRINCIPLES = [
  {
    icon: Target,
    title: "Drive Inspired Impact",
    desc: "We build structures that elevate skylines, strengthen communities, and stand resilient for generations.",
  },
  {
    icon: Lightbulb,
    title: "Focused on the Future",
    desc: "Embracing 4D BIM, modular fabrication, and low-carbon materials to modernize every jobsite.",
  },
  {
    icon: ShieldCheck,
    title: "Excellence in Everything",
    desc: "Zero-compromise structural QA, verified tolerances, and OSHA-30 safety standards on every shift.",
  },
  {
    icon: Users,
    title: "Focus on the Client",
    desc: "Open-book budgets, transparent look-ahead schedules, and executive responsiveness.",
  },
];

export default function MissionVisionPage() {
  return (
    <>
      <PageBanner
        title="Mission & Vision"
        breadcrumb="Mission & Vision"
        parentLabel="About Us"
        parentHref="/about-us"
        background="/images/brickz/inner_banner_03.jpg"
      />

      {/* Mission & Vision Cards */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FED403] text-[#1C1C1D]">
                <Compass className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold text-[#1C1C1D]">
                Our Mission
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#59585D]">
                To deliver mission-driven construction results through rigorous
                engineering, transparent project control, and sustainable
                building practices—turning ambitious blueprints into enduring
                assets on budget and on schedule.
              </p>
            </div>

            <div className="rounded-2xl bg-[#1C1C1D] p-8 text-white sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#FED403] text-[#1C1C1D]">
                <Eye className="h-7 w-7" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold text-white">
                Our Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-300">
                To be North America&apos;s most trusted smart construction
                partner—setting the global benchmark for architectural
                precision, jobsite safety, and Net-Zero commercial and civil
                infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brickz Construction History Timeline */}
      <section className="bg-[#1C1C1D] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Our Journey
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Brickz Construction History
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {TIMELINE.map((item) => (
              <div
                key={item.year}
                className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-[#FED403]/60"
              >
                <div className="font-display text-3xl font-bold text-[#FED403]">
                  {item.year}
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Core Pillars
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
              Our Guiding Principles
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-7 transition hover:border-[#1C1C1D] hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#1C1C1D] text-[#FED403]">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#1C1C1D]">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#59585D]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OfficesStrip />
    </>
  );
}
