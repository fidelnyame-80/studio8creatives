export const services = [
  {
    index: "01",
    slug: "website-designing",
    title: "Website Designing",
    shortTitle: "Web Design",
    timeline: "3–6 weeks",
    previewImage: "/images/webDesign.webp",
    previewAlt: "Website design editorial preview",
    summary:
      "Flagship marketing sites and storefronts engineered in Next.js with sharp typography, crisp motion, and direct conversion paths.",
    description:
      "We design and ship websites that read with force on both a phone and a wide desktop screen. Architecture starts with what visitors need to verify first, followed by deliberate pacing and the shortest path to messaging or booking your team.",
    deliverables: [
      "Information architecture & page wireframes",
      "Responsive desktop and mobile UI design",
      "Production Next.js, Tailwind & GSAP build",
      "SEO metadata, JSON-LD, sitemap & speed tuning",
      "Launch checklist and handover guide",
    ],
    idealFor: "Service firms, hospitality brands, retail storefronts, and product launches.",
  },
  {
    index: "02",
    slug: "graphic-designing",
    title: "Graphic Designing",
    shortTitle: "Graphic Design",
    timeline: "1–3 weeks",
    previewImage: "/images/designs6.webp",
    previewAlt: "Graphic campaign poster preview",
    summary:
      "Print-sharp campaign visuals, social systems, pitch decks, and promotional layouts locked to a repeatable grid.",
    description:
      "Consistent output separates serious businesses from forgettable feeds. We build modular graphic systems—never disposable flyers—so every launch announcement, deck, and campaign carries one unmistakable voice.",
    deliverables: [
      "Campaign key visuals and launch art direction",
      "Editable social template systems",
      "Investor pitch decks and company profiles",
      "Digital brochures, posters, and event assets",
      "Multi-ratio export packs for web and social",
    ],
    idealFor: "Consumer brands, cultural events, marketing teams, and founders raising capital.",
  },
  {
    index: "03",
    slug: "ui-ux-designs",
    title: "UI/UX Designs",
    shortTitle: "UI/UX Design",
    timeline: "2–5 weeks",
    previewImage: "/images/digital.webp",
    previewAlt: "UI/UX product interface preview",
    summary:
      "Quiet, high-legibility interfaces and flows for dashboards, web apps, and mobile products built for daily speed.",
    description:
      "We strip crowded software screens down to clear task hierarchies. Starting from user flows and edge cases, we prototype critical journeys in Figma and deliver component libraries with empty, loading, error, and responsive states defined.",
    deliverables: [
      "User flows and low-fidelity architecture",
      "High-fidelity web or mobile product screens",
      "Interactive Figma prototypes for review",
      "Tokenized component library and state specs",
      "Engineer handoff notes and design QA",
    ],
    idealFor: "SaaS teams, internal tools, booking platforms, and fintech products.",
  },
  {
    index: "04",
    slug: "branding",
    title: "Branding",
    shortTitle: "Branding",
    timeline: "2–4 weeks",
    previewImage: "/images/branding.webp",
    previewAlt: "Brand identity system preview",
    summary:
      "Distinct visual identities—wordmarks, type pairings, color systems, and usage rules—engineered to hold up everywhere.",
    description:
      "A durable identity works at 16 pixels in a browser tab and at 3 meters on a storefront wall. We craft restrained, high-contrast brand systems and document exact usage rules so your name stays sharp as the company expands.",
    deliverables: [
      "Primary wordmark, monogram & lockup variants",
      "High-contrast dark and light color systems",
      "Display and body typography pairing rules",
      "Art direction and photography reference guide",
      "Practical brand manual PDF and vector masters",
    ],
    idealFor: "New ventures, repositioning brands, and multi-product studios.",
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug);
}
