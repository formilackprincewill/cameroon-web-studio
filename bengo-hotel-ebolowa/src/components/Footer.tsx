import Link from "next/link";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl, HOTEL_INFO } from "@/lib/hotel-data";

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-pine text-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold/60 bg-pine-light font-editorial text-xl font-semibold text-gold">
                BH
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-cream">
                  {HOTEL_INFO.name}
                </p>
                <p className="text-[11px] tracking-[0.2em] text-gold-light uppercase">
                  Hospitalité de Prestige • Région du Sud
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/75">
              Niché au Carrefour Elat à Ebolowa, Bengo Hotel allie le calme de
              la forêt équatoriale du Sud au confort hôtelier contemporain pour
              vos missions officielles, séminaires et séjours d&apos;affaires.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  "Bonjour Bengo Hotel Ebolowa, je souhaite réserver une chambre."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 text-xs font-semibold tracking-wider text-pine uppercase transition hover:bg-gold-light"
              >
                WhatsApp Réception
              </a>
              <a
                href="#reserver"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/40 px-4 py-2 text-xs font-medium tracking-wider text-cream uppercase transition hover:border-gold hover:text-gold"
              >
                Réserver en Direct
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-editorial text-lg font-semibold tracking-wide text-gold">
              Coordonnées & Horaires
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-cream/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{HOTEL_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {HOTEL_INFO.phonePrimary}
                  <br />
                  {HOTEL_INFO.phoneSecondary}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {HOTEL_INFO.hoursLabel}
                  <br />
                  Check-in {HOTEL_INFO.checkInTime} • Check-out{" "}
                  {HOTEL_INFO.checkOutTime}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-editorial text-lg font-semibold tracking-wide text-gold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
              <li>
                <a href="#chambres" className="transition hover:text-gold">
                  Chambres & Suites
                </a>
              </li>
              <li>
                <a href="#reserver" className="transition hover:text-gold">
                  Réservation en Direct
                </a>
              </li>
              <li>
                <a href="#suivi" className="transition hover:text-gold">
                  Suivi de Réservation
                </a>
              </li>
              <li>
                <a href="#seminaires" className="transition hover:text-gold">
                  Séminaires & Missions
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-gold-light uppercase transition hover:text-gold"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Portail Staff (/admin)</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/15 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {HOTEL_INFO.name}. Tous droits
            réservés.
          </p>
          <p>Carrefour Elat, Ebolowa — Région du Sud, Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
