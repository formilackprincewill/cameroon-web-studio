import type { RoomTier } from "@/lib/types";

export const HOTEL_INFO = {
  name: "Azam Hotel — Bamenda",
  shortName: "Azam Hotel",
  slug: "azam-hotel-bamenda",
  tagline: "Grassfields Heritage & Executive Comfort in the Heart of Bamenda",
  address: "Hospital Roundabout / Ghana Street, Bamenda, North West Region, Cameroon",
  shortAddress: "Hospital Roundabout / Ghana Street, Bamenda",
  phonePrimary: "+237 6 73 17 42 90",
  phoneSecondary: "+237 233 363 631",
  whatsappNumber: "237673174290",
  whatsappBaseUrl: "https://wa.me/237673174290",
  email: "azamhotelbamenda@yahoo.com",
  hours: "24/7 Reception & Security | Check-in 14:00 | Check-out 12:00",
  checkInTime: "14:00",
  checkOutTime: "12:00",
  demoLookupCode: "AZH-2027-8501",
  demoAdminPin: "2370",
} as const;

export const ADDON_PRICES = {
  buffetBreakfastPerNightXaf: 5000,
  conferenceRoomFlatXaf: 30000,
} as const;

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-highland",
    name: "Standard Highland Room",
    subtitle: "Crisp Comfort for Solo & Short Stays",
    priceXaf: 22000,
    image: "/images/room.jpg",
    maxGuests: 2,
    bedding: "1 Queen Bed",
    sizeSqm: "26 m²",
    description:
      "A calm, sunlit highland retreat with warm timber accents, crisp cotton linens, reliable backup power, and an en-suite hot-water bath.",
    amenities: [
      "High-Speed Wi-Fi",
      "24/7 Backup Power",
      "Hot-Water En-Suite",
      "Work Desk & Wardrobe",
    ],
  },
  {
    id: "deluxe-business",
    name: "Deluxe Business Room",
    subtitle: "Tailored for Corporate & NGO Travellers",
    priceXaf: 30000,
    image: "/images/room.jpg",
    maxGuests: 2,
    bedding: "1 King Bed",
    sizeSqm: "34 m²",
    badge: "Most Popular",
    description:
      "Generous floor plan with an executive writing desk, quiet seating nook, satellite smart TV, and complimentary highland spring water.",
    amenities: [
      "Executive Work Desk",
      "High-Speed Wi-Fi",
      "Mini-Fridge & Tea Tray",
      "24/7 Room Service",
    ],
  },
  {
    id: "executive-grassfields",
    name: "Executive Grassfields Suite",
    subtitle: "Private Lounge & Elevated Bamenda Views",
    priceXaf: 40000,
    image: "/images/suite.jpg",
    maxGuests: 3,
    bedding: "1 King Bed + Lounge",
    sizeSqm: "48 m²",
    badge: "Signature Suite",
    description:
      "Distinguished by handcrafted Grassfields details, a separate living salon for private meetings, dining table, and plush highland bedding.",
    amenities: [
      "Separate Living Salon",
      "Private Balcony",
      "Express Laundry Access",
      "Priority Reception",
    ],
  },
  {
    id: "family-mission",
    name: "Family / Mission Two-Room Suite",
    subtitle: "Two Private Bedrooms + Shared Briefing Lounge",
    priceXaf: 55000,
    image: "/images/hero.jpg",
    maxGuests: 4,
    bedding: "2 Bedrooms (King + Twin)",
    sizeSqm: "68 m²",
    badge: "Ideal for NGO Teams",
    description:
      "Designed for visiting families, humanitarian delegations, and project teams needing two private bedrooms connected by a secure briefing lounge.",
    amenities: [
      "Two Private Bedrooms",
      "Team Briefing Lounge",
      "Dedicated Secure Parking",
      "Flexible Check-In Support",
    ],
  },
];

export function findRoomById(id: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === id);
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
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

export function buildWhatsAppUrl(message: string): string {
  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
