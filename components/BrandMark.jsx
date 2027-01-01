import Image from "next/image";
import { images } from "@/constants/images";
import { site } from "@/constants/site";

export default function BrandMark({ tone = "light" }) {
  if (images.logo) {
    return (
      <Image
        src={images.logo}
        alt={site.name}
        width={128}
        height={32}
        className="h-7 w-auto object-contain"
        priority
      />
    );
  }

  const inkClass = tone === "dark" ? "text-[#080808]" : "text-[#edeae0]";

  return (
    <span
      className={`inline-flex items-baseline text-[19px] font-black uppercase leading-none tracking-[-0.06em] select-none ${inkClass}`}
    >
      Studio
      <span className="font-display text-[1.3em] font-normal italic leading-none tracking-[-0.02em] text-[#e12617]">
        {site.wordmarkNumber}
      </span>
    </span>
  );
}
