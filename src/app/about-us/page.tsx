import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Award, Shield, Building2 } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { AboutSection } from "@/components/home/AboutSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { OfficesStrip } from "@/components/OfficesStrip";
import { STATS, TEAM_MEMBERS } from "@/data/brickz";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutUsPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumb="About Us"
        background="/images/brickz/inner_banner_01.jpg"
      />

      <AboutSection />

      {/* Stats Banner */}
      <section className="bg-[#1C1C1D] py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div
              key={s.index}
              className="rounded-xl border border-white/10 bg-white/5 p-6"
            >
              <div className="font-display text-4xl font-bold text-[#FED403]">
                {s.number}
                {s.suffix}
              </div>
              <div className="mt-1.5 text-sm font-medium text-neutral-300">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Strengths */}
      <section className="bg-[#F6F6F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Why Brickz Stands Apart
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
                Engineering Precision Meets Architectural Ambition
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#59585D]">
                For over 25 years, Brickz has partnered with public authorities,
                commercial developers, and institutional owners to construct
                high-performing buildings safely and on schedule.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Shield,
                    title: "ISO & OSHA Zero-Incident Culture",
                    desc: "Daily jobsite audits, licensed safety directors, and documented structural QA.",
                  },
                  {
                    icon: Building2,
                    title: "Self-Perform Structural & Civil Fleet",
                    desc: "Direct control over concrete, steel, and foundation schedules eliminates bottlenecks.",
                  },
                  {
                    icon: Award,
                    title: "125+ National Construction Awards",
                    desc: "Recognized for LEED Platinum builds, heritage restorations, and accelerated civil bridges.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-[#E5E5E7] bg-white p-5"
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

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="/images/brickz/about-advisor-img1001.jpg"
                  alt="Brickz Senior Advisors"
                  className="h-[520px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Leadership Team
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
                Meet Our Expert Engineers
              </h2>
            </div>
            <Link href="/our-team" className="btn-brickz w-fit">
              Full Team Directory
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.slice(0, 3).map((member) => (
              <div
                key={member.slug}
                className="group overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#59585D]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FED403] fill-[#1C1C1D]" />
                    {member.experience}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#1C1C1D]">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#59585D]">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <OfficesStrip />
    </>
  );
}
