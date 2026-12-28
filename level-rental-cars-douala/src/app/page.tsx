import { CorporateWeddingSection } from "@/components/CorporateWeddingSection";
import { FleetAndBookingSection } from "@/components/FleetAndBookingSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ReservationTracker } from "@/components/ReservationTracker";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A0D14] text-[#E5E7EB]">
      <Navbar />
      <main>
        <Hero />
        <FleetAndBookingSection />
        <ReservationTracker />
        <CorporateWeddingSection />
      </main>
      <Footer />
    </div>
  );
}
