import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Process from "@/components/Process";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { services } from "@/constants/services";
import { whatsappHref } from "@/constants/site";

export const metadata = {
  title: "Services",
  description:
    "Website designing, graphic designing, UI/UX designs, and branding built by Studio8 Creatives in Accra, Ghana.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0c]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Services"
          title="Four core disciplines. Clear scope before work begins."
          description="We focus on the design and engineering work that moves a business online—websites, graphic systems, product interfaces, and brand identity."
          meta="04 Disciplines · Fixed Milestones"
        />

        <section className="bg-[#0b0b0c] px-6 py-10 text-[#f2efe9] lg:px-10 lg:py-16">
          <div className="mx-auto max-w-7xl divide-y divide-white/[0.12]">
            {services.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-24 grid gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6f6b64]">
                    <span className="tabular-nums text-[#d9382e]">
                      {service.index}
                    </span>
                    <span>Typical timeline: </span>
                    <span className="tabular-nums text-[#9c978e]">
                      {service.timeline}
                    </span>
                  </div>

                  <h2 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#f2efe9] sm:text-4xl">
                    {service.title}
                  </h2>

                  <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-[#9c978e]">
                    {service.description}
                  </p>

                  <p className="mt-6 border-t border-white/[0.1] pt-4 text-sm text-[#9c978e]">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                      Best suited for:{" "}
                    </span>
                    {service.idealFor}
                  </p>

                  <a
                    href={whatsappHref(
                      `Hi Studio8 Creatives, I'd like to scope a ${service.title} project.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-[2px] border border-white/[0.2] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:bg-[#d9382e]"
                  >
                    Ask about {service.shortTitle}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="lg:col-span-7 lg:pl-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6f6b64]">
                    Included Deliverables
                  </p>
                  <ul className="mt-5 divide-y divide-white/[0.1] border-y border-white/[0.1]">
                    {service.deliverables.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-5 py-4 text-[15px] text-[#f2efe9]"
                      >
                        <span className="font-mono text-[11px] tabular-nums text-[#6f6b64]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Process />
        <ContactCTA compact />
      </main>
      <Footer />
    </div>
  );
}
