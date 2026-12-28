"use client";

import Link from "next/link";
import { useState } from "react";
import { CakeSlice, Menu, Phone, ShieldCheck, X } from "lucide-react";
import { BUSINESS_NAME, BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#menu", label: "Bakery Menu" },
  { href: "#cake-studio", label: "Custom Cakes" },
  { href: "#order", label: "Order Online" },
  { href: "#track", label: "Track Order" },
  { href: "#events", label: "Weddings & Events" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#3B1F1B]/10 bg-[#FFFDF9]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B1F1B] text-[#FFFDF9] shadow-sm transition-transform duration-200 group-hover:scale-105">
            <CakeSlice className="h-5 w-5 text-[#D99B38]" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-bold tracking-tight text-[#3B1F1B]">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-medium tracking-[0.16em] text-[#C94A6A] uppercase">
              Molyko · Buea Patisserie
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#3B1F1B]/80 transition-colors hover:text-[#C94A6A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3B1F1B]/15 bg-[#FAF3E8] px-3.5 py-2 text-xs font-semibold text-[#3B1F1B] transition hover:border-[#3B1F1B]/35 hover:bg-[#F3E6D3]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#D99B38]" />
            Staff Portal
          </Link>
          <a
            href={buildWhatsAppLink("Hello C$K Pastries! I would like to place an order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C94A6A] px-4 py-2 text-xs font-semibold text-[#FFFDF9] shadow-sm transition hover:bg-[#A93855]"
          >
            <Phone className="h-3.5 w-3.5" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3B1F1B]/15 text-[#3B1F1B] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#3B1F1B]/10 bg-[#FFFDF9] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[#3B1F1B] hover:bg-[#FAF3E8]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#3B1F1B]/10 pt-3">
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#3B1F1B]/15 bg-[#FAF3E8] px-4 py-2.5 text-sm font-semibold text-[#3B1F1B]"
              >
                <ShieldCheck className="h-4 w-4 text-[#D99B38]" />
                Staff Admin Portal
              </Link>
              <a
                href={buildWhatsAppLink("Hello C$K Pastries! I would like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C94A6A] px-4 py-2.5 text-sm font-semibold text-[#FFFDF9]"
              >
                <Phone className="h-4 w-4" />
                WhatsApp {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
