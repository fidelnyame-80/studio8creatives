import Image from "next/image";
import Link from "next/link";
import { images } from "@/constants/images";

const plates = [
  {
    src: images.webDesignCard,
    caption: "FIG. 01 — WEB DESIGN",
    alt: "Web design studio project preview",
    className: "col-span-2 aspect-[16/10]",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  {
    src: images.brandingCard,
    caption: "FIG. 02 — BRANDING",
    alt: "Branding identity project preview",
    className: "col-span-1 aspect-[4/3]",
    sizes: "(min-width: 1024px) 21vw, 50vw",
  },
  {
    src: images.digitalCard,
    caption: "FIG. 03 — UI/UX",
    alt: "Digital interface design project preview",
    className: "col-span-1 aspect-[4/3]",
    sizes: "(min-width: 1024px) 21vw, 50vw",
  },
];

export default function HeroCards() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {plates.map((plate) => (
        <figure
          key={plate.caption}
          className={`group overflow-hidden rounded-[2px] border border-white/[0.12] bg-[#121214] ${plate.className.split(" ")[0]}`}
        >
          <div className={`relative w-full overflow-hidden ${plate.className.split(" ").slice(1).join(" ")}`}>
            <Image
              src={plate.src}
              alt={plate.alt}
              fill
              priority={plate.caption.startsWith("FIG. 01")}
              sizes={plate.sizes}
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <figcaption className="flex items-center justify-between border-t border-white/[0.08] px-3 py-2 font-mono text-[10px] tracking-[0.12em] text-[#9c978e]">
            <span>{plate.caption}</span>
            <Link
              href="/work"
              className="text-[#6f6b64] transition-colors duration-150 hover:text-[#f2efe9]"
            >
              VIEW
            </Link>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
