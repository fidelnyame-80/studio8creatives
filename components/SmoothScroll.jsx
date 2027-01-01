"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ensureGsapPlugins, gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    ensureGsapPlugins();

    if (prefersReducedMotion()) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    window.__s8Lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"], a[href^="/#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;
      const hash = href.startsWith("/#") ? href.slice(1) : href;
      if (hash.length <= 1) return;
      if (href.startsWith("/#") && window.location.pathname !== "/") return;

      const target = document.querySelector(hash);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -24, duration: 1.05 });
      }
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      document.removeEventListener("click", onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      if (window.__s8Lenis === lenis) {
        delete window.__s8Lenis;
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target && window.__s8Lenis) {
        setTimeout(() => {
          window.__s8Lenis?.scrollTo(target, { offset: -24, immediate: true });
        }, 60);
      }
    } else if (window.__s8Lenis) {
      window.__s8Lenis.scrollTo(0, { immediate: true });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return children;
}
