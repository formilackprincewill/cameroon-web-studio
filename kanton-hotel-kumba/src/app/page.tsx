import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HotelExperienceClient from "@/components/HotelExperienceClient";
import AmenitiesSection from "@/components/AmenitiesSection";
import CorporateInquirySection from "@/components/CorporateInquirySection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#1F2937]">
      <Navbar />
      <main>
        <Hero />
        <HotelExperienceClient />
        <AmenitiesSection />
        <CorporateInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
