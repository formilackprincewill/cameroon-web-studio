export const BUSINESS_SLUG = "shamrock-hotel";
export const BUSINESS_NAME = "Shamrock Hotel";
export const BUSINESS_CITY = "Kumba, Meme Division, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 81 13 49 63";
export const BUSINESS_PHONE_RAW = "237681134963";
export const SAMPLE_LOOKUP_CODE = "SHK-2026-4601";

export interface RoomTier {
  id: string;
  name: string;
  category: string;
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
    id: "standard-comfort",
    name: "Standard Comfort Room",
    category: "Signature Room",
    tagline: "Crisp serenity for solo travelers & business guests",
    description:
      "Quietly appointed with cool split-unit air conditioning, plush orthopedic bedding, a writing desk, high-speed Wi-Fi, and a spotless en-suite rain shower.",
    rateXaf: 22000,
    maxGuests: 2,
    sizeSqm: 24,
    bedConfig: "1 Queen Bed",
    image: "/images/room.jpg",
    amenities: [
      "Split-Unit Air Conditioning",
      "En-Suite Hot Shower",
      "High-Speed Wi-Fi",
      "Smart Satellite TV",
      "24/7 Backup Power",
    ],
  },
  {
    id: "deluxe-balcony",
    name: "Deluxe Balcony Room",
    category: "Guest Favorite",
    tagline: "Private veranda overlooking Kumba's lush greenery",
    description:
      "Generous floor space opening onto a shaded private balcony. Ideal for morning coffee, relaxed evenings, and effortless comfort after a day in town.",
    rateXaf: 32000,
    maxGuests: 2,
    sizeSqm: 32,
    bedConfig: "1 King Bed",
    image: "/images/room.jpg",
    badge: "Most Popular",
    amenities: [
      "Private Furnished Balcony",
      "Split-Unit Air Conditioning",
      "Mini-Fridge & Tea Kettle",
      "Work Desk & Fast Wi-Fi",
      "Complimentary Morning Tea",
    ],
  },
  {
    id: "executive-ac-suite",
    name: "Executive Air-Conditioned Suite",
    category: "Executive Collection",
    tagline: "Refined living lounge & bespoke executive tranquility",
    description:
      "Designed for visiting executives, NGO leaders, and discerning guests. Features a separate parlor lounge, brushed-gold accents, king bedroom, and priority room service.",
    rateXaf: 48000,
    maxGuests: 3,
    sizeSqm: 46,
    bedConfig: "1 King Bed + Lounge Sofa",
    image: "/images/suite.jpg",
    badge: "Executive Choice",
    amenities: [
      "Separate Sitting Lounge",
      "Dual-Zone Air Conditioning",
      "In-Room Safe & Mini-Bar",
      "Complimentary Breakfast for 1",
      "Priority Laundry & Room Service",
    ],
  },
  {
    id: "family-hospitality-suite",
    name: "Family Hospitality Suite",
    category: "Grand Suite",
    tagline: "Expansive two-bed retreat for families & delegations",
    description:
      "Warm Cameroonian hospitality at scale. Two restful sleeping zones, dining nook, spacious en-suite bath, and quiet courtyard outlook for memorable Kumba stays.",
    rateXaf: 65000,
    maxGuests: 5,
    sizeSqm: 62,
    bedConfig: "1 King Bed + 2 Twin Beds",
    image: "/images/suite.jpg",
    badge: "Best for Families",
    amenities: [
      "Sleeps Up to 5 Guests",
      "Dining & Family Lounge Area",
      "Dual Split-Unit A/C",
      "Complimentary Breakfast for 2",
      "24/7 Secured Compound Parking",
    ],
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
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `SHK-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export const INQUIRY_TOPICS = [
  "Corporate & NGO Group Stay",
  "Conference / Workshop Room Block",
  "Wedding & Family Delegation",
  "Restaurant & Private Event Dining",
  "Airport / Inter-City Transfer & Long Stay",
] as const;
