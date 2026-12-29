"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/inventory";

const NAV_LINKS = [
  { href: "#inventory", label: "Inventory" },
  { href: "#book-inspection", label: "Book Inspection" },
  { href: "#tracker", label: "Track Booking" },
  { href: "#trade-in", label: "Trade-In & Import" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} Buea! I would like to inquire about available vehicles in your showroom.`
  );

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0C1118]/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#DC2626] to-[#991B1B] shadow-lg shadow-red-900/30 ring-1 ring-white/15">
            <span className="font-editorial text-lg font-extrabold tracking-tight text-white">
              M
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0C1118] bg-[#D97706]" />
          </div>
          <div className="leading-none">
            <div className="font-editorial text-lg font-extrabold tracking-tight text-white">
              MIKY <span className="text-[#DC2626]">AUTO</span>
            </div>
            <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Buea · Cameroon
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:border-[#D97706]/60 hover:text-[#F59E0B]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D97706]" />
            Staff Portal
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-red-900/30 transition hover:bg-[#B91C1C]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Desk
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0C1118] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-[#F59E0B] hover:bg-white/5"
            >
              <ShieldCheck className="h-4 w-4" />
              Staff Admin Portal
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 py-3 text-sm font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp · {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
