export const HOTEL_PROFILE = {
  name: "Capitol Hotel Residence",
  shortName: "Capitol Hotel",
  tagline: "Quiet Executive Hospitality in Clerks Quarters, Buea",
  address: "Survey School Street, Clerks Quarters, P.O. Box 227, Buea",
  region: "South West Region, Cameroon",
  whatsappDisplay: "+237 6 75 22 68 82",
  whatsappRaw: "237675226882",
  whatsappUrl: "https://wa.me/237675226882",
  landlineDisplay: "+237 233 32 33 31",
  landlineHref: "tel:+237233323331",
  email: "capitolhotelbuea@yahoo.com",
  checkInTime: "14:00",
  checkOutTime: "12:00",
  kitchenHours: "06:30 – 22:30 Daily",
  receptionHours: "24 Hours · 7 Days a Week",
} as const;

export interface RoomOffering {
  id: string;
  recordKind: "room";
  title: string;
  subtitle: string;
  pricePerNightXaf: number;
  sizeSqm: number;
  maxGuests: number;
  bedType: string;
  badge?: string;
  highlights: string[];
}

export interface BanquetOffering {
  id: string;
  recordKind: "banquet";
  title: string;
  subtitle: string;
  priceXaf: number;
  capacityLabel: string;
  maxGuests: number;
  minGuests: number;
  badge?: string;
  includes: string[];
}

export const ROOM_OFFERINGS: RoomOffering[] = [
  {
    id: "classic-clerks",
    recordKind: "room",
    title: "Classic Clerks Room",
    subtitle: "Refined solo or couple retreat overlooking our tranquil courtyard.",
    pricePerNightXaf: 35000,
    sizeSqm: 28,
    maxGuests: 2,
    bedType: "1 Queen Bed",
    badge: "Guest Favorite",
    highlights: [
      "Split-unit air conditioning",
      "Flat-screen satellite TV",
      "Hot & cold pressurized shower",
      "High-speed Wi-Fi & study desk",
    ],
  },
  {
    id: "deluxe-mountain",
    recordKind: "room",
    title: "Deluxe Mountain-View Room",
    subtitle: "Elevated highland comfort catching the cool breeze of Mount Fako.",
    pricePerNightXaf: 45000,
    sizeSqm: 34,
    maxGuests: 2,
    bedType: "1 King Bed",
    badge: "Mount Fako Breeze",
    highlights: [
      "Private balcony with highland outlook",
      "Air conditioning & blackout drapery",
      "Flat-screen TV & mini-bar fridge",
      "Complimentary fitness center access",
    ],
  },
  {
    id: "executive-suite",
    recordKind: "room",
    title: "Executive Clerks Quarters Suite",
    subtitle: "Designed for visiting directors, NGO delegates, and extended stays.",
    pricePerNightXaf: 55000,
    sizeSqm: 46,
    maxGuests: 3,
    bedType: "1 King Bed + Lounge",
    badge: "Executive Choice",
    highlights: [
      "Separate executive sitting & work salon",
      "Priority kitchen room service",
      "24/7 uninterrupted power & Wi-Fi",
      "Hot & cold rain shower & plush linens",
    ],
  },
  {
    id: "vip-family-suite",
    recordKind: "room",
    title: "Capitol VIP Family Suite",
    subtitle: "Expansive residential suite for families, bridal parties, and VIP guests.",
    pricePerNightXaf: 75000,
    sizeSqm: 64,
    maxGuests: 4,
    bedType: "1 King + Twin Daybeds",
    badge: "Signature Residence",
    highlights: [
      "Generous two-zone residential layout",
      "Dining nook for private Cameroonian feasts",
      "Full gym access & reserved compound parking",
      "Dedicated front-desk concierge care",
    ],
  },
];

export const BANQUET_OFFERINGS: BanquetOffering[] = [
  {
    id: "seminar-workshop-80",
    recordKind: "banquet",
    title: "Seminar & Workshop Hall (80 Guests)",
    subtitle: "Focused executive setup for NGO trainings, board meetings, and academic workshops.",
    priceXaf: 150000,
    capacityLabel: "Up to 80 Guests",
    maxGuests: 80,
    minGuests: 15,
    badge: "Corporate Standard",
    includes: [
      "Air-conditioned conference layout (theatre or classroom)",
      "PA sound system, wireless microphones & projection screen",
      "Dedicated standby generator & high-speed Wi-Fi",
      "Morning coffee/tea station setup",
    ],
  },
  {
    id: "banquet-seminar-150",
    recordKind: "banquet",
    title: "Banquet & Seminar Hall Package (150 Guests)",
    subtitle: "Full-scale hall reservation for conferences, receptions, and milestone birthdays.",
    priceXaf: 220000,
    capacityLabel: "Up to 150 Guests",
    maxGuests: 150,
    minGuests: 40,
    badge: "Most Booked",
    includes: [
      "Full Capitol Banquet Hall with elevated head table",
      "Round banquet tables, dressed chairs & warm lighting",
      "Audio-visual support & event floor steward",
      "Secure private compound parking for all delegates",
    ],
  },
  {
    id: "grand-wedding-buffet",
    recordKind: "banquet",
    title: "Grand Wedding & Traditional Buffet Package",
    subtitle: "Prestigious Clerks Quarters reception paired with our renowned Cameroonian kitchen.",
    priceXaf: 320000,
    capacityLabel: "Up to 220 Guests",
    maxGuests: 220,
    minGuests: 80,
    badge: "Celebration Prestige",
    includes: [
      "Full banquet hall & cocktail terrace exclusivity",
      "Dedicated buffet service staging for Cameroonian & grill cuisine",
      "Complimentary bridal/VIP preparation holding room",
      "24/7 generator backup & guarded valet parking",
    ],
  },
];

export interface CulinaryDish {
  name: string;
  origin: string;
  description: string;
  priceHint: string;
}

export const TRADITIONAL_DISHES: CulinaryDish[] = [
  {
    name: "Achu & Yellow Soup",
    origin: "Grassfields Royal Classic",
    description:
      "Velvety pounded cocoyam served with aromatic limestone-infused yellow soup, slow-braised beef, cow skin (kanda), and garden eggs.",
    priceHint: "From 5,500 XAF",
  },
  {
    name: "Ekwang (Bakweri Specialty)",
    origin: "Mount Fako Heritage",
    description:
      "Hand-grated cocoyam delicately wrapped in tender cocoyam leaves, simmered in palm oil with smoked fish, crayfish, and periwinkles.",
    priceHint: "From 6,000 XAF",
  },
  {
    name: "Ndolé Royale",
    origin: "Littoral & National Pride",
    description:
      "Bitterleaf stewed in creamy roasted groundnut paste with succulent beef and plump shrimp, accompanied by golden fried plantains or miondo.",
    priceHint: "From 6,000 XAF",
  },
  {
    name: "Water Fufu & Eru",
    origin: "South West Signature",
    description:
      "Rich wild eru and waterleaf slow-cooked with smoked fish, canda, and tender beef in red palm oil, paired with silky cassava water fufu.",
    priceHint: "From 5,000 XAF",
  },
  {
    name: "Kwakoko & Banga Soup",
    origin: "Buea Coastal-Highland Favorite",
    description:
      "Steamed grated cocoyam parcels wrapped in fresh plantain leaves, served with rich palm-nut banga soup and smoked bonga fish.",
    priceHint: "From 5,500 XAF",
  },
];

export const MOUNTAIN_BBQ_ITEMS = [
  {
    name: "Whole Charcoal-Grilled Fish",
    detail: "Fresh barracuda or tilapia marinated in njangsa, white pepper, ginger & highland herbs, served with fried plantains or bobolo.",
  },
  {
    name: "Spiced Buea Grilled Pork",
    detail: "Slow-roasted tender pork cuts glazed with savory local spices and house scotch-bonnet piment on the side.",
  },
  {
    name: "Charcoal Mountain Chicken",
    detail: "Juicy quarter or whole grilled chicken basted in garlic, thyme, and green pepper marinade.",
  },
  {
    name: "Peppered Grilled Goat Meat",
    detail: "Evening lounge favorite — flame-seared goat chunks tossed with sautéed onions, bell peppers, and aromatic spices.",
  },
] as const;

export const HOTEL_AMENITIES = [
  {
    key: "rooms",
    title: "AC Modern Rooms",
    detail: "Quiet, climate-controlled rooms from 35,000 XAF/night with flat-screen TV and hot/cold showers.",
  },
  {
    key: "kitchen",
    title: "Authentic Cameroonian Kitchen",
    detail: "Freshly prepared Achu, Ekwang, Ndolé, Water Fufu & Eru, Kwakoko, plus nightly Mountain BBQs.",
  },
  {
    key: "banquet",
    title: "Banquet & Conference Hall",
    detail: "Elegant venue for executive seminars, NGO workshops, weddings, and family celebrations.",
  },
  {
    key: "gym",
    title: "On-Site Fitness Center",
    detail: "Well-equipped private hotel gym so business travelers and long-stay guests keep their routine.",
  },
  {
    key: "wifi",
    title: "Reliable High-Speed Wi-Fi",
    detail: "Seamless connectivity across guest rooms, lounge, and conference hall for remote work.",
  },
  {
    key: "generator",
    title: "24/7 Standby Generator",
    detail: "Automatic backup power ensuring uninterrupted lighting, air conditioning, and events.",
  },
  {
    key: "water",
    title: "Dedicated Water Reservoir",
    detail: "High-capacity clean water reserve with consistent hot and cold pressure day and night.",
  },
  {
    key: "parking",
    title: "Secure Private Parking",
    detail: "Gated Clerks Quarters compound with 24-hour guarded parking for resident and banquet vehicles.",
  },
] as const;

export function findRoomById(id: string): RoomOffering | undefined {
  return ROOM_OFFERINGS.find((room) => room.id === id);
}

export function findBanquetById(id: string): BanquetOffering | undefined {
  return BANQUET_OFFERINGS.find((pkg) => pkg.id === id);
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

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${HOTEL_PROFILE.whatsappRaw}?text=${encodeURIComponent(
    message
  )}`;
}
