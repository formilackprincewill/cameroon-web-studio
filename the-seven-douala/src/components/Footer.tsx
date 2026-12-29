import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/20 bg-[#08070B] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 font-editorial text-lg font-semibold text-[#D4AF37]">
                7
              </span>
              <div>
                <p className="font-editorial text-lg font-semibold tracking-wider text-[#FAF8F5]">
                  THE SEVEN
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                  Restaurant &amp; Lounge
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#B6AEA0]">
              Gastronomie moderne, grillades &amp; poissons braisés, cocktails
              signatures et carrés VIP au cœur de Bonamoussadi, Douala.
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Navigation
            </p>
            <div className="flex flex-col gap-2 text-xs text-[#B6AEA0]">
              <a href="#experience" className="hover:text-[#FAF8F5]">
                L&apos;Esprit The Seven
              </a>
              <a href="#carte" className="hover:text-[#FAF8F5]">
                La Carte &amp; Carrés VIP
              </a>
              <a href="#reserver" className="hover:text-[#FAF8F5]">
                Réserver une Table
              </a>
              <a href="#suivi" className="hover:text-[#FAF8F5]">
                Suivi de Réservation
              </a>
              <a href="#evenements" className="hover:text-[#FAF8F5]">
                Soirées Privées &amp; Afterworks
              </a>
            </div>
          </div>

          <div className="space-y-3 text-xs text-[#B6AEA0]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Nous Trouver
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span>{BUSINESS_LOCATION}</span>
            </p>
            <p className="flex items-center gap-2 text-[#FAF8F5]">
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span>{BUSINESS_PHONE_DISPLAY}</span>
            </p>
            <Link
              href="/admin"
              className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-[11px] font-medium text-[#B6AEA0] hover:border-[#D4AF37]/40 hover:text-[#FAF8F5]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
              Portail Administration Staff
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-[#B6AEA0]/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>L&apos;abus d&apos;alcool est dangereux pour la santé. À consommer avec modération.</p>
        </div>
      </div>
    </footer>
  );
}
