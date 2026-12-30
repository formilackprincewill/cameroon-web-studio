import { AtmosphereSection } from "@/components/AtmosphereSection";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LoungeMenuAndBooking } from "@/components/LoungeMenuAndBooking";
import { Navbar } from "@/components/Navbar";
import { PrivateEventsInquiry } from "@/components/PrivateEventsInquiry";
import { ReservationTracker } from "@/components/ReservationTracker";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080B14] text-[#E2E8F0]">
      <Navbar />
      <main>
        <Hero />
        <AtmosphereSection />
        <LoungeMenuAndBooking />
        <ReservationTracker />
        <PrivateEventsInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
