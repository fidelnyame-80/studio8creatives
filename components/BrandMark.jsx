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

  // Uniform optical weight, kerning, and baseline across the entire wordmark
  return (
    <span
      className={`inline-flex items-baseline font-condensed text-[21px] font-bold lowercase leading-none tracking-[-0.01em] select-none ${inkClass}`}
    >
      studio<span className="text-[#e11d13] tabular-nums">{site.wordmarkNumber}</span>creatives
    </span>
  );
}
