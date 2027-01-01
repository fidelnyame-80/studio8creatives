import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/constants/services";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#0b0b0c] px-6 py-24 text-[#f2efe9] lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
              Services
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
              Four focused disciplines, delivered end to end.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex w-fit items-center gap-1.5 border-b border-white/[0.28] pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:text-[#d9382e]"
          >
            Full scope & deliverables
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group grid gap-4 py-8 transition-colors duration-150 hover:bg-[#121214] md:grid-cols-12 md:items-baseline md:gap-8 md:px-4"
            >
              <span className="font-mono text-xs tabular-nums text-[#6f6b64] md:col-span-1">
                {service.index}
              </span>

              <h3 className="text-2xl font-medium tracking-[-0.025em] text-[#f2efe9] md:col-span-4">
                {service.title}
              </h3>

              <p className="max-w-lg text-[15px] leading-[1.6] text-[#9c978e] md:col-span-5">
                {service.summary}
              </p>

              <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                <span className="font-mono text-[11px] tabular-nums uppercase tracking-[0.1em] text-[#6f6b64]">
                  {service.timeline}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#9c978e] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d9382e]"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
