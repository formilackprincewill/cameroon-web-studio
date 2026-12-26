"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/hotel";

const NAV_LINKS = [
  { href: "#rooms", label: "Rooms & Suites" },
  { href: "#reserve", label: "Book Online" },
  { href: "#lookup", label: "My Booking" },
  { href: "#amenities", label: "Amenities" },
  { href: "#corporate", label: "Groups & Events" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#14213D]/10 bg-[#F9F7F3]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C59B5F]/60 bg-[#14213D] font-serif text-lg font-semibold tracking-wider text-[#C59B5F] transition-colors group-hover:border-[#C59B5F]">
            KH
          </div>
          <div>
            <p className="font-serif text-lg font-semibold leading-tight tracking-tight text-[#14213D]">
              Kanton Hotel
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A67E45]">
              K-Town · Central Kumba
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#1F2937]/80 transition-colors hover:text-[#14213D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppLink(
              "Hello Kanton Hotel Front Desk, I would like to inquire about room availability in Kumba."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14213D]/80 transition-colors hover:text-[#14213D]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C59B5F]" />
            <span>{BUSINESS_PHONE_DISPLAY}</span>
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#14213D]/15 px-3 py-2 text-xs font-medium text-[#14213D] transition-colors hover:border-[#14213D]/35 hover:bg-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
            Staff Portal
          </Link>
          <a
            href="#reserve"
            className="rounded-sm bg-[#14213D] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F9F7F3] transition-colors hover:bg-[#0D1629]"
          >
            Reserve Stay
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-sm border border-[#14213D]/15 p-2 text-[#14213D] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#14213D]/10 bg-[#F9F7F3] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-2.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-2 py-1.5 text-sm font-medium text-[#1F2937] hover:bg-white"
              >
                {item.label}
              </a>
            ))}
            <div className="my-2 border-t border-[#14213D]/10 pt-3 flex flex-col gap-2.5">
              <a
                href="#reserve"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-sm bg-[#14213D] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-[#F9F7F3]"
              >
                Reserve Your Room
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-sm border border-[#14213D]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#14213D]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
                Staff Admin Portal
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
