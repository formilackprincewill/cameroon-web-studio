"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, ShieldCheck, Waves, X } from "lucide-react";
import { BUSINESS_PHONE_DISPLAY, buildWhatsAppLink } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "#chambres", label: "Chambres & Suites" },
  { href: "#experience", label: "Piscine & Table" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi" },
  { href: "#evenements", label: "Événements" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const whatsappUrl = buildWhatsAppLink(
    "Bonjour Makepe Palace Hotel, je souhaite obtenir des informations sur vos chambres et disponibilités."
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#0E294B]/10 bg-[#FAF7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E294B] text-[#D4A045] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Waves className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-tight text-[#0E294B] sm:text-xl">
              Makepe Palace
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-[#B3812D]">
              Hotel · Douala
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#0E294B]/80 transition-colors hover:text-[#0D9488]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0E294B]/15 px-3.5 py-2 text-xs font-medium text-[#0E294B]/80 transition-colors hover:border-[#0E294B]/40 hover:text-[#0E294B]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
            Espace Staff
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0E294B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] shadow-sm transition-all hover:bg-[#081A31]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D4A045]" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0E294B]/15 text-[#0E294B] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#0E294B]/10 bg-[#FAF7F2] px-4 pb-5 pt-3 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0E294B] hover:bg-[#F2EBE0]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#0E294B]/10 pt-3">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0E294B]/20 px-4 py-2.5 text-sm font-medium text-[#0E294B]"
              >
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                Espace Staff / Réception
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E294B] px-4 py-2.5 text-sm font-semibold text-[#FAF7F2]"
              >
                <Phone className="h-4 w-4 text-[#D4A045]" />
                WhatsApp · {BUSINESS_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
