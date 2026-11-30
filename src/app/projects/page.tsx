import type { Metadata } from "next";
import { PageBanner } from "@/components/PageBanner";
import { ProjectsGridClient } from "@/components/ProjectsGridClient";
import { OfficesStrip } from "@/components/OfficesStrip";

export const metadata: Metadata = {
  title: "Projects Portfolio",
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        title="Our Projects"
        breadcrumb="Projects"
        background="/images/brickz/inner_banner_09.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1C1C1D]">
              <span className="h-2 w-2 rounded-full bg-[#FED403]" />
              Featured Portfolio
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#1C1C1D] sm:text-4xl">
              Landmarks Built With Strength &amp; Precision
            </h2>
          </div>

          <ProjectsGridClient />
        </div>
      </section>

      <OfficesStrip />
    </>
  );
}
