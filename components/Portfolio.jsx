"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, projects } from "@/constants/projects";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="work"
      className="border-t border-white/[0.12] bg-[#0b0b0c] px-6 py-24 text-[#f2efe9] lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
              Selected Work
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
              Recent sites, brand systems, and interfaces.
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex w-fit items-center gap-1.5 border-b border-white/[0.28] pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:text-[#d9382e]"
          >
            View full archive ({projects.length})
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-white/[0.12]"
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
                className={`-mb-px border-b-2 pb-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 ${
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

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {visibleProjects.map((project, idx) => {
            const isLead = activeCategory === "All" && idx === 0;
            const colClass = isLead ? "md:col-span-12" : "md:col-span-6";
            const aspectClass = isLead
              ? "aspect-[16/9] lg:aspect-[21/10]"
              : "aspect-[16/10]";

            return (
              <article key={project.slug} className={`group ${colClass}`}>
                <Link href={`/work/${project.slug}`} className="block">
                  <div
                    className={`relative w-full overflow-hidden rounded-[2px] border border-white/[0.12] bg-[#121214] ${aspectClass}`}
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes={
                        isLead
                          ? "(min-width: 768px) 92vw, 100vw"
                          : "(min-width: 768px) 46vw, 100vw"
                      }
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                    />
                  </div>

                  <div className="mt-4 flex flex-col gap-3 border-b border-white/[0.1] pb-5 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6f6b64]">
                        <span className="tabular-nums">{project.index}</span>
                        <span>·</span>
                        <span>{project.category}</span>
                        <span>·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#f2efe9] transition-colors duration-150 group-hover:text-[#d9382e]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-[1.6] text-[#9c978e]">
                        {project.summary}
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9c978e] transition-colors duration-150 group-hover:text-[#f2efe9]">
                      Case study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
