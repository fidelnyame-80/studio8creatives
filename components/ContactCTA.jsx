import Link from "next/link";
import { ArrowUpRight, Calendar, MessageSquare } from "lucide-react";
import { site, whatsappHref } from "@/constants/site";

export default function ContactCTA({ compact = false }) {
  const hasCalendly = Boolean(site.calendlyUrl);

  return (
    <section
      id="contact"
      className={`border-t border-white/[0.12] bg-[#0b0b0c] px-6 text-[#f2efe9] lg:px-10 ${
        compact ? "py-20" : "py-24 lg:py-28"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 border border-white/[0.12] bg-[#121214] p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9382e]">
              Start a Project
            </p>
            <h2 className="mt-4 max-w-xl text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-4xl">
              Have a website, identity, or product screen to scope?
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-[1.65] text-[#9c978e]">
              Send a short note on WhatsApp with your timeline and goals, or
              book a 20-minute scoping call. We respond during business hours in{" "}
              {site.location} ({site.timezone}).
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-between rounded-[2px] bg-[#d9382e] px-5 py-4 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:bg-[#c12e25]"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Message on WhatsApp
              </span>
              <span className="font-mono text-[11px] tabular-nums opacity-90">
                {site.whatsappNumber}
              </span>
            </a>

            {hasCalendly ? (
              <a
                href={site.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-between rounded-[2px] border border-white/[0.2] px-5 py-4 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:border-white/[0.45]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-[#9c978e]" aria-hidden="true" />
                  Book via Calendly
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9c978e]" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact#booking"
                className="inline-flex w-full items-center justify-between rounded-[2px] border border-white/[0.2] px-5 py-4 text-sm font-medium text-[#f2efe9] transition-colors duration-150 hover:border-white/[0.45]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-[#9c978e]" aria-hidden="true" />
                  Book a scoping call (Calendly)
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9c978e]" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
