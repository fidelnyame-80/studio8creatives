import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import { services } from "@/constants/services";
import { site, whatsappHref } from "@/constants/site";

export const metadata = {
  title: "Contact",
  description:
    "Message Studio8 Creatives on WhatsApp or schedule a call via Calendly.",
};

export default function ContactPage() {
  const hasCalendly = Boolean(site.calendlyUrl);

  return (
    <div className="flex min-h-screen flex-col bg-[#080808]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="Talk"
          italicWord="directly."
          description="No contact-form limbo. Message the studio on WhatsApp or book a 20-minute scoping slot."
        />

        <section className="grid w-full lg:grid-cols-2">
          <div className="flex flex-col justify-between bg-[#e12617] px-5 py-16 text-[#080808] sm:px-10 sm:py-20 lg:px-14 lg:py-24">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.06em]">
                WhatsApp · Fastest reply
              </p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-[clamp(2rem,4.8vw,3.5rem)] font-black leading-none tracking-[-0.04em] tabular-nums transition-opacity duration-150 hover:opacity-75"
              >
                {site.whatsappNumber} ↗
              </a>
              <p className="mt-6 max-w-md text-base leading-[1.6] text-[#080808]/80">
                Drop a short note with what you need and when you want to launch.
                Quick links by discipline:
              </p>
            </div>

            <ul className="mt-12 divide-y divide-[#080808]/25 border-y border-[#080808]/25">
              {services.map((service) => (
                <li key={service.slug}>
                  <a
                    href={whatsappHref(
                      `Hi Studio8 Creatives, I'd like to discuss a ${service.title} project.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-baseline justify-between py-4 font-display text-3xl italic text-[#080808] transition-transform duration-150 hover:translate-x-2"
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
            className="scroll-mt-20 flex flex-col justify-between bg-[#edeae0] px-5 py-16 text-[#080808] sm:px-10 sm:py-20 lg:px-14 lg:py-24"
          >
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.06em] text-[#55524b]">
                Scheduled Call
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.8rem,6vw,4.75rem)] italic leading-[0.95] text-[#080808]">
                Calendly
              </h2>

              {hasCalendly ? (
                <>
                  <p className="mt-6 max-w-md text-base leading-[1.65] text-[#55524b]">
                    Pick an open 20-minute window to walk through goals, scope,
                    and schedule.
                  </p>
                  <a
                    href={site.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 inline-block border-b-2 border-[#080808] pb-1 text-2xl font-bold tracking-[-0.03em] text-[#080808] transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617]"
                  >
                    Open Calendly ↗
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-6 max-w-md text-base leading-[1.65] text-[#55524b]">
                    Public booking link is being connected. Request a call slot
                    on WhatsApp and we will send an invite right away.
                  </p>
                  <a
                    href={whatsappHref(
                      "Hi Studio8 Creatives, I'd like to schedule a 20-minute call. What times work this week?"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 inline-block border-b-2 border-[#080808] pb-1 text-2xl font-bold tracking-[-0.03em] text-[#080808] transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617]"
                  >
                    Request a call slot ↗
                  </a>
                </>
              )}
            </div>

            <div className="mt-14 border-t border-[#080808]/20 pt-6 text-sm text-[#55524b]">
              <p className="font-bold text-[#080808]">{site.location}</p>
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
