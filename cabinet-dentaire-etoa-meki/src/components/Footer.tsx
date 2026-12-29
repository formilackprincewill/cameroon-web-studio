import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import {
  BUSINESS_ADDRESS,
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_PHONE_LANDLINE,
  BUSINESS_PHONE_MOBILE,
} from "@/lib/catalog";

export default function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#0F2D4A] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-teal-300">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold text-white">
                {BUSINESS_NAME}
              </p>
              <p className="text-xs text-teal-300">
                Chirurgie Dentaire &amp; Esthétique · Yaoundé
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
            Soins conservateurs, détartrage, prothèses fixes et amovibles,
            blanchiment encadré et urgences dentaires au cœur d&apos;Etoa-Meki.
          </p>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
            Coordonnées du cabinet
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
              <span>{BUSINESS_ADDRESS}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-teal-300" />
              <span>
                Mobile / WhatsApp :{" "}
                <a
                  href="tel:+237699997163"
                  className="font-medium text-white hover:underline"
                >
                  {BUSINESS_PHONE_MOBILE}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-teal-300" />
              <span>
                Fixe :{" "}
                <a
                  href="tel:+237222213920"
                  className="font-medium text-white hover:underline"
                >
                  {BUSINESS_PHONE_LANDLINE}
                </a>
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-teal-300" />
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="font-medium text-white hover:underline"
              >
                {BUSINESS_EMAIL}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
            Navigation rapide
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li>
              <a href="#tarifs" className="transition hover:text-white">
                Soins &amp; Tarifs indicatifs
              </a>
            </li>
            <li>
              <a href="#rendez-vous" className="transition hover:text-white">
                Prendre rendez-vous en ligne
              </a>
            </li>
            <li>
              <a href="#suivi" className="transition hover:text-white">
                Suivre mon rendez-vous
              </a>
            </li>
            <li>
              <a href="#contact" className="transition hover:text-white">
                Urgences, Assurances &amp; Devis
              </a>
            </li>
            <li className="pt-2">
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Portail Personnel du Cabinet
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. Tous droits réservés.
          </p>
          <p>Face Supermarché Mahima · Elig-Essono / Etoa-Meki, Yaoundé</p>
        </div>
      </div>
    </footer>
  );
}
