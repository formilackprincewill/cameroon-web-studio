import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveTracker } from "@/components/LiveTracker";
import { LocationInquiry } from "@/components/LocationInquiry";
import { Navbar } from "@/components/Navbar";
import { SalonExperienceClient } from "@/components/SalonExperienceClient";
import { StudioPillars } from "@/components/StudioPillars";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#1F1523]">
      <Navbar />
      <main>
        <Hero />
        <StudioPillars />
        <SalonExperienceClient />
        <LiveTracker />
        <LocationInquiry />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
