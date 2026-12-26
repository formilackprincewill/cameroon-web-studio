import { AvailabilityInquiry } from "@/components/AvailabilityInquiry";
import { ClinicalPillars } from "@/components/ClinicalPillars";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveTracker } from "@/components/LiveTracker";
import { Navbar } from "@/components/Navbar";
import { PharmacyExperienceClient } from "@/components/PharmacyExperienceClient";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main>
        <Hero />
        <ClinicalPillars />
        <PharmacyExperienceClient />
        <LiveTracker />
        <AvailabilityInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
