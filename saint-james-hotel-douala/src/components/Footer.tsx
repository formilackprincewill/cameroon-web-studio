import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  buildWhatsAppLink,
} from "@/lib/hotel";

export default function Footer() {
  const whatsappUrl = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, j'aimerais avoir des informations pour un prochain séjour à Bonamoussadi.`
  );

  return (
    <footer className="border-t border-gold/25 bg-royal text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-royal-soft text-gold">
                <span className="font-serif text-lg font-semibold">SJ</span>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-ivory">
                  Saint James Hôtel
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold-light">
                  Bonamoussadi · Douala
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              Boutique hôtel urbain sur la Rue de la Joie à Bonamoussadi.
              Chambres &amp; suites raffinées, Lounge Bar, énergie 24h/24 et
              réservation directe au meilleur tarif.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-gold-light">
              Coordonnées &amp; Réception 24h/24
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{BUSINESS_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`tel:+${BUSINESS_PHONE_E164}`}
                  className="hover:text-gold-light"
                >
                  {BUSINESS_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-gold/40 px-4 py-1.5 text-xs font-medium text-gold-light transition-colors hover:bg-gold hover:text-royal"
                >
                  Contacter la réception sur WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-gold-light">
              Accès Rapides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <a href="#chambres" className="hover:text-gold-light">
                  Chambres &amp; Suites
                </a>
              </li>
              <li>
                <a href="#reserver" className="hover:text-gold-light">
                  Réservation en ligne
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-gold-light">
                  Suivre ma réservation
                </a>
              </li>
              <li>
                <a href="#affaires" className="hover:text-gold-light">
                  Séminaires, Navette &amp; Longs Séjours
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs text-ivory/60 hover:text-gold-light"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Personnel / Réception
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-xs text-ivory/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Rue de la Joie, Bonamoussadi · Douala, Cameroun</p>
        </div>
      </div>
    </footer>
  );
}
