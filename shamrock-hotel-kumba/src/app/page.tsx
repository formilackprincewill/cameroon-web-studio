import AmenitiesDining from "@/components/AmenitiesDining";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import GroupInquirySection from "@/components/GroupInquirySection";
import Hero from "@/components/Hero";
import HotelExperienceClient from "@/components/HotelExperienceClient";
import Navbar from "@/components/Navbar";
import ReservationLookup from "@/components/ReservationLookup";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <HotelExperienceClient />
        <AmenitiesDining />
        <ReservationLookup />
        <GroupInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
