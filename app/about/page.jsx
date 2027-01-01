import Image from "next/image";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Process from "@/components/Process";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { images } from "@/constants/images";
import { site, studioPrinciples, studioStats } from "@/constants/site";

export const metadata = {
  title: "About",
  description: `About ${site.name} — an independent design and web studio in ${site.location}.`,
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Small"
          italicWord="by design."
          description={`${site.name} operates from ${site.location}. One room for identity, interface, and front-end engineering.`}
        />

        <section className="grid w-full bg-[#ece7dc] text-[#0a0a0a] lg:grid-cols-12">
          <div className="relative min-h-[420px] overflow-hidden bg-[#0a0a0a] lg:col-span-5 lg:min-h-[700px]">
            <Image
              src={images.about}
              alt="Architectural skyline portrait"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover contrast-[1.08] saturate-[0.35]"
            />
          </div>

          <div className="px-5 py-16 sm:px-10 lg:col-span-7 lg:px-16 lg:py-24">
            <p className="font-condensed text-[clamp(2rem,3.8vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.015em] text-[#0a0a0a]">
              Most delays happen when strategy, design files, and engineering
              sit on separate desks. We keep them in the same room so sites ship
              the way they were art-directed.
            </p>

            <div className="mt-14 grid grid-cols-3 gap-6 border-y border-[#0a0a0a]/20 py-8">
              {studioStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-condensed text-4xl font-extrabold tracking-[-0.02em] text-[#0a0a0a] tabular-nums sm:text-5xl">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.06em] text-[#565249]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 divide-y divide-[#0a0a0a]/20 border-b border-[#0a0a0a]/20">
              {studioPrinciples.map((principle, idx) => (
                <div key={principle.index} className="grid gap-3 py-6 sm:grid-cols-12">
                  <span className="font-display text-2xl italic text-[#e11d13] tabular-nums sm:col-span-1">
                    {idx + 1}
                  </span>
                  <h2 className="font-condensed text-2xl font-bold uppercase tracking-[-0.01em] text-[#0a0a0a] sm:col-span-4">
                    {principle.title}
                  </h2>
                  <p className="text-sm leading-[1.6] text-[#565249] sm:col-span-7">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Process />
        <ContactCTA compact />
      </main>
      <Footer />
    </div>
  );
}
