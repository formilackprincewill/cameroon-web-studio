import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Star } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  PHONE_DISPLAY,
} from "@/lib/catalog";

export default function Footer() {
  return (
    <footer className="border-t border-[#C5A059]/30 bg-[#0D2E26] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#C5A059]/10 text-[#C5A059]">
                <span className="font-editorial text-lg font-semibold">M</span>
              </div>
              <div>
                <p className="font-editorial text-lg font-semibold text-[#FAF8F3]">
                  {BUSINESS_NAME}
                </p>
                <p className="flex items-center gap-1 text-xs text-[#D9BB7C]">
                  <Star className="h-3 w-3 fill-[#C5A059] text-[#C5A059]" />
                  Aparthotel 4 Étoiles · Bastos-Golf
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF8F3]/75">
              Résidence hôtelière de haut standing au cœur du quartier
              diplomatique de Yaoundé. Appartements meublés, piscine extérieure,
              restaurant lounge et spa bien-être.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Adresse & Conciergerie 24h/24
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F3]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <span>{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A059]" />
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
                  className="hover:text-[#D9BB7C]"
                >
                  {PHONE_DISPLAY} (Téléphone & WhatsApp)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
              Navigation Rapide
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[#FAF8F3]/80">
              <a href="#appartements" className="hover:text-[#D9BB7C]">
                Appartements
              </a>
              <a href="#piscine-spa" className="hover:text-[#D9BB7C]">
                Piscine & Spa
              </a>
              <a href="#reserver" className="hover:text-[#D9BB7C]">
                Réserver un séjour
              </a>
              <a href="#suivi" className="hover:text-[#D9BB7C]">
                Suivi réservation
              </a>
              <a href="#diplomatie" className="hover:text-[#D9BB7C]">
                Ambassades & Long séjour
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-[#D9BB7C] hover:underline"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Espace Staff
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FAF8F3]/10 pt-6 text-xs text-[#FAF8F3]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} — Tous droits réservés.
          </p>
          <p>Quartier Bastos-Golf · Yaoundé, République du Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
