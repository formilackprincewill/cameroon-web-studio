import Link from "next/link";
import { MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/fleet";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070A10]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              {BUSINESS_NAME}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.22em] text-[#C69C6D]">
              Mobilité Exécutive · Bonapriso, Douala
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Location de véhicules de standing, chauffeurs privés bilingues,
              transferts VIP Aéroport International de Douala (DLA), cortèges de
              mariage et gestion de flottes entreprises.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69C6D]">
              Agence de Bonapriso
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#E2E8F0]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C69C6D]" />
                <span>{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#C69C6D]" />
                <a
                  href={buildWhatsAppLink("Bonjour Gracia's Auto,")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C69C6D]"
                >
                  {BUSINESS_PHONE_DISPLAY} (Appel &amp; WhatsApp 24/7)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C69C6D]">
              Accès Rapide
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <a href="#flotte" className="hover:text-white">
                  Catalogue de la Flotte &amp; Tarifs XAF
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-white">
                  Réservation Véhicule &amp; Chauffeur
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-white">
                  Suivi de Réservation en Direct
                </a>
              </li>
              <li>
                <a href="#entreprises" className="hover:text-white">
                  Flottes Entreprises &amp; Mariages
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#C69C6D] hover:text-[#DBB78D]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Portail Staff &amp; Gestion Agence
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 h-px w-full bronze-hairline" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#94A3B8] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} — Douala, Cameroun.
            Tous droits réservés.
          </p>
          <p>Avenue de l&apos;Indépendance · Bonapriso · Aéroport DLA</p>
        </div>
      </div>
    </footer>
  );
}
