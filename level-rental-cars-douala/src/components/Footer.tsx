import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { BUSINESS_EMAIL, BUSINESS_LOCATION, BUSINESS_NAME } from "@/lib/fleet";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB]/10 bg-[#070A10]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#D4AF37]/50 bg-[#151B28]">
                <span className="font-editorial text-base font-semibold text-[#D4AF37]">
                  LR
                </span>
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold text-[#E5E7EB]">
                  {BUSINESS_NAME}
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF37]">
                  Executive Mobility · Douala
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E5E7EB]/65">
              Location de voitures de luxe, transferts privés Aéroport International de
              Douala (DLA), cortèges de mariage et comptes protocolaires d&apos;entreprise.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E5E7EB]/70">
              <li>
                <a href="#flotte" className="transition hover:text-[#D4AF37]">
                  La Flotte Prestige
                </a>
              </li>
              <li>
                <a href="#reserver" className="transition hover:text-[#D4AF37]">
                  Réserver un Véhicule
                </a>
              </li>
              <li>
                <a href="#suivi" className="transition hover:text-[#D4AF37]">
                  Suivi de Réservation en Direct
                </a>
              </li>
              <li>
                <a href="#entreprises" className="transition hover:text-[#D4AF37]">
                  Entreprises &amp; Mariages
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#E8C96D] transition hover:text-[#D4AF37]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Staff / Dispatch
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Agence &amp; Conciergerie
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#E5E7EB]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="transition hover:text-[#D4AF37]"
                >
                  {BUSINESS_EMAIL}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-[#E5E7EB]/50">
              Service transferts Aéroport DLA &amp; conciergerie disponible 7j/7.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E5E7EB]/10 pt-6 text-xs text-[#E5E7EB]/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Carrefour Maçon, Bonamoussadi · Douala, Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
