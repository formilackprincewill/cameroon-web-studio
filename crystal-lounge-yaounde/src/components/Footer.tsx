import Link from "next/link";
import { Diamond, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  PRIMARY_PHONE_DISPLAY,
  SECONDARY_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060911] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#0F1526]">
                <Diamond className="h-5 w-5 text-[#D4AF37]" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#94A3B8]">
                  Yaoundé Nightlife
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Bar lounge VIP, cocktails signature, grillades au charbon, chicha
              et DJ sets live au cœur du Carrefour Bastos, Yaoundé.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <a href="#ambiance" className="transition hover:text-[#D4AF37]">
                  L&apos;Expérience Crystal
                </a>
              </li>
              <li>
                <a href="#carte-vip" className="transition hover:text-[#D4AF37]">
                  Carte & Packs Bouteilles VIP
                </a>
              </li>
              <li>
                <a href="#reservation" className="transition hover:text-[#D4AF37]">
                  Réserver une Table VIP
                </a>
              </li>
              <li>
                <a href="#suivi" className="transition hover:text-[#D4AF37]">
                  Suivre ma Réservation
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#60A5FA] transition hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Staff & Administration
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4AF37]">
              Contact & Accès
            </p>
            <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>{BUSINESS_LOCATION}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>
                  <a
                    href={buildWhatsAppLink("Bonsoir Crystal Lounge Bastos, je souhaite réserver une table.")}
                    target="_blank"
                    rel="noreferrer"
                    className="block transition hover:text-[#D4AF37]"
                  >
                    {PRIMARY_PHONE_DISPLAY} (WhatsApp)
                  </a>
                  <a
                    href={buildWhatsAppLink("Bonsoir Crystal Lounge Bastos, je souhaite des informations.", true)}
                    target="_blank"
                    rel="noreferrer"
                    className="block text-[#94A3B8] transition hover:text-white"
                  >
                    {SECONDARY_PHONE_DISPLAY}
                  </a>
                </span>
              </p>
              <p className="text-xs text-[#94A3B8]">
                Ouvert tous les jours de 17h00 à 04h00 · Tenue correcte exigée.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Carrefour Bastos · Yaoundé, Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
