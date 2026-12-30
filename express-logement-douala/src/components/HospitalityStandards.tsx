import {
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  Plane,
  ShieldCheck,
  Sparkles,
  Wifi,
  Zap,
} from "lucide-react";
import { DISTRICTS } from "@/lib/catalog";

const STANDARDS = [
  {
    icon: Zap,
    title: "Énergie & Eau 24h/24",
    description:
      "Groupe électrogène automatique silencieux et réserve d'eau avec suppresseur pour zéro interruption pendant vos visioconférences.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité Résidentielle",
    description:
      "Gardiennage professionnel 24/7, accès contrôlé, vidéosurveillance des parties communes et parking privé sécurisé.",
  },
  {
    icon: Wifi,
    title: "Fibre Optique & Télétravail",
    description:
      "Connexion Wi-Fi haut débit dédiée, espace bureau lumineux et Smart TV connectée avec bouquet Canal+.",
  },
  {
    icon: ChefHat,
    title: "Cuisines Tout Équipées",
    description:
      "Réfrigérateur, plaques de cuisson, micro-ondes, machine à café et vaisselle complète pour vivre à votre rythme.",
  },
  {
    icon: Plane,
    title: "Accueil Aéroport Douala",
    description:
      "Transfert privé depuis l'Aéroport International de Douala (8 à 15 min) et remise des clés flexible même sur vols de nuit.",
  },
  {
    icon: Sparkles,
    title: "Ménage & Linge Hôtelier",
    description:
      "Entretien régulier, draps en coton percale, serviettes fraîches et assistance conciergerie réactive sur WhatsApp.",
  },
];

export function HospitalityStandards() {
  return (
    <section id="quartiers" className="border-b border-[#0F172A]/10 bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Standards Header */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F6E56]">
              Standards Express Logement
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Le confort d&apos;un hôtel 4 étoiles, la liberté d&apos;un vrai chez-vous.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#0F172A]/70 sm:text-base lg:col-span-5">
            Chaque studio et appartement est inspecté avant votre arrivée :
            climatisation, pression d&apos;eau chaude, débit fibre et propreté
            irréprochable.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#0F172A]/10 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#C59B5F]/60 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2EFE9] text-[#0F6E56]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/70">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3 Prime Douala Districts */}
        <div className="mt-20 rounded-3xl border border-[#0F172A]/10 bg-[#F2EFE9] p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F6E56]">
                3 Quartiers Stratégiques à Douala
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#0F172A] sm:text-3xl">
                Bali, Bonapriso & Akwa : choisissez votre ancrage idéal.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/75">
                Que vous veniez pour un conseil d&apos;administration à Akwa, un
                séjour familial à Bonapriso ou une mission longue sur Rue Prince
                Bell à Bali, nos résidences vous placent au cœur de Douala.
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#0F172A]/10 bg-white lg:col-span-5">
              <img
                src="/images/kitchen.jpg"
                alt="Cuisine équipée moderne Express Logement Cameroun Douala"
                className="h-48 w-full object-cover sm:h-52"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {DISTRICTS.map((district) => (
              <div
                key={district.id}
                className="flex flex-col justify-between rounded-2xl border border-[#0F172A]/10 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial text-xl font-semibold text-[#0F172A]">
                      {district.name}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0F6E56]/10 px-2.5 py-1 text-[11px] font-semibold text-[#0F6E56]">
                      <Clock className="h-3 w-3" />
                      {district.airportDrive}
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#A67E43]">
                    <MapPin className="h-3.5 w-3.5" />
                    {district.landmark}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/70">
                    {district.vibe}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[#0F172A]/10 pt-4">
                  {district.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2 text-xs font-medium text-[#0F172A]/85"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F6E56]" />
                      {hl}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
