"use client";

import Link from "next/link";
import { MessageCircle, Lock, MapPin, Phone, Clock } from "lucide-react";
import { BUSINESS_INFO, type Language } from "@/lib/catalog";
import type { Dictionary } from "@/lib/i18n";

interface FooterProps {
  lang: Language;
  t: Dictionary;
}

export function Footer({ lang, t }: FooterProps) {
  return (
    <>
      <footer className="border-t border-[#3B2820] bg-[#231712] text-[#E8DCCB]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5A76A]/50 bg-[#B97335]/20 font-display text-xl font-semibold italic text-[#FCF9F4]">
                  C
                </span>
                <div>
                  <span className="block font-display text-2xl font-semibold text-[#FCF9F4]">
                    {BUSINESS_INFO.name}
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E5A76A]">
                    {t.brand.tagline}
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D3BEA8]">
                {t.footer.blurb}
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display text-lg font-semibold text-[#FCF9F4]">
                {t.footer.navTitle}
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#la-carte" className="hover:text-[#E5A76A]">
                    {t.nav.menu}
                  </a>
                </li>
                <li>
                  <a href="#commander" className="hover:text-[#E5A76A]">
                    {t.hero.ctaPrimary}
                  </a>
                </li>
                <li>
                  <a href="#suivi" className="hover:text-[#E5A76A]">
                    {t.nav.track}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#E5A76A]">
                    {t.nav.contact}
                  </a>
                </li>
                <li className="pt-1">
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E5A76A] hover:text-[#FCF9F4]"
                  >
                    <Lock className="h-3 w-3" />
                    <span>{t.footer.adminLink}</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="font-display text-lg font-semibold text-[#FCF9F4]">
                {t.footer.visitTitle}
              </h4>
              <ul className="mt-4 space-y-3 text-sm text-[#D3BEA8]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A76A]" />
                  <span>{BUSINESS_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#E5A76A]" />
                  <span>
                    {lang === "fr"
                      ? BUSINESS_INFO.hoursFr
                      : BUSINESS_INFO.hoursEn}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#E5A76A]" />
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FCF9F4]"
                  >
                    WhatsApp : {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#E5A76A]" />
                  <a
                    href={BUSINESS_INFO.landlineHref}
                    className="hover:text-[#FCF9F4]"
                  >
                    {BUSINESS_INFO.landlineDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FCF9F4]/10 pt-6 text-xs text-[#A89280] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. {t.footer.rights}
            </p>
            <p>Bonapriso · Douala, Cameroun</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={BUSINESS_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Caramel Artisan Pâtissier"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold tracking-wide text-[#0F1A12] shadow-xl shadow-[#231712]/25 transition-transform duration-200 hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp · Bonapriso</span>
      </a>
    </>
  );
}
