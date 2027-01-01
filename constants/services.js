export const services = [
  {
    index: "01",
    slug: "website-designing",
    title: "Website Designing",
    shortTitle: "Web Design",
    timeline: "3–6 weeks",
    summary:
      "Fast, responsive marketing sites and storefronts engineered in Next.js with clear navigation, sharp typography, and direct inquiry flows.",
    description:
      "We design and build websites that read clearly on both a phone screen in Accra and a wide desktop monitor. Every layout is structured around what visitors need to know first, how they compare options, and the shortest path to messaging or booking your team.",
    deliverables: [
      "Information architecture & page wireframes",
      "Responsive desktop and mobile UI design",
      "Production Next.js & Tailwind CSS build",
      "SEO metadata, sitemap, and speed optimization",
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
    summary:
      "Campaign visuals, social systems, pitch decks, and promotional layouts built on a repeatable typographic grid.",
    description:
      "Consistent visual output separates established businesses from loud, forgettable feeds. We build modular graphic systems—not one-off flyers—so your team can publish announcements, menus, decks, and product campaigns that all look like they came from the same desk.",
    deliverables: [
      "Campaign key visuals and launch art direction",
      "Social media template kits (editable source files)",
      "Investor pitch decks and company profiles",
      "Digital brochures, flyers, and event assets",
      "Export packs sized for web and social channels",
    ],
    idealFor: "Consumer brands, events, marketing teams, and founders raising capital.",
  },
  {
    index: "03",
    slug: "ui-ux-designs",
    title: "UI/UX Designs",
    shortTitle: "UI/UX Design",
    timeline: "2–5 weeks",
    summary:
      "Interface design and user flows for dashboards, web apps, and mobile products where speed and legibility matter.",
    description:
      "We untangle crowded product screens into clear workflows. Starting from user tasks and edge cases, we prototype key journeys in Figma, organize reusable component libraries, and hand engineers crisp states for empty, loading, error, and responsive views.",
    deliverables: [
      "User flows and low-fidelity screen architecture",
      "High-fidelity web or mobile product interfaces",
      "Clickable Figma prototypes for team review",
      "Tokenized component library and state specs",
      "Developer handoff notes and design QA",
    ],
    idealFor: "SaaS teams, internal tools, booking platforms, and fintech apps.",
  },
  {
    index: "04",
    slug: "branding",
    title: "Branding",
    shortTitle: "Branding",
    timeline: "2–4 weeks",
    summary:
      "Complete visual identities—logos, type pairings, color palettes, and usage rules—designed to hold up everywhere your name appears.",
    description:
      "Strong branding is consistency under real-world conditions: a tiny browser favicon, a storefront sign, a dark social avatar, and an invoice PDF. We build restrained, durable identity systems and document exact usage rules so your brand stays sharp as the business grows.",
    deliverables: [
      "Primary wordmark, monogram, and responsive variants",
      "Color system with dark and light contrast rules",
      "Typography scale and pairing guidelines",
      "Art direction and imagery reference board",
      "Practical brand guidelines PDF and vector kit",
    ],
    idealFor: "New ventures, repositioning companies, and multi-product studios.",
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug);
}
