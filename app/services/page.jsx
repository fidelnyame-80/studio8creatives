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
    <div className="flex min-h-screen flex-col bg-[#080808]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Four"
          italicWord="disciplines."
          description="Websites, graphic systems, product interfaces, and brand identity. Nothing padded onto the menu."
        />

        <section className="w-full bg-[#edeae0] px-5 py-8 text-[#080808] sm:px-8 lg:px-12 lg:py-14">
          <div className="divide-y divide-[#080808]/20">
            {services.map((service, idx) => (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-20 grid gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20"
              >
                <div className="lg:col-span-6">
                  <span className="font-display text-3xl italic text-[#e12617] tabular-nums">
                    {service.index}
                  </span>
                  <h2
                    className={`mt-2 text-[clamp(2.4rem,5.5vw,4.75rem)] leading-[0.9] ${
                      idx % 2 === 1
                        ? "font-display font-normal italic tracking-[-0.02em]"
                        : "font-black uppercase tracking-[-0.05em]"
                    }`}
                  >
                    {service.title}
                  </h2>
                  <p className="mt-6 max-w-md text-base leading-[1.65] text-[#55524b]">
                    {service.description}
                  </p>
                  <p className="mt-4 text-sm text-[#080808]">
                    Timeline:{" "}
                    <span className="font-display text-xl italic tabular-nums">
                      {service.timeline}
                    </span>
                  </p>
                  <a
                    href={whatsappHref(
                      `Hi Studio8 Creatives, I'd like to scope a ${service.title} project.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-block border-b-2 border-[#080808] pb-1 text-lg font-bold tracking-[-0.02em] text-[#080808] transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617]"
                  >
                    Ask about {service.shortTitle} ↗
                  </a>
                </div>

                <div className="lg:col-span-5 lg:col-start-8 lg:pt-12">
                  <ul className="divide-y divide-[#080808]/15 border-y border-[#080808]/15">
                    {service.deliverables.map((item) => (
                      <li key={item} className="py-4 text-base font-medium text-[#080808]">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm leading-[1.55] text-[#55524b]">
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
