import { Award, Coffee, IceCream, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: IceCream,
    title: "Turbinage Artisanal Quotidien",
    text: "Crèmes glacées au lait frais et sorbets plein fruit préparés sans arômes artificiels.",
  },
  {
    icon: Award,
    title: "Pâtisserie & Gâteaux Glacés",
    text: "Vacherins, omelettes norvégiennes et entremets personnalisés pour vos grands moments.",
  },
  {
    icon: Coffee,
    title: "Crêperie & Salon de Café",
    text: "Crêpes fines, gaufres de Bruxelles dorées minute et espressos d'arabica camerounais.",
  },
];

export function AtelierStory() {
  return (
    <section className="border-b border-[#2C1A12]/10 bg-[#FDFBF7] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Editorial Image */}
        <div className="relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-[#D4A359]/30 bg-[#F6EFE6] shadow-xl shadow-[#2C1A12]/10">
            <img
              src="/images/atelier.jpg"
              alt="Atelier de pâtisserie glacée et préparation artisanale Le Glacier Moderne"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-[#FDFBF7]/25 bg-[#2C1A12]/85 p-4 text-[#FDFBF7] backdrop-blur-md">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4A359] uppercase">
                Savoir-Faire Maison
              </p>
              <p className="font-editorial mt-1 text-lg italic leading-snug">
                « Cacao du Cameroun, mangues mûres de Penja et technique pâtissière française. »
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#B83B5E] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Une Institution Gourmande à Douala
          </div>
          <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#2C1A12] sm:text-5xl">
            Entre élégance parisienne et générosité camerounaise.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#4E3428]">
            Depuis nos débuts à Akwa jusqu&apos;à nos salons de Bonapriso et
            Bonamoussadi, <strong>Le Glacier Moderne (LGM)</strong> cultive une
            promesse simple : offrir à Douala des glaces d&apos;une finesse
            incomparable, des pâtisseries fraîches et un lieu chaleureux où se
            retrouver en famille, entre amis ou pour un rendez-vous d&apos;affaires.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#2C1A12]/10 bg-[#F6EFE6]/70 p-5 transition-colors hover:border-[#D4A359]/60"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2C1A12] text-[#D4A359]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-editorial mt-4 text-xl font-semibold text-[#2C1A12]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4E3428]">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
