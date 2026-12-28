import {
  Car,
  Coffee,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  Wifi,
  Zap,
} from "lucide-react";

const PILLARS = [
  {
    icon: Zap,
    title: "24/7 Uninterrupted Power",
    description:
      "Dual backup generators and voltage protection ensure your air conditioning, lighting, and devices never miss a beat.",
  },
  {
    icon: ShieldCheck,
    title: "Gated Security & Peace of Mind",
    description:
      "Trained round-the-clock security personnel, controlled compound access, and secure overnight parking for guests and delegations.",
  },
  {
    icon: UtensilsCrossed,
    title: "The Shamrock Restaurant & Bar",
    description:
      "Savor grilled fish, Eru & water fufu, pepper soup, continental breakfasts, and chilled drinks in our calm dining room or via room service.",
  },
  {
    icon: Wifi,
    title: "Reliable Business Wi-Fi",
    description:
      "Stay connected for remote meetings, NGO field reports, and family calls with complimentary Wi-Fi across rooms and common lounges.",
  },
  {
    icon: Coffee,
    title: "Attentive Housekeeping & Laundry",
    description:
      "Crisp pressed linens, spotless tiled bathrooms, and same-day express laundry service tailored for multi-night stays.",
  },
  {
    icon: Car,
    title: "Accessible Central Kumba Location",
    description:
      "Conveniently situated in Kumba, Meme Division with smooth access to commercial centers, administrative offices, and regional routes.",
  },
];

export default function AmenitiesDining() {
  return (
    <section
      id="experience"
      className="border-y border-shamrock/10 bg-ivory-warm/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            The Shamrock Standard
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold tracking-tight text-shamrock sm:text-4xl">
            Thoughtful Amenities for Restful Nights &amp; Productive Days
          </h2>
          <p className="mt-4 text-base text-slate-muted">
            Whether you are visiting Kumba for business, humanitarian work, a
            family celebration, or a quiet weekend escape, every detail is
            prepared for effortless comfort.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-shamrock/10 bg-ivory p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/45 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-shamrock text-gold-light transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-editorial mt-5 text-xl font-semibold text-shamrock">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
