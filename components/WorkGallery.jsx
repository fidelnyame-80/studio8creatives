"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, projects } from "@/constants/projects";

export default function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="bg-[#0b0b0c] px-6 py-16 text-[#f2efe9] lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 border-b border-white/[0.12] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {projectCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`border-b-2 pb-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 ${
                    active
                      ? "border-[#d9382e] text-[#f2efe9]"
                      : "border-transparent text-[#6f6b64] hover:text-[#f2efe9]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1 self-start rounded-[2px] border border-white/[0.12] p-1 font-mono text-[10px] uppercase tracking-[0.12em]"
            role="group"
            aria-label="View layout"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`rounded-[1px] px-3 py-1.5 transition-colors duration-150 ${
                viewMode === "grid"
                  ? "bg-[#f2efe9] text-[#0b0b0c]"
                  : "text-[#9c978e] hover:text-[#f2efe9]"
              }`}
            >
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-pressed={viewMode === "index"}
              className={`rounded-[1px] px-3 py-1.5 transition-colors duration-150 ${
                viewMode === "index"
                  ? "bg-[#f2efe9] text-[#0b0b0c]"
                  : "text-[#9c978e] hover:text-[#f2efe9]"
              }`}
            >
              Index
            </button>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {filtered.map((project) => (
              <article key={project.slug} className="group">
                <Link href={`/work/${project.slug}`} className="block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-white/[0.12] bg-[#121214]">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                  <div className="mt-4 border-b border-white/[0.1] pb-5">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6b64]">
                      <span>
                        <span className="tabular-nums">{project.index}</span> ·{" "}
                        {project.category}
                      </span>
                      <span className="tabular-nums">{project.year}</span>
                    </div>
                    <h2 className="mt-2 flex items-center justify-between text-2xl font-medium tracking-[-0.02em] text-[#f2efe9] transition-colors duration-150 group-hover:text-[#d9382e]">
                      <span>{project.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#6f6b64] group-hover:text-[#d9382e]" aria-hidden="true" />
                    </h2>
                    <p className="mt-2 text-sm leading-[1.6] text-[#9c978e]">
                      {project.summary}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 divide-y divide-white/[0.12] border-b border-white/[0.12]">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="group grid gap-3 py-6 transition-colors duration-150 hover:bg-[#121214] md:grid-cols-12 md:items-center md:px-4"
              >
                <span className="font-mono text-xs tabular-nums text-[#6f6b64] md:col-span-1">
                  {project.index}
                </span>
                <span className="text-xl font-medium tracking-[-0.02em] text-[#f2efe9] md:col-span-4">
                  {project.title}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9c978e] md:col-span-3">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[#6f6b64] md:col-span-2">
                  {project.duration} · {project.year}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#9c978e] group-hover:text-[#d9382e] md:col-span-2 md:justify-end">
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
