"use client";

import { useState } from "react";
import type { MenuItem } from "@/lib/catalog";
import { MenuShowcase } from "@/components/MenuShowcase";
import { ReservationSection } from "@/components/ReservationSection";
import { BookingTracker } from "@/components/BookingTracker";

export function TheSevenExperienceClient() {
  const [preselectedItem, setPreselectedItem] = useState<MenuItem | null>(null);
  const [latestCode, setLatestCode] = useState<string | null>(null);

  function handleSelectItemForBooking(item: MenuItem) {
    setPreselectedItem(item);
    const el = document.getElementById("reserver");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <MenuShowcase onSelectItemForBooking={handleSelectItemForBooking} />
      <ReservationSection
        preselectedItem={preselectedItem}
        onClearPreselected={() => setPreselectedItem(null)}
        onBookingCreated={(code) => setLatestCode(code)}
      />
      <BookingTracker externalCode={latestCode} />
    </>
  );
}
