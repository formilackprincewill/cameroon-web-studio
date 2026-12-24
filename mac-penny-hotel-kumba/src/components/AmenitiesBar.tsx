import {
  Clock,
  MapPin,
  Snowflake,
  Tv,
  Wifi,
  Zap,
} from "lucide-react";

const AMENITIES = [
  {
    icon: Zap,
    title: "24/7 Backup Generator",
    subtitle: "Continuous Electricity",
    description:
      "Automatic standby power guarantees uninterrupted lighting, cool AC, and device charging day and night.",
    highlight: true,
  },
  {
    icon: Snowflake,
    title: "Air-Conditioned Rooms",
    subtitle: "Crisp Climate Control",
    description:
      "Every single room tier from Normal Room to Executive Suite is cooled with quiet, well-maintained AC units.",
  },
  {
    icon: Wifi,
    title: "High-Speed Wi-Fi",
    subtitle: "Work & Stream Smoothly",
    description:
      "Stay connected with family abroad or wrap up business reports with reliable hotel-wide wireless internet.",
  },
  {
    icon: Tv,
    title: "Cable & Satellite TV",
    subtitle: "News, Sports & Cinema",
    description:
      "Relax after a long journey with flat-screen televisions stocked with local and international channels.",
  },
  {
    icon: MapPin,
    title: "Buea Road Transit Hub",
    subtitle: "Opposite Buea Road Park",
    description:
      "Effortless arrivals and departures directly opposite Kumba's premier travel park (Plus Code JF52+5M).",
  },
  {
    icon: Clock,
    title: "24-Hour Front Desk",
    subtitle: "Always Welcoming",
    description:
      "Late evening arrival from Buea or Douala? Our attentive reception team is on duty around the clock.",
  },
];

export function AmenitiesBar() {
  return (
    <section
      id="amenities"
      className="border-b border-obsidian/10 bg-parchment/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
              Guaranteed Comfort Standard
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
              Every Essential, Delivered Without Compromise
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-obsidian/70">
            Designed around what matters most to guests in Kumba—cool rooms,
            spotless linen, reliable power, and a landmark address you can find
            instantly.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group rounded-sm border p-6 transition-all ${
                  item.highlight
                    ? "border-gold/50 bg-forest text-alabaster shadow-md"
                    : "border-obsidian/10 bg-alabaster text-obsidian hover:border-gold/50 hover:shadow-sm"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-sm ${
                      item.highlight
                        ? "bg-gold/20 text-gold-light"
                        : "bg-parchment text-forest group-hover:bg-forest group-hover:text-gold-light"
                    } transition-colors`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                      item.highlight ? "text-gold-light" : "text-gold-dark"
                    }`}
                  >
                    {item.subtitle}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    item.highlight ? "text-alabaster/80" : "text-obsidian/70"
                  }`}
                >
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
