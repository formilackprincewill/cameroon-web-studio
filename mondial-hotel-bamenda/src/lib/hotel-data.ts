import type { RoomTier } from "@/lib/types";

export const HOTEL_INFO = {
  name: "Mondial Hotel",
  fullName: "Mondial Hotel — Bamenda",
  slug: "mondial-hotel-bamenda",
  tagline: "Contemporary Executive Hospitality in Mankon, Bamenda",
  address: "Veterinary Junction, Mankon, Bamenda, North West Region, Cameroon",
  shortAddress: "Veterinary Junction, Mankon, Bamenda",
  phonePrimary: "+237 6 73 41 97 67",
  phoneSecondary: "+237 6 73 45 82 31",
  phonePrimaryHref: "tel:+237673419767",
  phoneSecondaryHref: "tel:+237673458231",
  whatsappNumber: "237673419767",
  whatsappBaseUrl: "https://wa.me/237673419767",
  hours: "24/7 Reception & Security",
  checkInTime: "14:00",
  checkOutTime: "12:00",
  demoLookupCode: "MHB-2027-9201",
  demoAdminPin: "2370",
} as const;

export const ADDON_PRICES = {
  breakfastBuffetPerNightXaf: 5000,
  conferenceHallFlatXaf: 35000,
} as const;

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-mankon-room",
    name: "Standard Mankon Room",
    category: "Classic Comfort",
    priceXaf: 22000,
    image: "/images/room.jpg",
    maxGuests: 2,
    bedding: "1 Queen Bed",
    sizeSqm: "26 m²",
    description:
      "Quiet, thoughtfully appointed executive room overlooking the Mankon skyline, designed for solo business travelers and short highland stays.",
    amenities: [
      "High-Speed Wi-Fi",
      "Backup Generator Power",
      "Hot Water & Rain Shower",
      "Work Desk & Smart TV",
    ],
  },
  {
    id: "deluxe-business-room",
    name: "Deluxe Business Room",
    category: "Executive Favorite",
    priceXaf: 30000,
    image: "/images/room.jpg",
    maxGuests: 2,
    bedding: "1 King Bed",
    sizeSqm: "34 m²",
    badge: "Most Popular",
    description:
      "Spacious business-class sanctuary featuring an ergonomic workstation, curated tea & coffee corner, and acoustic insulation for uninterrupted rest.",
    amenities: [
      "Ergonomic Executive Desk",
      "Mini-Fridge & Tea Tray",
      "Air Conditioning",
      "Complimentary Bottled Water",
    ],
  },
  {
    id: "mankon-executive-suite",
    name: "Mankon Executive Suite",
    category: "Signature Suite",
    priceXaf: 39000,
    image: "/images/suite.jpg",
    maxGuests: 3,
    bedding: "1 King Bed + Lounge",
    sizeSqm: "48 m²",
    badge: "Executive Choice",
    description:
      "Refined two-zone suite with a private sitting parlor for informal briefings, elevated linen service, and panoramic Veterinary Junction views.",
    amenities: [
      "Separate Sitting Lounge",
      "Private Balcony View",
      "Priority Room Service",
      "In-Room Safe & Mini-Bar",
    ],
  },
  {
    id: "presidential-delegation-suite",
    name: "Presidential / Delegation Suite",
    category: "VIP & Diplomatic",
    priceXaf: 58000,
    image: "/images/hero.jpg",
    maxGuests: 4,
    bedding: "King Master + Private Salon",
    sizeSqm: "72 m²",
    badge: "VIP Residence",
    description:
      "Our flagship diplomatic residence tailored for senior NGO directors, visiting dignitaries, and corporate leadership teams requiring privacy and prestige.",
    amenities: [
      "Private Briefing Salon",
      "Dining & Hosting Area",
      "VIP Check-in & Concierge",
      "Dedicated Secure Parking",
    ],
  },
];

export const HERO_HIGHLIGHTS = [
  {
    title: "24/7 Front Desk & Secure Parking",
    detail: "Gated Mankon compound with round-the-clock reception & security",
  },
  {
    title: "Conference & Event Halls",
    detail: "Audio-ready venues for workshops, NGO trainings & receptions",
  },
  {
    title: "On-Site Restaurant & Lounge",
    detail: "Cameroonian & continental dining with evening highland lounge",
  },
  {
    title: "Backup Generator & High-Speed Wi-Fi",
    detail: "Uninterrupted power and reliable fiber connectivity day & night",
  },
] as const;

export const INQUIRY_SUBJECTS = [
  "Conference & Seminar Hall Booking",
  "NGO / Diplomatic Delegation Block",
  "Corporate Group Stay (5+ Rooms)",
  "Wedding Reception or Banquet Event",
  "Airport / Inter-City Transfer & Long Stay",
] as const;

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
    return 0;
  }
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function buildWhatsAppUrl(message: string): string {
  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function getDefaultStayDates(): { checkIn: string; checkOut: string } {
  const today = new Date();
  const checkInDate = new Date(today);
  checkInDate.setDate(today.getDate() + 1);
  const checkOutDate = new Date(checkInDate);
  checkOutDate.setDate(checkInDate.getDate() + 2);

  const toIsoDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return {
    checkIn: toIsoDate(checkInDate),
    checkOut: toIsoDate(checkOutDate),
  };
}
