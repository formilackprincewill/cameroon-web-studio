import { Award, Flame, Leaf, ShieldCheck } from "lucide-react";

const HERITAGE_CARDS = [
  {
    eyebrow: "Ejagham Tradition",
    title: "Hand-Prepared Tanchot Leaves",
    body: "Sourced directly from Manyu and South West local growers, our Tanchot soup preserves the deep herbal aroma and slow-cooked tenderness treasured across generations.",
    objectPos: "object-[34%_36%]",
  },
  {
    eyebrow: "Bayangi Heritage",
    title: "Rich Slow-Simmered Eru & Kanda",
    body: "Finely shredded wild eru and fresh waterleaf folded gently with unrefined red palm oil, tender cow skin, beef, and smoked country fish — paired with silky water fufu.",
    objectPos: "object-[60%_46%]",
  },
  {
    eyebrow: "Celebration Craft",
    title: "Born House Plantains & Royal Stews",
    body: "Honoring the beloved Manyu welcome feast for new life and joyful gatherings — ripe & unripe plantains simmered in sweet palm oil with bitterleaf and dried meat.",
    objectPos: "object-[78%_54%]",
  },
];

export function HeritageStorySection() {
  return (
    <section
      id="story"
      className="border-b border-ivory-border bg-parchment-grain py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-terracotta">
              <Leaf className="h-3.5 w-3.5" />
              Our Culinary Story · Since 2019
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-bold tracking-tight text-cocoa sm:text-4xl">
              From Manyu Village Hearths to{" "}
              <span className="text-emerald-manyu">Bisec Junction, Kumba.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-cocoa-muted sm:text-base">
              Founded in 2019, Arahmeals Restaurant was born to give Kumba
              families, students, offices, and travelers honest, hygienic,
              home-style Manyu cooking without compromise — earning a{" "}
              <strong className="font-semibold text-cocoa">
                4.8★ reputation
              </strong>{" "}
              for generous portions and warm South West hospitality.
            </p>
          </div>
        </div>

        {/* 3 Art-Directed Culinary Visual Frames (using real local photography with tailored focal crops) */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HERITAGE_CARDS.map((card) => (
            <article
              key={card.title}
              className="group overflow-hidden rounded-2xl border border-ivory-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-52 overflow-hidden bg-cocoa">
                <img
                  src="/images/hero-feast.jpg"
                  alt={card.title}
                  className={`h-full w-full scale-125 object-cover transition-transform duration-700 group-hover:scale-135 ${card.objectPos}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/75 via-cocoa/15 to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-manyu shadow-sm">
                  {card.eyebrow}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-editorial text-xl font-bold text-cocoa">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cocoa-muted">
                  {card.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Pillars Strip */}
        <div className="mt-10 grid gap-4 rounded-2xl border border-ivory-border bg-emerald-manyu p-6 text-ivory sm:grid-cols-3 sm:p-8">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-plantain/20 text-amber-plantain">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-ivory">Cooked Fresh Daily</h4>
              <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                Every pot of Tanchot, Eru, and Ndolé is prepared fresh each
                morning with Kumba market produce.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-plantain/20 text-amber-plantain">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-ivory">
                Sealed Hygienic Packaging
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                Spill-proof thermal containers ensure your soup and wraps arrive
                piping hot across Kumba.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-plantain/20 text-amber-plantain">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-ivory">
                Honest 2,000 FCFA Signatures
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-ivory/75">
                Transparent Kumba pricing with zero hidden charges and instant
                WhatsApp order confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
