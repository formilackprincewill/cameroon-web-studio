import Link from "next/link";
import { Clock, Glasses, Lock, MapPin, Phone } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONES,
  WHATSAPP_BASE_URL,
} from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="border-t border-obsidian/10 bg-obsidian text-porcelain">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-porcelain/20 bg-white/10">
                <Glasses className="h-5 w-5 text-amber-300" />
              </div>
              <div>
                <p className="font-editorial text-lg font-semibold text-white">
                  {BUSINESS_NAME}
                </p>
                <p className="text-xs text-porcelain/65">
                  Haute Optique & Optométrie Médicale
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-porcelain/70">
              Votre maison d&apos;optique médicale à Bonamoussadi, Douala.
              Précision clinique, verres certifiés, montures de créateurs et
              accompagnement complet mutuelles &amp; assurances.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-editorial text-base font-semibold text-white">
              Boutique Bonamoussadi
            </h3>
            <p className="flex items-start gap-2.5 text-sm text-porcelain/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{BUSINESS_ADDRESS}</span>
            </p>
            <p className="flex items-center gap-2.5 text-sm text-porcelain/75">
              <Clock className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{BUSINESS_HOURS}</span>
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-editorial text-base font-semibold text-white">
              Contacts Directs
            </h3>
            <ul className="space-y-2 text-sm text-porcelain/75">
              {BUSINESS_PHONES.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2 transition-colors hover:text-amber-300"
                  >
                    <Phone className="h-3.5 w-3.5 text-sapphire" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-300 underline-offset-4 hover:underline"
            >
              Écrire sur WhatsApp →
            </a>
          </div>

          <div className="space-y-3">
            <h3 className="font-editorial text-base font-semibold text-white">
              Navigation Rapide
            </h3>
            <ul className="space-y-2 text-sm text-porcelain/75">
              <li>
                <a href="#catalogue" className="hover:text-white">
                  Catalogue Verres &amp; Montures
                </a>
              </li>
              <li>
                <a href="#rendez-vous" className="hover:text-white">
                  Réserver un Examen de Vue
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-white">
                  Suivi de Dossier Optique
                </a>
              </li>
              <li>
                <a href="#ordonnance" className="hover:text-white">
                  Devis Ordonnance &amp; Mutuelles
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-porcelain/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-porcelain/90 transition-colors hover:border-amber-400/50 hover:text-amber-300"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Portail Personnel (/admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-porcelain/10 pt-6 text-xs text-porcelain/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Bonamoussadi — Douala, Cameroun · Précision Optique Certifiée</p>
        </div>
      </div>
    </footer>
  );
}
