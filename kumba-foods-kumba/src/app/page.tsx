import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SupplyPromise from "@/components/SupplyPromise";
import CatalogOrderClient from "@/components/CatalogOrderClient";
import OrderTracker from "@/components/OrderTracker";
import WholesaleInquiry from "@/components/WholesaleInquiry";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1C1917]">
      <Navbar />
      <main>
        <Hero />
        <CatalogOrderClient />
        <SupplyPromise />
        <OrderTracker />
        <WholesaleInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
