import { CorporateInquiry } from "@/components/CorporateInquiry";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveTracker } from "@/components/LiveTracker";
import { MobilityExperience } from "@/components/MobilityExperience";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#E2E8F0]">
      <Navbar />
      <main>
        <Hero />
        <MobilityExperience />
        <LiveTracker />
        <CorporateInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
