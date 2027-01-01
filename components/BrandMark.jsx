import Image from "next/image";
import { images } from "@/constants/images";
import { site } from "@/constants/site";

export default function BrandMark({ compact = false }) {
  if (images.logo) {
    return (
      <Image
        src={images.logo}
        alt={site.name}
        width={compact ? 112 : 132}
        height={32}
        className="h-7 w-auto object-contain"
        priority
      />
    );
  }

  return (
    <span className="inline-flex items-baseline gap-1.5 select-none">
      <span
        className={`font-bold uppercase tracking-[-0.04em] text-[#f2efe9] ${
          compact ? "text-base" : "text-lg"
        }`}
      >
        Studio<span className="text-[#d9382e]">{site.wordmarkNumber}</span>
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9c978e]">
        Creatives
      </span>
    </span>
  );
}
