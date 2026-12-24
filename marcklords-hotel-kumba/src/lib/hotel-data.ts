export const BUSINESS_SLUG = "marcklords-hotel" as const;

export const HOTEL_INFO = {
  name: "Marcklords Hotel",
  alternateName: "Mark Lords Hotel",
  tagline: "Sonac Street · Central Kumba · Elevator Access · Cabaret Lounge & Conference Hall",
  address: "Sonac Street (Rue Sonac), Opposite Ngassa Supermarket",
  landmarks: "Near Kumba Main Market & CPDM Hall, Kumba, South West Region, Cameroon",
  phoneDisplay: "+237 6 71 44 88 78",
  phoneRaw: "237671448878",
  whatsappBase: "https://wa.me/237671448878",
  demoRef: "MLH-2026-2301",
  demoPin: "2370",
  checkInTime: "14:00",
  checkOutTime: "12:00",
} as const;

export type RecordKind = "room" | "event";

export interface HotelOffering {
  id: string;
  kind: RecordKind;
  name: string;
  shortLabel: string;
  priceXaf: number;
  unitLabel: string;
  maxGuests: number;
  summary: string;
  highlights: string[];
  badge?: string;
}

export const ROOM_OFFERINGS: HotelOffering[] = [
  {
    id: "standard-central",
    kind: "room",
    name: "Standard Central Room",
    shortLabel: "Standard Central",
    priceXaf: 20000,
    unitLabel: "night",
    maxGuests: 2,
    summary:
      "Refined central-Kumba comfort with crisp linens, high-speed Wi-Fi, flat-screen TV, and direct access to Sonac Street.",
    highlights: ["Air Conditioning", "Flat-Screen TV", "Complimentary Wi-Fi", "En-Suite Bath"],
  },
  {
    id: "deluxe-ac",
    kind: "room",
    name: "Deluxe AC Room",
    shortLabel: "Deluxe AC",
    priceXaf: 28000,
    unitLabel: "night",
    maxGuests: 2,
    summary:
      "Generously proportioned executive room with upgraded climate control, dedicated work desk, and quiet upper-floor views.",
    highlights: ["Split AC System", "Executive Work Desk", "Elevator Access", "Room Service"],
    badge: "Most Booked",
  },
  {
    id: "executive-central-suite",
    kind: "room",
    name: "Executive Central Suite (Elevator Access)",
    shortLabel: "Executive Suite",
    priceXaf: 40000,
    unitLabel: "night",
    maxGuests: 3,
    summary:
      "Elevated multi-story suite with private lounge seating, seamless lift access, and priority dining from our restaurant & snack bar.",
    highlights: ["Direct Elevator Access", "Private Lounge Area", "Smart Flat-Screen TV", "Priority Shuttle"],
    badge: "Elevator Access",
  },
  {
    id: "marcklords-royal-suite",
    kind: "room",
    name: "Marcklords Royal Suite",
    shortLabel: "Royal Suite",
    priceXaf: 55000,
    unitLabel: "night",
    maxGuests: 4,
    summary:
      "Our flagship central residence offering panoramic Kumba views, expansive living salon, VIP reception, and Cabaret Lounge priority.",
    highlights: ["Flagship Salon & Bedroom", "VIP Reception & Lift", "Cabaret Priority Seating", "Secure Valet Parking"],
    badge: "Signature",
  },
];

export const EVENT_OFFERINGS: HotelOffering[] = [
  {
    id: "conference-hall-package",
    kind: "event",
    name: "Business Meeting & Conference Hall Package",
    shortLabel: "Conference Hall",
    priceXaf: 140000,
    unitLabel: "day",
    maxGuests: 120,
    summary:
      "Full-day executive conference hall in central Kumba with PA audio, projector setup, high-speed Wi-Fi, AC comfort, and catering coordination.",
    highlights: ["Up to 120 Delegates", "PA & Presentation Ready", "Elevator & Secure Parking", "On-Site Catering Options"],
    badge: "Corporate Standard",
  },
  {
    id: "cabaret-vip-table",
    kind: "event",
    name: "Cabaret Live-Band VIP Lounge Table (6 Guests)",
    shortLabel: "Cabaret VIP Table",
    priceXaf: 35000,
    unitLabel: "table credit",
    maxGuests: 6,
    summary:
      "Reserved front-row VIP table for up to 6 guests at Marcklords' renowned Live-Band Cabaret Lounge with 35,000 XAF dining & bottle credit.",
    highlights: ["6 Guests VIP Seating", "Live-Band Stage View", "35,000 XAF Lounge Credit", "Dedicated Table Host"],
    badge: "Live Music",
  },
];

export const ALL_OFFERINGS: HotelOffering[] = [...ROOM_OFFERINGS, ...EVENT_OFFERINGS];

export const OFFERING_BY_ID: Record<string, HotelOffering> = Object.fromEntries(
  ALL_OFFERINGS.map((item) => [item.id, item])
);

export const AMENITIES = [
  {
    title: "Multi-Story Elevator Access",
    detail: "Rare central Kumba convenience with smooth lift access across guest floors.",
    icon: "elevator" as const,
  },
  {
    title: "AC Rooms & High-Speed Wi-Fi",
    detail: "Climate-controlled rooms, flat-screen TVs, and dependable business connectivity.",
    icon: "wifi" as const,
  },
  {
    title: "Cabaret & Live-Band Lounge",
    detail: "Kumba's signature evening lounge featuring live bands, cocktails, and VIP tables.",
    icon: "music" as const,
  },
  {
    title: "Conference & Meeting Hall",
    detail: "Executive hall tailored for seminars, corporate summits, and civic receptions.",
    icon: "presentation" as const,
  },
  {
    title: "Restaurant & Snack Bar",
    detail: "Cameroonian classics, continental breakfast, grilled specialties, and chilled drinks.",
    icon: "utensils" as const,
  },
  {
    title: "Secure Parking & Shuttle",
    detail: "Guarded on-site compound parking plus arranged airport and town shuttle transfers.",
    icon: "shield" as const,
  },
];

export const BOOKING_STATUSES = [
  "pending",
  "confirmed",
  "checked_in",
  "completed",
  "cancelled",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `MLH-2026-${digits}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${HOTEL_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function computeNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
}
