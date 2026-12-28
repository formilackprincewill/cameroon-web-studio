import Link from "next/link";
import { MapPin, Phone, ShieldCheck, Waves } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  const whatsappUrl = buildWhatsAppLink(
    "Bonjour Makepe Palace Hotel, je souhaite réserver ou poser une question."
  );

  return (
    <footer className="border-t border-[#D4A045]/20 bg-[#081A31] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E294B] text-[#D4A045] ring-1 ring-[#D4A045]/30">
                <Waves className="h-5 w-5" />
              </span>
              <div>
                <p className="font-editorial text-xl font-semibold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4A045]">
                  Douala · Cameroun
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF7F2]/75">
              Votre adresse de référence à Makepe Rhône Poulenc pour les séjours
              d&apos;affaires, escapades détente au bord de la piscine et
              réceptions privées à Douala.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A045]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <a href="#chambres" className="hover:text-[#D4A045]">
                  Chambres &amp; Suites
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#D4A045]">
                  Piscine, Bar &amp; Gastronomie
                </a>
              </li>
              <li>
                <a href="#reserver" className="hover:text-[#D4A045]">
                  Réservation Directe
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#D4A045]">
                  Suivi de Réservation
                </a>
              </li>
              <li>
                <a href="#evenements" className="hover:text-[#D4A045]">
                  Séminaires &amp; Mariages
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A045]">
              Réception 24h/24
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#FAF7F2]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>{BUSINESS_LOCATION}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4A045]" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D4A045]"
                >
                  {BUSINESS_PHONE_DISPLAY} (Appel &amp; WhatsApp)
                </a>
              </p>
              <div className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/20 px-4 py-2 text-xs font-medium text-[#FAF7F2]/85 transition-colors hover:border-[#D4A045] hover:text-[#D4A045]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                  Portail Réception &amp; Staff
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF7F2]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Réservation directe sans commission · Makepe Rhône Poulenc, Douala</p>
        </div>
      </div>
    </footer>
  );
}
