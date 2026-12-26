"use client";

import { useState } from "react";
import Link from "next/link";
import { Cross, Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#catalog", label: "Care Catalog" },
  { href: "#reserve", label: "Reserve & Consult" },
  { href: "#tracker", label: "Track Order" },
  { href: "#supply", label: "Stock & Clinic Supply" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const whatsappUrl = buildWhatsAppLink(
    `Hello ${BUSINESS_NAME} (Bai Bikom, Fiango), I would like to speak with a pharmacist.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#0D4F4F]/10 bg-[#F9FBF9]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D4F4F] text-[#F9FBF9] shadow-sm transition-transform group-hover:scale-105">
            <Cross className="h-5 w-5 text-[#16A34A]" strokeWidth={2.75} />
          </span>
          <div>
            <span className="font-editorial block text-lg font-semibold leading-tight tracking-tight text-[#0D4F4F]">
              {BUSINESS_NAME}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#111827]/60">
              Bai Bikom, Fiango · Kumba
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#111827]/80 transition-colors hover:text-[#0D4F4F]"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D4F4F]/80 transition-colors hover:text-[#0D4F4F]"
          >
            <ShieldCheck className="h-4 w-4" />
            Staff Portal
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0D4F4F]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0D4F4F] transition hover:border-[#16A34A] hover:text-[#16A34A]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
          <a
            href="#reserve"
            className="rounded-full bg-[#0D4F4F] px-5 py-2.5 text-xs font-semibold text-[#F9FBF9] shadow-sm transition hover:bg-[#083737]"
          >
            Reserve Pickup
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0D4F4F]/15 bg-white text-[#0D4F4F] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#0D4F4F]/10 bg-[#F9FBF9] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#111827] hover:bg-[#0D4F4F]/5"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#0D4F4F] hover:bg-[#0D4F4F]/5"
            >
              <ShieldCheck className="h-4 w-4" />
              Staff Admin Portal
            </Link>
            <div className="mt-2 flex flex-col gap-2 border-t border-[#0D4F4F]/10 pt-3">
              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#0D4F4F] px-4 py-2.5 text-center text-sm font-semibold text-[#F9FBF9]"
              >
                Reserve Prescription / Pickup
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#16A34A]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#0D4F4F]"
              >
                <MessageCircle className="h-4 w-4 text-[#16A34A]" />
                WhatsApp {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
