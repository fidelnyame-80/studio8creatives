"use client";

import { useEffect, useRef } from "react";
import {
  EASE_CURTAIN,
  ensureGsapPlugins,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";
import { site, studioStats } from "@/constants/site";

const statementTokens = [
  { text: "We", italic: false },
  { text: "build", italic: false },
  { text: "loud", italic: true, accent: true },
  { text: "identities", italic: false },
  { text: "and", italic: false },
  { text: "quiet", italic: false },
  { text: "interfaces—sites", italic: false },
  { text: "that", italic: false },
  { text: "load", italic: false },
  { text: "fast,", italic: true, accent: false },
  { text: "print-sharp", italic: false },
  { text: "campaigns,", italic: true, accent: false },
  { text: "and", italic: false },
  { text: "systems", italic: false },
  { text: "your", italic: false },
  { text: "team", italic: false },
  { text: "can", italic: false },
  { text: "actually", italic: false },
  { text: "run.", italic: false },
];

export default function TechLogoStrip() {
  const sectionRef = useRef(null);
  const statRefs = useRef([]);

  useEffect(() => {
    if (!sectionRef.current) return undefined;
    ensureGsapPlugins();

    if (prefersReducedMotion()) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      // Scrubbed word highlight across the manifesto copy
      gsap.fromTo(
        "[data-manifesto-word]",
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-manifesto-copy]",
            start: "top 82%",
            end: "bottom 58%",
            scrub: 0.4,
          },
        }
      );

      // Left-to-right hairline rules drawing via scaleX
      gsap.fromTo(
        "[data-stat-rule]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: EASE_CURTAIN,
          scrollTrigger: {
            trigger: "[data-stats-rail]",
            start: "top 85%",
            once: true,
          },
        }
      );

      // GSAP count-up metrics
      studioStats.forEach((stat, idx) => {
        const el = statRefs.current[idx];
        if (!el) return;
        const counter = { value: 0 };

        gsap.to(counter, {
          value: stat.value,
          duration: 1.35,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-stats-rail]",
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Manifesto and studio statistics"
      className="w-full bg-[#ece7dc] px-5 py-24 text-[#0a0a0a] sm:px-8 sm:py-32 lg:px-12 lg:py-36"
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div data-manifesto-copy className="lg:col-span-9">
          <p className="font-condensed text-[clamp(2.35rem,5.4vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.015em] text-[#0a0a0a]">
            {statementTokens.map((token, idx) => (
              <span
                key={`${token.text}-${idx}`}
                data-manifesto-word
                className={`inline-block mr-[0.22em] ${
                  token.italic
                    ? `font-display font-normal italic tracking-[-0.01em] ${
                        token.accent ? "text-[#e11d13]" : "text-[#0a0a0a]"
                      }`
                    : ""
                }`}
              >
                {token.text}
              </span>
            ))}
          </p>
        </div>

        <div
          data-stats-rail
          className="grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-3 lg:grid-cols-1 lg:gap-y-7"
        >
          {studioStats.map((stat, idx) => (
            <div key={stat.label} className="pt-4 relative">
              <span
                data-stat-rule
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-[#0a0a0a]/30"
              />
              <p
                ref={(el) => {
                  statRefs.current[idx] = el;
                }}
                className="font-condensed text-4xl font-extrabold leading-none tracking-[-0.02em] text-[#0a0a0a] tabular-nums sm:text-5xl"
              >
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.06em] text-[#565249]">
                {stat.label}
              </p>
            </div>
          ))}

          <div className="relative pt-4">
            <span
              data-stat-rule
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px origin-left bg-[#e11d13]"
            />
            <p className="font-display text-2xl italic leading-tight text-[#0a0a0a] sm:text-3xl">
              {site.location}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
