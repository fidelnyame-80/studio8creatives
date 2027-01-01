"use client";

import { useEffect, useRef, useState } from "react";
import { EASE_CURTAIN, EASE_ENTRANCE, ensureGsapPlugins, gsap, prefersReducedMotion } from "@/lib/gsap";

const STORAGE_KEY = "s8_intro_seen";

export default function Preloader() {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef(null);
  const lineRef = useRef(null);
  const markRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
    if (alreadySeen || prefersReducedMotion()) {
      window.__s8IntroDone = true;
      window.dispatchEvent(new Event("s8:intro-done"));
      return;
    }

    setVisible(true);
    window.__s8IntroDone = false;
  }, []);

  useEffect(() => {
    if (!visible || !rootRef.current) return;
    ensureGsapPlugins();

    const finish = () => {
      sessionStorage.setItem(STORAGE_KEY, "1");
      window.__s8IntroDone = true;
      window.dispatchEvent(new Event("s8:intro-done"));
      window.__s8Lenis?.start();
      setVisible(false);
    };

    window.__s8Lenis?.stop();

    const safetyTimer = setTimeout(finish, 2600);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          clearTimeout(safetyTimer);
          finish();
        },
      });

      tl.fromTo(
        markRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.48, ease: EASE_ENTRANCE }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.55, ease: EASE_CURTAIN },
          "-=0.22"
        )
        .to(
          markRef.current,
          { yPercent: -100, opacity: 0, duration: 0.34, ease: EASE_CURTAIN },
          "+=0.06"
        )
        .to(
          rootRef.current,
          { yPercent: -100, duration: 0.62, ease: EASE_CURTAIN },
          "-=0.18"
        );
    }, rootRef);

    return () => {
      clearTimeout(safetyTimer);
      window.__s8Lenis?.start();
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] px-6 text-[#ece7dc]"
    >
      <div className="overflow-hidden">
        <div
          ref={markRef}
          className="font-condensed text-3xl font-extrabold uppercase tracking-[0.04em] sm:text-5xl"
        >
          studio<span className="font-display text-[1.18em] font-normal italic text-[#e11d13]">8</span>creatives
        </div>
      </div>
      <div className="mt-5 h-px w-48 overflow-hidden bg-[#ece7dc]/15 sm:w-64">
        <div
          ref={lineRef}
          className="h-full w-full origin-left bg-[#e11d13]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </div>
  );
}
