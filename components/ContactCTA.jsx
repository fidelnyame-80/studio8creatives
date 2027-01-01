"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { site, whatsappHref } from "@/constants/site";
import { ensureGsapPlugins, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function ContactCTA({ compact = false }) {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const hasCalendly = Boolean(site.calendlyUrl);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return undefined;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { y: 26, skewY: 2.2 },
        {
          y: -14,
          skewY: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`w-full overflow-hidden bg-[#e11d13] px-5 text-[#0a0a0a] sm:px-8 lg:px-12 ${
        compact ? "py-16 sm:py-24" : "py-24 sm:py-32 lg:py-40"
      }`}
    >
      <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
        <div ref={headlineRef}>
          <h2 className="font-condensed text-[clamp(3.6rem,12vw,10.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.02em] text-[#0a0a0a]">
            Bring the{" "}
            <span className="block font-display font-normal lowercase italic tracking-[-0.015em]">
              brief.
            </span>
          </h2>
        </div>

        <div className="flex flex-col items-start gap-5 lg:items-end lg:text-right">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-2 border-[#0a0a0a] pb-1 font-condensed text-3xl font-bold uppercase tracking-[-0.01em] text-[#0a0a0a] tabular-nums transition-opacity duration-150 hover:opacity-70 sm:text-5xl"
          >
            WhatsApp {site.whatsappNumber} ↗
          </a>

          {hasCalendly ? (
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-wipe font-display text-2xl italic text-[#0a0a0a] transition-opacity duration-150 hover:opacity-70 sm:text-3xl"
            >
              Or schedule a call ↗
            </a>
          ) : (
            <Link
              href="/contact#booking"
              className="nav-wipe font-display text-2xl italic text-[#0a0a0a] transition-opacity duration-150 hover:opacity-70 sm:text-3xl"
            >
              Or schedule a call ↗
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
