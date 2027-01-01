"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { images } from "@/constants/images";
import {
  EASE_ENTRANCE,
  ensureGsapPlugins,
  gsap,
  prefersReducedMotion,
} from "@/lib/gsap";

export default function Hero() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const imgWrapRef = useRef(null);
  const [showCue, setShowCue] = useState(true);

  useEffect(() => {
    const onScroll = () => setShowCue(window.scrollY < 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return undefined;
    ensureGsapPlugins();

    if (prefersReducedMotion()) {
      gsap.set("[data-hero-line]", { yPercent: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      const revealHero = () => {
        gsap.fromTo(
          "[data-hero-line]",
          { yPercent: 112, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.085,
            ease: EASE_ENTRANCE,
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          mediaRef.current,
          { scale: 1.1, opacity: 0.45 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.25,
            ease: EASE_ENTRANCE,
          }
        );
      };

      if (window.__s8IntroDone === false) {
        gsap.set("[data-hero-line]", { yPercent: 112, opacity: 0 });
        window.addEventListener("s8:intro-done", revealHero, { once: true });
      } else {
        revealHero();
      }

      // Scrubbed parallax + depth scale on the hero editorial visual
      gsap.to(imgWrapRef.current, {
        yPercent: 14,
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="editorial-grain relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0a0a0a] text-[#ece7dc]"
    >
      {/* Full-bleed dark editorial visual biased right with crisp scroll depth */}
      <div
        ref={imgWrapRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[58%]"
      >
        <div ref={mediaRef} className="relative h-full w-full">
          <Image
            src={images.about}
            alt="studio8creatives architectural editorial portrait"
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-top brightness-[0.68] contrast-[1.12] saturate-[0.22]"
          />
          {/* Subtle dark edge scrim strictly for headline legibility */}
          <div className="absolute inset-0 bg-[#0a0a0a]/42 lg:bg-transparent" />
          <div className="absolute inset-y-0 left-0 hidden w-48 bg-gradient-to-r from-[#0a0a0a] to-transparent lg:block" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
        </div>
      </div>

      {/* Pure headline lockup — zero eyebrows, zero pills, zero badges, zero blinking dots */}
      <div className="relative z-10 w-full px-5 pb-14 pt-28 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <h1 className="max-w-[96rem] text-[#ece7dc]">
          <span className="block overflow-hidden">
            <span
              data-hero-line
              className="block font-condensed text-[clamp(3.15rem,11.6vw,9.75rem)] font-extrabold lowercase leading-[0.86] tracking-[-0.02em]"
            >
              studio<span className="font-display text-[1.14em] font-normal italic text-[#e11d13]">8</span>creatives
            </span>
          </span>

          <span className="block overflow-hidden">
            <span
              data-hero-line
              className="block font-condensed text-[clamp(3.15rem,12.2vw,10.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.015em]"
            >
              <span className="font-display font-normal lowercase italic tracking-[-0.01em] text-[#ece7dc]">
                shapes
              </span>{" "}
              brands
            </span>
          </span>

          <span className="block overflow-hidden">
            <span
              data-hero-line
              className="block font-condensed text-[clamp(3.15rem,12.2vw,10.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.015em]"
            >
              <span className="font-display font-normal lowercase italic tracking-[-0.01em] text-[#e11d13]">
                &amp; the
              </span>{" "}
              web.
            </span>
          </span>
        </h1>
      </div>

      {/* Minimal bottom rule/progress cue fading out past 120px */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-5 bottom-5 z-10 flex items-center gap-4 transition-opacity duration-500 sm:inset-x-8 lg:inset-x-12 ${
          showCue ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="h-px flex-1 bg-[#ece7dc]/20">
          <div className="h-full w-24 bg-[#e11d13]" />
        </div>
      </div>
    </section>
  );
}
