import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { OFFICES } from "@/data/brickz";

export function OfficesStrip() {
  return (
    <section className="bg-[#F6F6F6] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Global Presence
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
              Let&apos;s Collaborate With Us!
            </h2>
          </div>
          <Link href="/contact-us" className="btn-brickz w-fit">
            Schedule a Visit
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICES.map((office) => (
            <div
              key={office.city}
              className="group overflow-hidden rounded-xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={office.image}
                  alt={office.city}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1D]/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 font-display text-lg font-bold text-white">
                  {office.city}
                </span>
              </div>
              <div className="space-y-2.5 p-5 text-sm text-[#59585D]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1C1C1D]" />
                  <span>{office.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#1C1C1D]" />
                  <a href={`tel:${office.phone}`} className="hover:text-[#1C1C1D]">
                    {office.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#1C1C1D]" />
                  <a href={`mailto:${office.email}`} className="hover:text-[#1C1C1D]">
                    {office.email}
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
