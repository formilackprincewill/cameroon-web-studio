"use client";

import { useState } from "react";
import EntertainmentSpotlight from "@/components/EntertainmentSpotlight";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import LiveTrackerSection from "@/components/LiveTrackerSection";
import LocationAndEventsSection from "@/components/LocationAndEventsSection";
import MenuAndCartSection from "@/components/MenuAndCartSection";
import Navbar from "@/components/Navbar";
import ReserveAndOrderEngine, {
  type EngineMode,
} from "@/components/ReserveAndOrderEngine";

export default function HomeClient() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [engineMode, setEngineMode] = useState<EngineMode>("table");
  const [selectedTableId, setSelectedTableId] = useState<string>(
    "vip-karaoke-vr-table"
  );
  const [latestCode, setLatestCode] = useState<string>("");

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  function handleUpdateQty(itemId: string, delta: number) {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: Math.min(30, nextQty) };
    });
  }

  function handleClearCart() {
    setCart({});
  }

  function scrollToReserve(mode: EngineMode) {
    setEngineMode(mode);
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSelectTable(tableId: string) {
    setSelectedTableId(tableId);
    scrollToReserve("table");
  }

  return (
    <div className="min-h-screen bg-[#101914] text-[#F6F3EC]">
      <Navbar
        cartCount={cartCount}
        onOpenOrderMode={() => scrollToReserve("order")}
      />

      <main>
        <HeroSection
          onReserveTable={() => scrollToReserve("table")}
          onOrderGrill={() => {
            const el = document.getElementById("menu");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />

        <MenuAndCartSection
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onProceedToCheckout={() => scrollToReserve("order")}
        />

        <EntertainmentSpotlight onSelectTable={handleSelectTable} />

        <ReserveAndOrderEngine
          mode={engineMode}
          onModeChange={setEngineMode}
          selectedTableId={selectedTableId}
          onSelectTableId={setSelectedTableId}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onClearCart={handleClearCart}
          onRecordCreated={(code) => setLatestCode(code)}
        />

        <LiveTrackerSection key={latestCode || "tracker"} initialCode={latestCode} />

        <LocationAndEventsSection />
      </main>

      <Footer />
    </div>
  );
}
