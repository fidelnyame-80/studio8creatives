export const site = {
  name: "studio8creatives",
  shortName: "studio8",
  wordmarkNumber: "8",
  url: "https://studio8creatives.com",
  location: "Accra, Ghana",
  timezone: "GMT",
  description:
    "studio8creatives is an independent design and web studio in Accra, Ghana specializing in website designing, graphic designing, UI/UX designs, and branding.",
  whatsappNumber: "+233593565378",
  whatsappDigits: "233593565378",
  // Paste live Calendly URL here to activate direct booking links.
  calendlyUrl: "",
  defaultWhatsappMessage:
    "Hi studio8creatives, I'd like to discuss a project.",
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
  { value: 150, suffix: "+", label: "Clients served" },
  { value: 250, suffix: "+", label: "Projects delivered" },
  { value: 8, suffix: " yrs", label: "in operation" },
];

export const processSteps = [
  {
    number: "1",
    index: "01",
    title: "Discovery & Scope",
    timing: "Week 1",
    description:
      "Audit the current site or brand, pin down audience and deliverables, and agree on a fixed schedule before a pixel moves.",
    output: "Written brief & milestone schedule",
  },
  {
    number: "2",
    index: "02",
    title: "Structure & Direction",
    timing: "Week 2",
    description:
      "Sitemap, content hierarchy, wireframes, and one decisive visual direction set against real copy—never dummy text.",
    output: "Architecture, wireframes & type sheet",
  },
  {
    number: "3",
    index: "03",
    title: "Design & Build",
    timing: "Weeks 3–5",
    description:
      "Responsive interface layouts, motion choreography, and production Next.js engineering delivered in weekly review drops.",
    output: "Staging URL or brand master kit",
  },
  {
    number: "4",
    index: "04",
    title: "Review & Handover",
    timing: "Week 6",
    description:
      "Cross-device QA, performance tuning, SEO metadata, and clean documentation so your team owns the finished work.",
    output: "Live launch & source files",
  },
];

export const studioPrinciples = [
  {
    index: "01",
    title: "Hierarchy before ornament",
    description:
      "Scale, rhythm, and real photography carry the page. Nothing sits on the canvas unless it sharpens meaning or pace.",
  },
  {
    index: "02",
    title: "Real copy from week one",
    description:
      "We lay out actual headlines, offers, and product names early so every screen holds its tension at launch.",
  },
  {
    index: "03",
    title: "Direct line to the makers",
    description:
      "You talk straight to the designers and engineers building the site via WhatsApp and scheduled reviews—zero relays.",
  },
  {
    index: "04",
    title: "Engineered to last",
    description:
      "Clean component architecture, documented brand systems, and lean code keep updates fast long after handoff.",
  },
];
