import type { Metadata } from "next";
import { Star, Quote } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { OfficesStrip } from "@/components/OfficesStrip";
import { TESTIMONIALS, PARTNER_LOGOS } from "@/data/brickz";

export const metadata: Metadata = {
  title: "Clients & Partners",
};

export default function ClientsPartnersPage() {
  return (
    <>
      <PageBanner
        title="Clients & Partners"
        breadcrumb="Clients & Partners"
        parentLabel="About Us"
        parentHref="/about-us"
        background="/images/brickz/inner_banner_05.jpg"
      />

      {/* Testimonials Grid */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Client Reviews
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
              Feedback From Happy Clients
            </h2>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-7 transition hover:border-[#1C1C1D] hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#FED403] px-2.5 py-1 text-xs font-bold text-[#1C1C1D]">
                      {t.topic}
                    </span>
                    <div className="flex gap-0.5 text-[#FED403]">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#FED403]" />
                      ))}
                    </div>
                  </div>
                  <Quote className="mt-5 h-7 w-7 text-[#FED403]" />
                  <p className="mt-3 text-sm leading-relaxed text-[#313131]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[#E5E5E7] pt-5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-[#FED403]"
                  />
                  <div>
                    <div className="font-display text-base font-bold text-[#1C1C1D]">
                      {t.name}
                    </div>
                    <div className="text-xs text-[#59585D]">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Partners Grid */}
      <section className="bg-[#1C1C1D] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FED403]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Trusted Network
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Our Strategic Partners &amp; Suppliers
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNER_LOGOS.map((logo, idx) => (
              <div
                key={logo + idx}
                className="flex h-24 items-center justify-center rounded-xl border border-white/10 bg-white/95 p-5 transition hover:scale-105"
              >
                <img
                  src={logo}
                  alt={`Partner ${idx + 1}`}
                  className="max-h-11 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <OfficesStrip />
    </>
  );
}
