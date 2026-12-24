'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { CATALOG_PRODUCTS, type DepartmentId } from '@/lib/catalog';
import { CateringSection } from './CateringSection';
import { DepartmentShowcase } from './DepartmentShowcase';
import { HeroSection } from './HeroSection';
import { LocationFooter } from './LocationFooter';
import { Navbar } from './Navbar';
import { OrderTrackerSection } from './OrderTrackerSection';
import { StorefrontSection } from './StorefrontSection';

export function StorefrontExperience() {
  const [activeDepartment, setActiveDepartment] = useState<DepartmentId | 'all'>(
    'all'
  );
  const [cart, setCart] = useState<Record<string, number>>({});
  const [trackerCode, setTrackerCode] = useState<string | null>(null);

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) => {
      const current = prev[productId] ?? 0;
      const next = Math.max(0, Math.min(50, current + delta));
      const updated = { ...prev };
      if (next === 0) {
        delete updated[productId];
      } else {
        updated[productId] = next;
      }
      return updated;
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCart({});
  }, []);

  const handleSelectDepartmentFromStrip = useCallback((dept: DepartmentId) => {
    setActiveDepartment(dept);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleQuickAddFromCatering = useCallback(
    (productId: string) => {
      handleUpdateQty(productId, 1);
      const checkoutEl = document.getElementById('checkout');
      if (checkoutEl) {
        checkoutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [handleUpdateQty]
  );

  const handleTrackCode = useCallback((code: string) => {
    setTrackerCode(code);
    const trackEl = document.getElementById('track');
    if (trackEl) {
      trackEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleExternalCodeConsumed = useCallback(() => {
    setTrackerCode(null);
  }, []);

  const { cartCount, cartSubtotalXaf } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const product of CATALOG_PRODUCTS) {
      const qty = cart[product.id] ?? 0;
      if (qty > 0) {
        count += qty;
        subtotal += product.priceXaf * qty;
      }
    }
    return { cartCount: count, cartSubtotalXaf: subtotal };
  }, [cart]);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1B19]">
      <Navbar cartCount={cartCount} cartSubtotalXaf={cartSubtotalXaf} />
      <main>
        <HeroSection />
        <DepartmentShowcase
          activeDepartment={activeDepartment}
          onSelectDepartment={handleSelectDepartmentFromStrip}
        />
        <StorefrontSection
          activeDepartment={activeDepartment}
          onChangeDepartment={setActiveDepartment}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onClearCart={handleClearCart}
          onTrackCode={handleTrackCode}
        />
        <OrderTrackerSection
          externalCode={trackerCode}
          onExternalCodeConsumed={handleExternalCodeConsumed}
        />
        <CateringSection onQuickAddProduct={handleQuickAddFromCatering} />
      </main>
      <LocationFooter />
    </div>
  );
}
