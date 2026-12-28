import DiplomaticInquiry from "@/components/DiplomaticInquiry";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LiveTracker from "@/components/LiveTracker";
import Navbar from "@/components/Navbar";
import ResidenceExperienceClient from "@/components/ResidenceExperienceClient";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#111315]">
      <Navbar />
      <main>
        <Hero />
        <ResidenceExperienceClient />
        <LiveTracker />
        <DiplomaticInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
