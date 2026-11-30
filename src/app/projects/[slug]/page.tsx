import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Calendar,
  Building2,
  Ruler,
  DollarSign,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { PageBanner } from "@/components/PageBanner";
import { PROJECTS } from "@/data/brickz";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return { title: project ? project.title : "Project Details" };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageBanner
        title={project.title}
        breadcrumb={project.title}
        parentLabel="Projects"
        parentHref="/projects"
        background="/images/brickz/inner_banner_10.jpg"
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Hero Image + Specs Card */}
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl lg:col-span-8">
              <img
                src={project.image}
                alt={project.title}
                className="h-[440px] w-full object-cover lg:h-[520px]"
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#1C1C1D] p-8 text-white lg:col-span-4">
              <div>
                <span className="inline-block rounded bg-[#FED403] px-3 py-1 text-xs font-bold uppercase text-[#1C1C1D]">
                  {project.category}
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold">
                  Project Specifications
                </h2>

                <dl className="mt-6 space-y-4 divide-y divide-white/10 text-sm">
                  <div className="flex items-center justify-between pt-3 first:pt-0">
                    <dt className="flex items-center gap-2 text-neutral-400">
                      <Building2 className="h-4 w-4 text-[#FED403]" />
                      Client
                    </dt>
                    <dd className="font-semibold text-white">{project.client}</dd>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <dt className="flex items-center gap-2 text-neutral-400">
                      <MapPin className="h-4 w-4 text-[#FED403]" />
                      Location
                    </dt>
                    <dd className="font-semibold text-white">{project.location}</dd>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <dt className="flex items-center gap-2 text-neutral-400">
                      <Calendar className="h-4 w-4 text-[#FED403]" />
                      Completed
                    </dt>
                    <dd className="font-semibold text-white">{project.year}</dd>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <dt className="flex items-center gap-2 text-neutral-400">
                      <Ruler className="h-4 w-4 text-[#FED403]" />
                      Total Area
                    </dt>
                    <dd className="font-semibold text-white">{project.area}</dd>
                  </div>
                  <div className="flex items-center justify-between pt-3">
                    <dt className="flex items-center gap-2 text-neutral-400">
                      <DollarSign className="h-4 w-4 text-[#FED403]" />
                      Contract Value
                    </dt>
                    <dd className="font-semibold text-[#FED403]">{project.value}</dd>
                  </div>
                </dl>
              </div>

              <Link href="/appointment" className="btn-brickz mt-8 w-full">
                Discuss a Similar Build
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Narrative */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div>
                <h3 className="font-display text-3xl font-bold text-[#1C1C1D]">
                  Project Overview
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#59585D]">
                  {project.summary}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5E5E7] bg-[#F6F6F6] p-6">
                  <h4 className="font-display text-xl font-bold text-[#1C1C1D]">
                    The Engineering Challenge
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#59585D]">
                    {project.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5E5E7] bg-[#F6F6F6] p-6">
                  <h4 className="font-display text-xl font-bold text-[#1C1C1D]">
                    Our Delivered Solution
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#59585D]">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Gallery */}
              <div>
                <h3 className="font-display text-2xl font-bold text-[#1C1C1D]">
                  Project Gallery
                </h3>
                <div className="mt-5 grid gap-5 sm:grid-cols-3">
                  {project.gallery.map((img, i) => (
                    <div key={img + i} className="overflow-hidden rounded-xl">
                      <img
                        src={img}
                        alt={`${project.title} view ${i + 1}`}
                        className="h-52 w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E5E5E7] bg-[#F6F6F6] p-7">
                <h3 className="font-display text-xl font-bold text-[#1C1C1D]">
                  Key Engineering Features
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#1C1C1D]"
                    >
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#FED403] fill-[#1C1C1D]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Related Projects */}
          <div className="mt-20 border-t border-[#E5E5E7] pt-16">
            <h3 className="font-display text-3xl font-bold text-[#1C1C1D]">
              More Featured Projects
            </h3>
            <div className="mt-8 grid gap-7 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/projects/${r.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="h-56 overflow-hidden">
                    <img
                      src={r.image}
                      alt={r.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase text-[#59585D]">
                      {r.category}
                    </span>
                    <h4 className="mt-1 font-display text-xl font-bold text-[#1C1C1D] group-hover:text-[#59585D]">
                      {r.title}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
