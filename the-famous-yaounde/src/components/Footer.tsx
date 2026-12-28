import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Wine } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_DIGITS,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#090807] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-gradient-to-br from-[#7A1E2E] to-[#0E0C0B] text-[#D4AF37]">
                <span className="font-editorial text-lg font-semibold">F</span>
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                  Bastos · Yaoundé · Cameroun
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#FAF7F2]/65">
              Table gastronomique internationale, cave à vins de prestige,
              cocktails signatures et terrasses lounge au cœur du quartier
              Bastos. Tenue chic recommandée pour le service du soir.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/75">
              <li>
                <a href="#experience" className="hover:text-[#D4AF37]">
                  L&apos;Art de Recevoir
                </a>
              </li>
              <li>
                <a href="#carte" className="hover:text-[#D4AF37]">
                  La Carte Gastronomique
                </a>
              </li>
              <li>
                <a href="#reserver" className="hover:text-[#D4AF37]">
                  Réserver une Table
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#D4AF37]">
                  Suivi de Réservation
                </a>
              </li>
              <li>
                <a href="#privatisation" className="hover:text-[#D4AF37]">
                  Galas &amp; Privatisation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Conciergerie &amp; Accès
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F2]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={`tel:+${BUSINESS_PHONE_DIGITS}`}
                  className="hover:text-[#D4AF37]"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Wine className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>Mar – Dim : 12h00 – 01h30</span>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 px-4 py-1.5 text-xs font-medium text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Équipe
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D4AF37]/15 pt-8 text-xs text-[#FAF7F2]/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Service Voiturier · Cave Climatisée · Terrasses Privées Bastos</p>
        </div>
      </div>
    </footer>
  );
}
