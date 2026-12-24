"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, ShieldCheck, X } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

interface HeaderProps {
  onQuickReserve?: (kind: "room" | "rooftop") => void;
}

const NAV_LINKS = [
  { href: "#rooms", label: "Rooms" },
  { href: "#rooftop", label: "Pool & Rooftop" },
  { href: "#reserve", label: "Reserve" },
  { href: "#track", label: "Track Booking" },
  { href: "#contact", label: "Contact" },
];

export function Header({ onQuickReserve }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-sapphire/95 backdrop-blur-md shadow-[0_10px_35px_rgba(7,16,29,0.32)] border-b border-gold/20 py-3"
          : "bg-gradient-to-b from-sapphire/90 via-sapphire/55 to-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Blue Empire Hotel Home"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-sm border border-gold/70 bg-sapphire-deep/90 shadow-inner transition-transform duration-300 group-hover:scale-[1.03]">
            <span className="font-display text-lg font-semibold tracking-wider text-gold">
              BE
            </span>
            <span className="pointer-events-none absolute inset-[3px] border border-gold/25" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-lg font-semibold tracking-wide text-cream sm:text-xl">
              Blue Empire
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
              Hotel · Molyko, Buea
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-cream/85 transition-colors hover:text-gold-light"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-sm border border-cream/20 px-3 py-2 text-xs font-medium tracking-wide text-cream/85 transition-colors hover:border-gold/60 hover:text-gold-light"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-gold" />
            Management
          </Link>
          <a
            href={`${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
              "Hello Blue Empire Hotel Reception, I would like to inquire about a room or rooftop reservation."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-sapphire-deep shadow-sm transition-all hover:bg-gold-light"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Concierge
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-cream/25 bg-sapphire-deep/60 text-cream lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold/20 bg-sapphire/98 px-4 pb-6 pt-4 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-sm px-3 py-2.5 text-sm font-medium tracking-wide text-cream/90 transition-colors hover:bg-sapphire-light hover:text-gold-light"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-sm px-3 py-2.5 text-sm font-medium text-gold-light hover:bg-sapphire-light"
            >
              <ShieldCheck className="h-4 w-4" />
              Management Portal
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-cream/10 pt-4 sm:grid-cols-2">
            {onQuickReserve && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onQuickReserve("room");
                }}
                className="rounded-sm bg-cream px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.14em] text-sapphire"
              >
                Book Direct Room
              </button>
            )}
            <a
              href={`${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
                "Hello Blue Empire Hotel Reception, I would like to book a stay or rooftop table."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-sapphire-deep"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {HOTEL_INFO.primaryPhoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
