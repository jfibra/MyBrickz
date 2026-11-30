import type { Metadata } from "next";
import { Mail, Phone, Briefcase } from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { OfficesStrip } from "@/components/OfficesStrip";
import { TEAM_MEMBERS } from "@/data/brickz";

export const metadata: Metadata = {
  title: "Our Team",
};

export default function OurTeamPage() {
  return (
    <>
      <PageBanner
        title="Our Team"
        breadcrumb="Our Team"
        parentLabel="About Us"
        parentHref="/about-us"
        background="/images/brickz/inner_banner_04.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Certified Professionals
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
              Leadership Behind Every Landmark
            </h2>
            <p className="mt-3 text-base text-[#59585D]">
              Licensed structural engineers, LEED AP architects, and seasoned
              project directors guiding every Brickz build.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.slug}
                className="group overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-88 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-[#FED403] px-3 py-1 text-xs font-bold text-[#1C1C1D]">
                    <Briefcase className="h-3.5 w-3.5" />
                    {member.experience}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold text-[#1C1C1D]">
                    {member.name}
                  </h3>
                  <div className="mt-0.5 text-sm font-semibold text-[#59585D]">
                    {member.role}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#59585D]">
                    {member.bio}
                  </p>
                  <div className="mt-5 space-y-1.5 border-t border-[#E5E5E7] pt-4 text-xs text-[#59585D]">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 hover:text-[#1C1C1D]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#1C1C1D]" />
                      {member.email}
                    </a>
                    <a
                      href={`tel:${member.phone}`}
                      className="flex items-center gap-2 hover:text-[#1C1C1D]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#1C1C1D]" />
                      {member.phone}
                    </a>
                  </div>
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
