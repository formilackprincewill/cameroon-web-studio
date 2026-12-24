import { DiningPillars } from "@/components/DiningPillars";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { GardenExperienceClient } from "@/components/GardenExperienceClient";
import { Hero } from "@/components/Hero";
import { LiveTracker } from "@/components/LiveTracker";
import { LocationInquiry } from "@/components/LocationInquiry";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1D1B18]">
      <Navbar />
      <main>
        <Hero />
        <DiningPillars />
        <GardenExperienceClient />
        <LiveTracker />
        <LocationInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
