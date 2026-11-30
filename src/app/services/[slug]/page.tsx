import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Phone, FileText } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { SERVICES, SITE_INFO } from "@/data/brickz";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  return { title: service ? service.title : "Service Details" };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageBanner
        title={service.title}
        breadcrumb={service.title}
        parentLabel="Services"
        parentHref="/services"
        background="/images/brickz/inner_banner_08.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={service.detailImage}
                  alt={service.title}
                  className="h-[420px] w-full object-cover"
                />
              </div>

              <div className="mt-8">
                <span className="inline-block rounded bg-[#FED403] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                  {service.category}
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#59585D]">
                  {service.description}
                </p>
              </div>

              {/* Highlights Grid */}
              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {service.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-xl border border-[#E5E5E7] bg-[#F6F6F6] p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-[#1C1C1D]">
                      {h.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#59585D]">
                      {h.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Core Deliverables */}
              <div className="mt-10 rounded-2xl border border-[#E5E5E7] bg-white p-8">
                <h3 className="font-display text-2xl font-bold text-[#1C1C1D]">
                  Key Scope &amp; Deliverables
                </h3>
                <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                  {[
                    ...service.bullets,
                    "BIM 3D Coordination & Clash Detection",
                    "OSHA-30 Daily Jobsite Safety Auditing",
                    "Comprehensive Closeout & O&M Documentation",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#1C1C1D]"
                    >
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#FED403] fill-[#1C1C1D]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service FAQs */}
              <div className="mt-10">
                <h3 className="font-display text-2xl font-bold text-[#1C1C1D]">
                  Common Questions
                </h3>
                <div className="mt-5 space-y-4">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-xl border border-[#E5E5E7] bg-[#F6F6F6] p-6"
                    >
                      <h4 className="font-display text-lg font-bold text-[#1C1C1D]">
                        {faq.q}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#59585D]">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-7 lg:col-span-4">
              {/* All Services List */}
              <div className="rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-6">
                <h3 className="font-display text-xl font-bold text-[#1C1C1D]">
                  All Services
                </h3>
                <ul className="mt-4 space-y-2">
                  {SERVICES.map((item) => {
                    const active = item.slug === service.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          href={`/services/${item.slug}`}
                          className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition ${
                            active
                              ? "bg-[#1C1C1D] text-[#FED403]"
                              : "bg-white text-[#1C1C1D] hover:bg-[#FED403]"
                          }`}
                        >
                          <span>{item.title}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Direct Expert Box */}
              <div className="rounded-2xl bg-[#1C1C1D] p-7 text-white">
                <span className="inline-block rounded bg-[#FED403] px-3 py-1 text-xs font-bold uppercase text-[#1C1C1D]">
                  Need an Estimate?
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold">
                  Speak With Our Project Director
                </h3>
                <p className="mt-2.5 text-sm text-neutral-300">
                  Get a detailed cost model and preliminary schedule for your
                  upcoming build.
                </p>
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  className="mt-5 flex items-center gap-3 font-display text-lg font-bold text-[#FED403]"
                >
                  <Phone className="h-5 w-5" />
                  {SITE_INFO.phone}
                </a>
                <Link href="/appointment" className="btn-brickz mt-6 w-full">
                  Book Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Brochure Box */}
              <div className="rounded-2xl border border-[#E5E5E7] bg-white p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FED403] text-[#1C1C1D]">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-[#1C1C1D]">
                      Capability Statement
                    </div>
                    <div className="text-xs text-[#59585D]">
                      ISO 9001 &amp; Safety Credentials
                    </div>
                  </div>
                </div>
                <Link
                  href="/contact-us"
                  className="btn-brickz-dark mt-5 w-full text-xs"
                >
                  Request Full Dossier
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
