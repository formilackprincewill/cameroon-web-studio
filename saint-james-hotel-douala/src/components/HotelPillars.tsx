import { Car, Coffee, Shield, Wifi } from "lucide-react";

const PILLARS = [
  {
    icon: Coffee,
    title: "Lounge Bar & Petit-Déjeuner",
    description:
      "Savourez un café fraîchement moulu, des viennoiseries chaudes dès 6h30 et nos cocktails signatures dans une atmosphère feutrée en fin de journée.",
  },
  {
    icon: Wifi,
    title: "Conçu pour les Affaires",
    description:
      "Connexion fibre optique stable, bureaux ergonomiques en chambre, électricité garantie 24h/24 et espace confidentiel pour vos rendez-vous professionnels.",
  },
  {
    icon: Shield,
    title: "Sérénité sur la Rue de la Joie",
    description:
      "Emplacement résidentiel prisé à Bonamoussadi, parking privé sécurisé et gardiennage permanent pour un séjour en toute tranquillité.",
  },
  {
    icon: Car,
    title: "Navette Aéroport & Conciergerie",
    description:
      "Accueil personnalisé à l'Aéroport International de Douala (20 min), service blanchisserie express et conseils sur mesure à la réception.",
  },
];

export default function HotelPillars() {
  return (
    <section
      id="experience"
      className="border-b border-gold/20 bg-ivory-soft/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-bronze">
            L&apos;Esprit Saint James
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-royal sm:text-5xl">
            Une maison de caractère pensée pour votre rythme
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-royal/75 sm:text-base">
            Que vous soyez en mission à Douala, de retour au pays ou en escapade
            citadine, chaque détail est orchestré avec justesse et bienveillance.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-gold/25 bg-ivory p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg hover:shadow-royal/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal text-gold transition-colors group-hover:bg-bronze group-hover:text-ivory">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-royal">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-royal/75">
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
