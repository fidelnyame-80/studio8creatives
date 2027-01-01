"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectCategories, projects } from "@/constants/projects";
import {
  EASE_SMOOTH,
  ensureGsapPlugins,
  Flip,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export default function WorkGallery() {
  const gridRef = useRef(null);
  const flipStateRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleCategory = (category) => {
    if (category === activeCategory) return;
    ensureGsapPlugins();
    if (!prefersReducedMotion() && gridRef.current) {
      flipStateRef.current = Flip.getState(
        gridRef.current.querySelectorAll("[data-archive-item]")
      );
    }
    setActiveCategory(category);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.55,
      ease: EASE_SMOOTH,
      stagger: 0.03,
      scale: true,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.45, ease: EASE_SMOOTH }
        ),
    });
  }, [activeCategory, viewMode]);

  return (
    <section className="w-full bg-[#0a0a0a] px-5 py-14 text-[#ece7dc] sm:px-8 sm:py-20 lg:px-12">
      <div className="flex flex-col gap-6 border-b border-[#ece7dc]/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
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
                data-active={active ? "true" : "false"}
                onClick={() => handleCategory(category)}
                className={`nav-wipe pb-0.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "text-[#e11d13]"
                    : "text-[#ece7dc]/55 hover:text-[#ece7dc]"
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
                ? "border-b border-[#ece7dc] text-[#ece7dc]"
                : "text-[#ece7dc]/45 hover:text-[#ece7dc]"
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
                ? "border-b border-[#ece7dc] text-[#ece7dc]"
                : "text-[#ece7dc]/45 hover:text-[#ece7dc]"
            }`}
          >
            Index
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div ref={gridRef} className="mt-14 grid gap-x-8 gap-y-20 lg:grid-cols-12">
          {filtered.map((project, idx) => {
            const isTall = idx % 3 === 1;
            const colClass = isTall
              ? "lg:col-span-5 lg:mt-16"
              : idx % 3 === 0
                ? "lg:col-span-7"
                : "lg:col-span-8 lg:col-start-5";
            const aspectClass = isTall ? "aspect-[4/5]" : "aspect-[16/10]";

            return (
              <article
                key={project.slug}
                data-archive-item
                className={`group ${colClass}`}
              >
                <Link href={`/work/${project.slug}`} className="block">
                  <div
                    className={`relative w-full overflow-hidden bg-[#141414] ${aspectClass}`}
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="editorial-plate object-cover group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#ece7dc]/15 pb-4">
                    <div>
                      <h2 className="font-condensed text-3xl font-bold uppercase tracking-[-0.01em] text-[#ece7dc] transition-colors duration-150 group-hover:text-[#e11d13] sm:text-4xl">
                        {project.title}
                      </h2>
                      <p className="mt-1 text-sm text-[#ece7dc]/60">
                        {project.category}
                      </p>
                    </div>
                    <span className="font-display text-2xl italic text-[#ece7dc]/55 tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        <div
          ref={gridRef}
          className="divide-y divide-[#ece7dc]/15 border-b border-[#ece7dc]/15"
        >
          {filtered.map((project, idx) => (
            <Link
              key={project.slug}
              data-archive-item
              href={`/work/${project.slug}`}
              className="group grid gap-2 py-7 transition-colors duration-150 hover:text-[#e11d13] md:grid-cols-12 md:items-baseline"
            >
              <span className="font-display text-2xl italic text-[#ece7dc]/40 tabular-nums md:col-span-1">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="font-condensed text-3xl font-bold uppercase tracking-[-0.01em] md:col-span-6 sm:text-4xl">
                {project.title}
              </span>
              <span className="text-sm text-[#ece7dc]/60 md:col-span-3">
                {project.category}
              </span>
              <span className="font-display text-xl italic text-[#ece7dc]/55 tabular-nums md:col-span-2 md:text-right">
                {project.year} ↗
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
