"use client";

import { useEffect, useRef } from "react";
import { processSteps } from "@/constants/site";
import {
  EASE_CURTAIN,
  EASE_ENTRANCE,
  ensureGsapPlugins,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export default function Process() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return undefined;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      // Scrubbed overall progress line across the 4 phases
      gsap.fromTo(
        trackRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        "[data-step-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: EASE_CURTAIN,
          scrollTrigger: {
            trigger: "[data-process-grid]",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-step-card]",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: EASE_ENTRANCE,
          scrollTrigger: {
            trigger: "[data-process-grid]",
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="editorial-grain w-full bg-[#0a0a0a] px-5 py-24 text-[#ece7dc] sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-condensed text-[clamp(2.9rem,7vw,6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.015em]">
          Four{" "}
          <span className="font-display font-normal lowercase italic tracking-[-0.01em] text-[#e11d13]">
            weeks
          </span>{" "}
          to six.
        </h2>

        <p className="max-w-sm text-sm leading-[1.6] text-[#ece7dc]/65">
          Weekly drops. Written scope on day one. Direct access to the people
          designing and shipping the build.
        </p>
      </div>

      {/* Scrubbed horizontal progress track */}
      <div aria-hidden="true" className="mb-12 h-px w-full bg-[#ece7dc]/15">
        <div
          ref={trackRef}
          className="h-full w-full origin-left bg-[#e11d13]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <ol
        data-process-grid
        className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
      >
        {processSteps.map((step, idx) => (
          <li
            key={step.index}
            data-step-card
            className={`relative pt-6 ${idx % 2 === 1 ? "lg:mt-12" : ""}`}
          >
            <span
              data-step-rule
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px origin-left bg-[#ece7dc]/30"
            />
            <span
              aria-hidden="true"
              className="stroke-numeral block font-display text-[5.5rem] italic leading-[0.82] tabular-nums"
            >
              {step.number}
            </span>
            <h3 className="mt-5 font-condensed text-3xl font-bold uppercase tracking-[-0.01em] text-[#ece7dc]">
              {step.title}
            </h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-[#e11d13] tabular-nums">
              {step.timing}
            </p>
            <p className="mt-4 text-sm leading-[1.65] text-[#ece7dc]/65">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
