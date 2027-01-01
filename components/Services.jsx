import Link from "next/link";
import { services } from "@/constants/services";

export default function Services() {
  return (
    <section
      id="services"
      className="w-full bg-[#edeae0] px-5 py-20 text-[#080808] sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-black uppercase leading-[0.95] tracking-[-0.045em]">
          What we do
        </h2>
        <Link
          href="/services"
          className="w-fit border-b border-[#080808] pb-0.5 text-sm font-medium text-[#080808] transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617]"
        >
          Scope &amp; deliverables ↗
        </Link>
      </div>

      <div className="divide-y divide-[#080808]/20 border-y border-[#080808]/20">
        {services.map((service, idx) => {
          const isItalic = idx % 2 === 1;
          return (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group grid gap-4 py-8 transition-colors duration-150 hover:text-[#e12617] sm:py-10 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <span className="font-display text-2xl italic text-[#080808]/40 tabular-nums transition-colors duration-150 group-hover:text-[#e12617] lg:col-span-1">
                {service.index}
              </span>

              <h3
                className={`text-[clamp(2.2rem,5.8vw,5.25rem)] leading-[0.92] tracking-[-0.04em] transition-transform duration-200 ease-out group-hover:translate-x-2 lg:col-span-7 ${
                  isItalic
                    ? "font-display font-normal italic tracking-[-0.02em]"
                    : "font-black uppercase tracking-[-0.05em]"
                }`}
              >
                {service.title}
              </h3>

              <div className="flex items-end justify-between gap-6 lg:col-span-4">
                <p className="max-w-xs text-sm leading-[1.5] text-[#55524b] transition-colors duration-150 group-hover:text-[#080808]">
                  {service.summary}
                </p>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-3xl leading-none text-[#080808] transition-colors duration-150 group-hover:text-[#e12617]"
                >
                  ↗
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
