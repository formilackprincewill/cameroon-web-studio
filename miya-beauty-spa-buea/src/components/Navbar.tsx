"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, ShieldCheck, Sparkles, X } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/catalog";

const NAV_LINKS = [
  { label: "Treatments", href: "#treatments" },
  { label: "Packages", href: "#packages" },
  { label: "Experience", href: "#experience" },
  { label: "Track Booking", href: "#track" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1F1916]/10 bg-[#FAF7F2]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Miya Beauty Salon & Spa Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A97452]/50 bg-[#1F1916] text-[#FAF7F2] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <span className="font-editorial text-xl font-semibold tracking-wider text-[#E6C7B0]">
              M
            </span>
          </div>
          <div className="leading-tight">
            <span className="block font-editorial text-xl font-semibold tracking-[0.14em] text-[#1F1916]">
              MIYA
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#786A61]">
              Beauty Salon &amp; Spa · Buea
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4E433C] transition-colors hover:text-[#A97452]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[#786A61] transition-colors hover:bg-[#F2ECE3] hover:text-[#1F1916]"
            title="Owner & Reception Portal"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Staff Portal
          </Link>

          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#5C6E63]/35 bg-[#E8EEEA]/70 px-3.5 py-2 text-xs font-semibold text-[#334239] transition-colors hover:bg-[#5C6E63] hover:text-[#FAF7F2]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>

          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F1916] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] shadow-sm transition-all hover:bg-[#A97452]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Book Appointment
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1F1916]/15 bg-[#F2ECE3]/60 text-[#1F1916] transition-colors hover:bg-[#F2ECE3] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1F1916]/10 bg-[#FAF7F2] px-4 pb-6 pt-4 shadow-lg lg:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1F1916] transition-colors hover:bg-[#F2ECE3]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#1F1916]/10 pt-4">
            <a
              href="#book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F1916] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]"
            >
              <Sparkles className="h-4 w-4" />
              Book Appointment
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#5C6E63]/40 bg-[#E8EEEA] px-4 py-2.5 text-xs font-semibold text-[#334239]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>

              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1F1916]/15 bg-[#F2ECE3] px-4 py-2.5 text-xs font-medium text-[#4E433C]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Staff Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
