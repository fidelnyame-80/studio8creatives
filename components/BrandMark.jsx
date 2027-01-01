import Image from "next/image";
import { images } from "@/constants/images";
import { site } from "@/constants/site";

export default function BrandMark({ tone = "light" }) {
  if (images.logo) {
    return (
      <Image
        src={images.logo}
        alt={site.name}
        width={136}
        height={32}
        className="h-7 w-auto object-contain"
        priority
      />
    );
  }

  const inkClass = tone === "dark" ? "text-[#0a0a0a]" : "text-[#ece7dc]";

  return (
    <span
      className={`inline-flex items-baseline font-condensed text-[22px] font-extrabold lowercase leading-none tracking-[-0.015em] select-none ${inkClass}`}
    >
      studio
      <span className="font-display text-[1.18em] font-normal italic leading-none text-[#e11d13]">
        8
      </span>
      creatives
    </span>
  );
}
