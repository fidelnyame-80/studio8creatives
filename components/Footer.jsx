import Link from "next/link";
import BrandMark from "./BrandMark";
import { services } from "@/constants/services";
import { navLinks, site, whatsappHref } from "@/constants/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-white/[0.12] bg-[#0b0b0c] px-6 py-16 text-[#f2efe9] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" aria-label={`${site.name} home`}>
              <BrandMark />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-[1.65] text-[#9c978e]">
              Web design, graphic systems, UI/UX design, and brand identity
              built in {site.location}.
            </p>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block border-b border-white/[0.24] pb-0.5 font-mono text-xs tabular-nums tracking-[0.06em] text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:text-[#d9382e]"
            >
              WhatsApp: {site.whatsappNumber}
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6f6b64]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#9c978e] transition-colors duration-150 hover:text-[#f2efe9]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6f6b64]">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-[#9c978e] transition-colors duration-150 hover:text-[#f2efe9]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.1] pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f6b64] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="tabular-nums">{year}</span> {site.name}
          </p>
          <p>
            {site.location} · {site.timezone}
          </p>
        </div>
      </div>
    </footer>
  );
}
