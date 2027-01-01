import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Process from "@/components/Process";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { services } from "@/constants/services";
import { site, whatsappHref } from "@/constants/site";

export const metadata = {
  title: "Services",
  description:
    "Website designing, graphic designing, UI/UX designs, and branding built by studio8creatives.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Four"
          italicWord="disciplines."
          description="Websites, graphic systems, product interfaces, and brand identity. Nothing padded onto the menu."
        />

        <section className="w-full bg-[#ece7dc] px-5 py-8 text-[#0a0a0a] sm:px-8 lg:px-12 lg:py-14">
          <div className="divide-y divide-[#0a0a0a]/20">
            {services.map((service, idx) => (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-24 grid gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20"
              >
                <div className="lg:col-span-6">
                  <span className="font-display text-3xl italic text-[#e11d13] tabular-nums">
                    {service.index}
                  </span>
                  <h2
                    className={`mt-2 leading-[0.88] ${
                      idx % 2 === 1
                        ? "font-display text-[clamp(2.8rem,5.8vw,5rem)] font-normal italic tracking-[-0.015em]"
                        : "font-condensed text-[clamp(2.8rem,5.8vw,5rem)] font-extrabold uppercase tracking-[-0.015em]"
                    }`}
                  >
                    {service.title}
                  </h2>
                  <p className="mt-6 max-w-md text-base leading-[1.65] text-[#565249]">
                    {service.description}
                  </p>
                  <p className="mt-4 text-sm text-[#0a0a0a]">
                    Timeline:{" "}
                    <span className="font-display text-xl italic tabular-nums">
                      {service.timeline}
                    </span>
                  </p>
                  <a
                    href={whatsappHref(
                      `Hi ${site.name}, I'd like to scope a ${service.title} project.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-block border-b-2 border-[#0a0a0a] pb-1 font-condensed text-xl font-bold uppercase tracking-[0.01em] text-[#0a0a0a] transition-colors duration-150 hover:border-[#e11d13] hover:text-[#e11d13]"
                  >
                    Ask about {service.shortTitle} ↗
                  </a>
                </div>

                <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
                  <ul className="divide-y divide-[#0a0a0a]/15 border-y border-[#0a0a0a]/15">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="py-4 text-base font-medium text-[#0a0a0a]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm leading-[1.55] text-[#565249]">
                    For: {service.idealFor}
                  </p>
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
