export type RecordKind = "room" | "wedding";

export interface OfferingItem {
  id: string;
  recordKind: RecordKind;
  title: string;
  shortTitle: string;
  priceXaf: number;
  unitLabel: string;
  pricingMode: "per_night" | "flat_package";
  maxGuests: number;
  defaultGuests: number;
  badge: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image?: string;
}

export const BUSINESS_PROFILE = {
  slug: "elongo-gardens" as const,
  name: "Elongo Gardens Hotel & Resort",
  shortName: "Elongo Gardens",
  tagline: "The People's Social Haven",
  rating: "4.1",
  reviewsLabel: "100+ Google Maps Reviews",
  address: "Alaska Street, P.O. Box 585, Kumba, South West Region, Cameroon",
  streetShort: "Alaska Street, Kumba",
  poBox: "P.O. Box 585, Kumba",
  region: "South West Region, Cameroon",
  phoneDisplay: "+237 6 78 78 59 69",
  phoneHref: "tel:+237678785969",
  whatsappNumber: "237678785969",
  whatsappBaseUrl: "https://wa.me/237678785969",
  sampleTrackingCodes: ["ELG-2026-1401", "ELG-2026-1402"] as const,
  hours: {
    frontDesk: "24/7 Front Desk & Gated Security",
    poolAndTennis: "Daily · 07:00 – 20:00",
    restaurant: "Daily · 06:30 – 22:30",
    eventsDesk: "Mon – Sun · 08:00 – 19:00",
  },
} as const;

export const RESORT_PILLARS = [
  {
    id: "pool",
    title: "Outdoor Swimming Pool",
    eyebrow: "Year-Round Lagoon",
    description:
      "Sunlit turquoise resort pool framed by shaded cabanas, loungers, and poolside refreshment service.",
  },
  {
    id: "tennis",
    title: "Outdoor Tennis Courts",
    eyebrow: "Active Recreation",
    description:
      "Well-kept open-air courts surrounded by palms for morning rallies, club matches, and weekend retreats.",
  },
  {
    id: "gardens",
    title: "Manicured Gardens",
    eyebrow: "Quiet Oasis",
    description:
      "Lush landscaped grounds tucked away from Kumba town noise—designed for unhurried strolls and portraits.",
  },
  {
    id: "weddings",
    title: "Grand Wedding Hall",
    eyebrow: "250+ Guest Capacity",
    description:
      "Kumba's celebrated venue for grand weddings, gala banquets, traditional receptions, and executive seminars.",
  },
  {
    id: "suites",
    title: "King Rooms & Suites",
    eyebrow: "Restful Comfort",
    description:
      "Spacious air-conditioned king-sized rooms and garden suites crafted for serene overnight stays.",
  },
  {
    id: "dining",
    title: "Restaurant & Catering",
    eyebrow: "Hospitality & Flavors",
    description:
      "On-site dining room, cocktail lounge, and full-service banquet catering tailored for intimate or grand crowds.",
  },
] as const;

export const ROOM_OFFERINGS: OfferingItem[] = [
  {
    id: "standard-garden-room",
    recordKind: "room",
    title: "Standard Garden Room",
    shortTitle: "Standard Garden",
    priceXaf: 25000,
    unitLabel: "per night",
    pricingMode: "per_night",
    maxGuests: 2,
    defaultGuests: 2,
    badge: "Garden Courtyard",
    subtitle: "Serene ground-level sanctuary facing manicured tropical flora",
    description:
      "A peaceful retreat away from town noise featuring crisp linens, quiet air conditioning, en-suite bath, and direct access to our sunlit garden paths and pool terrace.",
    highlights: [
      "Queen / King comfort bedding",
      "Garden terrace outlook",
      "Poolside & Wi-Fi access",
      "Quiet AC & work desk",
    ],
    image: "/images/garden-suite.jpg",
  },
  {
    id: "deluxe-pool-view-room",
    recordKind: "room",
    title: "Deluxe Pool-View Room",
    shortTitle: "Deluxe Pool-View",
    priceXaf: 35000,
    unitLabel: "per night",
    pricingMode: "per_night",
    maxGuests: 2,
    defaultGuests: 2,
    badge: "Most Requested",
    subtitle: "Elevated balcony views over the glowing resort pool & palms",
    description:
      "Wake to warm golden light over Elongo Gardens' year-round swimming pool. Ideal for couples and executive travelers seeking effortless resort relaxation.",
    highlights: [
      "Private pool-facing balcony",
      "King-sized luxury mattress",
      "Complimentary pool & tennis",
      "In-room dining service",
    ],
    image: "/images/hero-resort.jpg",
  },
  {
    id: "king-garden-resort-suite",
    recordKind: "room",
    title: "King Garden Resort Suite",
    shortTitle: "King Garden Suite",
    priceXaf: 45000,
    unitLabel: "per night",
    pricingMode: "per_night",
    maxGuests: 3,
    defaultGuests: 2,
    badge: "Signature Suite",
    subtitle: "Warm walnut craftsmanship, lounge alcove, and lush canopy calm",
    description:
      "Generously proportioned king suite finished in natural wood and sunlit travertine, with a refined sitting nook, wide balcony doors, and unhurried resort tranquility.",
    highlights: [
      "Signature walnut king suite",
      "Lounge seating & smart TV",
      "Pool & tennis courts access",
      "Priority restaurant seating",
    ],
    image: "/images/king-suite.jpg",
  },
  {
    id: "presidential-villa-suite",
    recordKind: "room",
    title: "Elongo Presidential Villa Suite",
    shortTitle: "Presidential Villa",
    priceXaf: 70000,
    unitLabel: "per night",
    pricingMode: "per_night",
    maxGuests: 4,
    defaultGuests: 2,
    badge: "Flagship Residence",
    subtitle: "Private living pavilion for VIPs, honeymooners & bridal parties",
    description:
      "Our grandest residence at Elongo Gardens—offering a private reception lounge, panoramic garden balcony, bespoke welcome hospitality, and VIP concierge care.",
    highlights: [
      "Separate living & dining salon",
      "Ideal bridal & VIP sanctuary",
      "VIP concierge & room service",
      "Full resort & courts access",
    ],
    image: "/images/garden-suite.jpg",
  },
];

export const WEDDING_OFFERINGS: OfferingItem[] = [
  {
    id: "grand-gardens-wedding",
    recordKind: "wedding",
    title: "Grand Gardens Wedding & Banquet Package (250+ Guests)",
    shortTitle: "Grand Wedding (250+)",
    priceXaf: 450000,
    unitLabel: "full package",
    pricingMode: "flat_package",
    maxGuests: 600,
    defaultGuests: 250,
    badge: "Signature Celebration",
    subtitle: "Kumba's grandest wedding hall & manicured garden photo sanctuary",
    description:
      "Host an unforgettable celebration for 250+ guests with exclusive hall and manicured garden access, banquet layout coordination, bridal preparation support, and optional on-site catering.",
    highlights: [
      "Grand Wedding & Banquet Hall (250+)",
      "Manicured garden ceremony & photo lawns",
      "Banquet seating & stage layout",
      "Dedicated on-site catering & bar team",
    ],
  },
  {
    id: "corporate-seminar-gardens",
    recordKind: "wedding",
    title: "Corporate Seminar & Gardens Package (100 Guests)",
    shortTitle: "Corporate Seminar (100)",
    priceXaf: 200000,
    unitLabel: "full package",
    pricingMode: "flat_package",
    maxGuests: 150,
    defaultGuests: 100,
    badge: "Executive & NGOs",
    subtitle: "Focused conference hall framed by tranquil tropical greenery",
    description:
      "Away from city distractions on Alaska Street—equipped for NGO workshops, regional summits, and leadership retreats with garden refreshment breaks and catering coordination.",
    highlights: [
      "Seminar hall configured for 100 guests",
      "Quiet, distraction-free resort setting",
      "Garden tea-break & lunch coordination",
      "Ample gated guest parking",
    ],
  },
  {
    id: "poolside-tennis-retreat",
    recordKind: "wedding",
    title: "Poolside & Tennis Day Pass / Group Retreat",
    shortTitle: "Pool & Tennis Retreat",
    priceXaf: 25000,
    unitLabel: "day pass / retreat",
    pricingMode: "flat_package",
    maxGuests: 30,
    defaultGuests: 4,
    badge: "Social Haven",
    subtitle: "Year-round swimming pool, outdoor tennis courts & poolside bar",
    description:
      "Unwind for the day with full access to our sparkling outdoor swimming pool, tennis courts, manicured lawns, and poolside restaurant and bar service.",
    highlights: [
      "Year-round outdoor swimming pool",
      "Outdoor tennis courts session",
      "Shaded poolside loungers & bar",
      "Perfect for families & weekend groups",
    ],
  },
];

export const ALL_OFFERINGS: OfferingItem[] = [
  ...ROOM_OFFERINGS,
  ...WEDDING_OFFERINGS,
];

export function findOffering(
  identifier: string,
  recordKind?: RecordKind
): OfferingItem | undefined {
  const normalized = identifier.trim().toLowerCase();
  return ALL_OFFERINGS.find((item) => {
    const matchesKind = recordKind ? item.recordKind === recordKind : true;
    return (
      matchesKind &&
      (item.id.toLowerCase() === normalized ||
        item.title.toLowerCase() === normalized)
    );
  });
}

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${new Intl.NumberFormat("en-CM", {
    maximumFractionDigits: 0,
  }).format(safe)} XAF`;
}

export function calculateNights(checkIn: string, checkOut?: string): number {
  if (!checkOut) return 1;
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end)) return 1;
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diffDays;
}

export interface AuthoritativePricingResult {
  offering: OfferingItem;
  nights: number;
  roomsCount: number;
  totalXaf: number;
  effectiveEndDate: string | null;
}

export function calculateAuthoritativePricing(params: {
  offeringIdentifier: string;
  recordKind: RecordKind;
  scheduledDate: string;
  endDate?: string;
  roomsCount?: number;
}): { ok: true; data: AuthoritativePricingResult } | { ok: false; error: string } {
  const offering = findOffering(params.offeringIdentifier, params.recordKind);
  if (!offering) {
    return {
      ok: false,
      error: "Selected room or event package is not recognized in our catalog.",
    };
  }

  if (offering.pricingMode === "per_night") {
    const roomsCount = Math.max(1, Math.min(20, params.roomsCount ?? 1));
    let effectiveEndDate = params.endDate?.trim() || "";
    let nights = 1;

    if (effectiveEndDate) {
      nights = calculateNights(params.scheduledDate, effectiveEndDate);
      if (nights < 1) {
        return {
          ok: false,
          error: "Check-out date must be at least 1 night after check-in date.",
        };
      }
      if (nights > 60) {
        return {
          ok: false,
          error:
            "For extended stays over 60 nights, please request a tailored quote via our inquiries form.",
        };
      }
    } else {
      const startDate = new Date(`${params.scheduledDate}T00:00:00Z`);
      if (!Number.isNaN(startDate.getTime())) {
        startDate.setUTCDate(startDate.getUTCDate() + 1);
        effectiveEndDate = startDate.toISOString().slice(0, 10);
      }
    }

    return {
      ok: true,
      data: {
        offering,
        nights,
        roomsCount,
        totalXaf: offering.priceXaf * nights * roomsCount,
        effectiveEndDate: effectiveEndDate || null,
      },
    };
  }

  return {
    ok: true,
    data: {
      offering,
      nights: 1,
      roomsCount: 1,
      totalXaf: offering.priceXaf,
      effectiveEndDate: params.endDate?.trim() || null,
    },
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_PROFILE.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function getDefaultDates(): { today: string; tomorrow: string; nextWeek: string } {
  const now = new Date();
  const format = (d: Date) => d.toISOString().slice(0, 10);
  const today = format(now);

  const tom = new Date(now);
  tom.setDate(tom.getDate() + 1);

  const week = new Date(now);
  week.setDate(week.getDate() + 7);

  return {
    today,
    tomorrow: format(tom),
    nextWeek: format(week),
  };
}
