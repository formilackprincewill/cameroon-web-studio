"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar, Menu, ShieldCheck, Sparkles, X } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#pillars", label: "The Lounge" },
  { href: "#services", label: "Services & Prices" },
  { href: "#book", label: "Book Now" },
  { href: "#track", label: "Track Booking" },
  { href: "#contact", label: "Visit Us" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#EEDFD7]/80 bg-[#FAF6F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B87A56]/40 bg-[#1E1716] text-[#FAF6F2] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-[#EEDFD7]" />
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-semibold tracking-wide text-[#1E1716] sm:text-2xl">
              {BUSINESS_INFO.name}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#B87A56]">
              Molyko · Buea
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1E1716]/80 transition-colors hover:text-[#B87A56]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E1716]/15 bg-white/70 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#1E1716] transition hover:border-[#B87A56] hover:text-[#B87A56]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Salon Portal
          </Link>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E1716] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F2] transition hover:bg-[#B87A56]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Reserve Chair
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EEDFD7] bg-white text-[#1E1716] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#EEDFD7] bg-[#FAF6F2] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1E1716] transition hover:bg-[#EEDFD7]/50"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-[#EEDFD7] pt-3">
              <a
                href="#book"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E1716] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F2]"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1E1716]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#1E1716]"
              >
                <ShieldCheck className="h-4 w-4 text-[#B87A56]" />
                Salon Portal (/admin)
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
