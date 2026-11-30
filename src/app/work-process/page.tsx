import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfficesStrip } from "@/components/OfficesStrip";
import { WORK_PROCESS } from "@/data/brickz";

export const metadata: Metadata = {
  title: "Work Process",
};

export default function WorkProcessPage() {
  return (
    <>
      <PageBanner
        title="Our Work Process"
        breadcrumb="Work Process"
        background="/images/brickz/inner_banner_04.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Disciplined Execution
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
                From First Sketch to Turnkey Commissioning
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#59585D]">
                Our standardized 4-phase delivery model keeps architects,
                engineers, trade partners, and ownership teams completely
                synchronized across every milestone.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "Open-book conceptual estimating & value engineering",
                  "4D BIM clash detection prior to site mobilization",
                  "Weekly drone progress imagery & executive dashboards",
                  "120-point digital QA inspection before handover",
                ].map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#1C1C1D]"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#FED403] fill-[#1C1C1D]" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
              <Link href="/appointment" className="btn-brickz mt-8">
                Start Your Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="overflow-hidden rounded-2xl lg:col-span-6">
              <img
                src="/images/brickz/process.jpg"
                alt="Brickz Site Work Process"
                className="h-[460px] w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-8 transition hover:border-[#1C1C1D] hover:bg-white hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#FED403] font-display text-xl font-bold text-[#1C1C1D]">
                  {item.step}
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-[#1C1C1D]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#59585D]">
                  {item.desc}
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
