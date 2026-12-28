import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HomeClient from "@/components/HomeClient";
import CateringInquiry from "@/components/CateringInquiry";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#18181B]">
      <Navbar />
      <main>
        <Hero />
        <HomeClient />
        <CateringInquiry />
      </main>
      <Footer />
    </div>
  );
}
