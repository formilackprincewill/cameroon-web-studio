"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  Flame,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
  Star,
  Wind,
  Wine,
  X,
  ArrowRight,
  Bike,
} from "lucide-react";
import { BUSINESS_INFO, VIP_TABLE_PACKAGES } from "@/lib/catalog";
import MenuAndCartSection from "./MenuAndCartSection";
import DualModeEngine from "./DualModeEngine";
import LiveTrackerSection from "./LiveTrackerSection";
import LocationAndEventSection from "./LocationAndEventSection";

export default function NetworkExperience() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState<Record<string, number>>({
    "whole-fish-plantains": 1,
  });
  const [engineTab, setEngineTab] = useState<"order" | "table">("order");
  const [selectedTableId, setSelectedTableId] = useState<string>(
    VIP_TABLE_PACKAGES[1].id
  );
  const [trackerCode, setTrackerCode] = useState<string | null>(null);

  const totalCartItems = Object.values(cart).reduce((sum, n) => sum + n, 0);

  function incrementItem(itemId: string) {
    setCart((prev) => ({
      ...prev,
      [itemId]: Math.min(25, (prev[itemId] ?? 0) + 1),
    }));
  }

  function decrementItem(itemId: string) {
    setCart((prev) => {
      const nextQty = (prev[itemId] ?? 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: nextQty };
    });
  }

  function clearCart() {
    setCart({});
  }

  function scrollToSection(id: string) {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleProceedToOrder() {
    setEngineTab("order");
    scrollToSection("order");
  }

  function handleSelectVipTable(tablePackageId: string) {
    setSelectedTableId(tablePackageId);
    setEngineTab("table");
    scrollToSection("order");
  }

  function handleTrackCode(code: string) {
    setTrackerCode(code);
    scrollToSection("track");
  }

  return (
    <div className="min-h-screen bg-[#110F0E] text-[#F7F2EA] flex flex-col">
      {/* Sticky Dark-Glass Header */}
      <header className="sticky top-0 z-50 ember-glass">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D68838] to-[#9E2A2B] flex items-center justify-center shadow-lg shadow-[#D68838]/20">
              <Flame className="w-5 h-5 text-[#110F0E]" />
            </div>
            <div>
              <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F7F2EA] block leading-none">
                Network
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#D68838] font-semibold block mt-1">
                Restaurant & Lounge
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C8BEB2]"
          >
            <a href="#menu" className="hover:text-[#F7F2EA] transition-colors">
              Charcoal Menu
            </a>
            <a href="#lounge" className="hover:text-[#F7F2EA] transition-colors">
              VIP Lounge
            </a>
            <a href="#order" className="hover:text-[#F7F2EA] transition-colors">
              Order & Reserve
            </a>
            <a href="#track" className="hover:text-[#F7F2EA] transition-colors">
              Live Tracker
            </a>
            <a href="#location" className="hover:text-[#F7F2EA] transition-colors">
              Chief Street & Events
            </a>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleProceedToOrder}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#1B1715] hover:bg-[#241E1B] border border-[#D68838]/35 text-xs sm:text-sm font-semibold text-[#F7F2EA] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#D68838]" />
              <span className="hidden sm:inline">Tray</span>
              <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#D68838] text-[#110F0E] text-xs font-bold">
                {totalCartItems}
              </span>
            </button>

            <Link
              href="/admin"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#110F0E]/80 hover:bg-[#1B1715] border border-[#D68838]/20 hover:border-[#D68838]/50 text-xs font-semibold text-[#C8BEB2] hover:text-[#F7F2EA] transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-[#D68838]" />
              <span>Staff Portal</span>
            </Link>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 rounded-xl bg-[#1B1715] border border-[#D68838]/25 flex items-center justify-center text-[#F7F2EA] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D68838]/15 bg-[#110F0E]/95 backdrop-blur-xl px-4 py-4 space-y-2">
            {[
              { href: "#menu", label: "Charcoal Grill & Bar Menu" },
              { href: "#lounge", label: "Chic Evening Lounge" },
              { href: "#order", label: "Order & VIP Table Booking" },
              { href: "#track", label: "Live Order & Table Tracker" },
              { href: "#location", label: "Chief Street Location & Events" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm font-medium text-[#F7F2EA] hover:bg-[#1B1715]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[#D68838]/15 flex items-center justify-between px-2">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#D68838]"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lounge & Kitchen Staff Portal (/admin)</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* HERO SECTION */}
        <section className="relative min-h-[86vh] flex items-center overflow-hidden">
          {/* Background Photography */}
          <div className="absolute inset-0">
            <img
              src="/images/hero-grill.jpg"
              alt="Network Restaurant & Lounge signature charcoal grill spread in Molyko, Buea"
              className="w-full h-full object-cover object-center scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#110F0E] via-[#110F0E]/88 to-[#110F0E]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110F0E] via-transparent to-[#110F0E]/60" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <div className="max-w-3xl">
              {/* Verified Rating & Location Badge */}
              <div className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-[#1B1715]/90 border border-[#D68838]/40 backdrop-blur-md text-xs sm:text-sm font-medium text-[#F7F2EA] mb-6 shadow-xl">
                <span className="inline-flex items-center gap-1 font-bold text-[#D68838]">
                  <Star className="w-3.5 h-3.5 fill-[#D68838] text-[#D68838]" />
                  4.6★
                </span>
                <span className="text-[#D68838]/60">·</span>
                <span>Chief Street, Opposite NFC Bank, Molyko</span>
                <span className="text-[#D68838]/60 hidden sm:inline">·</span>
                <span className="text-[#E7A55B] font-semibold">
                  Open Daily 11 AM – 12 AM
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight text-[#F7F2EA] leading-[1.06]">
                Where Molyko Gathers for{" "}
                <span className="italic text-[#D68838]">Charcoal Fire</span> &
                Midnight Cocktails.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#C8BEB2] max-w-2xl leading-relaxed">
                Welcome to <strong className="text-[#F7F2EA]">Network Restaurant & Lounge</strong> —
                Buea&apos;s upscale charcoal grill, mixology cocktail bar, and chic
                air-conditioned lounge at the entrance of Chief Street, adjacent to
                the Main Palace.
              </p>

              {/* Hero CTAs */}
              <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
                <button
                  type="button"
                  onClick={handleProceedToOrder}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#D68838] hover:bg-[#E7A55B] text-[#110F0E] font-bold text-sm sm:text-base transition-all shadow-2xl shadow-[#D68838]/25 cursor-pointer"
                >
                  <Flame className="w-5 h-5" />
                  <span>Order Charcoal Grill</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectVipTable(VIP_TABLE_PACKAGES[1].id)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#9E2A2B] hover:bg-[#BD3738] text-[#F7F2EA] font-bold text-sm sm:text-base transition-all shadow-2xl shadow-[#9E2A2B]/30 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Reserve VIP Lounge Table</span>
                </button>

                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#1B1715]/85 hover:bg-[#241E1B] border border-[#D68838]/30 text-[#F7F2EA] font-semibold text-sm sm:text-base transition-colors"
                >
                  <span>Explore Menu</span>
                </a>
              </div>

              {/* Signature Highlights Bar */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
                <div className="rounded-2xl bg-[#1B1715]/80 backdrop-blur-md border border-[#D68838]/20 p-4">
                  <div className="flex items-center gap-2 text-[#D68838] text-xs font-semibold uppercase tracking-wider">
                    <Bike className="w-4 h-4" />
                    <span>Early Delivery</span>
                  </div>
                  <p className="text-sm font-semibold text-[#F7F2EA] mt-1">
                    Molyko Delivery from 9:30 AM
                  </p>
                </div>
                <div className="rounded-2xl bg-[#1B1715]/80 backdrop-blur-md border border-[#D68838]/20 p-4">
                  <div className="flex items-center gap-2 text-[#D68838] text-xs font-semibold uppercase tracking-wider">
                    <Wind className="w-4 h-4" />
                    <span>Chic AC Lounge</span>
                  </div>
                  <p className="text-sm font-semibold text-[#F7F2EA] mt-1">
                    VIP Tables & Bottle Service
                  </p>
                </div>
                <div className="rounded-2xl bg-[#1B1715]/80 backdrop-blur-md border border-[#D68838]/20 p-4">
                  <div className="flex items-center gap-2 text-[#D68838] text-xs font-semibold uppercase tracking-wider">
                    <Phone className="w-4 h-4" />
                    <span>Instant WhatsApp</span>
                  </div>
                  <p className="text-sm font-semibold text-[#F7F2EA] mt-1">
                    {BUSINESS_INFO.whatsappDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CHARCOAL GRILL & COCKTAIL MENU + VIP TABLE TOGGLE */}
        <MenuAndCartSection
          cart={cart}
          onIncrement={incrementItem}
          onDecrement={decrementItem}
          onProceedToOrder={handleProceedToOrder}
          onSelectVipTable={handleSelectVipTable}
        />

        {/* CHIC EVENING LOUNGE SPOTLIGHT */}
        <section
          id="lounge"
          className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[#D68838]/15 overflow-hidden"
        >
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Lounge Image */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-[#D68838]/30 shadow-2xl shadow-black/70">
                <img
                  src="/images/lounge-evening.jpg"
                  alt="Chic evening ambiance and VIP lounge hospitality at Network Restaurant & Lounge in Molyko, Buea"
                  className="w-full h-[360px] sm:h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110F0E]/90 via-[#110F0E]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#110F0E]/85 backdrop-blur-md border border-[#D68838]/30 px-5 py-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#D68838] font-semibold block">
                      After-Dark Atmosphere
                    </span>
                    <span className="font-display text-lg font-semibold text-[#F7F2EA]">
                      Air-Conditioned Comfort Until Midnight
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#9E2A2B] text-xs font-bold text-[#F7F2EA]">
                    11 AM – 12 AM
                  </span>
                </div>
              </div>
            </div>

            {/* Editorial Copy & Pillars */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#D68838]">
                <Wine className="w-3.5 h-3.5" />
                <span>Chic Evening Lounge Spotlight</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#F7F2EA] leading-[1.1]">
                Dim Lights, Cold Glassware &{" "}
                <span className="italic text-[#D68838]">Unrushed Buea Nights.</span>
              </h2>

              <p className="text-[#C8BEB2] text-base sm:text-lg leading-relaxed">
                Step off Chief Street into plush climate-controlled seating where
                executive dinners evolve seamlessly into cocktail nights. Whether
                you are closing a deal over grilled gambas or popping chilled bottles
                with fifteen friends, our hosts orchestrate every detail.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="velvet-card rounded-2xl p-5">
                  <Sparkles className="w-5 h-5 text-[#D68838] mb-2.5" />
                  <h3 className="font-display text-lg font-semibold text-[#F7F2EA]">
                    100% Redeemable VIP Credits
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C8BEB2] mt-1.5 leading-relaxed">
                    Every franc of our 35,000 XAF VIP Lounge Table or 75,000 XAF
                    Celebration Booth goes directly toward your bottles and grill feast.
                  </p>
                </div>

                <div className="velvet-card rounded-2xl p-5">
                  <Clock className="w-5 h-5 text-[#D68838] mb-2.5" />
                  <h3 className="font-display text-lg font-semibold text-[#F7F2EA]">
                    Zero-Deposit AC Dining
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C8BEB2] mt-1.5 leading-relaxed">
                    Booking for 2–4 guests? Reserve a Chic Indoor AC Table with 0 XAF
                    deposit and step straight into priority seating.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleSelectVipTable(VIP_TABLE_PACKAGES[1].id)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#9E2A2B] hover:bg-[#BD3738] text-[#F7F2EA] font-bold text-sm transition-colors cursor-pointer"
                >
                  <span>Reserve VIP Lounge Table</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#events"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#1B1715] hover:bg-[#241E1B] border border-[#D68838]/30 text-[#F7F2EA] font-semibold text-sm transition-colors"
                >
                  <span>Plan a Private Celebration</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* DUAL-MODE ORDER & VIP TABLE ENGINE (#order) */}
        <DualModeEngine
          activeTab={engineTab}
          onTabChange={setEngineTab}
          cart={cart}
          onIncrement={incrementItem}
          onDecrement={decrementItem}
          onClearCart={clearCart}
          selectedTableId={selectedTableId}
          onSelectTableId={setSelectedTableId}
          onTrackCode={handleTrackCode}
        />

        {/* LIVE BOOKING & ORDER TRACKER (#track) */}
        <LiveTrackerSection externalCode={trackerCode} />

        {/* LOCATION & PRIVATE EVENT INQUIRY (#location) */}
        <LocationAndEventSection />
      </main>

      {/* EDITORIAL FOOTER */}
      <footer className="border-t border-[#D68838]/20 bg-[#0D0B0A] py-14 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#D68838]/15">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D68838] to-[#9E2A2B] flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#110F0E]" />
              </div>
              <div>
                <span className="font-display text-xl font-semibold text-[#F7F2EA] block leading-none">
                  {BUSINESS_INFO.name}
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D68838] font-semibold block mt-1">
                  4.6 ★ · Molyko, Buea
                </span>
              </div>
            </div>
            <p className="text-sm text-[#C8BEB2] leading-relaxed max-w-md">
              Upscale charcoal grill, signature cocktail bar, and chic
              air-conditioned lounge at the entrance of Chief Street, opposite NFC
              Bank (adjacent to Main Palace), Molyko, Buea.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D68838] mb-3">
              Contact & Hours
            </h4>
            <p className="text-[#F7F2EA] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D68838] shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.locationShort}</span>
            </p>
            <p className="text-[#C8BEB2] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D68838] shrink-0" />
              <span>{BUSINESS_INFO.hoursDisplay} · Delivery 9:30 AM</span>
            </p>
            <p className="text-[#C8BEB2] flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F7F2EA] hover:text-[#D68838]"
              >
                {BUSINESS_INFO.whatsappDisplay}
              </a>
            </p>
            <p className="text-[#C8BEB2] flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D68838] shrink-0" />
              <a
                href={BUSINESS_INFO.secondaryPhoneHref}
                className="hover:text-[#F7F2EA]"
              >
                {BUSINESS_INFO.secondaryPhoneDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D68838] mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-[#C8BEB2]">
              <li>
                <a href="#menu" className="hover:text-[#F7F2EA]">
                  Charcoal Grill & Cocktail Menu
                </a>
              </li>
              <li>
                <a href="#order" className="hover:text-[#F7F2EA]">
                  Takeout, Delivery & VIP Tables
                </a>
              </li>
              <li>
                <a href="#track" className="hover:text-[#F7F2EA]">
                  Live Order & Table Tracker
                </a>
              </li>
              <li>
                <a href="#events" className="hover:text-[#F7F2EA]">
                  Private Events & Celebrations
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#D68838] hover:underline font-semibold"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Lounge & Kitchen Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#C8BEB2]/75">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} · Chief Street, Molyko,
            Buea, Cameroon.
          </p>
          <p>All menu & VIP table prices are server-authoritative in XAF.</p>
        </div>
      </footer>

      {/* FLOATING WHATSAPP CONCIERGE BUTTON */}
      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order or reserve on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-[#0B1410] font-bold text-sm shadow-2xl shadow-black/60 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Orders</span>
      </a>
    </div>
  );
}
