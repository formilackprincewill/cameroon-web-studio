import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClinicalStandards from "@/components/ClinicalStandards";
import TreatmentsAndBooking from "@/components/TreatmentsAndBooking";
import AppointmentTracker from "@/components/AppointmentTracker";
import LocationAndInquiry from "@/components/LocationAndInquiry";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ClinicalStandards />
        <TreatmentsAndBooking />
        <AppointmentTracker />
        <LocationAndInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
