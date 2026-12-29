import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveTracker } from "@/components/LiveTracker";
import { Navbar } from "@/components/Navbar";
import { ShowroomExperience } from "@/components/ShowroomExperience";
import { TradeInInquiry } from "@/components/TradeInInquiry";
import { TrustPillars } from "@/components/TrustPillars";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0C1118]">
      <Navbar />
      <main>
        <Hero />
        <TrustPillars />
        <ShowroomExperience />
        <LiveTracker />
        <TradeInInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
