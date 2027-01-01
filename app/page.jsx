import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechLogoStrip from "@/components/TechLogoStrip";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import About from "@/components/About";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0b0c]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechLogoStrip />
        <Services />
        <Portfolio />
        <Process />
        <About />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
