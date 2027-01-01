"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projectCategories, projects } from "@/constants/projects";
import { whatsappHref } from "@/constants/site";
import {
  EASE_CURTAIN,
  EASE_SMOOTH,
  ensureGsapPlugins,
  Flip,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export default function Portfolio() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const flipStateRef = useRef(null);
  const drawerRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleFilterChange = (category) => {
    if (category === activeCategory) return;
    ensureGsapPlugins();
    if (!prefersReducedMotion() && gridRef.current) {
      const items = gridRef.current.querySelectorAll("[data-project-card]");
      flipStateRef.current = Flip.getState(items);
    }
    setActiveCategory(category);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state) return;
    flipStateRef.current = null;

    ensureGsapPlugins();
    Flip.from(state, {
      duration: 0.55,
      ease: EASE_SMOOTH,
      stagger: 0.03,
      scale: true,
      absolute: false,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.45, ease: EASE_SMOOTH }
        ),
    });
  }, [activeCategory]);

  // Subtle image scale-on-scroll per card
  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return undefined;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-parallax-img]").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.09 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  // Drawer slide-in and Escape handling
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);

    if (selectedProject) {
      window.__s8Lenis?.stop();
      if (drawerRef.current && !prefersReducedMotion()) {
        gsap.fromTo(
          drawerRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.52, ease: EASE_CURTAIN }
        );
      }
    } else {
      window.__s8Lenis?.start();
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.__s8Lenis?.start();
    };
  }, [selectedProject]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="editorial-grain w-full bg-[#0a0a0a] px-5 py-24 text-[#ece7dc] sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="flex flex-col gap-8 border-b border-[#ece7dc]/20 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-condensed text-[clamp(3rem,7.6vw,6.75rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.015em]">
          Selected{" "}
          <span className="font-display font-normal lowercase italic tracking-[-0.01em] text-[#e11d13]">
            work
          </span>
        </h2>

        <div className="flex flex-col gap-4 lg:items-end">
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
                  onClick={() => handleFilterChange(category)}
                  className={`nav-wipe pb-0.5 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "text-[#e11d13]"
                      : "text-[#ece7dc]/55 hover:text-[#ece7dc]"
                  }`}
                  data-active={active ? "true" : "false"}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cohesive sharp-edged gallery grid with GSAP Flip reflow */}
      <div
        ref={gridRef}
        className="mt-14 grid gap-x-8 gap-y-16 lg:grid-cols-12 lg:gap-y-20"
      >
        {visibleProjects.map((project, idx) => {
          const isLead = activeCategory === "All" && idx === 0;
          const isTall = activeCategory === "All" && idx === 2;
          const colClass = isLead
            ? "lg:col-span-10"
            : isTall
              ? "lg:col-span-5 lg:col-start-8 lg:mt-16"
              : "lg:col-span-6";
          const aspectClass = isLead
            ? "aspect-[16/9]"
            : isTall
              ? "aspect-[4/5]"
              : "aspect-[16/10]";

          return (
            <article
              key={project.slug}
              data-project-card
              className={`group ${colClass}`}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="block w-full text-left"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#141414] ${aspectClass}`}
                >
                  <Image
                    data-parallax-img
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes={
                      isLead
                        ? "(min-width: 1024px) 84vw, 100vw"
                        : "(min-width: 1024px) 48vw, 100vw"
                    }
                    className="editorial-plate object-cover"
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#ece7dc]/15 pb-4">
                  <div className="min-w-0">
                    <h3 className="font-condensed text-3xl font-bold uppercase leading-[0.95] tracking-[-0.01em] text-[#ece7dc] transition-colors duration-150 group-hover:text-[#e11d13] sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#ece7dc]/60">
                      {project.category}
                    </p>
                  </div>
                  <span className="shrink-0 font-display text-2xl italic leading-none text-[#ece7dc]/55 tabular-nums transition-colors duration-150 group-hover:text-[#e11d13]">
                    {project.year}
                  </span>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      <div className="mt-20 flex justify-end border-t border-[#ece7dc]/20 pt-6">
        <Link
          href="/work"
          className="nav-wipe font-display text-3xl italic text-[#ece7dc] transition-colors duration-150 hover:text-[#e11d13]"
        >
          Full archive ({projects.length}) ↘
        </Link>
      </div>

      {/* Case-study quick drawer */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex justify-end bg-[#0a0a0a]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} case study`}
          onClick={() => setSelectedProject(null)}
        >
          <div
            ref={drawerRef}
            data-lenis-prevent
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-[#ece7dc] text-[#0a0a0a]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0a0a0a]/20 bg-[#ece7dc] px-6 py-4">
              <span className="font-mono text-xs tabular-nums text-[#565249]">
                {selectedProject.index} / {selectedProject.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="font-condensed text-base font-bold uppercase tracking-[0.06em] text-[#0a0a0a] transition-colors duration-150 hover:text-[#e11d13]"
              >
                Close ✕
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#0a0a0a]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.alt}
                fill
                sizes="(min-width: 768px) 672px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
              <div>
                <h3 className="font-condensed text-4xl font-extrabold uppercase leading-[0.9] tracking-[-0.015em] sm:text-5xl">
                  {selectedProject.title}
                </h3>
                <p className="mt-4 text-base leading-[1.6] text-[#0a0a0a]">
                  {selectedProject.summary}
                </p>

                <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-[#0a0a0a]/20 py-4 text-sm">
                  <div>
                    <dt className="text-[#565249]">Client</dt>
                    <dd className="mt-0.5 font-medium">{selectedProject.client}</dd>
                  </div>
                  <div>
                    <dt className="text-[#565249]">Timeline</dt>
                    <dd className="mt-0.5 font-medium tabular-nums">
                      {selectedProject.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#565249]">Year</dt>
                    <dd className="mt-0.5 font-medium tabular-nums">
                      {selectedProject.year}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8 space-y-5 text-sm leading-[1.65] text-[#565249]">
                  <div>
                    <h4 className="font-display text-xl italic text-[#0a0a0a]">
                      Direction
                    </h4>
                    <p className="mt-1">{selectedProject.approach}</p>
                  </div>
                  <div>
                    <h4 className="font-display text-xl italic text-[#e11d13]">
                      Result
                    </h4>
                    <p className="mt-1 text-[#0a0a0a]">{selectedProject.outcome}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-baseline justify-between gap-6 border-t border-[#0a0a0a]/20 pt-6">
                <Link
                  href={`/work/${selectedProject.slug}`}
                  className="nav-wipe font-display text-2xl italic text-[#0a0a0a] hover:text-[#e11d13]"
                >
                  Open full case study ↗
                </Link>
                <a
                  href={whatsappHref(
                    `Hi studio8creatives, I saw ${selectedProject.title} and want to discuss a similar brief.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b-2 border-[#e11d13] pb-0.5 text-sm font-bold text-[#0a0a0a] hover:text-[#e11d13]"
                >
                  Discuss similar brief ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
