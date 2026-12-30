import { BookingExperienceClient } from "@/components/BookingExperienceClient";
import { CorporateInquirySection } from "@/components/CorporateInquirySection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HospitalityStandards } from "@/components/HospitalityStandards";
import { Navbar } from "@/components/Navbar";
import { ReservationTracker } from "@/components/ReservationTracker";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A]">
      <Navbar />
      <main>
        <Hero />
        <HospitalityStandards />
        <BookingExperienceClient />
        <ReservationTracker />
        <CorporateInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
