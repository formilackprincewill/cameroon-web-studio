import Link from "next/link";
import { Sparkles, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060609] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAB308]/50 bg-[#9F1239]/30">
                <Sparkles className="h-4 w-4 text-[#EAB308]" />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold tracking-[0.14em] text-[#FAF9F6]">
                  OPIOM LOUNGE
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#EAB308]">
                  Bonamoussadi · Douala
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/60">
              Le rendez-vous nocturne incontournable du Carrefour Ancien JC.
              Carrés VIP velours, mixologie d&apos;auteur, grillades au charbon
              et service bouteilles prestige.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EAB308]">
              Coordonnées
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF9F6]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB308]" />
                <span>{BUSINESS_LOCATION}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#EAB308]" />
                <a
                  href={buildWhatsAppLink("Bonjour Opiom Lounge Bonamoussadi !")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#EAB308]"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#EAB308]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/70">
              <li>
                <a href="#carte" className="hover:text-[#EAB308]">
                  La Carte &amp; Packs VIP
                </a>
              </li>
              <li>
                <a href="#reserver" className="hover:text-[#EAB308]">
                  Réserver un Carré VIP
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#EAB308]">
                  Suivi de Réservation
                </a>
              </li>
              <li>
                <a href="#evenements" className="hover:text-[#EAB308]">
                  Anniversaires &amp; Afterworks
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-[#FAF9F6]/50 hover:text-[#EAB308]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Staff / Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF9F6]/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>L&apos;abus d&apos;alcool est dangereux pour la santé. À consommer avec modération.</p>
        </div>
      </div>
    </footer>
  );
}
