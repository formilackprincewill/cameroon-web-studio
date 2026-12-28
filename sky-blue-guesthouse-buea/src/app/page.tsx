import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveLookup } from "@/components/LiveLookup";
import { LocationInquiry } from "@/components/LocationInquiry";
import { Navbar } from "@/components/Navbar";
import { StayExperienceClient } from "@/components/StayExperienceClient";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main>
        <Hero />
        <StayExperienceClient />
        <LiveLookup />
        <LocationInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
