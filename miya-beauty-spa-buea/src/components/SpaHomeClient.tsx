"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Clock,
  HeartHandshake,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICE_CATEGORIES,
  SPA_SERVICES,
  formatXaf,
  type ServiceCategory,
  type SpaService,
} from "@/lib/catalog";
import Navbar from "./Navbar";
import BookingSection from "./BookingSection";
import BookingTrackerSection from "./BookingTrackerSection";
import ContactSection from "./ContactSection";

export default function SpaHomeClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | ServiceCategory>(
    "All"
  );
  const [selectedServiceName, setSelectedServiceName] = useState<string>(
    "Deep Hydrating Luxury Facial"
  );
  const [latestBookedCode, setLatestBookedCode] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return SPA_SERVICES;
    return SPA_SERVICES.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const signaturePackages = useMemo(() => {
    return SPA_SERVICES.filter(
      (item) => item.category === "Full-Body Spa Packages"
    );
  }, []);

  function handleSelectAndBook(service: SpaService) {
    setSelectedServiceName(service.name);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1916]">
      <Navbar />

      <main>
        {/* 1. Full-Bleed Editorial Hero */}
        <section className="relative isolate overflow-hidden bg-[#1F1916]">
          <img
            src="/images/hero-spa.jpg"
            alt="Miya Beauty Salon & Spa serene treatment suite in Molyko, Buea"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          {/* Refined editorial gradient scrim preserving sunlit travertine depth */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1F1916]/88 via-[#1F1916]/62 to-[#1F1916]/25" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1F1916]/75 via-transparent to-[#1F1916]/20" />

          <div className="mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-between px-4 pb-12 pt-16 sm:px-6 sm:pt-24 lg:px-8">
            <div className="max-w-2xl py-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C7B0]/40 bg-[#1F1916]/55 px-4 py-1.5 text-xs font-medium tracking-[0.14em] text-[#FAF7F2] backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[#E6C7B0]" />
                <span>{BUSINESS_INFO.landmarkBadge}</span>
              </div>

              <h1 className="mt-6 font-editorial text-5xl font-medium leading-[1.05] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
                Stillness, Glow &amp; Bespoke Beauty in Molyko.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EFE7DE] sm:text-lg">
                Welcome to <strong className="font-semibold text-white">Miya Beauty Salon &amp; Spa</strong> —
                an upscale day spa and beauty sanctuary on Main Street, opposite
                NFC Bank. Indulge in targeted botanical facials, restorative
                massages, luxury nail care, and signature salon styling.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#book"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#A97452] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-lg transition-all hover:bg-[#8B5D3F]"
                >
                  <Sparkles className="h-4 w-4" />
                  Book a Treatment
                </a>
                <a
                  href="#treatments"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/40 bg-[#FAF7F2]/10 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] backdrop-blur-sm transition-all hover:bg-[#FAF7F2] hover:text-[#1F1916]"
                >
                  Explore Menu
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* 3 Refined Trust Highlights */}
            <div className="mt-10 grid gap-4 border-t border-[#FAF7F2]/15 pt-8 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2]/12 text-[#E6C7B0]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#FAF7F2]">
                    Signature Spa From 15,000 XAF
                  </p>
                  <p className="mt-0.5 text-xs text-[#D7C9BE]">
                    Transparent XAF pricing across facials, massages, nails &amp; hair.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2]/12 text-[#E6C7B0]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#FAF7F2]">
                    Prime Molyko Landmark
                  </p>
                  <p className="mt-0.5 text-xs text-[#D7C9BE]">
                    Main Street, Opposite NFC Bank · Same building as Ham&apos;s Lounge.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2]/12 text-[#E6C7B0]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#FAF7F2]">
                    Open 7 Days a Week
                  </p>
                  <p className="mt-0.5 text-xs text-[#D7C9BE]">
                    Mon–Sat 8:30 AM – 8:00 PM · Sun 12:00 PM – 7:00 PM.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive Treatment & Package Menu */}
        <section
          id="treatments"
          className="scroll-mt-24 bg-[#FAF7F2] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#A97452]">
                  Curated Service Menu
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-semibold tracking-tight text-[#1F1916] sm:text-5xl">
                  Treatments Crafted for Deep Renewal
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4E433C]">
                  Every session begins with an unhurried consultation and
                  botanical aromas. Select any treatment below to pre-fill your
                  online reservation instantly.
                </p>
              </div>

              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#786A61]">
                Showing {filteredServices.length} of {SPA_SERVICES.length} Rituals
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="mt-9 flex flex-wrap gap-2.5"
              role="tablist"
              aria-label="Filter treatments by category"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-[0.08em] transition-all ${
                      isActive
                        ? "bg-[#1F1916] text-[#FAF7F2] shadow-sm"
                        : "border border-[#1F1916]/12 bg-[#F2ECE3]/75 text-[#4E433C] hover:border-[#A97452] hover:text-[#1F1916]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Treatments Grid */}
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => {
                const isCurrentlySelected =
                  selectedServiceName === service.name;
                return (
                  <article
                    key={service.id}
                    className={`group flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-7 ${
                      isCurrentlySelected
                        ? "border-[#A97452] bg-white shadow-md ring-1 ring-[#A97452]/25"
                        : "border-[#1F1916]/10 bg-white/85"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#786A61]">
                          {service.category}
                        </span>
                        {service.badge && (
                          <span className="rounded-full bg-[#F2ECE3] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8B5D3F]">
                            {service.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-editorial text-2xl font-semibold leading-snug text-[#1F1916] transition-colors group-hover:text-[#A97452]">
                        {service.name}
                      </h3>

                      <div className="mt-3 flex items-center gap-3 text-sm">
                        <span className="font-semibold text-[#A97452]">
                          {formatXaf(service.priceXaf)}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#C5B4A7]" />
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#786A61]">
                          <Clock className="h-3.5 w-3.5" />
                          {service.durationLabel}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#4E433C]">
                        {service.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#1F1916]/8 pt-4">
                        {service.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-center gap-2 text-xs text-[#4E433C]"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#5C6E63]" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => handleSelectAndBook(service)}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                          isCurrentlySelected
                            ? "bg-[#A97452] text-[#FAF7F2] hover:bg-[#8B5D3F]"
                            : "border border-[#1F1916]/15 bg-[#FAF7F2] text-[#1F1916] hover:bg-[#1F1916] hover:text-[#FAF7F2]"
                        }`}
                      >
                        {isCurrentlySelected ? "Selected · Book Now" : "Select & Book"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Signature Full-Body Packages Editorial Spotlight */}
        <section
          id="packages"
          className="scroll-mt-24 border-y border-[#1F1916]/10 bg-[#1F1916] py-20 text-[#FAF7F2] sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6C7B0]">
                  Signature Spa Retreats
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-medium text-[#FAF7F2] sm:text-5xl">
                  Full-Body Rituals &amp; Bridal Escapes
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#D7C9BE]">
                Designed for total restoration, birthday celebrations, bridal
                prep, and unforgettable self-care afternoons in Buea.
              </p>
            </div>

            <div className="mt-12 grid gap-7 lg:grid-cols-2">
              {signaturePackages.map((pkg, idx) => (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-3xl border p-8 transition-all sm:p-10 ${
                    idx === 1
                      ? "border-[#E6C7B0]/45 bg-gradient-to-br from-[#2B221D] to-[#1F1916]"
                      : "border-[#FAF7F2]/12 bg-[#FAF7F2]/[0.04]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C7B0]/35 bg-[#A97452]/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6C7B0]">
                        <Sparkles className="h-3 w-3" />
                        {pkg.badge || "Full-Body Package"}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D7C9BE]">
                        <Clock className="h-3.5 w-3.5 text-[#E6C7B0]" />
                        {pkg.durationLabel}
                      </span>
                    </div>

                    <h3 className="mt-5 font-editorial text-3xl font-medium text-[#FAF7F2]">
                      {pkg.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#D7C9BE]">
                      {pkg.description}
                    </p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {pkg.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#FAF7F2]/90"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#E6C7B0]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF7F2]/12 pt-6">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C5B4A7]">
                        Complete Package
                      </span>
                      <span className="font-editorial text-3xl font-semibold text-[#E6C7B0]">
                        {formatXaf(pkg.priceXaf)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectAndBook(pkg)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#1F1916] transition-colors hover:bg-[#E6C7B0]"
                    >
                      Reserve Package
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Editorial Sanctuary Showcase */}
        <section
          id="experience"
          className="scroll-mt-24 bg-[#FAF7F2] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
              {/* Asymmetric Editorial Photo Duo */}
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                <div className="space-y-4">
                  <div className="overflow-hidden rounded-3xl border border-[#1F1916]/10 bg-[#F2ECE3] shadow-md">
                    <img
                      src="/images/facial-treatment.jpg"
                      alt="Botanical facial and jade gua sha skincare session at Miya Beauty Salon & Spa"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <p className="px-1 text-xs font-medium text-[#786A61]">
                    Targeted skincare rituals featuring botanical serums &amp;
                    sculpting techniques.
                  </p>
                </div>

                <div className="space-y-4 sm:pt-12">
                  <div className="overflow-hidden rounded-3xl border border-[#1F1916]/10 bg-[#F2ECE3] shadow-md">
                    <img
                      src="/images/nails-hair-lounge.jpg"
                      alt="Sunlit marble and brass manicure, pedicure, and beauty lounge at Miya Buea"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <p className="px-1 text-xs font-medium text-[#786A61]">
                    Our serene marble nail &amp; hair styling lounge on Main
                    Street, Molyko.
                  </p>
                </div>
              </div>

              {/* Editorial Story & Pillars */}
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#5C6E63]">
                  The Miya Standard
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-semibold leading-tight text-[#1F1916] sm:text-5xl">
                  Calm Architecture, Meticulous Hygiene &amp; Warm Buea Hospitality.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#4E433C]">
                  Step off the bustle of Molyko Main Street into quiet warm
                  lighting, crisp linens, and gentle botanical notes. Every
                  detail at Miya Beauty Salon &amp; Spa is built around
                  unhurried care and visible results.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-4 rounded-2xl border border-[#1F1916]/8 bg-[#F2ECE3]/65 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#5C6E63]">
                      <Leaf className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#1F1916]">
                        Botanical &amp; Skin-Safe Formulas
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4E433C]">
                        Thoughtfully selected gentle actives, nourishing oils,
                        and hydration-first treatments suited for melanin-rich
                        and sensitive skin.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-[#1F1916]/8 bg-[#F2ECE3]/65 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#A97452]">
                      <Award className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#1F1916]">
                        Strict Sterilization Protocol
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4E433C]">
                        Freshly laundered linens, sanitized manicure/pedicure
                        instruments, and single-use waxing applicators for every
                        guest.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-[#1F1916]/8 bg-[#F2ECE3]/65 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[#1F1916]">
                      <HeartHandshake className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-[#1F1916]">
                        Effortless Landmark Access
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#4E433C]">
                        Located directly opposite NFC Bank in the same building
                        as Ham&apos;s Lounge — easy to find for residents,
                        professionals, and weekend visitors.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Real Online Appointment Booking Section */}
        <BookingSection
          selectedServiceName={selectedServiceName}
          onSelectServiceName={setSelectedServiceName}
          onBookingConfirmed={(code) => setLatestBookedCode(code)}
        />

        {/* 6. Live Booking Status Tracker */}
        <BookingTrackerSection latestBookedCode={latestBookedCode} />

        {/* 7. Location, Hours & Direct Consultation Form */}
        <ContactSection />
      </main>

      {/* Polished Footer */}
      <footer className="border-t border-[#FAF7F2]/10 bg-[#1F1916] text-[#D7C9BE]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A97452]/55 bg-[#2B221D]">
                  <span className="font-editorial text-xl font-semibold text-[#E6C7B0]">
                    M
                  </span>
                </div>
                <div>
                  <span className="block font-editorial text-xl font-semibold tracking-[0.14em] text-[#FAF7F2]">
                    MIYA
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C5B4A7]">
                    Beauty Salon &amp; Spa · Molyko, Buea
                  </span>
                </div>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C5B4A7]">
                {BUSINESS_INFO.tagline}. Dedicated to calm luxury, attentive
                craftsmanship, and radiant self-care in Cameroon&apos;s South
                West Region.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C7B0]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#treatments" className="hover:text-[#FAF7F2]">
                    Treatment Menu
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#FAF7F2]">
                    Full-Body Spa Packages
                  </a>
                </li>
                <li>
                  <a href="#book" className="hover:text-[#FAF7F2]">
                    Book Online
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-[#FAF7F2]">
                    Track Booking
                  </a>
                </li>
                <li>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[#C5B4A7] hover:text-[#E6C7B0]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Owner &amp; Staff Portal
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C7B0]">
                Visit &amp; Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C5B4A7]">
                <li>{BUSINESS_INFO.address}</li>
                <li>{BUSINESS_INFO.hours.weekdays}</li>
                <li>{BUSINESS_INFO.hours.sunday}</li>
                <li className="pt-1">
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#E6C7B0] hover:underline"
                  >
                    WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-[#FAF7F2]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF7F2]/10 pt-6 text-xs text-[#9A8D84] sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights
              reserved.
            </p>
            <p>Main Street, Opposite NFC Bank · Molyko, Buea, Cameroon</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={`${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
          "Hello Miya Beauty Salon & Spa! I would like to inquire about booking a treatment in Molyko."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Miya Beauty Salon & Spa on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#256D4F] px-5 py-3.5 text-xs font-semibold text-white shadow-xl ring-4 ring-[#FAF7F2]/75 transition-all hover:scale-105 hover:bg-[#1D573F]"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Concierge</span>
      </a>
    </div>
  );
}
