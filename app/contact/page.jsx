import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import { services } from "@/constants/services";
import { site, whatsappHref } from "@/constants/site";

export const metadata = {
  title: "Contact",
  description: `Message ${site.name} on WhatsApp or schedule a scoping call.`,
};

export default function ContactPage() {
  const hasCalendly = Boolean(site.calendlyUrl);

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Talk"
          italicWord="directly."
          description="Skip contact-form limbo. Message the studio on WhatsApp or schedule a 20-minute scoping call."
        />

        <section className="grid w-full lg:grid-cols-2">
          <div className="flex flex-col justify-between bg-[#e11d13] px-5 py-16 text-[#0a0a0a] sm:px-10 sm:py-20 lg:px-14 lg:py-24">
            <div>
              <p className="font-condensed text-sm font-bold uppercase tracking-[0.08em]">
                WhatsApp · Direct Line
              </p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block font-condensed text-[clamp(2.4rem,5.2vw,4rem)] font-extrabold leading-none tracking-[-0.015em] tabular-nums transition-opacity duration-150 hover:opacity-75"
              >
                {site.whatsappNumber} ↗
              </a>
              <p className="mt-6 max-w-md text-base leading-[1.6] text-[#0a0a0a]/80">
                Send a short note with your scope and target launch date. Quick
                links by discipline:
              </p>
            </div>

            <ul className="mt-12 divide-y divide-[#0a0a0a]/25 border-y border-[#0a0a0a]/25">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={whatsappHref(
                      `Hi ${site.name}, I'd like to discuss a ${service.title} project.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between py-4 font-display text-3xl italic text-[#0a0a0a] transition-transform duration-150 hover:translate-x-2"
                  >
                    <span>{service.title}</span>
                    <span className="font-sans text-lg not-italic">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="booking"
            className="scroll-mt-24 flex flex-col justify-between bg-[#ece7dc] px-5 py-16 text-[#0a0a0a] sm:px-10 sm:py-20 lg:px-14 lg:py-24"
          >
            <div>
              <p className="font-condensed text-sm font-bold uppercase tracking-[0.08em] text-[#565249]">
                Scheduled Call
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,4.75rem)] italic leading-[0.95] text-[#0a0a0a]">
                Calendly
              </h2>

              {hasCalendly ? (
                <>
                  <p className="mt-6 max-w-md text-base leading-[1.65] text-[#565249]">
                    Pick an open 20-minute slot to walk through goals, scope,
                    and schedule.
                  </p>
                  <a
                    href={site.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 inline-block border-b-2 border-[#0a0a0a] pb-1 font-condensed text-2xl font-bold uppercase text-[#0a0a0a] transition-colors duration-150 hover:border-[#e11d13] hover:text-[#e11d13]"
                  >
                    Open Calendly ↗
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-6 max-w-md text-base leading-[1.65] text-[#565249]">
                    Public booking link is being connected. Request a call slot
                    on WhatsApp and we will send an invite right away.
                  </p>
                  <a
                    href={whatsappHref(
                      `Hi ${site.name}, I'd like to schedule a 20-minute call. What times work this week?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 inline-block border-b-2 border-[#0a0a0a] pb-1 font-condensed text-2xl font-bold uppercase text-[#0a0a0a] transition-colors duration-150 hover:border-[#e11d13] hover:text-[#e11d13]"
                  >
                    Request a call slot ↗
                  </a>
                </>
              )}
            </div>

            <div className="mt-14 border-t border-[#0a0a0a]/20 pt-6 text-sm text-[#565249]">
              <p className="font-bold text-[#0a0a0a]">{site.location}</p>
              <p className="mt-1 tabular-nums">
                Mon–Fri · 09:00–18:00 {site.timezone}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
