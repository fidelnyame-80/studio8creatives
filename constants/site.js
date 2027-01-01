export const site = {
  name: "Studio8 Creatives",
  shortName: "Studio8",
  wordmarkNumber: "8",
  url: "https://studio8creatives.com",
  location: "Accra, Ghana",
  timezone: "GMT",
  founded: "2018",
  description:
    "Studio8 Creatives is an Accra design and web studio building websites, brand identities, graphic systems, and product interfaces for growing businesses.",
  whatsappNumber: "+233593565378",
  whatsappDigits: "233593565378",
  // Paste the live Calendly scheduling URL here to activate direct booking links.
  calendlyUrl: "",
  defaultWhatsappMessage:
    "Hi Studio8 Creatives, I'd like to discuss a project.",
};

export function whatsappHref(message = site.defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const studioStats = [
  { value: "150+", label: "Clients served" },
  { value: "250+", label: "Projects delivered" },
  { value: "8 yrs", label: "In operation" },
];

export const processSteps = [
  {
    index: "01",
    title: "Discovery & Scope",
    timing: "Week 1",
    description:
      "We review your current site or brand, define the audience, agree on deliverables, and lock a fixed schedule before any design work starts.",
    output: "Written brief & milestone schedule",
  },
  {
    index: "02",
    title: "Structure & Direction",
    timing: "Week 2",
    description:
      "Site architecture, content hierarchy, wireframes, and one focused visual direction grounded in real copy instead of placeholder text.",
    output: "Sitemap, wireframes & style sheet",
  },
  {
    index: "03",
    title: "Design & Build",
    timing: "Weeks 3–5",
    description:
      "Production layouts, responsive front-end engineering, and asset prep built in weekly review drops so feedback stays concrete.",
    output: "Staging link or brand kit files",
  },
  {
    index: "04",
    title: "Review & Handover",
    timing: "Week 6",
    description:
      "Cross-device QA, performance checks, SEO metadata, and clean handover documentation so your team can update content confidently.",
    output: "Live launch & source files",
  },
];

export const studioPrinciples = [
  {
    index: "01",
    title: "Clarity before decoration",
    description:
      "Typography, hierarchy, and real photography carry the page. Every rule, border, and color choice has to earn its space.",
  },
  {
    index: "02",
    title: "Real copy early",
    description:
      "We write and structure around actual headlines, offers, and product names from week one so layouts survive launch day intact.",
  },
  {
    index: "03",
    title: "Direct communication",
    description:
      "You speak straight to the designers and engineers building the work via WhatsApp and scheduled review calls—no account-manager relays.",
  },
  {
    index: "04",
    title: "Built to maintain",
    description:
      "Clean component structure, documented brand guidelines, and lightweight code mean future edits stay fast and predictable.",
  },
];
