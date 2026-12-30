"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  Clock,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Sparkles,
  UtensilsCrossed,
  Wine,
  X,
} from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
  type CatalogItem,
} from "@/lib/catalog";
import { MenuGalleryShowcase } from "./MenuGalleryShowcase";
import { BookingSection } from "./BookingSection";
import { LookupSection } from "./LookupSection";
import { InquirySection } from "./InquirySection";

export function KajazomaExperience() {
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>(
    {}
  );
  const [latestCode, setLatestCode] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedCount = Object.values(selectedItems).reduce(
    (sum, qty) => sum + qty,
    0
  );

  function handleToggleItem(item: CatalogItem) {
    setSelectedItems((prev) => {
      const current = prev[item.id] ?? 0;
      if (current > 0) {
        const next = { ...prev };
        delete next[item.id];
        return next;
      }
      return { ...prev, [item.id]: 1 };
    });
  }

  function handleUpdateQuantity(id: string, delta: number) {
    setSelectedItems((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: Math.min(20, nextQty) };
    });
  }

  function handleClearItems() {
    setSelectedItems({});
  }

  const whatsappDirectUrl = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite obtenir des informations ou réserver une table à Bastos.`
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#171513]">
      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#171513]/10 bg-[#FAF7F2]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#accueil" className="group flex flex-col">
            <span className="font-editorial text-2xl font-bold tracking-[0.14em] text-[#171513] sm:text-[1.7rem]">
              KAJAZOMA
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C2592E]">
              Art Gallery &amp; Restaurant · Bastos
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.18em] text-[#171513]/80 lg:flex"
            aria-label="Navigation principale"
          >
            <a
              href="#concept"
              className="transition-colors hover:text-[#C2592E]"
            >
              L&apos;Esprit
            </a>
            <a
              href="#carte-galerie"
              className="transition-colors hover:text-[#C2592E]"
            >
              Carte &amp; Galerie
            </a>
            <a
              href="#reserver"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C2592E]"
            >
              Réserver
              {selectedCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C2592E] px-1.5 text-[10px] font-bold text-[#FAF7F2]">
                  {selectedCount}
                </span>
              )}
            </a>
            <a href="#suivi" className="transition-colors hover:text-[#C2592E]">
              Suivi
            </a>
            <a
              href="#privatisation"
              className="transition-colors hover:text-[#C2592E]"
            >
              Vernissages
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#171513]/18 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#171513] transition-colors hover:border-[#171513] hover:bg-[#171513] hover:text-[#FAF7F2]"
            >
              <Lock className="h-3.5 w-3.5" />
              Staff
            </Link>
            <a
              href="#reserver"
              className="inline-flex items-center gap-2 rounded-full bg-[#C2592E] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2] transition-colors hover:bg-[#9E431E]"
            >
              Réserver une Table
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171513]/15 text-[#171513] lg:hidden cursor-pointer"
            aria-label="Ouvrir le menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#171513]/10 bg-[#FAF7F2] px-5 py-5 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-semibold uppercase tracking-[0.16em]">
              <a
                href="#concept"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171513]"
              >
                L&apos;Esprit Kajazoma
              </a>
              <a
                href="#carte-galerie"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171513]"
              >
                Carte &amp; Galerie
              </a>
              <a
                href="#reserver"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#C2592E]"
              >
                Réserver {selectedCount > 0 ? `(${selectedCount})` : ""}
              </a>
              <a
                href="#suivi"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171513]"
              >
                Suivi de Réservation
              </a>
              <a
                href="#privatisation"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-[#171513]"
              >
                Vernissages &amp; Acquisitions
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#171513]/20 py-2.5 text-xs text-[#171513]"
              >
                <Lock className="h-3.5 w-3.5" />
                Portail Staff (/admin)
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section with /images/hero.jpg */}
      <section
        id="accueil"
        className="relative isolate flex min-h-[86vh] items-end overflow-hidden bg-[#171513] text-[#FAF7F2]"
      >
        <img
          src="/images/hero.jpg"
          alt="Kajazoma Art Gallery & Restaurant à Bastos, Yaoundé"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#171513] via-[#171513]/65 to-[#171513]/30" />

        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 lg:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B8924A]/50 bg-[#171513]/65 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-[#D5B97E] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#B8924A]" />
              Bastos · Yaoundé · Cameroun
            </div>

            <h1 className="mt-6 font-editorial text-5xl font-semibold leading-[1.03] tracking-tight text-[#FAF7F2] sm:text-6xl lg:text-7xl">
              L&apos;art contemporain africain à table, au cœur de Bastos.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
              Lieu concept iconique de Yaoundé réunissant une{" "}
              <span className="font-medium text-[#FAF7F2]">
                Galerie d&apos;Art Contemporain
              </span>
              , une{" "}
              <span className="font-medium text-[#FAF7F2]">
                Table Afro-Fusion &amp; Cuisine du Monde
              </span>{" "}
              et une{" "}
              <span className="font-medium text-[#FAF7F2]">
                Terrasse Lounge
              </span>{" "}
              feutrée pour vos dîners, vernissages et soirées culturelles.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#reserver"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#C2592E] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F2] shadow-lg shadow-[#171513]/40 transition-colors hover:bg-[#9E431E]"
              >
                Réserver une Table ou Visite
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#carte-galerie"
                className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/35 bg-[#171513]/40 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F2] backdrop-blur-md transition-colors hover:border-[#B8924A] hover:bg-[#171513]/75"
              >
                Explorer la Carte &amp; Expositions
              </a>
            </div>
          </div>

          {/* Bottom Editorial Info Strip */}
          <div className="mt-14 grid gap-4 border-t border-[#FAF7F2]/18 pt-6 text-xs text-[#FAF7F2]/80 sm:grid-cols-3">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-[#B8924A]" />
              <span>{BUSINESS_LOCATION}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#B8924A]" />
              <span>Mar – Dim · 11h30 à 23h30 (Lounge 01h00)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#B8924A]" />
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D5B97E]"
              >
                {BUSINESS_PHONE_DISPLAY} (WhatsApp)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Manifesto — 3 Pillars */}
      <section id="concept" className="bg-[#FAF7F2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-[#171513]/10 bg-white/75 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C2592E]/12 text-[#C2592E]">
                <Palette className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-editorial text-2xl font-semibold text-[#171513]">
                Galerie d&apos;Art Contemporain
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5F5850]">
                Toiles, sculptures en bronze et bois, photographies et pièces
                uniques signées par les talents majeurs de la scène camerounaise
                et panafricaine.
              </p>
            </div>

            <div className="rounded-2xl border border-[#171513]/10 bg-white/75 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B8924A]/15 text-[#B8924A]">
                <UtensilsCrossed className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-editorial text-2xl font-semibold text-[#171513]">
                Table Afro-Fusion &amp; Monde
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5F5850]">
                Poivre de Penja, miel d&apos;Oku, gambas de Kribi et grands
                classiques internationaux orchestrés avec finesse et
                créativité.
              </p>
            </div>

            <div className="rounded-2xl border border-[#171513]/10 bg-white/75 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171513]/10 text-[#171513]">
                <Wine className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-editorial text-2xl font-semibold text-[#171513]">
                Terrasse Lounge &amp; Culture
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5F5850]">
                Cocktails botaniques signature, cave à vins soignée, soirées
                afro-jazz acoustiques et vernissages dans l&apos;atmosphère
                feutrée de Bastos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu & Gallery Exhibition Showcase */}
      <MenuGalleryShowcase
        selectedItems={selectedItems}
        onToggleItem={handleToggleItem}
      />

      {/* Online Table & Gallery Visit Reservation Form */}
      <BookingSection
        selectedItems={selectedItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearItems={handleClearItems}
        onBookingCreated={(code) => setLatestCode(code)}
      />

      {/* Live Reservation Status Tracker */}
      <LookupSection latestCode={latestCode} />

      {/* Private Vernissage & Art Acquisition Inquiry Form */}
      <InquirySection />

      {/* Editorial Footer */}
      <footer className="border-t border-[#FAF7F2]/10 bg-[#171513] py-14 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-editorial text-3xl font-bold tracking-[0.14em] text-[#FAF7F2]">
                KAJAZOMA
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.26em] text-[#B8924A]">
                Art Gallery &amp; Restaurant
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/70">
                Un refuge culturel et gastronomique à Bastos, Yaoundé, où chaque
                assiette dialogue avec les œuvres exposées.
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                Coordonnées &amp; Accès
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/80">
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C2592E]" />
                  {BUSINESS_LOCATION}
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#C2592E]" />
                  {BUSINESS_PHONE_DISPLAY}
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-[#C2592E]" />
                  Mardi – Dimanche · 11h30 – 23h30
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B8924A]">
                Accès Rapide
              </p>
              <div className="mt-4 flex flex-col gap-2.5 text-sm text-[#FAF7F2]/80">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#D5B97E] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  Écrire sur WhatsApp
                </a>
                <a href="#reserver" className="hover:text-[#FAF7F2]">
                  Réserver une table
                </a>
                <a href="#suivi" className="hover:text-[#FAF7F2]">
                  Suivre une réservation
                </a>
                <Link href="/admin" className="hover:text-[#FAF7F2]">
                  Portail Équipe / Staff
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FAF7F2]/12 pt-6 text-xs text-[#FAF7F2]/50 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits
              réservés.
            </p>
            <p>Bastos · Yaoundé · Cameroun</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
