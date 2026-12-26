import Link from "next/link";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { BRANCHES, PRIMARY_PHONE, SECONDARY_PHONE } from "@/lib/catalog";

export function Footer() {
  return (
    <footer className="bg-[#2C1A12] text-[#F6EFE6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A359]/60 bg-[#FDFBF7]/5">
                <span className="font-editorial text-lg font-semibold text-[#D4A359]">
                  LGM
                </span>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#FDFBF7]">
                  Le Glacier Moderne
                </p>
                <p className="text-[11px] tracking-[0.2em] text-[#D4A359] uppercase">
                  Glacier · Pâtisserie · Crêperie · Café
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#F6EFE6]/75">
              L&apos;adresse gourmande de référence à Douala pour des glaces
              artisanales, gâteaux glacés sur mesure, crêpes minute et cafés de
              spécialité.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-[#D4A359]">
              <Phone className="h-3.5 w-3.5" />
              <span>
                {PRIMARY_PHONE} · {SECONDARY_PHONE}
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4A359] uppercase">
              Nos 3 Salons à Douala
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-[#F6EFE6]/80">
              {BRANCHES.map((branch) => (
                <li key={branch.id} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B83B5E]" />
                  <span>
                    <strong className="text-[#FDFBF7]">{branch.name} :</strong>{" "}
                    {branch.address}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4A359] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#F6EFE6]/80">
              <li>
                <a href="#nos-salons" className="hover:text-[#D4A359]">
                  Nos Salons (Akwa, Bonapriso, Bonamoussadi)
                </a>
              </li>
              <li>
                <a href="#la-carte" className="hover:text-[#D4A359]">
                  La Carte & Tarifs XAF
                </a>
              </li>
              <li>
                <a href="#commander" className="hover:text-[#D4A359]">
                  Commander / Réserver une Table
                </a>
              </li>
              <li>
                <a href="#suivi" className="hover:text-[#D4A359]">
                  Suivi de Commande
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-[#D4A359] hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Portail Équipe (/admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#FDFBF7]/10 pt-6 text-xs text-[#F6EFE6]/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Le Glacier Moderne (LGM) — Douala,
            Cameroun. Tous droits réservés.
          </p>
          <p>Akwa · Bonapriso · Bonamoussadi</p>
        </div>
      </div>
    </footer>
  );
}
