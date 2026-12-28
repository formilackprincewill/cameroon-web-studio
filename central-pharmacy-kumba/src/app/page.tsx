import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClinicalPillars } from "@/components/ClinicalPillars";
import { PharmacyCatalogBooking } from "@/components/PharmacyCatalogBooking";
import { LiveOrderTracker } from "@/components/LiveOrderTracker";
import { AvailabilityInquiry } from "@/components/AvailabilityInquiry";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ClinicalPillars />
        <PharmacyCatalogBooking />
        <LiveOrderTracker />
        <AvailabilityInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
