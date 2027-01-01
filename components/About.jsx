import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/constants/images";
import { site, studioStats } from "@/constants/site";

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-white/[0.12] bg-[#0b0b0c] px-6 py-24 text-[#f2efe9] lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <figure className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-white/[0.12] bg-[#121214]">
            <Image
              src={images.about}
              alt="Editorial double-exposure city skyline portrait representing Studio8 Creatives"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
            {site.name} · {site.location}
          </figcaption>
        </figure>

        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
            About the Studio
          </p>

          <h2 className="mt-4 max-w-xl text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
            A small team doing the design and the engineering under one roof.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#9c978e]">
            Founded in Accra in 2018, {site.name} pairs product designers and
            front-end engineers who prefer clear structure over noise. Instead of
            handing off fragile mockups, we stay through build, QA, and launch
            so the finished site reads and performs exactly as intended.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-y border-white/[0.12] py-7">
            {studioStats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-medium tracking-[-0.03em] text-[#f2efe9] tabular-nums sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6f6b64]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-[2px] border border-white/[0.2] px-6 py-3.5 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:border-white/[0.45]"
            >
              More about the studio
              <ArrowRight className="h-4 w-4 text-[#9c978e]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
