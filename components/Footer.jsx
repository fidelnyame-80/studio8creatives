import Link from "next/link";
import BrandMark from "./BrandMark";
import { services } from "@/constants/services";
import { navLinks, site, whatsappHref } from "@/constants/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full bg-[#080808] px-5 py-14 text-[#edeae0] sm:px-8 lg:px-12">
      <div className="grid gap-10 border-b border-[#edeae0]/15 pb-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" aria-label={`${site.name} home`}>
            <BrandMark />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-[1.55] text-[#edeae0]/60">
            {site.location} · {site.timezone}
          </p>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block border-b border-[#e12617] pb-0.5 text-sm font-medium tabular-nums text-[#edeae0] transition-colors duration-150 hover:text-[#e12617]"
          >
            {site.whatsappNumber}
          </a>
        </div>

        <ul className="space-y-2.5 text-sm md:col-span-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[#edeae0]/70 transition-colors duration-150 hover:text-[#edeae0]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className="space-y-2.5 text-sm md:col-span-4">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className="text-[#edeae0]/70 transition-colors duration-150 hover:text-[#edeae0]"
              >
                {service.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-col gap-2 text-xs text-[#edeae0]/45 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <span className="tabular-nums">{year}</span> {site.name}
        </p>
        <p>Accra design &amp; web studio</p>
      </div>
    </footer>
  );
}
