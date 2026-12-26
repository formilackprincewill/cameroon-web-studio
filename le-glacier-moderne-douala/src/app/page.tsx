import { AtelierStory } from "@/components/AtelierStory";
import { BranchAndMenuExperience } from "@/components/BranchAndMenuExperience";
import { EventsInquiry } from "@/components/EventsInquiry";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { OrderTracker } from "@/components/OrderTracker";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C1A12]">
      <Navbar />
      <main>
        <Hero />
        <AtelierStory />
        <BranchAndMenuExperience />
        <OrderTracker />
        <EventsInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
