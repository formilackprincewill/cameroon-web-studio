"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, PhoneCall, ShieldCheck, X } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/fleet";

const NAV_LINKS = [
  { href: "#flotte", label: "La Flotte" },
  { href: "#reservation", label: "Réservation" },
  { href: "#suivi", label: "Suivi Dossier" },
  { href: "#entreprises", label: "Entreprises & Mariages" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0F17]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C69C6D]/45 bg-[#161D2B] text-[#C69C6D] shadow-inner">
            <span className="font-display text-lg font-semibold tracking-wider">
              GA
            </span>
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-wide text-white">
              {BUSINESS_NAME}
            </p>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C69C6D]">
              Bonapriso · Douala
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#E2E8F0]/80 transition-colors hover:text-[#C69C6D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2 text-xs font-medium text-[#E2E8F0]/80 transition hover:border-[#C69C6D]/50 hover:text-white"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#C69C6D]" />
            Espace Agence
          </Link>
          <a
            href={buildWhatsAppLink(
              "Bonjour Gracia's Auto, je souhaite organiser une location ou un transfert VIP à Douala."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C69C6D] px-4 py-2 text-xs font-semibold tracking-wide text-[#0B0F17] transition hover:bg-[#DBB78D]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            {BUSINESS_PHONE_DISPLAY}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#161D2B] text-[#E2E8F0] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0B0F17] px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#E2E8F0] hover:bg-[#161D2B]"
              >
                {item.label}
              </a>
            ))}
            <div className="my-2 h-px w-full bg-white/10" />
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-[#E2E8F0]"
            >
              <ShieldCheck className="h-4 w-4 text-[#C69C6D]" />
              Portail Agence (PIN)
            </Link>
            <a
              href={buildWhatsAppLink(
                "Bonjour Gracia's Auto, je souhaite réserver un véhicule à Douala."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C69C6D] px-4 py-2.5 text-sm font-semibold text-[#0B0F17]"
            >
              <PhoneCall className="h-4 w-4" />
              WhatsApp · {BUSINESS_PHONE_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
