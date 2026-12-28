import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_CITY,
  BUSINESS_DISTRICT,
  BUSINESS_NAME,
  PRIMARY_PHONE_DISPLAY,
  SECONDARY_PHONE_DISPLAY,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#C59B5F]/20 bg-[#111827] text-[#FAF8F4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B5F]/60 bg-[#C59B5F]/10 text-[#C59B5F]">
                <span className="font-editorial text-xl font-semibold">Z</span>
              </div>
              <div>
                <p className="font-editorial text-xl font-semibold tracking-[0.06em]">
                  {BUSINESS_NAME.toUpperCase()}
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C59B5F]">
                  Hôtel Boutique · Makepe
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF8F4]/70">
              Un refuge contemporain et sécurisé au cœur de Makepe, à deux pas
              de Bonamoussadi. Chambres raffinées, table signature, énergie et
              fibre optique 24h/24 pour vos séjours d&apos;affaires et privés à
              Douala.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/75">
              <li>
                <a href="#chambres" className="hover:text-[#C59B5F]">
                  Chambres &amp; Suites
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#C59B5F]">
                  Restaurant &amp; Lounge
                </a>
              </li>
              <li>
                <a href="#reserver" className="hover:text-[#C59B5F]">
                  Réserver en direct
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#C59B5F]">
                  Suivi de réservation
                </a>
              </li>
              <li>
                <a href="#entreprises" className="hover:text-[#C59B5F]">
                  Séminaires &amp; Transferts
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
              Coordonnées
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F4]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <span>
                  {BUSINESS_DISTRICT}
                  <br />
                  {BUSINESS_CITY}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <span>
                  {PRIMARY_PHONE_DISPLAY}
                  <br />
                  {SECONDARY_PHONE_DISPLAY}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F4]/10 pt-6 text-xs text-[#FAF8F4]/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-[#FAF8F4]/65 transition-colors hover:text-[#C59B5F]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Portail Réception / Administration</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
