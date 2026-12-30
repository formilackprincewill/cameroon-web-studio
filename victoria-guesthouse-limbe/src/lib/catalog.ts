export const BUSINESS_NAME = "Victoria Guest House Hotel";
export const BUSINESS_SLUG = "victoria-guesthouse-limbe";
export const BUSINESS_ADDRESS =
  "Near Black & White Roundabout / Ambas Bay Area, Limbe, South West Region, Cameroon";
export const PRIMARY_PHONE = "+237 6 51 40 12 52";
export const SECONDARY_PHONE = "+237 6 77 24 66 24";
export const WHATSAPP_NUMBER = "237651401252";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const DEMO_BOOKING_CODE = "VGH-2026-7401";
export const DEMO_ADMIN_PIN = "2370";

export const AIRPORT_PICKUP_XAF = 35000;
export const COAST_TOUR_XAF = 20000;

export interface RoomTier {
  id: string;
  name: string;
  tagline: string;
  description: string;
  pricePerNightXaf: number;
  maxGuests: number;
  sizeSqm: number;
  bedConfig: string;
  image: string;
  badge?: string;
  amenities: string[];
}

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-coastal",
    name: "Standard Coastal Room",
    tagline: "Crisp coastal calm for solo travellers & couples",
    description:
      "Thoughtfully appointed with cooling terracotta-and-linen tones, whisper-quiet air conditioning, and soft Atlantic breeze from your private window.",
    pricePerNightXaf: 25000,
    maxGuests: 2,
    sizeSqm: 24,
    bedConfig: "1 Queen Bed",
    image: "/images/room.jpg",
    amenities: [
      "Split Air Conditioning",
      "High-Speed Wi-Fi",
      "En-Suite Rain Shower",
      "24/7 Backup Power",
    ],
  },
  {
    id: "ambas-bay-deluxe",
    name: "Ambas Bay Deluxe Room",
    tagline: "Elevated comfort with private terrace & work nook",
    description:
      "Spacious coastal sanctuary featuring handcrafted Cameroonian hardwood furnishings, a sunlit private balcony, and a dedicated desk for business stays.",
    pricePerNightXaf: 35000,
    maxGuests: 2,
    sizeSqm: 32,
    bedConfig: "1 King Bed",
    image: "/images/room.jpg",
    badge: "Most Popular",
    amenities: [
      "Private Coastal Balcony",
      "Executive Work Desk",
      "Smart Satellite TV",
      "Complimentary Morning Tea & Coffee",
    ],
  },
  {
    id: "executive-terrace-suite",
    name: "Executive Terrace Suite",
    tagline: "Generous living lounge & sweeping Limbe breeze",
    description:
      "Designed for discerning guests and longer coastal escapes—complete with an airy sitting lounge, mini-bar refrigerator, and an expansive breezy terrace.",
    pricePerNightXaf: 50000,
    maxGuests: 3,
    sizeSqm: 46,
    bedConfig: "1 King Bed + Lounge Sofa",
    image: "/images/suite.jpg",
    badge: "Boutique Signature",
    amenities: [
      "Panoramic Terrace",
      "Separate Sitting Lounge",
      "Mini-Fridge & Tea Bar",
      "Priority Room Service",
    ],
  },
  {
    id: "family-apartment-suite",
    name: "Family Apartment Suite",
    tagline: "Two-bedroom coastal residence for families & teams",
    description:
      "Our largest residence combining two private bedrooms, a welcoming living area, and a practical kitchenette—ideal for family holidays or corporate delegations.",
    pricePerNightXaf: 65000,
    maxGuests: 5,
    sizeSqm: 68,
    bedConfig: "2 Bedrooms + Living Area",
    image: "/images/hero.jpg",
    badge: "Best for Families",
    amenities: [
      "2 Private Bedrooms",
      "Equipped Kitchenette",
      "Private Veranda",
      "Complimentary Secure Parking",
    ],
  },
];

export interface LimbeAttraction {
  name: string;
  distance: string;
  category: string;
  description: string;
}

export const LIMBE_ATTRACTIONS: LimbeAttraction[] = [
  {
    name: "Limbe Botanic Garden",
    distance: "5 min drive",
    category: "Heritage & Nature",
    description:
      "Founded in 1892, wander shaded tropical avenues, rare coastal palms, and serene jungle river trails.",
  },
  {
    name: "Limbe Wildlife Centre",
    distance: "6 min drive",
    category: "Conservation Sanctuary",
    description:
      "Renowned rescue sanctuary protecting Cameroon's gorillas, chimpanzees, and drills in lush forested habitats.",
  },
  {
    name: "Down Beach",
    distance: "7 min drive",
    category: "Volcanic Coast & Dining",
    description:
      "Experience Limbe's iconic black volcanic sand shoreline and freshly grilled Atlantic barracuda & sole.",
  },
  {
    name: "Seme Beach (Mile 11)",
    distance: "20 min coastal drive",
    category: "Atlantic Escape",
    description:
      "A sweeping volcanic cove framed by Mount Cameroon's foothills—perfect for ocean swims and sunset views.",
  },
];

export function getRoomById(roomId: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === roomId);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffDays = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return Math.max(1, diffDays);
}

export interface StayQuote {
  nights: number;
  roomSubtotalXaf: number;
  airportPickupXaf: number;
  coastTourXaf: number;
  totalXaf: number;
}

export function calculateStayQuote(
  room: RoomTier,
  nights: number,
  airportPickup: boolean,
  coastTour: boolean
): StayQuote {
  const safeNights = Math.max(1, Math.min(60, nights));
  const roomSubtotalXaf = room.pricePerNightXaf * safeNights;
  const airportPickupXaf = airportPickup ? AIRPORT_PICKUP_XAF : 0;
  const coastTourXaf = coastTour ? COAST_TOUR_XAF : 0;
  const totalXaf = roomSubtotalXaf + airportPickupXaf + coastTourXaf;

  return {
    nights: safeNights,
    roomSubtotalXaf,
    airportPickupXaf,
    coastTourXaf,
    totalXaf,
  };
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `VGH-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
