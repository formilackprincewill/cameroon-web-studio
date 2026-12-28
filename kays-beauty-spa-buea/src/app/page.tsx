import { AppointmentTracker } from "@/components/AppointmentTracker";
import { BridalVoucherInquiry } from "@/components/BridalVoucherInquiry";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { SpaExperience } from "@/components/SpaExperience";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FDF9F7] text-[#2E1A23]">
      <Navbar />
      <main>
        <Hero />
        <SpaExperience />
        <AppointmentTracker />
        <BridalVoucherInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
