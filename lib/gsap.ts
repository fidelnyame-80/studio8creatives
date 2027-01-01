import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const EASE_ENTRANCE = "power4.out";
export const EASE_CURTAIN = "expo.inOut";
export const EASE_SMOOTH = "power3.out";

let pluginsRegistered = false;

export function ensureGsapPlugins(): void {
  if (typeof window === "undefined" || pluginsRegistered) return;
  gsap.registerPlugin(ScrollTrigger, Flip);
  pluginsRegistered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, Flip };
