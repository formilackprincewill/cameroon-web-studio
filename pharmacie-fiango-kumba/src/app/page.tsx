import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveTracker } from "@/components/LiveTracker";
import { LocationInquiry } from "@/components/LocationInquiry";
import { Navbar } from "@/components/Navbar";
import { PharmacyExperienceClient } from "@/components/PharmacyExperienceClient";
import { TrustPillars } from "@/components/TrustPillars";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F9FBF9] text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <TrustPillars />
        <PharmacyExperienceClient />
        <LiveTracker />
        <LocationInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
