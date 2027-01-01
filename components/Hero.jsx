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
    if (!sectionRef.current || prefersReducedMotion()) return undefined;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 105,
        duration: 0.92,
        stagger: 0.085,
        delay: 0.08,
        ease: EASE_ENTRANCE,
        clearProps: "transform",
      });

      gsap.from(mediaRef.current, {
        scale: 1.09,
        duration: 1.25,
        ease: EASE_ENTRANCE,
        clearProps: "transform",
      });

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
      {/* Full-bleed dark editorial visual biased right with scrubbed depth */}
      <div
        ref={imgWrapRef}
        className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[62%]"
      >
        <div ref={mediaRef} className="relative h-full w-full">
          <Image
            src={images.about}
            alt="studio8creatives architectural editorial portrait"
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover object-top brightness-[0.65] contrast-[1.12] saturate-[0.18]"
          />
        </div>
      </div>

      {/* Strong directional dark scrim protecting headline + fixed header across image seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #0a0a0a 0%, #0a0a0a 32%, rgba(10,10,10,0.88) 50%, rgba(10,10,10,0.42) 74%, rgba(10,10,10,0.18) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0a0a0a]/92 via-[#0a0a0a]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/55 to-transparent"
      />

      {/* Pure headline lockup — uniform Oswald 700 optical weight + Instrument Serif italic */}
      <div className="relative z-10 w-full px-5 pb-14 pt-28 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <h1 className="max-w-[96rem] text-[#ece7dc]">
          <span className="block overflow-hidden">
            <span
              data-hero-line
              className="block font-condensed text-[clamp(3.25rem,11vw,9.25rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em]"
            >
              <span>studio</span><span className="text-[#ece7dc]">8</span><span>creatives</span>
            </span>
          </span>

          <span className="block overflow-hidden">
            <span
              data-hero-line
              className="block font-condensed text-[clamp(3.25rem,11.6vw,9.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em]"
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
              className="block font-condensed text-[clamp(3.25rem,11.6vw,9.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em]"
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
