export const BUSINESS_SLUG = "kanton-hotel";
export const BUSINESS_NAME = "Kanton Hotel (K-Town Hotel)";
export const BUSINESS_SHORT_NAME = "Kanton Hotel";
export const BUSINESS_LOCATION =
  "Central Kumba Town, Meme Division, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 77 68 30 78";
export const BUSINESS_PHONE_RAW = "237677683078";
export const SAMPLE_BOOKING_CODE = "KTN-2026-3501";

export type RoomCategory = "all" | "rooms" | "suites";

export interface RoomTier {
  id: string;
  name: string;
  category: Exclude<RoomCategory, "all">;
  tagline: string;
  description: string;
  rateXaf: number;
  maxGuests: number;
  sizeSqm: number;
  bedConfig: string;
  image: string;
  badge?: string;
  amenities: string[];
}

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-cozy",
    name: "Standard Cozy Room",
    category: "rooms",
    tagline: "Crisp comfort for solo & corporate travelers",
    description:
      "Thoughtfully appointed with cool air-conditioning, plush cotton linens, a dedicated work desk, and quiet interior views right in Central Kumba.",
    rateXaf: 25000,
    maxGuests: 2,
    sizeSqm: 24,
    bedConfig: "1 Queen Bed",
    image: "/images/room.jpg",
    amenities: [
      "Split A/C & 24/7 Power",
      "High-Speed Wi-Fi",
      "Work Desk & Reading Lamp",
      "Hot & Cold En-Suite Shower",
      "Flat-Screen Satellite TV",
    ],
  },
  {
    id: "classic-balcony",
    name: "Classic Balcony Room",
    category: "rooms",
    tagline: "Private breeze terrace overlooking Kumba",
    description:
      "Elevated floor accommodation featuring a furnished private balcony, mini-fridge, sitting corner, and generous natural light throughout the day.",
    rateXaf: 35000,
    maxGuests: 2,
    sizeSqm: 32,
    bedConfig: "1 King Bed",
    image: "/images/room.jpg",
    badge: "Most Popular",
    amenities: [
      "Private Furnished Balcony",
      "Split A/C & 24/7 Power",
      "Mini-Fridge & Tea Kettle",
      "High-Speed Wi-Fi",
      "Complimentary Morning Coffee",
    ],
  },
  {
    id: "executive-deluxe",
    name: "Executive Deluxe Suite",
    category: "suites",
    tagline: "Spacious lounge living for senior executives",
    description:
      "Separate reception lounge and master bedroom styled with warm wood accents, executive workspace, soaking bath, and priority room service.",
    rateXaf: 55000,
    maxGuests: 3,
    sizeSqm: 48,
    bedConfig: "1 King Bed + Lounge Sofa",
    image: "/images/suite.jpg",
    badge: "Executive Choice",
    amenities: [
      "Separate Living Lounge",
      "Complimentary Breakfast for 2",
      "Executive Workspace & Wi-Fi",
      "Rainfall Shower & Robes",
      "24/7 Room Service",
    ],
  },
  {
    id: "family-residence",
    name: "Family Residence Suite",
    category: "suites",
    tagline: "Generous multi-guest sanctuary for families & delegations",
    description:
      "Our largest residence in K-Town, combining two sleeping zones, a dining and lounge nook, dual climate control, and effortless access to the restaurant.",
    rateXaf: 75000,
    maxGuests: 5,
    sizeSqm: 68,
    bedConfig: "1 King Bed + 2 Twin Beds",
    image: "/images/suite.jpg",
    badge: "Best for Families",
    amenities: [
      "Two Sleeping Zones",
      "Complimentary Breakfast for 4",
      "Dining & Lounge Seating",
      "Dual Split A/C & 24/7 Power",
      "Reserved Gated Parking",
    ],
  },
];

export const HOTEL_REVIEWS = [
  {
    author: "Dr. Emmanuel N.",
    role: "NGO Program Lead, Buea",
    quote:
      "Consistently the most dependable stay in Central Kumba. Power never blinked once during our 4-day workshop, and the restaurant pepper soup is outstanding.",
    rating: 5,
  },
  {
    author: "Clarisse M.",
    role: "Diaspora Family Visit",
    quote:
      "Spotless rooms, warm front-desk staff, and gated security that gave our whole family complete peace of mind. Easily our home whenever we are in K-Town.",
    rating: 5,
  },
  {
    author: "Jean-Paul T.",
    role: "Regional Sales Director, Douala",
    quote:
      "Walking distance to banks and central offices in Kumba, quiet at night, fast check-in, and honest rates. Kanton Hotel sets the bar in Meme Division.",
    rating: 5,
  },
];

export function getRoomById(id: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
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
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `KTN-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const checkOutDate = new Date(today);
  checkOutDate.setDate(today.getDate() + 3);

  const toIsoDate = (d: Date) => d.toISOString().split("T")[0];
  return {
    checkIn: toIsoDate(tomorrow),
    checkOut: toIsoDate(checkOutDate),
  };
}
