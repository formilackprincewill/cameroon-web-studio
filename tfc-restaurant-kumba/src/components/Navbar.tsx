"use client";

import { useState } from "react";
import Link from "next/link";
import { Flame, Menu, Phone, ShieldCheck, X } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/menu";

const NAV_LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#order-book", label: "Order & Book" },
  { href: "#track", label: "Track Order" },
  { href: "#catering", label: "Catering & Location" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME}! I would like to place an order or reserve a table at Pa Mbunda Junction.`
  );

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FFFDF7]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B91C1C] text-[#FFFDF7] shadow-md shadow-[#B91C1C]/20 transition-transform group-hover:scale-105">
            <Flame className="h-6 w-6 text-[#F59E0B]" strokeWidth={2.4} />
          </div>
          <div>
            <span className="font-display block text-lg font-extrabold tracking-tight text-[#18181B] sm:text-xl">
              TFC <span className="text-[#B91C1C]">KOSALA</span>
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">
              Restaurant &amp; Bar · Kumba
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-stone-700 transition-colors hover:text-[#B91C1C]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 transition-colors hover:text-[#18181B]"
          >
            <ShieldCheck className="h-4 w-4 text-[#B91C1C]" />
            Staff Portal
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-bold text-[#18181B] transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B91C1C]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
          <a
            href="#order-book"
            className="rounded-full bg-[#B91C1C] px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-[#B91C1C]/25 transition hover:bg-[#991B1B]"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 bg-white text-[#18181B] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-[#FFFDF7] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-stone-800 hover:bg-amber-50 hover:text-[#B91C1C]"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-stone-600 hover:bg-stone-100"
            >
              <ShieldCheck className="h-4 w-4 text-[#B91C1C]" />
              Staff Admin Portal
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-stone-200 pt-3">
              <a
                href="#order-book"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[#B91C1C] px-4 py-3 text-center text-sm font-bold text-white"
              >
                Order Takeaway or Book a Table
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#18181B]"
              >
                <Phone className="h-4 w-4 text-[#B91C1C]" />
                WhatsApp {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
