"use client";

import Link from "next/link";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_RAW } from "@/lib/hotel";

const NAV_LINKS = [
  { href: "#rooms", label: "Rooms & Suites" },
  { href: "#reserve", label: "Book a Stay" },
  { href: "#experience", label: "Dining & Amenities" },
  { href: "#lookup", label: "Check Booking" },
  { href: "#groups", label: "Events & Groups" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-shamrock/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Crest */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-shamrock text-gold shadow-sm transition-transform duration-300 group-hover:scale-105">
            <span className="font-editorial text-lg font-semibold tracking-tight">
              S
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-tight text-shamrock sm:text-xl">
              Shamrock Hotel
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
              Kumba · Cameroon
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-charcoal/80 transition-colors hover:text-shamrock"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-shamrock/20 px-3.5 py-2 text-xs font-semibold text-shamrock transition-colors hover:border-shamrock hover:bg-shamrock/5"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-gold" />
            Staff Portal
          </Link>
          <a
            href="#reserve"
            className="inline-flex items-center justify-center rounded-full bg-shamrock px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory shadow-sm transition-all hover:bg-shamrock-deep"
          >
            Reserve Room
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-shamrock/15 text-shamrock lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-shamrock/10 bg-ivory px-4 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-charcoal hover:bg-shamrock/5 hover:text-shamrock"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-shamrock/10 pt-4">
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-shamrock/20 px-4 py-2.5 text-xs font-semibold text-shamrock"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                Staff Portal
              </Link>
              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-shamrock px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory"
              >
                Book Now
              </a>
            </div>
            <a
              href={`tel:+${BUSINESS_PHONE_RAW}`}
              className="mt-1 inline-flex items-center justify-center gap-2 text-xs font-medium text-slate-muted"
            >
              <Phone className="h-3.5 w-3.5 text-gold" />
              Front Desk: {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
