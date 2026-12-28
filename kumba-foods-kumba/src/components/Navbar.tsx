"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, PhoneCall, Sprout, ShieldCheck } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#catalog", label: "Catalog & Order" },
  { href: "#promise", label: "Our Sourcing" },
  { href: "#tracker", label: "Track Order" },
  { href: "#wholesale", label: "Wholesale & Diaspora" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DEC9] bg-[#FAF8F3]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#FAF8F3] shadow-sm transition-transform group-hover:scale-105">
            <Sprout className="h-5 w-5 text-[#F59E0B]" />
          </div>
          <div>
            <span className="font-editorial block text-lg font-semibold leading-tight tracking-tight text-[#1B4332]">
              Kumba Foods
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#78716C]">
              &amp; Services Ltd · Meme
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#44403C] transition-colors hover:text-[#1B4332]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-medium text-[#44403C] transition-colors hover:border-[#1B4332]/30 hover:text-[#1B4332]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#1B4332]" />
            Staff Portal
          </Link>
          <a
            href={buildWhatsAppLink(
              "Hello Kumba Foods & Services Ltd! I would like to inquire about provisions and delivery."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2 text-sm font-medium text-[#FAF8F3] shadow-sm transition-colors hover:bg-[#122D21]"
          >
            <PhoneCall className="h-4 w-4 text-[#F59E0B]" />
            <span>{BUSINESS_PHONE_DISPLAY}</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5DEC9] bg-white text-[#1C1917] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E5DEC9] bg-[#FAF8F3] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#F1ECE1]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#E5DEC9] pt-3">
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5DEC9] bg-white px-4 py-2.5 text-sm font-medium text-[#1B4332]"
              >
                <ShieldCheck className="h-4 w-4" />
                Staff Admin Portal
              </Link>
              <a
                href={buildWhatsAppLink(
                  "Hello Kumba Foods & Services Ltd! I would like to place an order."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-[#FAF8F3]"
              >
                <PhoneCall className="h-4 w-4 text-[#F59E0B]" />
                WhatsApp {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
