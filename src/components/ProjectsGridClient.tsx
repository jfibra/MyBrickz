"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/brickz";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
  "Civil Works",
  "Renovation",
];

export function ProjectsGridClient() {
  const [selected, setSelected] = useState<"All" | ProjectItem["category"]>("All");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selected);

  return (
    <div>
      {/* Filter Pills */}
      <div className="mb-12 flex flex-wrap items-center justify-center gap-2.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-md px-5 py-2.5 text-sm font-semibold transition ${
              selected === cat
                ? "bg-[#1C1C1D] text-[#FED403]"
                : "border border-[#E5E5E7] bg-[#F6F6F6] text-[#313131] hover:border-[#1C1C1D] hover:bg-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-[#E5E5E7] bg-white transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 rounded bg-[#FED403] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1C1C1D]">
                {project.category}
              </span>
              <span className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1C1D] text-white transition group-hover:bg-[#FED403] group-hover:text-[#1C1C1D]">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between text-xs text-[#59585D]">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#1C1C1D]" />
                  {project.location}
                </span>
                <span className="font-semibold text-[#1C1C1D]">
                  {project.value} • {project.year}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-bold text-[#1C1C1D] transition group-hover:text-[#59585D]">
                {project.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-[#59585D]">
                {project.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
