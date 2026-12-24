"use client";

import { useState } from "react";
import {
  SERVICES,
  getServicesByDivision,
  type DivisionId,
  type ServiceOffering,
} from "@/lib/business";
import { BookingEngine } from "./BookingEngine";
import { ContactLocationSection } from "./ContactLocationSection";
import { DivisionsShowcase } from "./DivisionsShowcase";
import { FooterAndWhatsApp } from "./FooterAndWhatsApp";
import { HeaderNav } from "./HeaderNav";
import { HeroSection } from "./HeroSection";
import { PortfolioSection } from "./PortfolioSection";
import { RequestTracker } from "./RequestTracker";

export function HomeClient() {
  const [selectedDivisionId, setSelectedDivisionId] =
    useState<DivisionId>("real-estate");
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id
  );
  const [latestBookingCode, setLatestBookingCode] = useState<string | null>(
    null
  );

  function handleSelectServiceAndScroll(service: ServiceOffering) {
    setSelectedDivisionId(service.divisionId);
    setSelectedServiceId(service.id);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleChangeDivision(divisionId: DivisionId) {
    setSelectedDivisionId(divisionId);
    const firstInDivision = getServicesByDivision(divisionId)[0];
    if (firstInDivision) {
      setSelectedServiceId(firstInDivision.id);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F9F8] text-[#0F241D]">
      <HeaderNav />
      <main>
        <HeroSection />
        <DivisionsShowcase
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectServiceAndScroll}
        />
        <PortfolioSection onSelectService={handleSelectServiceAndScroll} />
        <BookingEngine
          selectedDivisionId={selectedDivisionId}
          selectedServiceId={selectedServiceId}
          onChangeDivision={handleChangeDivision}
          onChangeService={setSelectedServiceId}
          onBookingCreated={(code) => setLatestBookingCode(code)}
        />
        <RequestTracker externalCode={latestBookingCode} />
        <ContactLocationSection />
      </main>
      <FooterAndWhatsApp />
    </div>
  );
}
