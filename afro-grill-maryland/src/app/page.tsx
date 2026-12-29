import EventInquirySection from "@/components/EventInquirySection";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LiveTracker from "@/components/LiveTracker";
import MenuAndOrderClient from "@/components/MenuAndOrderClient";
import Navbar from "@/components/Navbar";
import StoryPillars from "@/components/StoryPillars";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1814]">
      <Navbar />
      <main>
        <Hero />
        <StoryPillars />
        <MenuAndOrderClient />
        <LiveTracker />
        <EventInquirySection />
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
