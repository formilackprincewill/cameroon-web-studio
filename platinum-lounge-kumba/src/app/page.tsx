import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ExperienceShowcase from "@/components/ExperienceShowcase";
import MenuAndBooking from "@/components/MenuAndBooking";
import LiveLookup from "@/components/LiveLookup";
import EventInquirySection from "@/components/EventInquirySection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090B10] text-[#E2E8F0]">
      <Navbar />
      <main>
        <Hero />
        <ExperienceShowcase />
        <MenuAndBooking />
        <LiveLookup />
        <EventInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
