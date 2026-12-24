"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { MENU_ITEMS, formatXaf } from "@/lib/menu";
import { CateringSection } from "@/components/CateringSection";
import { HeritageStorySection } from "@/components/HeritageStorySection";
import { HeroSection } from "@/components/HeroSection";
import { LocationAndFooter } from "@/components/LocationAndFooter";
import {
  MenuAndCheckoutSection,
  type CreatedOrderTicket,
} from "@/components/MenuAndCheckoutSection";
import { Navbar } from "@/components/Navbar";
import { OrderTrackerSection } from "@/components/OrderTrackerSection";

export function HomeClient() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [externalTrackCode, setExternalTrackCode] = useState<string | null>(
    null
  );
  const [recentOrderCode, setRecentOrderCode] = useState<string | null>(null);

  function addItem(id: string) {
    setCart((prev) => ({
      ...prev,
      [id]: Math.min(50, (prev[id] ?? 0) + 1),
    }));
  }

  function decreaseItem(id: string) {
    setCart((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  }

  function removeItem(id: string) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function clearCart() {
    setCart({});
  }

  function handleQuickAddFromHero(id: string) {
    addItem(id);
    const el = document.getElementById("checkout");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleOrderCreated(ticket: CreatedOrderTicket) {
    setRecentOrderCode(ticket.booking_code);
  }

  function handleTrackOrderCode(code: string) {
    setExternalTrackCode(code);
    const el = document.getElementById("track");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const cartSubtotal = MENU_ITEMS.reduce(
    (sum, item) => sum + item.priceXaf * (cart[item.id] ?? 0),
    0
  );

  return (
    <div className="min-h-screen bg-ivory text-cocoa">
      <Navbar cartCount={cartCount} cartSubtotal={cartSubtotal} />
      <main>
        <HeroSection onQuickAddSignature={handleQuickAddFromHero} />
        <HeritageStorySection />
        <MenuAndCheckoutSection
          cart={cart}
          onAddItem={addItem}
          onDecreaseItem={decreaseItem}
          onRemoveItem={removeItem}
          onClearCart={clearCart}
          onOrderCreated={handleOrderCreated}
          onTrackOrderCode={handleTrackOrderCode}
        />
        <OrderTrackerSection
          externalCode={externalTrackCode}
          recentOrderCode={recentOrderCode}
        />
        <CateringSection />
      </main>
      <LocationAndFooter />

      {/* Mobile Floating Order Tray Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-5 left-4 right-20 z-30 lg:hidden">
          <a
            href="#checkout"
            className="flex items-center justify-between rounded-full bg-terracotta px-5 py-3 text-xs font-bold text-ivory shadow-xl ring-2 ring-ivory"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-amber-plantain" />
              {cartCount} dish{cartCount === 1 ? "" : "es"} in tray
            </span>
            <span>Checkout · {formatXaf(cartSubtotal)}</span>
          </a>
        </div>
      )}
    </div>
  );
}
