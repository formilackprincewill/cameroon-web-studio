import Link from "next/link";
import { MapPin, Phone, Clock, ShieldCheck } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="bg-[#0A1C18] text-[#FAF7F2]">
      <div className="h-px w-full gold-hairline" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B3C]/70 text-[#C89B3C] font-editorial text-lg font-semibold">
                LP
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-[#FAF7F2]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C89B3C]">
                  Bonapriso · Douala
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/70">
              Terrasse tropicale et table gastronomique afro-fusion &amp;
              méditerranéenne au cœur de Bonapriso. Déjeuners d&apos;affaires,
              dîners romantiques et événements privés sur mesure.
            </p>
          </div>

          <div className="space-y-3 text-sm text-[#FAF7F2]/80">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B3C]">
              Coordonnées
            </p>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
              <span>{BUSINESS_ADDRESS}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#C89B3C]" />
              <span>
                {PRIMARY_PHONE} / {SECONDARY_PHONE}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#C89B3C]" />
              <span>Ouvert 7j/7 · 11h30 – 23h30</span>
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B3C]">
              Navigation
            </p>
            <ul className="space-y-2 text-[#FAF7F2]/75">
              <li>
                <a href="#carte" className="hover:text-[#C89B3C]">
                  La Carte &amp; Cave
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#C89B3C]">
                  Réserver une Table
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#C89B3C]">
                  Suivre une Réservation
                </a>
              </li>
              <li>
                <a href="#privatisation" className="hover:text-[#C89B3C]">
                  Privatisation &amp; Traiteur
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#DFBA67] hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Équipe &amp; Direction
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF7F2]/10 pt-8 text-xs text-[#FAF7F2]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} — 520 Rue Tokoto,
            Bonapriso, Douala. Tous droits réservés.
          </p>
          <p>Service gastronomique · Paiement espèces, Orange Money, MTN MoMo &amp; Carte</p>
        </div>
      </div>
    </footer>
  );
}
