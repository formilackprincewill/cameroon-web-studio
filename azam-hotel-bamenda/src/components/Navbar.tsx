"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

const NAV_LINKS = [
  { href: "#rooms", label: "Rooms & Suites" },
  { href: "#book-direct", label: "Direct Booking" },
  { href: "#track", label: "Track Booking" },
  { href: "#missions", label: "Missions & Events" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-deep/10 bg-ivory/92 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden border-b border-emerald-deep/10 bg-emerald-deep text-ivory/90 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs tracking-wide">
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            <span>{HOTEL_INFO.shortAddress}</span>
            <span className="text-ivory/40">|</span>
            <span>{HOTEL_INFO.hours}</span>
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 transition hover:text-gold-light"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              <span>{HOTEL_INFO.phonePrimary}</span>
            </a>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-ivory/75 transition hover:text-gold-light"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Staff Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-emerald-deep text-gold-light font-editorial text-xl font-semibold tracking-wider transition group-hover:border-gold">
            AH
          </div>
          <div>
            <p className="font-editorial text-2xl font-semibold leading-none tracking-tight text-emerald-deep">
              Azam Hotel
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-terracotta">
              Bamenda · North West
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-emerald-deep/80 transition hover:text-terracotta"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#book-direct"
            className="rounded-full bg-emerald-deep px-5 py-2.5 text-sm font-semibold text-ivory shadow-sm transition hover:bg-emerald-mid"
          >
            Book Direct &amp; Save
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-deep/15 text-emerald-deep lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-emerald-deep/10 bg-ivory px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-3.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-emerald-deep transition hover:text-terracotta"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-deep" />
              Staff Portal
            </Link>
            <a
              href="#book-direct"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-deep px-5 py-3 text-sm font-semibold text-ivory"
            >
              Book Direct &amp; Save
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
