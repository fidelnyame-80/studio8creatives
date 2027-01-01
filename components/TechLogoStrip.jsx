import { site, studioStats } from "@/constants/site";

export default function TechLogoStrip() {
  return (
    <section
      aria-label="Studio facts"
      className="border-y border-white/[0.12] bg-[#0b0b0c] px-6 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/[0.08] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        {studioStats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col justify-between gap-2 py-7 pr-6 sm:px-6 sm:first:pl-0"
          >
            <span className="text-2xl font-medium tracking-[-0.03em] text-[#f2efe9] tabular-nums sm:text-3xl">
              {stat.value}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9c978e]">
              {stat.label}
            </span>
          </div>
        ))}

        <div className="flex flex-col justify-between gap-2 py-7 pl-6 sm:px-6 sm:pr-0">
          <span className="text-2xl font-medium tracking-[-0.03em] text-[#f2efe9] sm:text-3xl">
            {site.timezone}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9c978e]">
            {site.location}
          </span>
        </div>
      </div>
    </section>
  );
}
