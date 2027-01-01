"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/constants/services";
import {
  EASE_CURTAIN,
  EASE_ENTRANCE,
  ensureGsapPlugins,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export default function Services() {
  const sectionRef = useRef(null);
  const previewRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (!sectionRef.current) return undefined;
    ensureGsapPlugins();

    const reduced = prefersReducedMotion();
    if (reduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-service-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: EASE_CURTAIN,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-service-row]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: EASE_ENTRANCE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || prefersReducedMotion()) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    ensureGsapPlugins();
    const xTo = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });

    const onMove = (event) => {
      xTo(event.clientX + 28);
      yTo(event.clientY - 120);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full bg-[#ece7dc] px-5 py-24 text-[#0a0a0a] sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mb-12 flex flex-col gap-4 border-t border-[#0a0a0a]/20 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="font-condensed text-[clamp(2.6rem,6vw,5rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.015em]">
          What we do
        </h2>
        <Link
          href="/services"
          className="nav-wipe w-fit text-sm font-medium text-[#0a0a0a] transition-colors duration-150 hover:text-[#e11d13]"
        >
          Scope &amp; Deliverables ↗
        </Link>
      </div>

      <div
        className="relative"
        onMouseLeave={() => setActiveIndex(null)}
      >
        {services.map((service, idx) => {
          const isItalic = idx % 2 === 1;
          return (
            <div key={service.slug} className="relative">
              <span
                data-service-rule
                aria-hidden="true"
                className="block h-px w-full origin-left bg-[#0a0a0a]/25"
              />
              <Link
                data-service-row
                href={`/services#${service.slug}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onBlur={() => setActiveIndex(null)}
                className="group grid gap-4 py-8 transition-colors duration-200 hover:text-[#e11d13] sm:py-10 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <span className="font-display text-2xl italic text-[#0a0a0a]/45 tabular-nums transition-colors duration-150 group-hover:text-[#e11d13] lg:col-span-1">
                  {service.index}
                </span>

                <h3
                  className={`leading-[0.9] transition-transform duration-300 ease-out group-hover:translate-x-2 lg:col-span-7 ${
                    isItalic
                      ? "font-display text-[clamp(2.6rem,6.2vw,5.5rem)] font-normal italic tracking-[-0.015em]"
                      : "font-condensed text-[clamp(2.6rem,6.2vw,5.5rem)] font-extrabold uppercase tracking-[-0.015em]"
                  }`}
                >
                  {service.title}
                </h3>

                <div className="flex items-end justify-between gap-6 lg:col-span-4">
                  <p className="max-w-xs text-sm leading-[1.55] text-[#565249] transition-colors duration-150 group-hover:text-[#0a0a0a]">
                    {service.summary}
                  </p>
                  <span
                    aria-hidden="true"
                    className="inline-block shrink-0 text-3xl leading-none text-[#0a0a0a] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#e11d13]"
                  >
                    ↗
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
        <span
          data-service-rule
          aria-hidden="true"
          className="block h-px w-full origin-left bg-[#0a0a0a]/25"
        />
      </div>

      {/* Floating cursor-following editorial preview image (desktop only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-30 hidden h-[240px] w-[320px] overflow-hidden bg-[#0a0a0a] transition-opacity duration-200 lg:block ${
          activeIndex !== null ? "opacity-100" : "opacity-0"
        }`}
      >
        {services.map((service, idx) => (
          <Image
            key={service.slug}
            src={service.previewImage}
            alt=""
            fill
            sizes="320px"
            className={`object-cover brightness-[0.95] contrast-[1.08] saturate-[0.78] transition-opacity duration-300 ${
              activeIndex === idx ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
