export const projectCategories = [
  "All",
  "Web Design",
  "Branding",
  "UI/UX Designs",
  "Graphic Design",
];

// Sample project metadata aligned with the existing images in /public/images/designs1–6.webp.
// Replace client names, figures, and summaries with final case-study copy as needed.
export const projects = [
  {
    slug: "black-label-reserve",
    index: "01",
    title: "Black Label Reserve",
    client: "Curated Reserve Concepts",
    category: "Web Design",
    year: "2025",
    duration: "3 weeks",
    latest: true,
    featured: true,
    image: "/images/designs1.webp",
    alt: "Dark editorial landing page hero featuring a whiskey bottle showcase for Black Label Reserve",
    summary:
      "Editorial product showcase for a reserve spirits collection, built around dark bottle photography, serif headlines, and quiet navigation.",
    challenge:
      "Beverage distributor sites often drown flagship bottles in promotional banners and cluttered pricing grids, stripping away the calm pacing buyers expect for reserve stock.",
    approach:
      "We stripped the hero down to a single focal bottle, restrained brass linework, and a direct collection trigger paired with crisp slider controls for tasting notes.",
    outcome:
      "Clear visual hierarchy reduced hero copy by 45% and framed each bottle edition as an editorial catalog entry ready for trade buyers.",
    deliverables: [
      "Homepage art direction",
      "Responsive desktop & mobile mockups",
      "Collection carousel UI spec",
      "Typography and dark-surface palette guide",
    ],
  },
  {
    slug: "perfumegal-storefront",
    index: "02",
    title: "PerfumeGal",
    client: "PerfumeGal Atelier",
    category: "Branding",
    year: "2025",
    duration: "4 weeks",
    latest: true,
    featured: true,
    image: "/images/designs2.webp",
    alt: "Warm cream editorial perfume landing page displaying a glass eau de parfum bottle on marble",
    summary:
      "Visual identity direction and landing page concept pairing warm paper surfaces, crisp label design, and high-contrast editorial typography.",
    challenge:
      "The fragrance line needed to feel refined and tactile online without resorting to busy floral overlays or loud discount stickers.",
    approach:
      "We built the label typography and page grid on the same warm stone palette, letting natural daylight shadows and restrained spacing carry the bottle photography.",
    outcome:
      "Unified packaging labels and web art direction into one repeatable template system for seasonal scent releases.",
    deliverables: [
      "Packaging label typography system",
      "Editorial landing page layout",
      "Still-life photography direction",
      "Color & type guideline sheet",
    ],
  },
  {
    slug: "dentacare-clinic",
    index: "03",
    title: "DentaCare Clinic",
    client: "DentaCare Dental Group",
    category: "Web Design",
    year: "2024",
    duration: "5 weeks",
    latest: false,
    featured: true,
    image: "/images/designs3.webp",
    alt: "Clean healthcare website layout showing dental services and patient appointment entry points",
    summary:
      "Patient-facing website redesign organizing five core dental services, clear appointment routing, and readable practitioner summaries.",
    challenge:
      "Prospective patients had to dig through dense PDFs and phone menus to confirm which treatments the clinic actually offered.",
    approach:
      "We mapped the homepage directly to top patient questions—treatment categories, clinic hours, and direct booking—using warm photography and calm spacing.",
    outcome:
      "Reorganized 18 treatment pages into 5 scannable service groups with a two-step booking path visible above the fold.",
    deliverables: [
      "Sitemap & patient flow mapping",
      "Multi-section marketing website design",
      "Iconography & service directory cards",
      "Mobile responsive screen set",
    ],
  },
  {
    slug: "nexora-analytics",
    index: "04",
    title: "Nexora Analytics",
    client: "Nexora Software",
    category: "UI/UX Designs",
    year: "2025",
    duration: "5 weeks",
    latest: true,
    featured: true,
    image: "/images/designs4.webp",
    alt: "Dark product dashboard interface displaying revenue KPIs, conversion metrics, and line charts",
    summary:
      "B2B analytics dashboard interface prioritizing tabular KPI legibility, date-range filtering, and structured revenue trend reporting.",
    challenge:
      "Finance and growth teams spent too long parsing cramped chart widgets that hid percentage changes and date comparisons.",
    approach:
      "We established strict column alignment, consistent tabular numerals across all four primary KPIs, and a calm sidebar hierarchy separating reporting from settings.",
    outcome:
      "Reduced primary dashboard widgets from 12 competing panels to 5 focused views with consistent comparison intervals.",
    deliverables: [
      "Information hierarchy & UX wireframes",
      "Dashboard KPI & chart component specs",
      "Filter bar and table state designs",
      "Interactive prototype for review",
    ],
  },
  {
    slug: "nexora-launch-concept",
    index: "05",
    title: "Nexora Launch Visual",
    client: "Nexora Campaign Study",
    category: "Graphic Design",
    year: "2024",
    duration: "2 weeks",
    latest: false,
    featured: false,
    image: "/images/designs5.webp",
    alt: "High-contrast dark automotive campaign key visual with architectural night lighting",
    summary:
      "Launch key visual and promotional header study exploring dramatic studio lighting, disciplined headline stacking, and structured proof bars.",
    challenge:
      "The concept campaign needed high visual contrast that could adapt cleanly from a desktop hero banner down to square launch announcements.",
    approach:
      "We composed the visual around a single strong horizontal vanishing line, reserving the left column strictly for headline copy and action triggers.",
    outcome:
      "Delivered a master key visual plus four cropped aspect ratios ready for web banners, slide decks, and social rollouts.",
    deliverables: [
      "Primary campaign key visual",
      "Landing header layout",
      "Feature strip composition",
      "Multi-ratio social export pack",
    ],
  },
  {
    slug: "studio-a-identity",
    index: "06",
    title: "Studio A Identity",
    client: "Studio A Practice",
    category: "Branding",
    year: "2024",
    duration: "4 weeks",
    latest: false,
    featured: false,
    image: "/images/designs6.webp",
    alt: "Editorial portfolio homepage and poster collage system for an independent design studio",
    summary:
      "Poster-led visual identity and four-column service homepage built for an independent design practice showcasing editorial and print work.",
    challenge:
      "The studio wanted a sharp point of view that stood apart from plain minimal templates while keeping its service list immediately legible.",
    approach:
      "We paired condensed uppercase display headlines and cut-paper portrait art with a disciplined dark four-column service index underneath.",
    outcome:
      "Established a distinctive homepage and poster grammar applied across proposals, social drops, and project decks.",
    deliverables: [
      "Wordmark & poster grid system",
      "Editorial collage art direction",
      "Portfolio homepage UI layout",
      "Four-discipline service index design",
    ],
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { prev: null, next: null };

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
