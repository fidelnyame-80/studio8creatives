import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import WorkGallery from "@/components/WorkGallery";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Work",
  description:
    "Selected websites, brand identities, graphic systems, and UI/UX case studies from Studio8 Creatives.",
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#080808]">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          title="The"
          italicWord="archive."
          description="Websites, identities, campaigns, and interfaces shipped from Accra. Filter by discipline or switch to the index."
        />
        <WorkGallery />
        <ContactCTA compact />
      </main>
      <Footer />
    </div>
  );
}
