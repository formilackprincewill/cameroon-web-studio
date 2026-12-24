export const BUSINESS_SLUG = "mac-penny-hotel" as const;

export const HOTEL_INFO = {
  name: "Mac Penny Hotel",
  shortName: "Mac Penny",
  city: "Kumba",
  region: "South West Region, Cameroon",
  tagline: "Classic Comfort, Reliable Power & Warm Hospitality in the Heart of Kumba",
  address: "Opposite Buea Road Park, Buea Road, Kumba, South West Region, Cameroon",
  landmark: "Opposite Buea Road Park",
  plusCode: "JF52+5M",
  receptionHours: "Open 24/7",
  whatsappDisplay: "+237 6 75 34 56 20",
  whatsappNumber: "237675345620",
  whatsappBaseUrl: "https://wa.me/237675345620",
  phonePrimaryDisplay: "+237 6 79 69 63 46",
  phonePrimaryHref: "tel:+237679696346",
  phoneSecondaryDisplay: "+237 6 76 19 56 21",
  phoneSecondaryHref: "tel:+237676195621",
  email: "esimannie@gmail.com",
} as const;

export interface RoomTier {
  id: string;
  name: string;
  nightlyRateXaf: number;
  maxGuests: number;
  bedType: string;
  sizeLabel: string;
  badge?: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
}

export const ROOM_CATALOG: RoomTier[] = [
  {
    id: "normal-room",
    name: "Normal Room",
    nightlyRateXaf: 15000,
    maxGuests: 2,
    bedType: "Cozy Double Bed",
    sizeLabel: "22 m²",
    badge: "Best Value",
    tagline: "Crisp, restful & reliable for solo or transit stays",
    description:
      "A clean, air-conditioned retreat designed for travelers passing through Kumba who value spotless linens, quiet rest, and uninterrupted 24/7 generator electricity.",
    image: "/images/hero-hotel.jpg",
    imageAlt: "Mac Penny Hotel warm walnut hospitality ambiance in Kumba",
    features: [
      "Full Air Conditioning",
      "High-Speed Wi-Fi",
      "Cable TV",
      "Spacious Closet",
      "24/7 Generator Power",
    ],
  },
  {
    id: "standard-room",
    name: "Standard Room",
    nightlyRateXaf: 20000,
    maxGuests: 2,
    bedType: "Spacious Double Bed",
    sizeLabel: "26 m²",
    tagline: "Refined comfort with workspace for business travelers",
    description:
      "Generously proportioned with a spacious double bed, dedicated work desk, satellite television, and a modern en-suite bathroom—ideal for multi-night work trips.",
    image: "/images/suite-room.jpg",
    imageAlt: "Mac Penny Hotel Standard Room with warm wood accents and work space",
    features: [
      "Spacious Double Bed",
      "Dedicated Work Desk",
      "Satellite TV",
      "High-Speed Wi-Fi",
      "Private Modern Bath",
    ],
  },
  {
    id: "room-with-balcony",
    name: "Room with Balcony",
    nightlyRateXaf: 25000,
    maxGuests: 2,
    bedType: "Queen Bed + Private Balcony",
    sizeLabel: "30 m²",
    badge: "Guest Favorite",
    tagline: "Breezy Kumba mornings on your own furnished terrace",
    description:
      "Step out onto a private furnished balcony overlooking Kumba's tropical greenery. Features serene natural light, cool air-conditioning, satellite TV, and fast Wi-Fi.",
    image: "/images/balcony-room.jpg",
    imageAlt: "Mac Penny Hotel Room with Private Furnished Balcony overlooking Kumba greenery",
    features: [
      "Private Furnished Balcony",
      "Breezy Kumba Views",
      "Air Conditioning",
      "Satellite TV",
      "High-Speed Wi-Fi",
    ],
  },
  {
    id: "mini-suite",
    name: "Mini Suite",
    nightlyRateXaf: 30000,
    maxGuests: 3,
    bedType: "King Bed + Lounge Seating",
    sizeLabel: "38 m²",
    tagline: "Expanded living space for unhurried stays",
    description:
      "Elevated comfort featuring a plush king-sized bed, expanded lounge seating corner, generous wardrobe space, crisp climate control, and smart/satellite entertainment.",
    image: "/images/suite-room.jpg",
    imageAlt: "Mac Penny Hotel Mini Suite with king-sized bed and lounge seating",
    features: [
      "King-Sized Bed",
      "Expanded Lounge Seating",
      "Smart & Satellite TV",
      "Spacious Wardrobe",
      "Up to 3 Guests",
    ],
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    nightlyRateXaf: 35000,
    maxGuests: 4,
    bedType: "King Bed + Executive Living Area",
    sizeLabel: "48 m²",
    badge: "Flagship Suite",
    tagline: "Our premier suite for executives, VIPs & families",
    description:
      "Mac Penny Hotel's flagship sanctuary—crafted for visiting executives, diaspora guests, and families seeking a dedicated seating area, king bedding, full AC, and priority front-desk care.",
    image: "/images/suite-room.jpg",
    imageAlt: "Mac Penny Hotel Executive Suite flagship accommodation in Kumba",
    features: [
      "Dedicated Seating Area",
      "King-Sized Bed",
      "Priority Front-Desk Service",
      "Full AC & 24/7 Power",
      "Up to 4 Guests",
    ],
  },
];

export function getRoomByIdOrName(identifier: string): RoomTier | undefined {
  const normalized = identifier.trim().toLowerCase();
  return ROOM_CATALOG.find(
    (room) =>
      room.id.toLowerCase() === normalized ||
      room.name.toLowerCase() === normalized
  );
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

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))} XAF`;
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const checkout = new Date(today);
  checkout.setDate(today.getDate() + 3);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return {
    checkIn: fmt(tomorrow),
    checkOut: fmt(checkout),
  };
}

export function buildWhatsAppBookingUrl(params: {
  bookingCode: string;
  guestName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  totalXaf: number;
}): string {
  const text = [
    `Hello Mac Penny Hotel Front Desk,`,
    `I just submitted an online reservation and would like to confirm my stay:`,
    ``,
    `• Booking Code: ${params.bookingCode}`,
    `• Guest Name: ${params.guestName}`,
    `• Room Tier: ${params.roomName}`,
    `• Check-in: ${params.checkIn}`,
    `• Check-out: ${params.checkOut} (${params.nights} night${params.nights > 1 ? "s" : ""})`,
    `• Guests: ${params.guests}`,
    `• Total Estimate: ${formatXaf(params.totalXaf)}`,
    ``,
    `Thank you!`,
  ].join("\n");

  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppGeneralUrl(customMessage?: string): string {
  const msg =
    customMessage ??
    "Hello Mac Penny Hotel (Kumba), I would like to inquire about room availability and rates.";
  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
}
