"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Lock, Phone } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_RAW } from "@/lib/menu";

const NAV_LINKS = [
  { href: "#atmosphere", label: "The Lounge" },
  { href: "#menu", label: "Menu" },
  { href: "#reserve", label: "Reservations" },
  { href: "#lookup", label: "Track Booking" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D4A359]/15 bg-[#0D0A0B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram & Wordmark */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A359]/50 bg-[#161113] transition-colors group-hover:border-[#D4A359]">
            <span className="font-editorial text-sm font-semibold tracking-wider text-[#D4A359]">
              LC
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-[0.14em] text-[#FAF6F0]">
              LA CENA
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4A359]">
              Restaurant &amp; Lounge
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#B9AEA0] transition-colors hover:text-[#D4A359]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF6F0]/15 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B9AEA0] transition-colors hover:border-[#D4A359]/50 hover:text-[#FAF6F0]"
          >
            <Lock className="h-3.5 w-3.5 text-[#D4A359]" />
            Staff
          </Link>
          <a
            href="#reserve"
            className="rounded-full bg-[#D4A359] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0D0A0B] transition-all hover:bg-[#E8C78B]"
          >
            Reserve Table
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A359]/30 text-[#FAF6F0] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#D4A359]/15 bg-[#0D0A0B] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-[#FAF6F0]/10 pb-3 text-sm font-medium uppercase tracking-[0.18em] text-[#FAF6F0]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3">
              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#D4A359] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#0D0A0B]"
              >
                Reserve Table / Order
              </a>
              <div className="flex items-center justify-between pt-2 text-xs text-[#B9AEA0]">
                <a
                  href={`tel:+${BUSINESS_PHONE_RAW}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#D4A359]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D4A359]" />
                  {BUSINESS_PHONE_DISPLAY}
                </a>
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 text-[#D4A359]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Staff Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
