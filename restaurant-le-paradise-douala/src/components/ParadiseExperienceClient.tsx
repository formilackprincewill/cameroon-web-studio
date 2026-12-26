"use client";

import { useState } from "react";
import { MenuSection } from "@/components/MenuSection";
import { BookingSection } from "@/components/BookingSection";

export function ParadiseExperienceClient() {
  const [preselectedIds, setPreselectedIds] = useState<string[]>([]);

  function handleTogglePreselect(id: string) {
    setPreselectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleRemovePreselect(id: string) {
    setPreselectedIds((prev) => prev.filter((x) => x !== id));
  }

  function handleClearPreselect() {
    setPreselectedIds([]);
  }

  return (
    <>
      <MenuSection
        preselectedIds={preselectedIds}
        onTogglePreselect={handleTogglePreselect}
      />
      <BookingSection
        preselectedIds={preselectedIds}
        onRemovePreselect={handleRemovePreselect}
        onClearPreselect={handleClearPreselect}
      />
    </>
  );
}
