"use client";

import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const NAV_LINKS = [
  { href: "#rooms", label: "Rooms & Suites" },
  { href: "#tracker", label: "Track Booking" },
  { href: "#conferences", label: "Conferences & Groups" },
  { href: "#location", label: "Location" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F1D33]/10 bg-[#FAF9F6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C99A49]/60 bg-[#0F1D33] text-[#FAF9F6] shadow-xs transition-colors group-hover:border-[#C99A49]">
            <span className="font-display text-xl font-semibold tracking-wider text-[#C99A49]">
              M
            </span>
          </div>
          <div className="leading-tight">
            <p className="font-display text-xl font-semibold tracking-wide text-[#0F1D33] sm:text-2xl">
              Mondial Hotel
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#0F6E56]">
              Mankon · Bamenda
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0F1D33]/80 transition-colors hover:text-[#0F6E56]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={HOTEL_INFO.phonePrimaryHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1D33]/80 transition-colors hover:text-[#0F1D33]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C99A49]" />
            {HOTEL_INFO.phonePrimary}
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#0F1D33]/15 px-3 py-2 text-xs font-semibold text-[#0F1D33]/80 transition-colors hover:border-[#0F1D33]/35 hover:text-[#0F1D33]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#0F6E56]" />
            Staff
          </Link>
          <a
            href="#book-direct"
            className="rounded-sm bg-[#0F1D33] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6] transition-all hover:bg-[#1A2D4D] hover:shadow-sm"
          >
            Book Direct
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-sm border border-[#0F1D33]/15 p-2 text-[#0F1D33] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0F1D33]/10 bg-[#FAF9F6] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-2 py-1.5 text-sm font-medium text-[#0F1D33] hover:bg-[#0F1D33]/5"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#0F1D33]/10 pt-3">
              <a
                href={HOTEL_INFO.phonePrimaryHref}
                className="inline-flex items-center gap-2 px-2 py-1 text-xs font-semibold text-[#0F1D33]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C99A49]" />
                {HOTEL_INFO.phonePrimary}
              </a>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href="#book-direct"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-sm bg-[#0F1D33] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF9F6]"
                >
                  Book Direct & Save
                </a>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-sm border border-[#0F1D33]/20 px-3 py-2.5 text-xs font-semibold text-[#0F1D33]"
                >
                  Staff
                </Link>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
