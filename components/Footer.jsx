import Link from "next/link";
import BrandMark from "./BrandMark";
import { services } from "@/constants/services";
import { navLinks, site, whatsappHref } from "@/constants/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full bg-[#0a0a0a] px-5 py-16 text-[#ece7dc] sm:px-8 lg:px-12">
      <div className="grid gap-10 border-b border-[#ece7dc]/15 pb-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" aria-label={`${site.name} home`}>
            <BrandMark />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-[1.6] text-[#ece7dc]/60">
            {site.location} · {site.timezone}
          </p>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block border-b border-[#e11d13] pb-0.5 text-sm font-medium tabular-nums text-[#ece7dc] transition-colors duration-150 hover:text-[#e11d13]"
          >
            {site.whatsappNumber}
          </a>
        </div>

        <div className="md:col-span-3">
          <p className="mb-3 font-condensed text-xs font-bold uppercase tracking-[0.1em] text-[#ece7dc]/40">
            Navigation
          </p>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[#ece7dc]/70 transition-colors duration-150 hover:text-[#ece7dc]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="mb-3 font-condensed text-xs font-bold uppercase tracking-[0.1em] text-[#ece7dc]/40">
            Deliverables
          </p>
          <ul className="space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/services#${service.slug}`}
                  className="text-[#ece7dc]/70 transition-colors duration-150 hover:text-[#ece7dc]"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 text-xs text-[#ece7dc]/45 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <span className="tabular-nums">{year}</span> {site.name}
        </p>
        <p>{site.location}</p>
      </div>
    </footer>
  );
}
