import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AtmosphereSection } from "@/components/AtmosphereSection";
import { MenuAndBookingClient } from "@/components/MenuAndBookingClient";
import { BookingLookupSection } from "@/components/BookingLookupSection";
import { ContactInquirySection } from "@/components/ContactInquirySection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0D0A0B] text-[#FAF6F0]">
      <Navbar />
      <main>
        <Hero />
        <AtmosphereSection />
        <MenuAndBookingClient />
        <BookingLookupSection />
        <ContactInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
