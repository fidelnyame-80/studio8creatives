import { ArrowUpRight, Calendar, Clock, MapPin, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import Footer from "@/components/Footer";
import { services } from "@/constants/services";
import { site, whatsappHref } from "@/constants/site";

export const metadata = {
  title: "Contact",
  description:
    "Reach Studio8 Creatives directly on WhatsApp or schedule a scoping call via Calendly.",
};

export default function ContactPage() {
  const hasCalendly = Boolean(site.calendlyUrl);

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0c]">
      <Navbar />
      <main className="flex-1 text-[#f2efe9]">
        <PageHeader
          eyebrow="Contact"
          title="Start a conversation directly with the studio."
          description="Skip long intake forms. Message us on WhatsApp with a short summary of what you need, or book a 20-minute scoping call."
          meta={`${site.location} · ${site.timezone}`}
        />

        <section className="px-6 py-20 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between border border-white/[0.12] bg-[#121214] p-8 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#d9382e]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Direct Line · Fastest Reply</span>
                </div>

                <h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-[#f2efe9]">
                  WhatsApp
                </h2>
                <p className="mt-3 font-mono text-lg tabular-nums tracking-[0.02em] text-[#f2efe9]">
                  {site.whatsappNumber}
                </p>
                <p className="mt-4 max-w-lg text-[15px] leading-[1.65] text-[#9c978e]">
                  Share your website link (if you have one), which service you
                  need, and your target launch date. We reply with next steps
                  and a straightforward scope estimate.
                </p>

                <div className="mt-8 border-t border-white/[0.1] pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                    Quick-start by service
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {services.map((service) => (
                      <a
                        key={service.slug}
                        href={whatsappHref(
                          `Hi Studio8 Creatives, I'd like to discuss a ${service.title} project.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-[2px] border border-white/[0.14] px-4 py-3 text-sm text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:text-[#d9382e]"
                      >
                        <span>{service.shortTitle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2.5 rounded-[2px] bg-[#d9382e] px-6 py-4 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:bg-[#c12e25]"
              >
                Open WhatsApp Chat
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div
              id="booking"
              className="scroll-mt-24 flex flex-col justify-between border border-white/[0.12] bg-[#0b0b0c] p-8 sm:p-10 lg:col-span-5"
            >
              <div>
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9c978e]">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Scheduled Call</span>
                </div>

                <h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-[#f2efe9]">
                  Calendly Booking
                </h2>

                {hasCalendly ? (
                  <>
                    <p className="mt-4 text-[15px] leading-[1.65] text-[#9c978e]">
                      Pick an open 20-minute slot to walk through your goals,
                      timeline, and deliverables directly with our team.
                    </p>
                    <a
                      href={site.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex w-full items-center justify-between rounded-[2px] border border-white/[0.24] px-5 py-4 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:border-[#d9382e] hover:bg-[#d9382e]"
                    >
                      <span>Open Calendly schedule</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-[15px] leading-[1.65] text-[#9c978e]">
                      Our public Calendly link is being connected. Until it is
                      live, request a call slot directly on WhatsApp and we will
                      send a calendar invite right away.
                    </p>
                    <a
                      href={whatsappHref(
                        "Hi Studio8 Creatives, I'd like to schedule a 20-minute scoping call. What times work this week?"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex w-full items-center justify-between rounded-[2px] border border-white/[0.24] px-5 py-4 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:border-white/[0.5]"
                    >
                      <span>Request a call slot</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </>
                )}
              </div>

              <dl className="mt-12 space-y-4 border-t border-white/[0.12] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6f6b64]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                      Studio Location
                    </dt>
                    <dd className="mt-1 text-[#f2efe9]">{site.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#6f6b64]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6f6b64]">
                      Response Hours
                    </dt>
                    <dd className="mt-1 tabular-nums text-[#f2efe9]">
                      Mon–Fri, 09:00–18:00 {site.timezone}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
