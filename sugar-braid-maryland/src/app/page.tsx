import { AppointmentTracker } from "@/components/AppointmentTracker";
import { BridalInquirySection } from "@/components/BridalInquirySection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { StudioExperienceClient } from "@/components/StudioExperienceClient";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FDFBF8] text-[#241618]">
      <Navbar />
      <main>
        <Hero />
        <StudioExperienceClient />
        <AppointmentTracker />
        <BridalInquirySection />
      </main>
      <Footer />
    </div>
  );
}
