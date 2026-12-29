import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Waves } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  PRIMARY_PHONE,
  SECONDARY_PHONE,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  const whatsappUrl = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite réserver un séjour à Mpalla, Kribi.`
  );

  return (
    <footer className="bg-[#111827] text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B4F6C]">
                <Waves className="h-5 w-5 text-[#D49A3A]" />
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-[#FAF8F4]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#D49A3A]">
                  Hôtel Résidence 3★ · Front de Mer
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF8F4]/70">
              Votre adresse balnéaire à Mpalla, Kribi : chambres et appartements
              vue océan, piscine extérieure, plage privée et terrasse
              gastronomique face à l&apos;Atlantique.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#D49A3A] px-5 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:bg-[#E2AA4B]"
              >
                Écrire sur WhatsApp
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F4]/20 px-4 py-2.5 text-xs font-medium text-[#FAF8F4]/85 transition-colors hover:border-[#D49A3A] hover:text-[#D49A3A]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Portail Réception / Staff</span>
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D49A3A]">
              Découvrir
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/75">
              <li>
                <a href="#hebergements" className="hover:text-[#FAF8F4]">
                  Chambres & Appartements
                </a>
              </li>
              <li>
                <a href="#experiences" className="hover:text-[#FAF8F4]">
                  Piscine, Plage & Restaurant
                </a>
              </li>
              <li>
                <a href="#reserver" className="hover:text-[#FAF8F4]">
                  Réserver en ligne
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#FAF8F4]">
                  Suivre une réservation
                </a>
              </li>
              <li>
                <a href="#evenements" className="hover:text-[#FAF8F4]">
                  Mariages, Séminaires & Excursions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D49A3A]">
              Contact & Accès
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F4]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D49A3A]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D49A3A]" />
                <a
                  href={`tel:${PRIMARY_PHONE.replace(/\s+/g, "")}`}
                  className="hover:text-[#FAF8F4]"
                >
                  {PRIMARY_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D49A3A]" />
                <a
                  href={`tel:${SECONDARY_PHONE.replace(/\s+/g, "")}`}
                  className="hover:text-[#FAF8F4]"
                >
                  {SECONDARY_PHONE}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F4]/10 pt-6 text-xs text-[#FAF8F4]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Mpalla · Kribi · Côte Atlantique du Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
