import { HeartHandshake, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Hygiène & Stérilisation Hospitalière",
    description:
      "Chaque instrument suit un cycle complet de décontamination et stérilisation par autoclave, avec consommables à usage unique pour votre sécurité absolue.",
  },
  {
    icon: HeartHandshake,
    title: "Approche Douce & Sans Appréhension",
    description:
      "Anesthésie locale maîtrisée, écoute attentive et explications étape par étape pour rassurer aussi bien les enfants que les patients anxieux.",
  },
  {
    icon: Stethoscope,
    title: "Plateau Technique & Soins Complets",
    description:
      "De la prévention familiale au traitement canalaire, en passant par les prothèses fixes et le bilan orthodontique, tous vos soins sont coordonnés sur place.",
  },
  {
    icon: Sparkles,
    title: "Transparence & Accompagnement",
    description:
      "Chaque plan de traitement fait l'objet d'un devis lisible en FCFA et d'un suivi personnalisé avant, pendant et après votre passage au cabinet.",
  },
];

export default function ClinicalStandards() {
  return (
    <section
      id="engagements"
      className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0D9488]">
            Nos engagements cliniques
          </p>
          <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#0F2D4A] sm:text-4xl">
            Une pratique dentaire fondée sur la rigueur, l&apos;écoute et le
            confort.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Installé face au Supermarché Mahima à Etoa-Meki, notre cabinet
            accueille les familles, professionnels et urgences de Yaoundé dans
            un environnement calme et aseptisé.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:border-teal-200 hover:bg-white hover:shadow-md hover:shadow-slate-200/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-[#0D9488]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-4 text-lg font-semibold text-[#0F2D4A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
