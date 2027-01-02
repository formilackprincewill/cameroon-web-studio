import Link from "next/link";
import { Lock, MapPin, Phone } from "lucide-react";
import { HOTEL_INFO } from "@/lib/hotel-data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#0D2620]/12 bg-[#0D2620] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-3xl font-semibold text-white">
              Ndancy Hotel
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.24em] text-[#DFC394]">
              Ebolowa · Région du Sud, Cameroun
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF9F6]/70">
              Hospitalité contemporaine en Centre-Ville d&apos;Ebolowa : chambres et
              suites climatisées, table conviviale, bar lounge et sécurité 24h/24.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC394]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF9F6]/80">
              <li>
                <a href="#chambres" className="hover:text-[#DFC394]">
                  Chambres &amp; Suites
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#DFC394]">
                  Réserver en Direct
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#DFC394]">
                  Suivre une Réservation
                </a>
              </li>
              <li>
                <a href="#seminaires" className="hover:text-[#DFC394]">
                  Séminaires &amp; Missions Officielles
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFC394]">
              Contact &amp; Réception
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF9F6]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B5F]" />
                <span>{HOTEL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C59B5F]" />
                <a href={HOTEL_INFO.phoneHref} className="hover:text-[#DFC394]">
                  {HOTEL_INFO.phoneDisplay}
                </a>
              </li>
              <li className="text-xs text-[#FAF9F6]/65">
                {HOTEL_INFO.hoursSummary} · Check-in {HOTEL_INFO.checkInTime} /
                Check-out {HOTEL_INFO.checkOutTime}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#FAF9F6]/60 sm:flex-row">
          <p>
            © {year} {HOTEL_INFO.name}. Tous droits réservés.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#FAF9F6]/80 transition hover:border-[#C59B5F] hover:text-[#DFC394]"
          >
            <Lock className="h-3.5 w-3.5 text-[#C59B5F]" />
            Portail Staff / Administration
          </Link>
        </div>
      </div>
    </footer>
  );
}
