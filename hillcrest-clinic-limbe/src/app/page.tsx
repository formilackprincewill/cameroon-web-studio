import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ClinicalPillars } from "@/components/ClinicalPillars";
import { DepartmentsAndBookingClient } from "@/components/DepartmentsAndBookingClient";
import { AppointmentTracker } from "@/components/AppointmentTracker";
import { CorporateInquirySection } from "@/components/CorporateInquirySection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ClinicalPillars />
        <DepartmentsAndBookingClient />
        <AppointmentTracker />
        <CorporateInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
