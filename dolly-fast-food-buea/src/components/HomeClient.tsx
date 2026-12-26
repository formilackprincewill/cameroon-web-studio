"use client";

import { useState } from "react";
import { MENU_ITEMS } from "@/lib/menu";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { MenuAndOrderSection } from "./MenuAndOrderSection";
import { KitchenStorySection } from "./KitchenStorySection";
import { OrderTracker } from "./OrderTracker";
import { CateringInquirySection } from "./CateringInquirySection";
import { Footer } from "./Footer";

export function HomeClient() {
  const [cart, setCart] = useState<Record<string, number>>({});

  function handleAddItem(id: string) {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  }

  function handleUpdateQty(id: string, delta: number) {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  }

  function handleClearCart() {
    setCart({});
  }

  function handleOpenCart() {
    const el = document.getElementById("checkout-panel");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const cartTotalXaf = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = MENU_ITEMS.find((m) => m.id === id);
    return sum + (item ? item.priceXaf * qty : 0);
  }, 0);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        cartCount={cartCount}
        cartTotalXaf={cartTotalXaf}
        onOpenCart={handleOpenCart}
      />
      <main className="flex-1">
        <Hero />
        <MenuAndOrderSection
          cart={cart}
          onAddItem={handleAddItem}
          onUpdateQty={handleUpdateQty}
          onClearCart={handleClearCart}
        />
        <KitchenStorySection />
        <OrderTracker />
        <CateringInquirySection />
      </main>
      <Footer />
    </div>
  );
}
