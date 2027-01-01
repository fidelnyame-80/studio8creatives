export const projectCategories = [
  "All",
  "Web Design",
  "Branding",
  "UI/UX Designs",
  "Graphic Design",
];

// Swap image paths and final client details here as approved photography arrives.
export const projects = [
  {
    slug: "premium-liquor-collection",
    index: "01",
    title: "Premium Liquor Collection",
    client: "Curated Reserve Spirits",
    category: "Web Design",
    year: "2025",
    duration: "3 weeks",
    featured: true,
    image: "/images/designs1.webp",
    alt: "Dark editorial bottle showcase for Premium Liquor Collection",
    summary:
      "Flagship digital catalog for a reserve spirits collection, pairing low-key bottle photography with sharp serif pacing and uncluttered navigation.",
    challenge:
      "Most beverage sites bury rare stock under promo banners and noisy price tags, flattening the sense of craft behind reserve bottles.",
    approach:
      "We cleared the frame around a single bottle silhouette, restrained gold linework, and disciplined slider pacing built for tasting notes and trade inquiries.",
    outcome:
      "Cut hero copy by 45% and structured each bottle release as a focused catalog entry ready for private and wholesale buyers.",
    deliverables: [
      "Homepage art direction",
      "Responsive desktop & mobile layouts",
      "Collection slider UI specification",
      "Dark-surface palette & typography guide",
    ],
  },
  {
    slug: "perfumegal",
    index: "02",
    title: "PerfumeGal",
    client: "PerfumeGal Atelier",
    category: "Branding",
    year: "2025",
    duration: "4 weeks",
    featured: true,
    image: "/images/designs2.webp",
    alt: "Warm editorial fragrance bottle and identity study for PerfumeGal",
    summary:
      "Fragrance identity and editorial storefront concept built around warm stone surfaces, crisp label typography, and daylight still-life direction.",
    challenge:
      "The fragrance line needed tactile poise online without leaning on generic floral motifs or discount badges.",
    approach:
      "Label typography and page grid share the same warm bone tone, letting hard sunlight shadows and generous margins carry the glass silhouette.",
    outcome:
      "Unified bottle labels and web direction into one repeatable launch template for seasonal scent drops.",
    deliverables: [
      "Packaging label typography system",
      "Editorial launch page layout",
      "Still-life photography direction",
      "Color & type usage sheet",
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
    featured: true,
    image: "/images/designs3.webp",
    alt: "Patient-focused website architecture for DentaCare Clinic",
    summary:
      "Structured patient website consolidating five core dental practices, clear appointment entry points, and readable clinician profiles.",
    challenge:
      "Patients had to hunt through dense menus and outdated PDFs to confirm treatments or reach the booking desk.",
    approach:
      "We organized the homepage around the clinic's highest-intent actions—treatment selection, hours, and booking—backed by clean typographic grouping.",
    outcome:
      "Condensed 18 service pages into 5 scannable directories with direct two-step appointment access.",
    deliverables: [
      "Sitemap & patient flow mapping",
      "Multi-section website design",
      "Treatment directory architecture",
      "Responsive mobile screen set",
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
    featured: true,
    image: "/images/designs4.webp",
    alt: "Dark SaaS analytics interface redesign for Nexora Analytics",
    summary:
      "Product dashboard redesign focused on tabular KPI alignment, clean date-range comparison, and high-contrast multi-series chart legibility.",
    challenge:
      "Finance and growth teams lost time decoding cramped cards that hid period-over-period variance.",
    approach:
      "Enforced strict column rhythm, tabular numerals on all core metrics, and calm navigation separating reporting views from configuration.",
    outcome:
      "Reduced primary dashboard clutter from 12 competing panels to 5 decisive views with uniform comparison controls.",
    deliverables: [
      "Information hierarchy & UX wireframes",
      "KPI & chart component specs",
      "Filter bar and table state designs",
      "Interactive review prototype",
    ],
  },
  {
    slug: "nexora-campaign-visual",
    index: "05",
    title: "Nexora Launch Visual",
    client: "Nexora Campaign Study",
    category: "Graphic Design",
    year: "2024",
    duration: "2 weeks",
    featured: false,
    image: "/images/designs5.webp",
    alt: "High-contrast automotive campaign art direction for Nexora",
    summary:
      "High-contrast campaign key visual and launch header study balancing architectural night lighting with tight display headline locks.",
    challenge:
      "The key visual had to hold strong contrast from wide launch banners down to square announcement crops.",
    approach:
      "Anchored composition on a single horizontal vanishing line, keeping headline typography isolated in clean dark space.",
    outcome:
      "Shipped one master artwork plus four locked aspect ratios for web headers, decks, and social rollouts.",
    deliverables: [
      "Primary campaign key visual",
      "Hero layout composition",
      "Supporting grid strip",
      "Multi-ratio export pack",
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
    featured: false,
    image: "/images/designs6.webp",
    alt: "Poster collage identity and four-discipline site design for Studio A",
    summary:
      "Poster-led identity system and four-column service layout built for an independent design practice working across editorial and print.",
    challenge:
      "The practice needed an unmistakable visual voice without obscuring its core service offering.",
    approach:
      "Paired condensed uppercase display locks and cut-paper portrait art with a razor-clean dark index below.",
    outcome:
      "Rolled out a unified visual grammar across proposals, launch decks, and portfolio homepages.",
    deliverables: [
      "Wordmark & poster grid system",
      "Collage art direction",
      "Portfolio homepage layout",
      "Four-discipline service index",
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
