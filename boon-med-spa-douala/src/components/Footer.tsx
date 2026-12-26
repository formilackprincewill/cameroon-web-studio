import Link from "next/link";
import { Clock, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import {
  BUSINESS_LOCATION,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppLink,
} from "@/lib/catalog";

export function Footer() {
  const whatsappUrl = buildWhatsAppLink(
    `Bonjour ${BUSINESS_NAME}, je souhaite obtenir des renseignements sur vos soins à Bonapriso.`
  );

  return (
    <footer className="border-t border-[#FAF8F5]/10 bg-[#233D38] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C99A86]/40 bg-[#FAF8F5]/8">
                <Sparkles className="h-4 w-4 text-[#C99A86]" />
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold tracking-[0.14em]">
                  BOON
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#C99A86]">
                  Med Spa · Bonapriso
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#FAF8F5]/75">
              Sanctuaire d&apos;esthétique médicale et de bien-être holistique
              au cœur de Bonapriso, Douala. Soins HydraFacial, dermatologie
              esthétique, minceur et rituels spa sur-mesure.
            </p>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C99A86]">
              Nous Trouver
            </p>
            <p className="flex items-start gap-2.5 text-sm text-[#FAF8F5]/85">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A86]" />
              <span>{BUSINESS_LOCATION}</span>
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-sm text-[#FAF8F5]/85 transition-colors hover:text-[#C99A86]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#C99A86]" />
              <span>{BUSINESS_PHONE_DISPLAY} (Téléphone &amp; WhatsApp)</span>
            </a>
            <p className="flex items-start gap-2.5 text-sm text-[#FAF8F5]/75">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A86]" />
              <span>Lundi – Samedi : 09h00 – 20h00 · Dimanche : 11h00 – 18h00</span>
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C99A86]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[#FAF8F5]/80">
              <li>
                <a href="#carte-soins" className="hover:text-[#C99A86]">
                  La Carte des Soins
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#C99A86]">
                  Réserver un Rendez-vous
                </a>
              </li>
              <li>
                <a href="#suivi-rdv" className="hover:text-[#C99A86]">
                  Suivre ma Réservation
                </a>
              </li>
              <li>
                <a href="#conciergerie" className="hover:text-[#C99A86]">
                  Mariée, VIP &amp; Coffrets
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C99A86] hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Équipe BOON
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FAF8F5]/12 pt-6 text-xs text-[#FAF8F5]/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} · Rue Tokoto, Bonapriso,
            Douala. Tous droits réservés.
          </p>
          <p>Esthétique Médicale &amp; Bien-Être · 4,4★ Google</p>
        </div>
      </div>
    </footer>
  );
}
