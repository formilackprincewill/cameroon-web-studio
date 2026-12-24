export type BookingKind = "room" | "rooftop";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "checked_in"
  | "completed"
  | "cancelled";

export interface RoomTier {
  id: string;
  name: string;
  tagline: string;
  priceXaf: number;
  otaReferenceXaf: number;
  maxGuests: number;
  sizeSqm: string;
  bedType: string;
  image: string;
  badge?: string;
  amenities: string[];
  description: string;
}

export interface RooftopTier {
  id: string;
  name: string;
  shortName: string;
  priceXaf: number;
  priceLabel: string;
  maxGuests: number;
  partyLabel: string;
  badge?: string;
  description: string;
  inclusions: string[];
}

export const BUSINESS_SLUG = "blue-empire-hotel" as const;

export const HOTEL_INFO = {
  name: "Blue Empire Hotel",
  shortName: "Blue Empire",
  tagline: "Boutique Resort, Swimming Pool, Spa & Rooftop Lounge in Molyko, Buea",
  category: "3-Star Boutique Resort Hotel",
  rating: "4.1",
  roomCount: 40,
  addressLine1: "Behind Molyko Stadium, Central Market Road (Bokova Road Area)",
  addressLine2: "Molyko, Buea, South West Region, Cameroon",
  primaryPhoneDisplay: "+237 6 79 98 51 92",
  primaryPhoneTel: "+237679985192",
  whatsappNumber: "237679985192",
  whatsappBaseUrl: "https://wa.me/237679985192",
  secondaryPhones: [
    { display: "+237 6 80 32 77 91", tel: "+237680327791" },
    { display: "+237 6 80 04 22 18", tel: "+237680042218" },
  ],
  reception: "24-Hour Front Desk",
  checkInTime: "14:00",
  checkOutTime: "12:00",
  rooftopHours: "16:00 – 00:00 Daily",
  poolHours: "07:00 – 21:00 Daily",
  demoPin: "2370",
} as const;

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "classic-empire",
    name: "Classic Empire Room",
    tagline: "Refined comfort for business & leisure travellers",
    priceXaf: 40000,
    otaReferenceXaf: 48000,
    maxGuests: 2,
    sizeSqm: "28 m²",
    bedType: "1 Queen Memory-Foam Bed",
    image: "/images/luxury-suite.jpg",
    amenities: [
      "Memory-foam mattress & down comforter",
      "Smart TV & high-speed Wi-Fi",
      "Climate-controlled AC",
      "Walk-in rainfall shower",
      "Complimentary pool & parking access",
    ],
    description:
      "Quietly appointed with bespoke walnut millwork, plush memory-foam bedding, crisp down comforters, and a refreshing rainfall shower after a day in Buea.",
  },
  {
    id: "deluxe-balcony",
    name: "Deluxe Balcony Room",
    tagline: "Private balcony views & hydromassage rainfall shower",
    priceXaf: 50000,
    otaReferenceXaf: 60000,
    maxGuests: 2,
    sizeSqm: "34 m²",
    bedType: "1 King Memory-Foam Bed",
    image: "/images/balcony-room.jpg",
    badge: "Most Popular",
    amenities: [
      "Private furnished balcony",
      "Hydromassage rainfall shower",
      "King memory-foam bed & down comforter",
      "Smart TV & high-speed Wi-Fi",
      "Direct outdoor pool & lounge access",
    ],
    description:
      "Step onto your private glass-rail balcony for cool Mount Cameroon breezes, then unwind beneath an invigorating hydromassage rainfall shower.",
  },
  {
    id: "executive-pool-suite",
    name: "Executive Pool-View Suite",
    tagline: "Expanded lounge, private balcony & complimentary breakfast",
    priceXaf: 65000,
    otaReferenceXaf: 78000,
    maxGuests: 3,
    sizeSqm: "48 m²",
    bedType: "1 King Bed + Lounge Daybed",
    image: "/images/luxury-suite.jpg",
    badge: "Breakfast Included",
    amenities: [
      "Complimentary daily breakfast",
      "Expanded living & work lounge",
      "Private balcony overlooking pool grounds",
      "Hydromassage bath & rainfall shower",
      "Priority Blue Empire Rooftop seating",
    ],
    description:
      "Designed for executives and extended stays, combining a sunlit lounge, private balcony, spa-inspired hydromassage bath, and morning breakfast.",
  },
  {
    id: "imperial-family-suite",
    name: "Imperial Family Suite",
    tagline: "Our flagship sanctuary with spa & poolside VIP access",
    priceXaf: 85000,
    otaReferenceXaf: 102000,
    maxGuests: 4,
    sizeSqm: "64 m²",
    bedType: "2 Plush Beds + Private Lounge",
    image: "/images/balcony-room.jpg",
    badge: "Flagship Suite",
    amenities: [
      "Spacious suite lounge & private balcony",
      "Spa priority booking & poolside VIP access",
      "Complimentary breakfast for guests",
      "Hydromassage bath & luxury linens",
      "Dedicated WhatsApp concierge service",
    ],
    description:
      "Blue Empire's premier accommodation for families and VIP guests—offering generous living space, private balcony serenity, and priority poolside & spa privileges.",
  },
];

export const ROOFTOP_TIERS: RooftopTier[] = [
  {
    id: "rooftop-sunset-table",
    name: "Rooftop Sunset Table (2–4 Guests)",
    shortName: "Sunset Table",
    priceXaf: 0,
    priceLabel: "0 XAF deposit",
    maxGuests: 4,
    partyLabel: "2–4 Guests",
    badge: "No Deposit",
    description:
      "Elevated twilight seating at Blue Empire Rooftop with panoramic Molyko & Mount Cameroon dusk views. Minimum spend payable at venue.",
    inclusions: [
      "Guaranteed terrace table for 2–4 guests",
      "Zero upfront reservation deposit",
      "Signature cocktails & open-flame grilled specialties",
      "Minimum spend settled directly at venue",
    ],
  },
  {
    id: "rooftop-vip-table",
    name: "Blue Empire Rooftop VIP Table (Up to 8 Guests)",
    shortName: "Rooftop VIP Table",
    priceXaf: 25000,
    priceLabel: "25,000 XAF credit",
    maxGuests: 8,
    partyLabel: "Up to 8 Guests",
    badge: "Best for Groups",
    description:
      "Prime lounge banquette on the Blue Empire Rooftop with dedicated table service. Your 25,000 XAF table credit applies in full toward bottles & grill platters.",
    inclusions: [
      "Dedicated VIP lounge seating for up to 8",
      "25,000 XAF credit applied 100% to your bill",
      "Priority bottle & chef's grill service",
      "Ideal for birthdays, executive mixers & celebrations",
    ],
  },
  {
    id: "poolside-cabana",
    name: "Poolside Cabana & Group Experience (Up to 12 Guests)",
    shortName: "Poolside Cabana",
    priceXaf: 45000,
    priceLabel: "45,000 XAF credit",
    maxGuests: 12,
    partyLabel: "Up to 12 Guests",
    badge: "Private Cabana",
    description:
      "Reserve an illuminated draped cabana beside our outdoor swimming pool for private group evenings, poolside dining, and celebratory gatherings.",
    inclusions: [
      "Private draped poolside cabana for up to 12",
      "45,000 XAF credit applied toward food & drinks",
      "Evening pool ambiance & dedicated host",
      "Optional direct room add-on for late nights",
    ],
  },
];

export const ROOFTOP_TIME_SLOTS = [
  { value: "16:30", label: "16:30 — Afternoon Poolside" },
  { value: "17:30", label: "17:30 — Golden Hour Sunset" },
  { value: "18:30", label: "18:30 — Twilight Cocktails" },
  { value: "19:30", label: "19:30 — Prime Dinner Seating" },
  { value: "20:30", label: "20:30 — Evening Lounge" },
  { value: "21:30", label: "21:30 — Late Night Rooftop" },
] as const;

export const DEMO_TRACKING_CODES = [
  { code: "BEH-2026-401", label: "BEH-2026-401", kindLabel: "Room Stay Demo" },
  { code: "BEH-2026-402", label: "BEH-2026-402", kindLabel: "Rooftop Demo" },
] as const;

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${new Intl.NumberFormat("en-US").format(safe)} XAF`;
}

export function findAuthoritativeSelection(
  kind: BookingKind,
  selectionInput: string
): {
  name: string;
  unitPriceXaf: number;
  maxGuests: number;
} | null {
  const normalized = selectionInput.trim().toLowerCase();
  if (kind === "room") {
    const found = ROOM_TIERS.find(
      (r) =>
        r.name.toLowerCase() === normalized || r.id.toLowerCase() === normalized
    );
    if (!found) return null;
    return {
      name: found.name,
      unitPriceXaf: found.priceXaf,
      maxGuests: found.maxGuests,
    };
  }

  const found = ROOFTOP_TIERS.find(
    (t) =>
      t.name.toLowerCase() === normalized ||
      t.id.toLowerCase() === normalized ||
      t.shortName.toLowerCase() === normalized
  );
  if (!found) return null;
  return {
    name: found.name,
    unitPriceXaf: found.priceXaf,
    maxGuests: found.maxGuests,
  };
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `BEH-2026-${num}`;
}

export function buildWhatsAppBookingUrl(params: {
  bookingCode: string;
  bookingKind: BookingKind;
  guestName: string;
  selectionName: string;
  checkIn: string;
  checkOut?: string | null;
  nights: number;
  preferredTime?: string | null;
  guests: number;
  totalXaf: number;
}): string {
  const lines = [
    `Hello Blue Empire Hotel Reception,`,
    ``,
    `I just submitted a direct ${
      params.bookingKind === "room" ? "Room Stay" : "Rooftop Table"
    } reservation on your website:`,
    `• Booking Code: ${params.bookingCode}`,
    `• Guest Name: ${params.guestName}`,
    `• Selection: ${params.selectionName}`,
    params.bookingKind === "room"
      ? `• Stay Dates: ${params.checkIn} to ${params.checkOut ?? ""} (${params.nights} ${
          params.nights === 1 ? "night" : "nights"
        })`
      : `• Visit Date: ${params.checkIn}${
          params.preferredTime ? ` at ${params.preferredTime}` : ""
        }`,
    `• Guests: ${params.guests}`,
    `• Total: ${
      params.totalXaf === 0
        ? "0 XAF Deposit (Minimum spend at venue)"
        : formatXaf(params.totalXaf)
    }`,
    ``,
    `Please confirm my reservation. Thank you!`,
  ];

  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function getDateOffsetIso(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
