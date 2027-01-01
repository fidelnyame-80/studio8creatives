import Image from "next/image";
import Link from "next/link";
import { images } from "@/constants/images";
import { whatsappHref } from "@/constants/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-3.5rem)] w-full flex-col justify-between overflow-hidden bg-[#080808] text-[#edeae0]">
      {/* Monumental cropped numeral anchoring the poster grid */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-6 select-none font-display text-[26rem] italic leading-[0.72] tracking-[-0.06em] text-[#e12617] sm:-bottom-32 sm:-right-10 sm:text-[38rem] lg:-bottom-40 lg:-right-8 lg:text-[48rem]"
      >
        8
      </span>

      <div className="relative z-10 grid flex-1 items-start gap-10 px-5 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pt-16">
        <div className="lg:col-span-8">
          <h1 className="text-[clamp(3.35rem,12.5vw,10.5rem)] font-black uppercase leading-[0.86] tracking-[-0.055em] text-[#edeae0]">
            Studio
            <br />
            <span className="font-display font-normal normal-case italic tracking-[-0.025em] text-[#edeae0]">
              shapes
            </span>{" "}
            <span className="block sm:inline">brands</span>
            <br />
            <span className="font-display font-normal normal-case italic tracking-[-0.025em] text-[#edeae0]">
              &amp; the
            </span>{" "}
            web.
          </h1>
        </div>

        {/* Raw unframed editorial plate overlapping the lower right poster plane */}
        <div className="relative w-full max-w-xs sm:max-w-sm lg:col-span-4 lg:mt-16 lg:max-w-none lg:justify-self-end">
          <Link href="/work/perfumegal-storefront" className="group block">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#111111]">
              <Image
                src={images.about}
                alt="Architectural portrait artwork by Studio8 Creatives"
                fill
                priority
                sizes="(min-width: 1024px) 30vw, 75vw"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Bottom baseline bar — stark typographic links, zero pill/box clutter */}
      <div className="relative z-10 mt-14 flex flex-col gap-6 border-t border-[#edeae0]/20 bg-[#080808]/85 px-5 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12">
        <p className="max-w-xs text-sm leading-[1.5] text-[#edeae0]/80 sm:text-[15px]">
          Websites, visual identities, graphic systems, and product interfaces.
          Independent from Accra.
        </p>

        <div className="flex items-baseline gap-8">
          <Link
            href="/work"
            className="border-b-2 border-[#edeae0] pb-1 text-2xl font-bold tracking-[-0.03em] text-[#edeae0] transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617] sm:text-3xl"
          >
            Work ↘
          </Link>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b-2 border-[#e12617] pb-1 text-2xl font-display italic text-[#edeae0] transition-colors duration-150 hover:text-[#e12617] sm:text-3xl"
          >
            WhatsApp ↗
          </a>
        </div>
      </div>
    </section>
  );
}
