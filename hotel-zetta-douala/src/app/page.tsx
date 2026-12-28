import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { BookingExperienceClient } from "@/components/BookingExperienceClient";
import { HotelExperience } from "@/components/HotelExperience";
import { ReservationTracker } from "@/components/ReservationTracker";
import { CorporateInquirySection } from "@/components/CorporateInquirySection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <BookingExperienceClient />
        <HotelExperience />
        <ReservationTracker />
        <CorporateInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
