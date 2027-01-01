"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandMark from "./BrandMark";
import { navLinks, site, whatsappHref } from "@/constants/site";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled || menuOpen
          ? "border-white/[0.12] bg-[#0b0b0c]/95 backdrop-blur-sm"
          : "border-white/[0.08] bg-[#0b0b0c]"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          aria-label={`${site.name} home`}
          onClick={() => setMenuOpen(false)}
          className="transition-opacity duration-150 hover:opacity-80"
        >
          <BrandMark />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13px] tracking-[0.01em] transition-colors duration-150 ${
                  active
                    ? "text-[#f2efe9]"
                    : "text-[#9c978e] hover:text-[#f2efe9]"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-px bg-[#d9382e]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/[0.2] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:bg-[#d9382e]"
          >
            WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/[0.16] text-[#f2efe9] transition-colors duration-150 hover:border-white/[0.32] md:hidden"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/[0.1] bg-[#0b0b0c] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/[0.08]">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-4 text-lg transition-colors duration-150 ${
                    active ? "text-[#d9382e]" : "text-[#f2efe9]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#6f6b64]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#d9382e] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-[#f2efe9] transition-colors duration-150 hover:bg-[#c12e25]"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p className="text-center font-mono text-[11px] tabular-nums tracking-[0.08em] text-[#6f6b64]">
              {site.whatsappNumber} · {site.location}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
