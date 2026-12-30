"use client";

import { useState } from "react";
import { MenuSection } from "@/components/MenuSection";
import { BookingSection } from "@/components/BookingSection";

export function OpiomExperience() {
  const [selectedPackageId, setSelectedPackageId] = useState("");

  return (
    <>
      <MenuSection
        selectedPackageId={selectedPackageId}
        onSelectPackage={setSelectedPackageId}
      />
      <BookingSection
        selectedPackageId={selectedPackageId}
        onSelectPackage={setSelectedPackageId}
      />
    </>
  );
}
