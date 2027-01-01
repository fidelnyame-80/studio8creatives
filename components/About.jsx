"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { images } from "@/constants/images";
import { site } from "@/constants/site";
import {
  EASE_ENTRANCE,
  ensureGsapPlugins,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export default function About() {
  const sectionRef = useRef(null);
  const portraitRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return undefined;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        portraitRef.current,
        { yPercent: -8, scale: 1.1 },
        {
          yPercent: 8,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        "[data-about-item]",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: EASE_ENTRANCE,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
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
      id="about"
      className="grid w-full bg-[#ece7dc] text-[#0a0a0a] lg:grid-cols-2"
    >
      <div className="relative min-h-[420px] w-full overflow-hidden bg-[#0a0a0a] lg:min-h-[680px]">
        <div ref={portraitRef} className="relative h-full w-full">
          <Image
            src={images.about}
            alt="Architectural portrait representing studio8creatives"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover contrast-[1.08] saturate-[0.35]"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between px-5 py-16 sm:px-10 sm:py-24 lg:px-16">
        <h2
          data-about-item
          className="font-condensed text-[clamp(2.8rem,5.8vw,5.25rem)] font-extrabold leading-[0.9] tracking-[-0.015em] text-[#0a0a0a]"
        >
          Design &amp; code in the{" "}
          <em className="font-display font-normal italic tracking-[-0.01em] text-[#e11d13]">
            same room
          </em>
          .
        </h2>

        <div className="mt-14 space-y-6 lg:mt-0">
          <p
            data-about-item
            className="max-w-md text-base leading-[1.65] text-[#565249]"
          >
            {site.name} operates from {site.location}. Keeping identity, UI,
            and front-end engineering on one desk stops good work from getting
            diluted in handoff.
          </p>

          <Link
            data-about-item
            href="/about"
            className="nav-wipe inline-block font-display text-2xl italic text-[#0a0a0a] transition-colors duration-150 hover:text-[#e11d13] sm:text-3xl"
          >
            About {site.name} ↘
          </Link>
        </div>
      </div>
    </section>
  );
}
