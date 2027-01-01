import Image from "next/image";
import Link from "next/link";
import { images } from "@/constants/images";
import { site } from "@/constants/site";

export default function About() {
  return (
    <section
      id="about"
      className="grid w-full bg-[#edeae0] text-[#080808] lg:grid-cols-2"
    >
      <div className="relative min-h-[420px] w-full overflow-hidden bg-[#111111] lg:min-h-[680px]">
        <Image
          src={images.designs7 || images.about}
          alt="Studio8 Creatives architectural double-exposure portrait"
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-between px-5 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <h2 className="text-[clamp(2.5rem,5.2vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#080808]">
          Design &amp; code in the{" "}
          <em className="font-display font-normal italic text-[#e12617]">
            same room
          </em>
          .
        </h2>

        <div className="mt-14 space-y-6 lg:mt-0">
          <p className="max-w-md text-base leading-[1.65] text-[#55524b]">
            {site.name} started in {site.location} in{" "}
            <span className="tabular-nums">{site.founded}</span>. We stay small
            so the people shaping the identity are the exact people pushing the
            code live.
          </p>

          <Link
            href="/about"
            className="inline-block border-b-2 border-[#080808] pb-1 text-2xl font-display italic text-[#080808] transition-colors duration-150 hover:border-[#e12617] hover:text-[#e12617]"
          >
            About the studio ↘
          </Link>
        </div>
      </div>
    </section>
  );
}
