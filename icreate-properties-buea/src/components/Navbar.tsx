"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, Menu, Phone, ShieldCheck, X } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  buildWhatsAppLink,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#listings", label: "Listings & Fleet" },
  { href: "#booking", label: "Book Viewing / Car" },
  { href: "#tracker", label: "Track Booking" },
  { href: "#landlords", label: "Landlords & Corporate" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F172A]/10 bg-[#F8F7F4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F172A] text-[#F8F7F4] shadow-sm transition-transform group-hover:scale-[1.03]">
            <Building2 className="h-5 w-5 text-[#D97706]" />
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-tight text-[#0F172A]">
              iCreate Properties
            </span>
            <span className="block text-[11px] font-medium tracking-[0.14em] text-[#047857] uppercase">
              Real Estate &amp; Car Rentals · Buea
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#0F172A]/80 transition-colors hover:text-[#D97706]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A]/70 transition-colors hover:text-[#0F172A]"
          >
            <ShieldCheck className="h-4 w-4 text-[#047857]" />
            Staff Portal
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${BUSINESS_PHONE_TEL}`}
            className="inline-flex items-center gap-2 rounded-lg border border-[#0F172A]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#0F172A]/35"
          >
            <Phone className="h-3.5 w-3.5 text-[#D97706]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
          <a
            href={buildWhatsAppLink(
              `Hello ${BUSINESS_NAME}, I would like to inquire about a property or car rental in Buea.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-[#F8F7F4] transition hover:bg-[#1E293B]"
          >
            WhatsApp Desk
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F172A]/15 bg-white text-[#0F172A] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#0F172A]/10 bg-[#F8F7F4] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#0F172A] hover:bg-white"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#047857] hover:bg-white"
            >
              <ShieldCheck className="h-4 w-4" />
              Staff Admin Portal
            </Link>
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${BUSINESS_PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#0F172A]/15 bg-white px-3 py-2.5 text-xs font-semibold text-[#0F172A]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D97706]" />
                Call Office
              </a>
              <a
                href={buildWhatsAppLink(
                  `Hello ${BUSINESS_NAME}, I would like to book a property viewing or car rental in Buea.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#047857] px-3 py-2.5 text-xs font-semibold text-white"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
