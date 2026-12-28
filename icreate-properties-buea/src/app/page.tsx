import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LandlordInquiry } from "@/components/LandlordInquiry";
import { ListingsAndBooking } from "@/components/ListingsAndBooking";
import { LiveTracker } from "@/components/LiveTracker";
import { Navbar } from "@/components/Navbar";
import { TrustPillars } from "@/components/TrustPillars";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#0F172A]">
      <Navbar />
      <main>
        <Hero />
        <TrustPillars />
        <ListingsAndBooking />
        <LiveTracker />
        <LandlordInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
