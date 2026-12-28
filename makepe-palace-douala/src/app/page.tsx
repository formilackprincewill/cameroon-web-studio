import { BookingTracker } from "@/components/BookingTracker";
import { EventsInquiry } from "@/components/EventsInquiry";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ResortExperience } from "@/components/ResortExperience";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0E294B]">
      <Navbar />
      <main>
        <Hero />
        <ResortExperience />
        <BookingTracker />
        <EventsInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
