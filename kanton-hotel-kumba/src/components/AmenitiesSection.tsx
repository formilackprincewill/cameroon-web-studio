import {
  Briefcase,
  Car,
  Coffee,
  ShieldCheck,
  Star,
  UtensilsCrossed,
  Wifi,
  Zap,
} from "lucide-react";
import { HOTEL_REVIEWS } from "@/lib/hotel";

const AMENITIES = [
  {
    icon: Zap,
    title: "24/7 Uninterrupted Power",
    description:
      "Commercial-grade standby generation ensures your air-conditioning, lighting, and laptop charging never falter.",
  },
  {
    icon: ShieldCheck,
    title: "Walled & Guarded Security",
    description:
      "Round-the-clock uniformed security personnel, controlled gate entry, and serene nights for solo and family guests.",
  },
  {
    icon: UtensilsCrossed,
    title: "K-Town Restaurant & Lounge Bar",
    description:
      "Savor fresh ndolé, grilled tilapia, pepper soup, continental breakfasts, and chilled drinks in our welcoming dining room.",
  },
  {
    icon: Wifi,
    title: "Business Wi-Fi & Workspaces",
    description:
      "Reliable high-speed connectivity across rooms and common lounges, built for NGO briefings and remote professionals.",
  },
  {
    icon: Briefcase,
    title: "Meetings & Group Hosting",
    description:
      "Flexible conference seating, tea-break catering, and preferred block rates for organizations visiting Meme Division.",
  },
  {
    icon: Car,
    title: "Secure Private Parking",
    description:
      "Spacious on-site compound parking for personal vehicles, 4x4 field convoys, and family travel.",
  },
];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="border-t border-[#14213D]/10 bg-[#F2EFE9]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67E45]">
            The Kanton Standard
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#14213D] sm:text-4xl">
            Dependable Comfort, Every Hour of Your Stay
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A6577] sm:text-base">
            Whether you are in Kumba for a ministerial visit, field mission, or
            family celebration, every essential is quietly taken care of.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-sm border border-[#14213D]/10 bg-white p-6 shadow-xs transition-all hover:border-[#C59B5F]/60 hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#14213D] text-[#C59B5F] transition-transform group-hover:scale-105">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#14213D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A6577]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Guest Impressions / 90+ Google Reviews Highlight */}
        <div className="mt-16 rounded-sm bg-[#14213D] p-8 text-[#F9F7F3] sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B5F]">
                <Coffee className="h-4 w-4" />
                Trusted by 90+ Reviewed Guests
              </div>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                What Guests Say About Kanton Hotel
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-sm border border-[#C59B5F]/40 bg-white/5 px-4 py-2 text-xs font-medium text-[#F9F7F3]">
              <div className="flex items-center text-[#C59B5F]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-[#C59B5F]" />
                ))}
              </div>
              <span>90+ Google Reviews · Central Kumba</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOTEL_REVIEWS.map((review) => (
              <figure
                key={review.author}
                className="flex flex-col justify-between rounded-sm border border-white/10 bg-white/5 p-6"
              >
                <blockquote className="text-sm leading-relaxed text-[#F9F7F3]/90">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-serif text-base font-semibold text-white">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#C59B5F]">{review.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
