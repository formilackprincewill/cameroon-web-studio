import BookingTracker from "@/components/BookingTracker";
import CorporateInquirySection from "@/components/CorporateInquirySection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HotelPillars from "@/components/HotelPillars";
import Navbar from "@/components/Navbar";
import RoomsAndBookingClient from "@/components/RoomsAndBookingClient";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory text-royal">
      <Navbar />
      <main>
        <Hero />
        <HotelPillars />
        <RoomsAndBookingClient />
        <BookingTracker />
        <CorporateInquirySection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
