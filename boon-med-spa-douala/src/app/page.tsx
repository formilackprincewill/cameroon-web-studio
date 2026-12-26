import { AppointmentTracker } from "@/components/AppointmentTracker";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PhilosophyStrip } from "@/components/PhilosophyStrip";
import { TreatmentBookingClient } from "@/components/TreatmentBookingClient";
import { VipInquirySection } from "@/components/VipInquirySection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F1C1A]">
      <Navbar />
      <main>
        <Hero />
        <PhilosophyStrip />
        <TreatmentBookingClient />
        <AppointmentTracker />
        <VipInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
