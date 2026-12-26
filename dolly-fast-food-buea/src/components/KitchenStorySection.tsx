import { CheckCircle2, Flame, ShieldCheck, Timer } from "lucide-react";

export function KitchenStorySection() {
  return (
    <section
      id="kitchen"
      className="border-y border-stone-200/80 bg-[#FFF3E2]/70 py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl shadow-stone-900/10">
            <img
              src="/images/kitchen.jpg"
              alt="Inside the Dolly Fast Food open kitchen on Malingo Street, Molyko, Buea"
              className="h-[340px] w-full object-cover sm:h-[420px]"
            />
          </div>
          <div className="absolute -bottom-5 right-4 rounded-2xl bg-[#1C1917] px-5 py-3.5 text-white shadow-xl sm:right-6">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#F59E0B]">
              Fresh Every Hour
            </p>
            <p className="font-display text-lg font-extrabold">
              Zero Re-Fried Oil · 100% Halal Poultry
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C81E1E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C81E1E]">
            <Flame className="h-3.5 w-3.5" />
            The Malingo Street Standard
          </span>

          <h2 className="font-display mt-4 text-3xl font-black tracking-tight text-[#1C1917] sm:text-4xl">
            Hot Off the Grill, Built for Buea&apos;s Pace.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-stone-600">
            Whether you&apos;re stepping out of a lecture at the University of
            Buea, wrapping up a late shift in Silicon Mountain, or grabbing
            dinner with friends along Malingo Street, Dolly Fast Food delivers
            consistent crunch, smoky spice, and generous portions every single
            time.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Flame,
                title: "House-Marinated Daily",
                desc: "Fresh ginger, white pepper, garlic & roasted spice blends prepared every morning.",
              },
              {
                icon: Timer,
                title: "Express Campus Dispatch",
                desc: "Dedicated riders stationed right on Malingo Street for fast UB & Molyko drops.",
              },
              {
                icon: ShieldCheck,
                title: "Spotless Open Kitchen",
                desc: "Food-grade packaging, sealed sauces, and strict hygiene standards you can see.",
              },
              {
                icon: CheckCircle2,
                title: "Pay on Delivery or MoMo",
                desc: "Order online in 30 seconds and pay with MTN MoMo, Orange Money, or Cash.",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-stone-200/80 bg-[#FFFBF5] p-4 shadow-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C81E1E] text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-sm font-bold text-[#1C1917]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">
                    {pillar.desc}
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
