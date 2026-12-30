import Link from "next/link";
import { Building2, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_NAME,
  BUSINESS_TAGLINE,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1120] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C59B5F]/15 text-[#C59B5F]">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <p className="font-editorial text-lg font-semibold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs text-[#C59B5F]">{BUSINESS_TAGLINE}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
              Résidences meublées clé en main pour courts et longs séjours à
              Douala. Accompagnement personnalisé pour les entreprises,
              expatriés et membres de la diaspora camerounaise.
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
              Nos Adresses à Douala
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <span>Bali — Rue Prince Bell, Douala</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <span>Bonapriso — Quartier Résidentiel, Douala</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <span>Akwa — Centre d&apos;Affaires, Douala</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
              Conciergerie 7j/7
            </h4>
            <div className="mt-4 space-y-2.5 text-sm text-white/80">
              <a
                href={`tel:${PHONE_PRIMARY.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-[#C59B5F]"
              >
                <Phone className="h-4 w-4 text-[#C59B5F]" />
                {PHONE_PRIMARY}
              </a>
              <a
                href={`tel:${PHONE_SECONDARY.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-[#C59B5F]"
              >
                <Phone className="h-4 w-4 text-[#C59B5F]" />
                {PHONE_SECONDARY}
              </a>
              <div className="pt-3">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/75 transition-colors hover:border-[#C59B5F] hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C59B5F]" />
                  Portail Administration Staff
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Douala, Cameroun · Paiement Mobile Money, Virement & Espèces</p>
        </div>
      </div>
    </footer>
  );
}
