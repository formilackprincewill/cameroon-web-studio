import { Award, PackageCheck, Sprout, Truck } from "lucide-react";

const PILLARS = [
  {
    icon: Sprout,
    title: "Direct Meme & Ndian Sourcing",
    body: "We partner directly with smallholder mills along the Mbonge road, Konye egusi growers, and coastal Ndian smokehouses—cutting out middlemen for fresher stock.",
  },
  {
    icon: PackageCheck,
    title: "Hygienic Sorting & Sealing",
    body: "Crayfish is double-sieved free of sand, palm oil is settled and tamper-sealed, and diaspora travel kits are vacuum-packed to lock in aroma.",
  },
  {
    icon: Truck,
    title: "Accountable Family Delivery",
    body: "Whether stocking a restaurant in Kumba or sending a monthly food box from abroad to parents in Buea or Douala, every delivery is verified and tracked.",
  },
];

export default function SupplyPromise() {
  return (
    <section
      id="promise"
      className="border-b border-[#E5DEC9] bg-[#F1ECE1]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-md">
              <img
                src="/images/pantry.jpg"
                alt="Curated Cameroonian pantry provisions, grains, palm oil, and spices prepared by Kumba Foods & Services Ltd"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-[#1B4332]/90 p-4 text-[#FAF8F3] backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F59E0B]">
                  <Award className="h-4 w-4" />
                  <span>Quality Assurance Standard</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#E6F0EB]">
                  Every bag, jerrycan, and family hamper is weighed and inspected
                  at our Kumba depot before dispatch.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D97706]">
              Why Households &amp; Caterers Trust Us
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-tight text-[#1B4332] sm:text-4xl">
              Honest Measures, Authentic South West Flavors, Zero Compromise.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#44403C]">
              Kumba has long been the agricultural heartbeat of the South West
              Region. Kumba Foods &amp; Services Ltd brings structured quality
              control, transparent XAF pricing, and dependable logistics to
              everyday Cameroonian food supply.
            </p>

            <div className="mt-8 space-y-5">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex gap-4 rounded-2xl border border-[#E5DEC9] bg-[#FAF8F3] p-5 transition-colors hover:border-[#1B4332]/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1B4332] text-[#F59E0B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-lg font-semibold text-[#1C1917]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#44403C]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
