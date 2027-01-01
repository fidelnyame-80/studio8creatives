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
    "About Studio8 Creatives — an Accra-based web design, branding, graphic design, and UI/UX studio founded in 2018.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0c]">
      <Navbar />
      <main className="flex-1 text-[#f2efe9]">
        <PageHeader
          eyebrow="About"
          title="Design and engineering kept in the same room."
          description={`${site.name} operates from ${site.location}. Since ${site.founded}, we have worked directly with founders, clinics, retail brands, and software teams across West Africa and beyond.`}
          meta={`${site.location} · Est. ${site.founded}`}
        />

        <section className="px-6 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <figure className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-white/[0.12] bg-[#121214]">
                <Image
                  src={images.about}
                  alt="Editorial city skyline double-exposure portrait"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                {site.location} · {site.timezone}
              </figcaption>
            </figure>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-medium leading-[1.25] tracking-[-0.025em] text-[#f2efe9] sm:text-3xl">
                Small enough that you speak directly to the people making the
                work. Experienced enough to ship reliably on schedule.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[#9c978e]">
                Most agency delays happen in translation—between sales decks,
                design files, and outsourced developers. We keep strategy,
                visual design, and front-end code tightly connected so every
                headline, breakpoint, and spacing decision holds up in the real
                browser.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#9c978e]">
                We focus strictly on four disciplines: Website Designing,
                Graphic Designing, UI/UX Designs, and Branding. If a request
                falls outside that scope, we say so up front.
              </p>

              <div className="mt-12 grid grid-cols-3 gap-6 border-y border-white/[0.12] py-8">
                {studioStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-3xl font-medium tracking-[-0.03em] text-[#f2efe9] tabular-nums sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6f6b64]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-14">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
                  Working Principles
                </p>
                <div className="mt-5 divide-y divide-white/[0.12] border-y border-white/[0.12]">
                  {studioPrinciples.map((principle) => (
                    <div
                      key={principle.index}
                      className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#6f6b64] sm:col-span-1">
                        {principle.index}
                      </span>
                      <h3 className="text-lg font-medium tracking-[-0.015em] text-[#f2efe9] sm:col-span-4">
                        {principle.title}
                      </h3>
                      <p className="text-sm leading-[1.65] text-[#9c978e] sm:col-span-7">
                        {principle.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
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
