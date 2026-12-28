export const BUSINESS_SLUG = "sky-blue-guesthouse";
export const BUSINESS_NAME = "Sky Blue Guest House";
export const BUSINESS_TAGLINE = "Buea's Serene Mountain Sanctuary";
export const PHONE_DISPLAY = "+237 6 81 56 47 66";
export const WHATSAPP_NUMBER = "237681564766";
export const LOCATION_SHORT = "Bokwai Garage Junction, Buea";
export const LOCATION_FULL =
  "Bokwai Garage Junction, Buea, South West Region, Cameroon";
export const SAMPLE_BOOKING_CODE = "SBG-2026-5501";

export interface RoomOption {
  id: string;
  name: string;
  category: "Guest Room" | "Kitchenette Studio" | "Family Suite" | "Residence Apartment";
  pricePerNightXaf: number;
  maxGuests: number;
  sizeSqm: number;
  bedConfig: string;
  badge?: string;
  summary: string;
  amenities: string[];
  image: string;
}

export interface SpaAddonOption {
  id: string;
  name: string;
  duration: string;
  priceXaf: number;
  description: string;
}

export const ROOM_CATALOG: RoomOption[] = [
  {
    id: "standard-quiet-room",
    name: "Standard Quiet Room",
    category: "Guest Room",
    pricePerNightXaf: 22000,
    maxGuests: 2,
    sizeSqm: 28,
    bedConfig: "1 Queen Bed",
    summary:
      "Tucked away from town noise in Bokwai's crisp mountain air, offering soft linens, warm lighting, and restorative stillness for solo travelers and couples.",
    amenities: [
      "Orthopedic Queen Bed",
      "En-suite Hot Water Shower",
      "High-Speed Wi-Fi",
      "Dedicated Writing Desk",
      "24/7 Backup Power",
    ],
    image: "/images/room.jpg",
  },
  {
    id: "superior-kitchenette-room",
    name: "Superior Kitchenette Room",
    category: "Kitchenette Studio",
    pricePerNightXaf: 32000,
    maxGuests: 2,
    sizeSqm: 38,
    bedConfig: "1 King Bed",
    badge: "Most Popular",
    summary:
      "A bright, airy sanctuary with an equipped private kitchenette, morning coffee nook, and breezy balcony views toward the slopes of Mount Cameroon.",
    amenities: [
      "Equipped Kitchenette & Fridge",
      "King-Size Bed & Cotton Linens",
      "Private Balcony Seating",
      "Smart TV & High-Speed Wi-Fi",
      "Complimentary Mountain Tea",
    ],
    image: "/images/room.jpg",
  },
  {
    id: "deluxe-family-suite",
    name: "Deluxe Family Suite",
    category: "Family Suite",
    pricePerNightXaf: 45000,
    maxGuests: 4,
    sizeSqm: 56,
    bedConfig: "1 King Bed + Lounge Sofa Bed",
    badge: "Family Favorite",
    summary:
      "Designed for visiting families and diaspora homecomings — generous living space, a practical kitchenette, and a peaceful compound where children feel safe.",
    amenities: [
      "Separate Lounge & Sleeping Area",
      "Full Kitchenette & Dining Table",
      "Sleeps up to 4 Comfortably",
      "Child-Friendly Quiet Compound",
      "Priority Spa Access",
    ],
    image: "/images/room.jpg",
  },
  {
    id: "long-stay-residence",
    name: "Long-Stay Residence Apartment",
    category: "Residence Apartment",
    pricePerNightXaf: 55000,
    maxGuests: 4,
    sizeSqm: 72,
    bedConfig: "2 Bedrooms · Full Apartment",
    badge: "10% Off 7+ Nights",
    summary:
      "Your private home-away-from-home in Buea. Ideal for NGO consultants, academics, relocating families, and extended holidays with complete self-catering freedom.",
    amenities: [
      "Full Kitchen & Cookware Set",
      "Spacious Living & Dining Room",
      "Weekly Housekeeping & Laundry",
      "Private Gated Parking",
      "Fiber Wi-Fi for Remote Work",
    ],
    image: "/images/room.jpg",
  },
];

export const SPA_ADDONS: SpaAddonOption[] = [
  {
    id: "none",
    name: "Room Stay Only (No Spa Add-On)",
    duration: "—",
    priceXaf: 0,
    description: "You can always book spa & wellness treatments in person at reception.",
  },
  {
    id: "mount-cameroon-massage",
    name: "Mount Cameroon Eucalyptus Massage",
    duration: "60 min",
    priceXaf: 15000,
    description:
      "Warm botanical oils and slow restorative pressure to ease travel fatigue.",
  },
  {
    id: "herbal-steam-ritual",
    name: "Herbal Steam & Aromatherapy Ritual",
    duration: "45 min",
    priceXaf: 12000,
    description:
      "Lemongrass, eucalyptus, and warm mist therapy tailored to Buea's cool mountain climate.",
  },
  {
    id: "couples-spa-escape",
    name: "Couple's Serenity Spa & Tea Session",
    duration: "90 min",
    priceXaf: 28000,
    description:
      "Side-by-side full-body relaxation massage followed by locally brewed Buea herbal tea.",
  },
];

export const INQUIRY_TOPICS = [
  "Family Stay & Group Booking",
  "Long-Term Residence / Monthly Rental",
  "Spa & Wellness Retreat",
  "NGO / Corporate Delegation",
  "Airport & Buea Transfer / General Question",
] as const;

export function getRoomById(id: string): RoomOption | undefined {
  return ROOM_CATALOG.find((room) => room.id === id);
}

export function getSpaAddonById(id: string): SpaAddonOption | undefined {
  return SPA_ADDONS.find((addon) => addon.id === id);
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

export interface StayQuote {
  nights: number;
  roomSubtotalXaf: number;
  longStayDiscountXaf: number;
  spaAddonXaf: number;
  totalXaf: number;
}

export function calculateStayQuote(
  room: RoomOption,
  nights: number,
  spaAddon?: SpaAddonOption
): StayQuote {
  const safeNights = Math.max(1, Math.min(90, nights));
  const roomSubtotalXaf = room.pricePerNightXaf * safeNights;
  const longStayDiscountXaf =
    safeNights >= 7 ? Math.round(roomSubtotalXaf * 0.1) : 0;
  const spaAddonXaf = spaAddon ? spaAddon.priceXaf : 0;
  const totalXaf = roomSubtotalXaf - longStayDiscountXaf + spaAddonXaf;

  return {
    nights: safeNights,
    roomSubtotalXaf,
    longStayDiscountXaf,
    spaAddonXaf,
    totalXaf,
  };
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SBG-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
