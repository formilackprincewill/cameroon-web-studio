"use client";

import { useState } from "react";
import { getDefaultDates, type RoomTier } from "@/lib/rooms";
import { AmenitiesBar } from "./AmenitiesBar";
import { BookingEngine } from "./BookingEngine";
import { BookingLookup } from "./BookingLookup";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { LocationAndInquiry } from "./LocationAndInquiry";
import { Navbar } from "./Navbar";
import { RoomsShowcase } from "./RoomsShowcase";

export function HotelExperienceClient() {
  const defaultDates = getDefaultDates();
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    "room-with-balcony"
  );
  const [checkIn, setCheckIn] = useState<string>(defaultDates.checkIn);
  const [checkOut, setCheckOut] = useState<string>(defaultDates.checkOut);
  const [recentBookingCode, setRecentBookingCode] = useState<string | null>(
    null
  );

  function scrollToReserve() {
    const el = document.getElementById("reserve");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSelectRoomFromShowcase(room: RoomTier) {
    setSelectedRoomId(room.id);
    scrollToReserve();
  }

  function handleCheckInChange(newCheckIn: string) {
    setCheckIn(newCheckIn);
    if (newCheckIn && checkOut && newCheckIn >= checkOut) {
      const nextDay = new Date(`${newCheckIn}T00:00:00Z`);
      if (!Number.isNaN(nextDay.getTime())) {
        nextDay.setUTCDate(nextDay.getUTCDate() + 1);
        setCheckOut(nextDay.toISOString().slice(0, 10));
      }
    }
  }

  return (
    <div className="min-h-screen bg-alabaster text-obsidian">
      <Navbar />
      <main>
        <HeroSection
          selectedRoomId={selectedRoomId}
          checkIn={checkIn}
          checkOut={checkOut}
          onChangeRoom={setSelectedRoomId}
          onChangeCheckIn={handleCheckInChange}
          onChangeCheckOut={setCheckOut}
          onProceedToReserve={scrollToReserve}
        />
        <AmenitiesBar />
        <RoomsShowcase
          selectedRoomId={selectedRoomId}
          onSelectRoom={handleSelectRoomFromShowcase}
        />
        <BookingEngine
          selectedRoomId={selectedRoomId}
          checkIn={checkIn}
          checkOut={checkOut}
          onChangeRoom={setSelectedRoomId}
          onChangeCheckIn={handleCheckInChange}
          onChangeCheckOut={setCheckOut}
          onBookingCreated={setRecentBookingCode}
        />
        <BookingLookup recentCode={recentBookingCode} />
        <LocationAndInquiry />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
