"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "./BrandMark";
import { navLinks, site, whatsappHref } from "@/constants/site";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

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
    <header className="sticky top-0 z-50 w-full border-b border-[#edeae0]/15 bg-[#080808]">
      <nav
        aria-label="Primary navigation"
        className="flex h-14 w-full items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link
          href="/"
          aria-label={`${site.name} home`}
          onClick={() => setMenuOpen(false)}
          className="transition-opacity duration-150 hover:opacity-75"
        >
          <BrandMark />
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium tracking-[-0.01em] transition-colors duration-150 ${
                  active
                    ? "text-[#e12617]"
                    : "text-[#edeae0]/70 hover:text-[#edeae0]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#e12617] pb-0.5 text-[13px] font-medium text-[#edeae0] transition-colors duration-150 hover:text-[#e12617]"
          >
            WhatsApp ↗
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#edeae0] transition-colors duration-150 hover:text-[#e12617] md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 bottom-0 top-14 z-50 flex flex-col justify-between bg-[#e12617] px-5 py-10 text-[#080808] md:hidden"
        >
          <div className="flex flex-col border-t border-[#080808]/25">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#080808]/25 py-5 font-display text-5xl italic leading-none tracking-[-0.02em] transition-transform duration-150 hover:translate-x-2"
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
              className="border-b-2 border-[#080808] pb-2 text-2xl font-bold tracking-[-0.03em]"
            >
              WhatsApp {site.whatsappNumber} ↗
            </a>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#080808]/70">
              {site.name} — {site.location}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
