import { EventsInquiry } from "@/components/EventsInquiry";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { LiveTracker } from "@/components/LiveTracker";
import { Navbar } from "@/components/Navbar";
import { ResortExperiences } from "@/components/ResortExperiences";
import { StayExperienceClient } from "@/components/StayExperienceClient";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#111827]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StayExperienceClient />
        <ResortExperiences />
        <LiveTracker />
        <EventsInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
