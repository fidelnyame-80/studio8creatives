import Link from "next/link";
import { site, whatsappHref } from "@/constants/site";

export default function ContactCTA({ compact = false }) {
  const hasCalendly = Boolean(site.calendlyUrl);

  return (
    <section
      id="contact"
      className={`w-full bg-[#e12617] px-5 text-[#080808] sm:px-8 lg:px-12 ${
        compact ? "py-16 sm:py-20" : "py-20 sm:py-28 lg:py-36"
      }`}
    >
      <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-[clamp(3.2rem,11vw,9.5rem)] font-black uppercase leading-[0.84] tracking-[-0.055em] text-[#080808]">
            Bring the{" "}
            <span className="block font-display font-normal normal-case italic tracking-[-0.025em]">
              brief.
            </span>
          </h2>
        </div>

        <div className="flex flex-col items-start gap-5 lg:items-end lg:text-right">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-2 border-[#080808] pb-1 text-2xl font-bold tracking-[-0.03em] text-[#080808] transition-opacity duration-150 hover:opacity-70 sm:text-4xl"
          >
            WhatsApp <span className="tabular-nums">{site.whatsappNumber}</span> ↗
          </a>

          {hasCalendly ? (
            <a
              href={site.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[#080808]/60 pb-0.5 font-display text-2xl italic text-[#080808] transition-opacity duration-150 hover:opacity-70 sm:text-3xl"
            >
              Or book 20 min on Calendly ↗
            </a>
          ) : (
            <Link
              href="/contact#booking"
              className="border-b border-[#080808]/60 pb-0.5 font-display text-2xl italic text-[#080808] transition-opacity duration-150 hover:opacity-70 sm:text-3xl"
            >
              Or schedule a call ↗
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
