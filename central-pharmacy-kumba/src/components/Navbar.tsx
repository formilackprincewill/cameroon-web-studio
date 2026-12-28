"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Cross,
  Menu,
  X,
  PhoneCall,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#catalog", label: "Pharmacy Care" },
  { href: "#refill", label: "Refill & Consult" },
  { href: "#tracker", label: "Track Order" },
  { href: "#inquiry", label: "Stock Inquiry" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME}, I would like to speak with a pharmacist regarding a prescription or medication availability.`
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#F8FAFC]/95 backdrop-blur-md">
      {/* Top clinical utility bar */}
      <div className="bg-[#0B4F6C] text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
            <span>
              BP 215, Central Kumba · Licensed Community Dispensing &amp; BP
              Monitoring
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_PHONE_DISPLAY.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 text-slate-100 hover:text-white transition-colors"
            >
              <PhoneCall className="h-3.5 w-3.5 text-emerald-300" />
              <span>{BUSINESS_PHONE_DISPLAY}</span>
            </a>
            <span className="text-white/30">|</span>
            <Link
              href="/admin"
              className="text-slate-100 hover:text-emerald-200 transition-colors font-medium"
            >
              Staff Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B4F6C] text-white shadow-sm group-hover:bg-[#07384E] transition-colors">
            <Cross className="h-5 w-5 text-emerald-300" strokeWidth={2.5} />
          </div>
          <div>
            <span className="font-editorial block text-lg font-bold leading-tight text-[#0F172A]">
              Central Pharmacy
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B4F6C]">
              Kumba · BP 215
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0B4F6C] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/25 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-[#15803D] hover:bg-emerald-100 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Desk
          </a>
          <a
            href="#refill"
            className="inline-flex items-center justify-center rounded-lg bg-[#0B4F6C] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#07384E] transition-colors"
          >
            Reserve Refill
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden hover:bg-slate-100"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B4F6C]"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B4F6C]"
            >
              Staff Admin Portal
            </Link>
            <div className="mt-2 grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-700/25 bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href="#refill"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-lg bg-[#0B4F6C] px-3 py-2.5 text-xs font-semibold text-white"
              >
                Reserve Refill
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
