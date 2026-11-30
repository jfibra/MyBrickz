import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfficesStrip } from "@/components/OfficesStrip";
import { SERVICES, WORK_PROCESS } from "@/data/brickz";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        breadcrumb="Services"
        background="/images/brickz/inner_banner_07.jpg"
      />

      {/* All 6 Services Grid */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              What We Deliver
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
              Comprehensive Construction &amp; Engineering Services
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:border-[#1C1C1D] hover:shadow-xl"
              >
                <div>
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 rounded-md bg-[#FED403] px-3 py-1 font-display text-xs font-bold text-[#1C1C1D]">
                      {service.number}
                    </span>
                    <span className="absolute right-4 bottom-4 rounded bg-[#1C1C1D]/85 px-3 py-1 text-xs font-medium text-white">
                      {service.category}
                    </span>
                  </div>

                  <div className="p-7">
                    <h3 className="font-display text-2xl font-bold text-[#1C1C1D]">
                      <Link
                        href={`/services/${service.slug}`}
                        className="transition hover:text-[#59585D]"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#59585D]">
                      {service.shortDesc}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#E5E5E7] pt-5">
                      {service.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-center gap-2.5 text-sm font-medium text-[#1C1C1D]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FED403] fill-[#1C1C1D]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 pb-7">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-brickz-dark w-full"
                  >
                    View Service Details
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process Summary */}
      <section className="bg-[#1C1C1D] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
                <span className="h-2 w-2 rounded-full bg-[#FED403]" />
                Execution Model
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                How We Deliver Every Build
              </h2>
            </div>
            <Link href="/work-process" className="btn-brickz w-fit">
              Detailed Process
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <div className="font-display text-4xl font-bold text-[#FED403]">
                  {step.step}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {step.desc}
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
