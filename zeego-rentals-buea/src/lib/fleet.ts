export const BUSINESS_SLUG = "zeego-rentals";
export const BUSINESS_NAME = "ZeeGo Transport & Rentals";
export const BUSINESS_LOCATION =
  "Mayor Street, Molyko, Buea, South West Region, Cameroon";
export const PRIMARY_PHONE = "+237 6 78 20 00 00";
export const SECONDARY_PHONE = "+237 6 51 64 56 86";
export const WHATSAPP_NUMBER_DIGITS = "237678200000";
export const SAMPLE_BOOKING_CODE = "ZGR-2026-5201";
export const CHAUFFEUR_DAILY_FEE_XAF = 15000;

export type FleetCategoryId =
  | "sedans"
  | "suvs"
  | "airport"
  | "charters";

export type PricingModel = "per_day" | "per_trip" | "per_package";

export interface FleetCategory {
  id: FleetCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface FleetItem {
  id: string;
  category: FleetCategoryId;
  name: string;
  subtitle: string;
  rateXaf: number;
  pricingModel: PricingModel;
  rateLabel: string;
  seats: number;
  transmission: "Automatic" | "Manual / Auto";
  luggage: string;
  fuelPolicy: string;
  chauffeurIncluded: boolean;
  badge?: string;
  highlights: string[];
  recordKind: "rental" | "transfer" | "charter";
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: "sedans",
    label: "City Sedans & Economy",
    shortLabel: "City Sedans",
    description:
      "Fuel-efficient, air-conditioned sedans ideal for Buea errands, university visits, and Molyko–Limbe day trips.",
  },
  {
    id: "suvs",
    label: "4x4 SUVs & Prado",
    shortLabel: "4x4 SUVs",
    description:
      "High-clearance 4x4 vehicles built for Mount Cameroon slopes, Kumba highways, NGO field missions, and VIP travel.",
  },
  {
    id: "airport",
    label: "Douala Airport (DLA) Transfers",
    shortLabel: "DLA Transfers",
    description:
      "Punctual door-to-door transfers with flight tracking and professional uniformed chauffeurs between Buea, Limbe, and DLA.",
  },
  {
    id: "charters",
    label: "Wedding & Corporate Charters",
    shortLabel: "Charters",
    description:
      "Curated multi-vehicle convoys, executive diplomatic transport, and long-term corporate fleet retainers.",
  },
];

export const FLEET_ITEMS: FleetItem[] = [
  // City Sedans & Economy
  {
    id: "toyota-corolla-exec",
    category: "sedans",
    name: "Toyota Corolla Executive",
    subtitle: "Smooth AC sedan for Buea & Limbe",
    rateXaf: 35000,
    pricingModel: "per_day",
    rateLabel: "/ day",
    seats: 5,
    transmission: "Automatic",
    luggage: "3 Suitcases",
    fuelPolicy: "Full-to-Full",
    chauffeurIncluded: false,
    badge: "Most Popular",
    highlights: [
      "Ice-cold dual AC & Bluetooth",
      "Self-drive or professional driver",
      "Free pickup at Mayor Street, Molyko",
    ],
    recordKind: "rental",
  },
  {
    id: "hyundai-elantra-comfort",
    category: "sedans",
    name: "Hyundai Elantra Comfort",
    subtitle: "Refined urban sedan with low fuel burn",
    rateXaf: 38000,
    pricingModel: "per_day",
    rateLabel: "/ day",
    seats: 5,
    transmission: "Automatic",
    luggage: "3 Suitcases",
    fuelPolicy: "Full-to-Full",
    chauffeurIncluded: false,
    highlights: [
      "Leather-trimmed cabin & reverse cam",
      "Ideal for business meetings in Buea",
      "24/7 South West roadside support",
    ],
    recordKind: "rental",
  },
  {
    id: "toyota-yaris-city",
    category: "sedans",
    name: "Toyota Yaris Compact",
    subtitle: "Agile city runner for daily errands",
    rateXaf: 28000,
    pricingModel: "per_day",
    rateLabel: "/ day",
    seats: 4,
    transmission: "Automatic",
    luggage: "2 Suitcases",
    fuelPolicy: "Full-to-Full",
    chauffeurIncluded: false,
    badge: "Best Value",
    highlights: [
      "Ultra-economical petrol engine",
      "Easy parking across Molyko & Mile 17",
      "Clean, freshly serviced interior",
    ],
    recordKind: "rental",
  },

  // 4x4 SUVs & Prado
  {
    id: "toyota-prado-txl",
    category: "suvs",
    name: "Toyota Land Cruiser Prado TXL",
    subtitle: "Flagship executive 4x4 SUV",
    rateXaf: 85000,
    pricingModel: "per_day",
    rateLabel: "/ day",
    seats: 7,
    transmission: "Automatic",
    luggage: "5 Suitcases",
    fuelPolicy: "Full-to-Full",
    chauffeurIncluded: false,
    badge: "Executive Choice",
    highlights: [
      "Full-time 4WD for any Cameroon terrain",
      "Plush leather interior & tinted privacy",
      "Ideal for VIPs, weddings & Kumba trips",
    ],
    recordKind: "rental",
  },
  {
    id: "toyota-hilux-4x4",
    category: "suvs",
    name: "Toyota Hilux Double-Cab 4x4",
    subtitle: "Rugged NGO & field-mission pickup",
    rateXaf: 75000,
    pricingModel: "per_day",
    rateLabel: "/ day",
    seats: 5,
    transmission: "Manual / Auto",
    luggage: "Heavy Cargo Bed",
    fuelPolicy: "Full-to-Full",
    chauffeurIncluded: false,
    badge: "Field Ready",
    highlights: [
      "Built for Kumba, Muyuka & rural roads",
      "Heavy-duty suspension & high clearance",
      "Available with terrain-trained driver",
    ],
    recordKind: "rental",
  },
  {
    id: "toyota-rav4-awd",
    category: "suvs",
    name: "Toyota RAV4 AWD Crossover",
    subtitle: "Versatile compact SUV for Buea hills",
    rateXaf: 55000,
    pricingModel: "per_day",
    rateLabel: "/ day",
    seats: 5,
    transmission: "Automatic",
    luggage: "4 Suitcases",
    fuelPolicy: "Full-to-Full",
    chauffeurIncluded: false,
    highlights: [
      "Effortless climb up Buea GRA & Bokwango",
      "Spacious trunk for Limbe weekend trips",
      "Comprehensive insurance coverage",
    ],
    recordKind: "rental",
  },

  // Douala Airport (DLA) Transfers
  {
    id: "dla-buea-sedan",
    category: "airport",
    name: "Buea ↔ Douala Airport (DLA) Sedan",
    subtitle: "Private one-way executive transfer",
    rateXaf: 45000,
    pricingModel: "per_trip",
    rateLabel: "/ one-way",
    seats: 3,
    transmission: "Automatic",
    luggage: "3 Suitcases",
    fuelPolicy: "Fuel & Tolls Included",
    chauffeurIncluded: true,
    badge: "Flight Tracked",
    highlights: [
      "Meet & greet at DLA arrivals with signboard",
      "Chauffeur, fuel & toll fees all included",
      "Direct drop-off anywhere in Buea",
    ],
    recordKind: "transfer",
  },
  {
    id: "dla-buea-prado",
    category: "airport",
    name: "Buea ↔ Douala Airport (DLA) VIP Prado",
    subtitle: "Executive 4x4 airport transfer",
    rateXaf: 75000,
    pricingModel: "per_trip",
    rateLabel: "/ one-way",
    seats: 5,
    transmission: "Automatic",
    luggage: "5 Suitcases",
    fuelPolicy: "Fuel & Tolls Included",
    chauffeurIncluded: true,
    badge: "VIP Meet & Greet",
    highlights: [
      "Complimentary bottled water & Wi-Fi hotspot",
      "Extra luggage capacity for diaspora arrivals",
      "60 mins free waiting time after landing",
    ],
    recordKind: "transfer",
  },
  {
    id: "intercity-limbe-kumba",
    category: "airport",
    name: "Buea ↔ Limbe / Kumba Chauffeur Trip",
    subtitle: "Same-day return intercity transfer",
    rateXaf: 55000,
    pricingModel: "per_trip",
    rateLabel: "/ return trip",
    seats: 4,
    transmission: "Automatic",
    luggage: "3 Suitcases",
    fuelPolicy: "Fuel Included",
    chauffeurIncluded: true,
    highlights: [
      "Wait-and-return service for business or visits",
      "Experienced South West highway drivers",
      "Flexible departure from Molyko or GRA",
    ],
    recordKind: "transfer",
  },

  // Wedding & Corporate Charters
  {
    id: "wedding-royal-convoy",
    category: "charters",
    name: "Executive Wedding Convoy (3 Vehicles)",
    subtitle: "1 Prado TXL + 2 Matching Executive Sedans",
    rateXaf: 185000,
    pricingModel: "per_package",
    rateLabel: "/ full day",
    seats: 15,
    transmission: "Automatic",
    luggage: "Ribbon-Ready",
    fuelPolicy: "Buea / Limbe Fuel Included",
    chauffeurIncluded: true,
    badge: "Signature Event",
    highlights: [
      "3 uniformed chauffeurs for up to 12 hours",
      "Spotless detailing & ribbon coordination",
      "Dedicated convoy coordinator on WhatsApp",
    ],
    recordKind: "charter",
  },
  {
    id: "ngo-corporate-weekly",
    category: "charters",
    name: "NGO / Corporate 4x4 Weekly Charter",
    subtitle: "5-day Toyota Prado or Hilux + Driver",
    rateXaf: 390000,
    pricingModel: "per_package",
    rateLabel: "/ 5 days",
    seats: 5,
    transmission: "Automatic",
    luggage: "Mission Ready",
    fuelPolicy: "Invoice & Logbook Provided",
    chauffeurIncluded: true,
    badge: "Corporate Invoice",
    highlights: [
      "Official VAT/proforma invoice & trip logbook",
      "Replacement vehicle guarantee within 3 hours",
      "Covers Buea, Limbe, Tiko, Kumba & Douala",
    ],
    recordKind: "charter",
  },
  {
    id: "conference-vip-shuttle",
    category: "charters",
    name: "Executive Full-Day Chauffeur Standby",
    subtitle: "Prado TXL on 12-hour standby in Buea",
    rateXaf: 110000,
    pricingModel: "per_package",
    rateLabel: "/ 12 hours",
    seats: 6,
    transmission: "Automatic",
    luggage: "4 Suitcases",
    fuelPolicy: "Town Fuel Included",
    chauffeurIncluded: true,
    highlights: [
      "Ideal for visiting executives & university guests",
      "Unlimited stops across Buea & Limbe",
      "Discreet, bilingual English/French driver",
    ],
    recordKind: "charter",
  },
];

export const PICKUP_LOCATIONS = [
  "Mayor Street, Molyko (ZeeGo Hub)",
  "Buea Town / GRA / Mountain Hotel",
  "Mile 17 / Bonduma / Bokwango",
  "Douala International Airport (DLA)",
  "Limbe (Down Beach / Mile 4 / Bota)",
  "Kumba Town / Tiko",
];

export function getFleetItemById(id: string): FleetItem | undefined {
  return FLEET_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function calculateRentalDays(
  pickupDate: string,
  returnDate: string
): number {
  if (!pickupDate || !returnDate) return 1;
  const start = new Date(`${pickupDate}T00:00:00Z`);
  const end = new Date(`${returnDate}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(diffDays, 60));
}

export function calculateBookingTotal(params: {
  item: FleetItem;
  days: number;
  withChauffeur: boolean;
}): {
  days: number;
  baseTotalXaf: number;
  chauffeurTotalXaf: number;
  totalXaf: number;
} {
  const { item, withChauffeur } = params;
  const days = item.pricingModel === "per_day" ? Math.max(1, params.days) : 1;
  const baseTotalXaf =
    item.pricingModel === "per_day" ? item.rateXaf * days : item.rateXaf;
  const chauffeurTotalXaf =
    !item.chauffeurIncluded && withChauffeur
      ? CHAUFFEUR_DAILY_FEE_XAF * days
      : 0;
  return {
    days,
    baseTotalXaf,
    chauffeurTotalXaf,
    totalXaf: baseTotalXaf + chauffeurTotalXaf,
  };
}

export function generateBookingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `ZGR-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_DIGITS}?text=${encodeURIComponent(message)}`;
}
