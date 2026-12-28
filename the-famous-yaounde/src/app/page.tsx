import { AtmospherePillars } from "@/components/AtmospherePillars";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MenuAndBookingClient } from "@/components/MenuAndBookingClient";
import { Navbar } from "@/components/Navbar";
import { PrivateEventsInquiry } from "@/components/PrivateEventsInquiry";
import { ReservationTracker } from "@/components/ReservationTracker";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0E0C0B] text-[#FAF7F2]">
      <Navbar />
      <main>
        <Hero />
        <AtmospherePillars />
        <MenuAndBookingClient />
        <ReservationTracker />
        <PrivateEventsInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
