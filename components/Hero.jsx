import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroCards from "./heroCards";
import { site, whatsappHref } from "@/constants/site";

export default function Hero() {
  return (
    <section className="bg-[#0b0b0c] px-6 pb-16 pt-12 text-[#f2efe9] lg:px-10 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9c978e]">
              {site.location} · Est.{" "}
              <span className="tabular-nums">{site.founded}</span>
            </p>

            <h1 className="mt-6 max-w-2xl text-[2.75rem] font-medium leading-[1.04] tracking-[-0.035em] text-[#f2efe9] sm:text-6xl lg:text-[4.25rem]">
              Websites, brand identities, and interfaces built with restraint.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.65] text-[#9c978e] sm:text-[17px]">
              Studio8 Creatives is an independent design and front-end studio
              in Accra. We work directly with founders and teams to plan,
              design, and ship clear websites, graphic systems, and product
              interfaces.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/work"
                className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#d9382e] px-6 py-3.5 text-sm font-medium tracking-[0.01em] text-[#f2efe9] transition-colors duration-150 hover:bg-[#c12e25]"
              >
                Selected work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.2] px-6 py-3.5 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:border-white/[0.45]"
              >
                Start on WhatsApp
                <ArrowUpRight className="h-4 w-4 text-[#9c978e]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCards />
          </div>
        </div>
      </div>
    </section>
  );
}
