"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import {
  BUSINESS_NAME,
  PRIMARY_PHONE,
  WHATSAPP_BASE_URL,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#rooms", label: "Rooms & Suites" },
  { href: "#book-direct", label: "Book Direct" },
  { href: "#track-booking", label: "Track Booking" },
  { href: "#limbe-guide", label: "Explore Limbe" },
  { href: "#group-stays", label: "Group Stays" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F2537]/10 bg-[#FAF7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C89246]/50 bg-[#0F2537] text-[#FAF7F2] shadow-sm transition-transform group-hover:scale-105">
            <span className="font-editorial text-lg font-semibold tracking-wider text-[#DFB16D]">
              VG
            </span>
          </div>
          <div className="leading-tight">
            <p className="font-editorial text-xl font-semibold tracking-tight text-[#0F2537] sm:text-2xl">
              {BUSINESS_NAME}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#1B5E4A]">
              Ambas Bay · Limbe, Cameroon
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0F2537]/80 transition-colors hover:text-[#C89246]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2537]/80 transition-colors hover:text-[#1B5E4A]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C89246]" />
            <span>{PRIMARY_PHONE}</span>
          </a>
          <a
            href="#book-direct"
            className="rounded-full bg-[#0F2537] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] shadow-sm transition-all hover:bg-[#1B5E4A]"
          >
            Book Direct
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F2537]/15 text-[#0F2537] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#0F2537]/10 bg-[#FAF7F2] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0F2537] hover:bg-[#F2ECE1]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#0F2537]/10 pt-3">
              <a
                href="#book-direct"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#0F2537] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]"
              >
                Book Direct & Save
              </a>
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#1B5E4A]/30 bg-[#E6F0EC] px-4 py-2.5 text-center text-xs font-semibold text-[#1B5E4A]"
              >
                WhatsApp Front Desk ({PRIMARY_PHONE})
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
