"use client";

import { useState } from "react";
import Link from "next/link";
import { Leaf, Menu, ShieldCheck, UtensilsCrossed, X } from "lucide-react";
import { BUSINESS_NAME, HOURS_SHORT, LOCATION_SHORT } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#pillars", label: "Experience" },
  { href: "#menu", label: "Menu & Platters" },
  { href: "#order", label: "Order & Events" },
  { href: "#track", label: "Track Order" },
  { href: "#location", label: "Location" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1A3B2B]/10 bg-[#FAF8F3]/95 backdrop-blur-md">
      <div className="hidden border-b border-[#1A3B2B]/10 bg-[#1A3B2B] text-[#FAF8F3] sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs tracking-wide">
          <span>
            {LOCATION_SHORT} · {HOURS_SHORT}
          </span>
          <span className="text-[#F7E8D4]">
            Indoor &amp; Al Fresco Garden Dining · WhatsApp +237 6 74 78 85 11
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A3B2B] text-[#FAF8F3] shadow-sm transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5 text-[#F7E8D4]" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-lg font-semibold tracking-tight text-[#1A3B2B] sm:text-xl">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#C67A2E]">
              Kumba Town · Al Fresco
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1D1B18]/80 transition-colors hover:text-[#1A3B2B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1A3B2B]/20 px-3.5 py-2 text-xs font-semibold text-[#1A3B2B] transition-colors hover:border-[#1A3B2B] hover:bg-[#1A3B2B]/5"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Portal
          </Link>
          <a
            href="#order"
            className="inline-flex items-center gap-2 rounded-full bg-[#1A3B2B] px-5 py-2.5 text-sm font-semibold text-[#FAF8F3] shadow-sm transition-all hover:bg-[#11281D]"
          >
            <UtensilsCrossed className="h-4 w-4 text-[#F7E8D4]" />
            Order / Reserve
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A3B2B]/15 text-[#1A3B2B] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1A3B2B]/10 bg-[#FAF8F3] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1D1B18] hover:bg-[#1A3B2B]/5"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#1A3B2B]/10 pt-3">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1A3B2B]/25 px-4 py-2.5 text-sm font-semibold text-[#1A3B2B]"
              >
                <ShieldCheck className="h-4 w-4" />
                Restaurant Portal (/admin)
              </Link>
              <a
                href="#order"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A3B2B] px-4 py-2.5 text-sm font-semibold text-[#FAF8F3]"
              >
                <UtensilsCrossed className="h-4 w-4 text-[#F7E8D4]" />
                Order &amp; Reserve Now
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
