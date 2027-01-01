import { site, studioStats } from "@/constants/site";

export default function TechLogoStrip() {
  return (
    <section
      aria-label="Studio manifesto and figures"
      className="w-full bg-[#edeae0] px-5 py-20 text-[#080808] sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-9">
          <p className="text-[clamp(2.1rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[#080808]">
            We build loud identities and quiet interfaces—sites that{" "}
            <em className="font-display font-normal italic text-[#e12617]">
              load fast
            </em>
            , print-sharp{" "}
            <em className="font-display font-normal italic">campaigns</em>, and
            systems your team can actually run.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 border-t border-[#080808]/25 pt-6 lg:col-span-3 lg:grid-cols-1 lg:gap-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          {studioStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`${
                idx !== 0 ? "lg:mt-7 lg:border-t lg:border-[#080808]/15 lg:pt-6" : ""
              }`}
            >
              <p className="text-3xl font-black leading-none tracking-[-0.04em] text-[#080808] tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#55524b]">
                {stat.label}
              </p>
            </div>
          ))}
          <p className="col-span-3 pt-2 text-xs font-medium text-[#55524b] lg:col-span-1 lg:mt-7 lg:border-t lg:border-[#080808]/15 lg:pt-5">
            {site.location} · Est.{" "}
            <span className="tabular-nums">{site.founded}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
