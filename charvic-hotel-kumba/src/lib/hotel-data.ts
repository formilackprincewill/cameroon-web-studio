export interface RoomTier {
  id: string;
  title: string;
  shortTitle: string;
  rateXaf: number;
  maxGuests: number;
  sizeSqm: string;
  bedType: string;
  badge: string;
  summary: string;
  perks: string[];
  image: string;
}

export interface EventPackage {
  id: string;
  title: string;
  shortTitle: string;
  rateXaf: number;
  capacity: string;
  duration: string;
  badge: string;
  summary: string;
  includes: string[];
}

export const HOTEL_PROFILE = {
  name: "Charvic Luxury Hotel",
  tagline: "Kumba's Premier Sanctuary of Modern Luxury, Poolside Leisure & Executive Hospitality",
  rating: "4.0",
  reviewCount: "40+",
  address: "Buea Road (Opposite Mokube Street), Kumba, South West Region, Cameroon",
  shortAddress: "Opposite Mokube Street, Buea Road, Kumba",
  email: "charvicluxuryhotel@gmail.com",
  conciergeHours: "24-Hour Front Desk & Concierge",
  checkInTime: "14:00",
  checkOutTime: "12:00",
  demoCode: "CVH-2026-2001",
  demoPin: "2370",
} as const;

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-queen",
    title: "Standard / Queen Studio",
    shortTitle: "Standard / Queen Studio",
    rateXaf: 35000,
    maxGuests: 2,
    sizeSqm: "28 m²",
    bedType: "1 Queen Bed",
    badge: "Essential Comfort",
    summary:
      "Refined contemporary studio designed for business travelers and serene solo or couple stays on Buea Road.",
    perks: [
      "Smart TV & High-Speed Free Wi-Fi",
      "Climate-Controlled AC & Hot Water",
      "Complimentary Adult & Kids Pool Access",
      "24h Security & Spacious On-Site Parking",
    ],
    image: "/images/vip-suite.jpg",
  },
  {
    id: "deluxe-king",
    title: "Deluxe King Studio (Pool & Spa Access)",
    shortTitle: "Deluxe King Studio",
    rateXaf: 45000,
    maxGuests: 2,
    sizeSqm: "36 m²",
    bedType: "1 King Bed",
    badge: "Most Popular",
    summary:
      "Expansive king studio with tranquil lighting, plush linens, and full complimentary access to our fitness center, spa lounge, and outdoor pools.",
    perks: [
      "Full Pool, Fitness Center & Spa Access",
      "Executive Work Desk & Smart TV",
      "Rainfall Hot Shower & Luxury Toiletries",
      "Priority Restaurant & Bar Room Service",
    ],
    image: "/images/hero-charvic.jpg",
  },
  {
    id: "executive-vip",
    title: "Charvic Executive VIP Suite",
    shortTitle: "Executive VIP Suite",
    rateXaf: 65000,
    maxGuests: 3,
    sizeSqm: "52 m²",
    bedType: "1 King Bed + Lounge",
    badge: "Signature VIP",
    summary:
      "Elevated suite featuring a separate obsidian-and-champagne sitting lounge, curated minibar setup, and dedicated concierge attention.",
    perks: [
      "Dedicated Living Lounge & Smart TVs",
      "Complimentary Pool, Gym & Spa Entry",
      "Express Front Desk & Airport Shuttle Option",
      "Private Dining & Late Check-Out Priority",
    ],
    image: "/images/vip-suite.jpg",
  },
  {
    id: "presidential-luxury",
    title: "Presidential Luxury Suite",
    shortTitle: "Presidential Luxury Suite",
    rateXaf: 95000,
    maxGuests: 4,
    sizeSqm: "84 m²",
    bedType: "Master King + Grand Salon",
    badge: "Flagship Residence",
    summary:
      "Our pinnacle residence in Kumba for dignitaries, honeymooners, and executive entourages seeking unmatched privacy and prestige.",
    perks: [
      "Grand Reception Salon & Dining Area",
      "VIP Poolside Cabana & Full Spa Access",
      "24h Dedicated Concierge & Chauffeur Coordination",
      "Complimentary Welcome Refreshments & Press",
    ],
    image: "/images/vip-suite.jpg",
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: "corporate-conference",
    title: "Corporate Conference & Boardroom Package",
    shortTitle: "Corporate Conference",
    rateXaf: 180000,
    capacity: "Up to 80 Delegates",
    duration: "Full Day (08:00 – 18:00)",
    badge: "Executive Venues",
    summary:
      "Air-conditioned executive conference suite on Buea Road with high-speed Wi-Fi, AV readiness, and seamless hospitality service.",
    includes: [
      "Boardroom or Theater Seating Configuration",
      "High-Speed Wi-Fi, PA System & Smart Displays",
      "Dedicated Event Coordinator & 24h Security",
      "Spacious Secured Parking for Delegates",
    ],
  },
  {
    id: "poolside-wedding",
    title: "Luxury Poolside Wedding & Reception Package",
    shortTitle: "Poolside Wedding",
    rateXaf: 400000,
    capacity: "Up to 250 Guests",
    duration: "Full Celebration Event",
    badge: "Signature Celebrations",
    summary:
      "An unforgettable open-air poolside celebration framed by warm architectural lighting, curated dining, and VIP bridal preparation access.",
    includes: [
      "Exclusive Poolside Terrace & Reception Venue",
      "Restaurant & Bar Catering Coordination",
      "Bridal Preparation Access & VIP Security",
      "Ample Guest Parking & Sound-Ready Staging",
    ],
  },
];

export const LUXURY_PILLARS = [
  {
    id: "pools",
    title: "Adult & Kids Outdoor Pools",
    detail: "Sunlit turquoise leisure deck with dedicated adult lap and family-safe kids swimming pools.",
  },
  {
    id: "spa",
    title: "Fitness Center & Spa",
    detail: "Modern cardio & strength equipment paired with restorative spa treatments for complete renewal.",
  },
  {
    id: "dining",
    title: "Restaurant & Champagne Bar",
    detail: "Fine Cameroonian & international cuisine served beside an inviting evening cocktail lounge.",
  },
  {
    id: "events",
    title: "Weddings & Conferences",
    detail: "Versatile boardrooms and glamorous poolside spaces tailored for corporate summits and galas.",
  },
  {
    id: "rooms",
    title: "Smart Rooms & Hot Water",
    detail: "Every suite features crisp AC, Smart TVs, reliable hot water, and complimentary high-speed Wi-Fi.",
  },
  {
    id: "security",
    title: "24h Security & Shuttle",
    detail: "Round-the-clock guarded compound, spacious guest parking, and arranged airport shuttle transfers.",
  },
] as const;

export const SERVER_ROOM_PRICES: Record<string, number> = Object.fromEntries(
  ROOM_TIERS.map((r) => [r.title, r.rateXaf])
);

export const SERVER_EVENT_PRICES: Record<string, number> = Object.fromEntries(
  EVENT_PACKAGES.map((e) => [e.title, e.rateXaf])
);

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-CM").format(Math.round(amount))} XAF`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

export function generateBookingCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CVH-2026-${randomDigits}`;
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}
