"use client";

import { useState } from "react";
import Link from "next/link";
import { Flame, MapPin, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { BUSINESS_NAME, BUSINESS_PHONE_DISPLAY } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#menu", label: "Menu & Trays" },
  { href: "#order", label: "Order & Reserve" },
  { href: "#tracker", label: "Track Order" },
  { href: "#catering-inquiry", label: "Event Quotes" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D99B38]/15 bg-[#120E0C]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D99B38]/40 bg-gradient-to-br from-[#C85A28] to-[#8C3712] text-[#FAF7F2] shadow-md transition-transform group-hover:scale-105">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <span className="font-editorial block text-xl font-semibold tracking-tight text-[#FAF7F2]">
              {BUSINESS_NAME}
            </span>
            <span className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D99B38]">
              <MapPin className="h-3 w-3" />
              Laurel, Maryland
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FAF7F2]/80 transition-colors hover:text-[#D99B38]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+12405434765"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF7F2]/15 px-3.5 py-2 text-xs font-medium text-[#FAF7F2]/85 transition-colors hover:border-[#D99B38]/50 hover:text-[#D99B38]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D99B38]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D99B38]/30 bg-[#1C1512] px-3.5 py-2 text-xs font-medium text-[#D99B38] transition-colors hover:bg-[#D99B38] hover:text-[#120E0C]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Staff Portal
          </Link>
          <a
            href="#menu"
            className="rounded-full bg-[#C85A28] px-5 py-2 text-xs font-semibold tracking-wide text-[#FAF7F2] shadow-sm transition-all hover:bg-[#A5451B]"
          >
            Order Online
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#FAF7F2]/15 p-2 text-[#FAF7F2] md:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#FAF7F2]/10 bg-[#120E0C] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#FAF7F2]/90 hover:bg-[#1C1512] hover:text-[#D99B38]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#FAF7F2]/10 pt-4">
              <a
                href="tel:+12405434765"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/15 px-4 py-2.5 text-sm font-medium text-[#FAF7F2]"
              >
                <Phone className="h-4 w-4 text-[#D99B38]" />
                {BUSINESS_PHONE_DISPLAY}
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D99B38]/35 bg-[#1C1512] px-4 py-2.5 text-sm font-medium text-[#D99B38]"
              >
                <ShieldCheck className="h-4 w-4" />
                Staff Portal
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
