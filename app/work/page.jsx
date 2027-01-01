import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import WorkGallery from "@/components/WorkGallery";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { projects } from "@/constants/projects";

export const metadata = {
  title: "Work",
  description:
    "Selected websites, brand identities, graphic systems, and UI/UX case studies from Studio8 Creatives.",
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0c]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          eyebrow="Selected Work"
          title="Projects across web, branding, graphics, and product UI."
          description="Filter by discipline or switch to the index ledger to scan timelines and categories quickly."
          meta={`${String(projects.length).padStart(2, "0")} Case Studies · 2024–2025`}
        />
        <WorkGallery />
        <ContactCTA compact />
      </main>
      <Footer />
    </div>
  );
}
