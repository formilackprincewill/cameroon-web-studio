export const BUSINESS_SLUG = "miky-auto" as const;
export const BUSINESS_NAME = "Miky Auto" as const;
export const BUSINESS_CITY = "Buea, South West Region, Cameroon" as const;
export const BUSINESS_PHONE_DISPLAY = "+237 6 53 76 18 08" as const;
export const BUSINESS_WHATSAPP_NUMBER = "237653761808" as const;
export const DEMO_TRACKING_CODE = "MKA-2026-5801" as const;

export type VehicleCategoryId = "suvs" | "sedans" | "trucks" | "imports";

export interface VehicleCategory {
  id: VehicleCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export interface VehicleListing {
  id: string;
  category: VehicleCategoryId;
  make: string;
  model: string;
  trim: string;
  year: number;
  priceXaf: number;
  transmission: "Automatic" | "Manual" | "CVT Auto" | "Custom Spec";
  fuel: "Petrol" | "Diesel" | "Hybrid" | "Petrol / Hybrid";
  mileage: string;
  drivetrain: string;
  originBadge: string;
  featuredTag?: string;
  bookingKind: "inspection" | "test_drive" | "pre_order";
  highlights: string[];
}

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  {
    id: "suvs",
    label: "SUVs & 4x4s",
    shortLabel: "SUVs & 4x4s",
    tagline:
      "Mountain-ready Toyota RAV4, Land Cruiser Prado, Honda CR-V & Lexus RX units built for Buea hills and inter-city highways.",
  },
  {
    id: "sedans",
    label: "Compact & Executive Sedans",
    shortLabel: "Sedans",
    tagline:
      "Fuel-efficient Toyota Corolla, Camry, Honda Accord & Mercedes-Benz C-Class with verified mileage and clean customs papers.",
  },
  {
    id: "trucks",
    label: "Commercial & Pickup Trucks",
    shortLabel: "Pickups & 4x4",
    tagline:
      "Heavy-duty Toyota Hilux & Ford Ranger double-cab workhorses for agribusiness, construction, and NGO field fleets.",
  },
  {
    id: "imports",
    label: "Pre-Order & Import Sourcing",
    shortLabel: "Pre-Order / Import",
    tagline:
      "Direct auction sourcing from USA, Canada, Europe & Dubai with full marine shipping and Douala Port customs clearance.",
  },
];

export const VEHICLE_INVENTORY: VehicleListing[] = [
  // SUVs & 4x4s
  {
    id: "toyota-rav4-xle-2019",
    category: "suvs",
    make: "Toyota",
    model: "RAV4",
    trim: "XLE AWD",
    year: 2019,
    priceXaf: 16800000,
    transmission: "Automatic",
    fuel: "Petrol",
    mileage: "64,200 km",
    drivetrain: "AWD",
    originBadge: "Foreign Used · Customs Cleared",
    featuredTag: "Most Requested",
    bookingKind: "test_drive",
    highlights: [
      "Reverse camera & blind-spot monitor",
      "Dual-zone climate control & sunroof",
      "Full Douala Port customs dossier ready",
    ],
  },
  {
    id: "toyota-prado-txl-2018",
    category: "suvs",
    make: "Toyota",
    model: "Land Cruiser Prado",
    trim: "TX-L 4WD",
    year: 2018,
    priceXaf: 31500000,
    transmission: "Automatic",
    fuel: "Diesel",
    mileage: "78,500 km",
    drivetrain: "Full-Time 4x4",
    originBadge: "Foreign Used · Clean Title",
    featuredTag: "Executive 4x4",
    bookingKind: "inspection",
    highlights: [
      "7-seater perforated leather interior",
      "Cool box, push-start & multi-terrain select",
      "150-point mechanical inspection certified",
    ],
  },
  {
    id: "honda-crv-touring-2020",
    category: "suvs",
    make: "Honda",
    model: "CR-V",
    trim: "Touring AWD",
    year: 2020,
    priceXaf: 18500000,
    transmission: "CVT Auto",
    fuel: "Petrol",
    mileage: "51,900 km",
    drivetrain: "AWD",
    originBadge: "Foreign Used · Customs Cleared",
    bookingKind: "test_drive",
    highlights: [
      "1.5L Turbo Eco engine with Apple CarPlay",
      "Hands-free power tailgate & LED headlamps",
      "Original factory paint, zero accident history",
    ],
  },
  {
    id: "lexus-rx350-fsport-2018",
    category: "suvs",
    make: "Lexus",
    model: "RX 350",
    trim: "F-Sport AWD",
    year: 2018,
    priceXaf: 25900000,
    transmission: "Automatic",
    fuel: "Petrol",
    mileage: "69,400 km",
    drivetrain: "AWD",
    originBadge: "Foreign Used · Buea Showroom",
    featuredTag: "Luxury Pick",
    bookingKind: "inspection",
    highlights: [
      "3.5L V6 silky power with ventilated leather seats",
      "Panoramic roof & Mark Levinson premium audio",
      "Complete VIN history & customs clearance",
    ],
  },

  // Compact & Executive Sedans
  {
    id: "toyota-corolla-se-2020",
    category: "sedans",
    make: "Toyota",
    model: "Corolla",
    trim: "SE Sport",
    year: 2020,
    priceXaf: 11200000,
    transmission: "Automatic",
    fuel: "Petrol",
    mileage: "58,300 km",
    drivetrain: "FWD",
    originBadge: "Foreign Used · Customs Cleared",
    featuredTag: "Best Value",
    bookingKind: "test_drive",
    highlights: [
      "Ultra-low fuel consumption (6.5L / 100km)",
      "Toyota Safety Sense & lane assist",
      "Ideal for Buea–Limbe–Douala daily commute",
    ],
  },
  {
    id: "toyota-camry-xse-2019",
    category: "sedans",
    make: "Toyota",
    model: "Camry",
    trim: "XSE Executive",
    year: 2019,
    priceXaf: 14900000,
    transmission: "Automatic",
    fuel: "Petrol",
    mileage: "62,100 km",
    drivetrain: "FWD",
    originBadge: "Foreign Used · Clean Title",
    bookingKind: "test_drive",
    highlights: [
      "Red-stitched sport leather & panoramic glass roof",
      "8-speed smooth automatic transmission",
      "Freshly serviced with synthetic oil & new tires",
    ],
  },
  {
    id: "mercedes-c300-amg-2018",
    category: "sedans",
    make: "Mercedes-Benz",
    model: "C300",
    trim: "AMG Line 4MATIC",
    year: 2018,
    priceXaf: 19200000,
    transmission: "Automatic",
    fuel: "Petrol",
    mileage: "71,000 km",
    drivetrain: "4MATIC AWD",
    originBadge: "Foreign Used · Customs Cleared",
    featuredTag: "German Precision",
    bookingKind: "inspection",
    highlights: [
      "9G-TRONIC transmission & Burmester surround sound",
      "Ambient cabin lighting & AMG alloy wheels",
      "Verified German/US export & customs clearance",
    ],
  },
  {
    id: "honda-accord-sport-2020",
    category: "sedans",
    make: "Honda",
    model: "Accord",
    trim: "Sport 1.5T",
    year: 2020,
    priceXaf: 15600000,
    transmission: "CVT Auto",
    fuel: "Petrol",
    mileage: "54,700 km",
    drivetrain: "FWD",
    originBadge: "Locally Registered · Clean File",
    bookingKind: "test_drive",
    highlights: [
      "Spacious executive cabin with paddle shifters",
      "Updated Cameroon registration & insurance ready",
      "Cold AC & pristine suspension for city/highway",
    ],
  },

  // Commercial & Pickup Trucks
  {
    id: "toyota-hilux-gd6-2019",
    category: "trucks",
    make: "Toyota",
    model: "Hilux",
    trim: "Double Cab 2.8 GD-6 4x4",
    year: 2019,
    priceXaf: 24500000,
    transmission: "Manual",
    fuel: "Diesel",
    mileage: "82,000 km",
    drivetrain: "4x4 Hi/Lo",
    originBadge: "Foreign Used · Customs Cleared",
    featuredTag: "Heavy Duty",
    bookingKind: "inspection",
    highlights: [
      "Rear differential lock & heavy-duty bed liner",
      "Built for South West plantations & rough terrain",
      "Complete customs certificate & chassis verification",
    ],
  },
  {
    id: "toyota-hilux-sr5-2017",
    category: "trucks",
    make: "Toyota",
    model: "Hilux",
    trim: "SR5 Auto 4x4",
    year: 2017,
    priceXaf: 20800000,
    transmission: "Automatic",
    fuel: "Diesel",
    mileage: "94,500 km",
    drivetrain: "4x4",
    originBadge: "Locally Registered · Verified",
    bookingKind: "test_drive",
    highlights: [
      "Factory roll bar, tow hitch & side steps",
      "Full service record & strong 2.4D-4D engine",
      "Immediate transfer of ownership in Buea",
    ],
  },
  {
    id: "ford-ranger-wildtrak-2019",
    category: "trucks",
    make: "Ford",
    model: "Ranger",
    trim: "Wildtrak 3.2 4x4",
    year: 2019,
    priceXaf: 21900000,
    transmission: "Automatic",
    fuel: "Diesel",
    mileage: "76,800 km",
    drivetrain: "4x4",
    originBadge: "Foreign Used · Customs Cleared",
    bookingKind: "inspection",
    highlights: [
      "Signature Wildtrak cabin with touchscreen nav",
      "3,500 kg towing capacity & hill descent control",
      "Zero rust chassis, inspected at Douala arrival",
    ],
  },

  // Pre-Order & Import Sourcing
  {
    id: "import-custom-suv-usa",
    category: "imports",
    make: "Custom Import",
    model: "USA / Canada SUV Sourcing",
    trim: "RAV4 · CR-V · Highlander · Lexus",
    year: 2021,
    priceXaf: 15500000,
    transmission: "Custom Spec",
    fuel: "Petrol / Hybrid",
    mileage: "Under 70,000 km",
    drivetrain: "AWD / 4x4",
    originBadge: "45–60 Days · Door-to-Buea",
    featuredTag: "Direct Auction",
    bookingKind: "pre_order",
    highlights: [
      "Live Carfax/VIN inspection before auction bid",
      "RoRo or container shipping to Douala Port",
      "Transparent itemized customs & clearance quote",
    ],
  },
  {
    id: "import-dubai-toyota-fleet",
    category: "imports",
    make: "Custom Import",
    model: "Dubai Gulf-Spec Toyota & Lexus",
    trim: "Prado · Hilux · Land Cruiser",
    year: 2022,
    priceXaf: 28000000,
    transmission: "Custom Spec",
    fuel: "Petrol / Hybrid",
    mileage: "0 – 45,000 km",
    drivetrain: "4x4",
    originBadge: "Gulf Spec · Heavy Duty AC",
    bookingKind: "pre_order",
    highlights: [
      "Tropicalized cooling systems ideal for Cameroon",
      "Video walkaround from our Dubai sourcing partners",
      "Full Douala customs & CEMAC plate registration",
    ],
  },
  {
    id: "import-europe-executive",
    category: "imports",
    make: "Custom Import",
    model: "European Executive & Compact",
    trim: "Mercedes · Toyota · Volkswagen",
    year: 2020,
    priceXaf: 12500000,
    transmission: "Custom Spec",
    fuel: "Diesel",
    mileage: "Under 85,000 km",
    drivetrain: "FWD / AWD",
    originBadge: "Antwerp / Brussels Direct",
    bookingKind: "pre_order",
    highlights: [
      "Fast 28-day maritime transit to Port of Douala",
      "Certified technical inspection prior to loading",
      "Milestone payment structure with legal contract",
    ],
  },
];

export function getVehicleById(id: string): VehicleListing | undefined {
  return VEHICLE_INVENTORY.find((v) => v.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))} XAF`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `MKA-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
