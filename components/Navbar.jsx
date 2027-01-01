"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "./BrandMark";
import { navLinks, site, whatsappHref } from "@/constants/site";
import { ensureGsapPlugins, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const magneticRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setElevated(currentY > 80);

      if (menuOpen || currentY < 140) {
        setHidden(false);
      } else if (currentY - lastScrollY.current > 10) {
        setHidden(true);
      } else if (lastScrollY.current - currentY > 6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      window.__s8Lenis?.stop();
    } else {
      window.__s8Lenis?.start();
    }
  }, [menuOpen]);

  useEffect(() => {
    const el = magneticRef.current;
    if (!el || prefersReducedMotion()) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    ensureGsapPlugins();
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      xTo(relX * 0.28);
      yTo(relY * 0.38);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const isActive = (href) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          elevated || menuOpen
            ? "border-b border-[#ece7dc]/15 bg-[#0a0a0a]/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="flex h-16 w-full items-center justify-between px-5 sm:px-8 lg:px-12"
        >
          <Link
            href="/"
            aria-label={`${site.name} home`}
            onClick={() => setMenuOpen(false)}
            className="transition-opacity duration-150 hover:opacity-75"
          >
            <BrandMark />
          </Link>

          <div className="hidden items-center gap-8 md:flex lg:gap-10">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  data-active={active ? "true" : "false"}
                  className={`nav-wipe py-0.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-150 ${
                    active
                      ? "text-[#e11d13]"
                      : "text-[#ece7dc]/75 hover:text-[#ece7dc]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              ref={magneticRef}
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border-b border-[#e11d13] pb-0.5 text-[13px] font-medium text-[#ece7dc] transition-colors duration-150 hover:text-[#e11d13]"
            >
              WhatsApp ↗
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="font-condensed text-base font-bold uppercase tracking-[0.06em] text-[#ece7dc] transition-colors duration-150 hover:text-[#e11d13] md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#e11d13] px-5 pb-10 pt-24 text-[#0a0a0a] md:hidden"
        >
          <div className="flex flex-col border-t border-[#0a0a0a]/25">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#0a0a0a]/25 py-4 font-display text-5xl italic leading-none tracking-[-0.02em] transition-transform duration-150 hover:translate-x-2"
              >
                <span>{link.label}</span>
                <span className="font-sans text-lg font-medium not-italic">
                  ↘
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="border-b-2 border-[#0a0a0a] pb-2 font-condensed text-3xl font-bold uppercase tracking-[-0.01em] tabular-nums"
            >
              WhatsApp {site.whatsappNumber} ↗
            </a>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#0a0a0a]/75">
              {site.name} — {site.location}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
