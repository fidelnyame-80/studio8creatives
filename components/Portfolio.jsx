"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
      className="w-full bg-[#080808] px-5 py-20 text-[#edeae0] sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="flex flex-col gap-8 border-b border-[#edeae0]/20 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="text-[clamp(2.75rem,7vw,6rem)] font-black uppercase leading-[0.88] tracking-[-0.05em]">
          Selected{" "}
          <span className="font-display font-normal normal-case italic tracking-[-0.02em] text-[#e12617]">
            work
          </span>
        </h2>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-baseline gap-x-6 gap-y-2"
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
      </div>

      {/* Deliberately asymmetric gallery wall with staggered aspect ratios */}
      <div className="mt-12 grid gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-y-24">
        {visibleProjects.map((project, idx) => {
          const pattern = activeCategory === "All" ? idx % 3 : idx % 2;
          const isWide = activeCategory === "All" && pattern === 0;
          const isOffsetRight = activeCategory === "All" && pattern === 2;

          const colClass = isWide
            ? "lg:col-span-10"
            : isOffsetRight
              ? "lg:col-span-5 lg:col-start-8 lg:mt-24"
              : "lg:col-span-6";

          const aspectClass = isWide
            ? "aspect-[16/9]"
            : isOffsetRight
              ? "aspect-[4/5]"
              : "aspect-[4/3]";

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
                    sizes={
                      isWide
                        ? "(min-width: 1024px) 84vw, 100vw"
                        : "(min-width: 1024px) 48vw, 100vw"
                    }
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#edeae0]/15 pb-4">
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-[#edeae0] transition-colors duration-150 group-hover:text-[#e12617] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#edeae0]/60">
                      {project.category}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-2xl italic leading-none text-[#edeae0]/50 tabular-nums transition-colors duration-150 group-hover:text-[#e12617]">
                    {project.year}
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      <div className="mt-20 flex justify-end border-t border-[#edeae0]/20 pt-6">
        <Link
          href="/work"
          className="border-b-2 border-[#edeae0] pb-1 text-2xl font-display italic text-[#edeae0] transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617] sm:text-3xl"
        >
          Full archive ({projects.length}) ↘
        </Link>
      </div>
    </section>
  );
}
