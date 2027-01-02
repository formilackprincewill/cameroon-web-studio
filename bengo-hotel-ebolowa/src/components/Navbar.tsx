"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { buildWhatsAppUrl, HOTEL_INFO } from "@/lib/hotel-data";

const NAV_LINKS = [
  { href: "#chambres", label: "Chambres & Suites" },
  { href: "#reserver", label: "Réserver" },
  { href: "#suivi", label: "Suivi Réservation" },
  { href: "#seminaires", label: "Séminaires & Missions" },
  { href: "#acces", label: "Accès" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-pine/95 text-cream backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-gold/60 bg-pine-light font-editorial text-xl font-semibold tracking-wider text-gold transition-colors group-hover:border-gold">
            BH
          </div>
          <div className="leading-tight">
            <span className="block font-editorial text-xl font-semibold tracking-wide text-cream sm:text-2xl">
              Bengo Hotel
            </span>
            <span className="block text-[10px] font-medium tracking-[0.22em] text-gold-light uppercase">
              Carrefour Elat • Ebolowa
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.12em] text-cream/85 uppercase transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={buildWhatsAppUrl(
              "Bonjour Bengo Hotel Ebolowa, je souhaite des informations pour un séjour."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-gold/40 px-3.5 py-2 text-xs font-medium tracking-wider text-gold-light transition hover:border-gold hover:bg-gold/10"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{HOTEL_INFO.phonePrimary}</span>
          </a>
          <a
            href="#reserver"
            className="rounded-sm bg-gold px-4 py-2 text-xs font-semibold tracking-[0.12em] text-pine uppercase transition hover:bg-gold-light"
          >
            Réserver
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold/30 text-cream lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-gold/15 bg-pine px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-2 text-sm font-medium tracking-wide text-cream/90 transition hover:bg-pine-light hover:text-gold"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-gold/15 pt-3">
              <a
                href="#reserver"
                onClick={() => setOpen(false)}
                className="rounded-sm bg-gold px-4 py-2.5 text-center text-xs font-semibold tracking-[0.14em] text-pine uppercase"
              >
                Réserver en Direct
              </a>
              <a
                href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, "")}`}
                className="rounded-sm border border-gold/35 px-4 py-2.5 text-center text-xs font-medium text-gold-light"
              >
                Appeler : {HOTEL_INFO.phonePrimary}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
