"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectCategories, projects } from "@/constants/projects";

export default function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="w-full bg-[#080808] px-5 py-14 text-[#edeae0] sm:px-8 sm:py-20 lg:px-12">
      <div className="flex flex-col gap-6 border-b border-[#edeae0]/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-x-6 gap-y-2"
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
                className={`pb-0.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "border-b-2 border-[#e12617] text-[#edeae0]"
                    : "text-[#edeae0]/50 hover:text-[#edeae0]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-baseline gap-5" role="group" aria-label="View mode">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-pressed={viewMode === "grid"}
            className={`text-sm font-medium transition-colors duration-150 ${
              viewMode === "grid"
                ? "border-b border-[#edeae0] text-[#edeae0]"
                : "text-[#edeae0]/45 hover:text-[#edeae0]"
            }`}
          >
            Plates
          </button>
          <button
            type="button"
            onClick={() => setViewMode("index")}
            aria-pressed={viewMode === "index"}
            className={`text-sm font-medium transition-colors duration-150 ${
              viewMode === "index"
                ? "border-b border-[#edeae0] text-[#edeae0]"
                : "text-[#edeae0]/45 hover:text-[#edeae0]"
            }`}
          >
            Index
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="mt-14 grid gap-x-8 gap-y-20 lg:grid-cols-12">
          {filtered.map((project, idx) => {
            const isTall = idx % 3 === 1;
            const colClass = isTall
              ? "lg:col-span-5 lg:mt-20"
              : idx % 3 === 0
                ? "lg:col-span-7"
                : "lg:col-span-8 lg:col-start-5";
            const aspectClass = isTall ? "aspect-[4/5]" : "aspect-[16/10]";

            return (
              <article key={project.slug} className={`group ${colClass}`}>
                <Link href={`/work/${project.slug}`} className="block">
                  <div
                    className={`relative w-full overflow-hidden bg-[#111111] ${aspectClass}`}
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#edeae0]/15 pb-4">
                    <div>
                      <h2 className="text-2xl font-bold tracking-[-0.03em] text-[#edeae0] transition-colors duration-150 group-hover:text-[#e12617] sm:text-3xl">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-sm text-[#edeae0]/60">
                        {project.category}
                      </p>
                    </div>
                    <span className="font-display text-2xl italic text-[#edeae0]/50 tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="divide-y divide-[#edeae0]/15 border-b border-[#edeae0]/15">
          {filtered.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group grid gap-2 py-7 transition-colors duration-150 hover:text-[#e12617] md:grid-cols-12 md:items-baseline"
            >
              <span className="font-display text-2xl italic text-[#edeae0]/40 tabular-nums md:col-span-1">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-3xl font-bold tracking-[-0.035em] md:col-span-6">
                {project.title}
              </span>
              <span className="text-sm text-[#edeae0]/60 md:col-span-3">
                {project.category}
              </span>
              <span className="font-display text-xl italic text-[#edeae0]/55 tabular-nums md:col-span-2 md:text-right">
                {project.year} ↗
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
