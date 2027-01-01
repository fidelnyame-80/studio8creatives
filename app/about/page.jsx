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
  description:
    "About Studio8 Creatives — an Accra design and web studio founded in 2018.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080808]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Small"
          italicWord="by design."
          description={`${site.name} has operated out of ${site.location} since ${site.founded}. One room for identity, interface, and front-end code.`}
        />

        <section className="grid w-full bg-[#edeae0] text-[#080808] lg:grid-cols-12">
          <div className="relative min-h-[420px] overflow-hidden bg-[#111111] lg:col-span-5 lg:min-h-[700px]">
            <Image
              src={images.about}
              alt="Architectural skyline portrait"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="px-5 py-16 sm:px-10 lg:col-span-7 lg:px-16 lg:py-24">
            <p className="text-[clamp(1.75rem,3.6vw,2.9rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#080808]">
              Most delays happen when strategy, Figma, and engineering live on
              three different desks. We keep them together so the site launches
              the way it was art-directed.
            </p>

            <div className="mt-14 grid grid-cols-3 gap-6 border-y border-[#080808]/20 py-8">
              {studioStats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-black tracking-[-0.04em] text-[#080808] tabular-nums sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#55524b]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 divide-y divide-[#080808]/20 border-b border-[#080808]/20">
              {studioPrinciples.map((principle, idx) => (
                <div key={principle.index} className="grid gap-3 py-6 sm:grid-cols-12">
                  <span className="font-display text-2xl italic text-[#e12617] tabular-nums sm:col-span-1">
                    {idx + 1}
                  </span>
                  <h2 className="text-xl font-bold tracking-[-0.025em] text-[#080808] sm:col-span-4">
                    {principle.title}
                  </h2>
                  <p className="text-sm leading-[1.6] text-[#55524b] sm:col-span-7">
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
