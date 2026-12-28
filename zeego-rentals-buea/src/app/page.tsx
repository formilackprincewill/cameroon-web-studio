import { BookingTracker } from "@/components/BookingTracker";
import { CorporateInquirySection } from "@/components/CorporateInquirySection";
import { FleetAndBookingClient } from "@/components/FleetAndBookingClient";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FleetAndBookingClient />
        <BookingTracker />
        <CorporateInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
