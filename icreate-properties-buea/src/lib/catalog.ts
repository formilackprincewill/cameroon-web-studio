export const BUSINESS_SLUG = "icreate-properties";
export const BUSINESS_NAME = "iCreate Properties & Car Rentals";
export const BUSINESS_SHORT_NAME = "iCreate Properties";
export const BUSINESS_LOCATION =
  "Molyko to Buea Town Road, Buea, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 74 15 74 30";
export const BUSINESS_PHONE_TEL = "+237674157430";
export const BUSINESS_WHATSAPP_NUMBER = "237674157430";
export const SAMPLE_TRACKING_CODE = "ICP-2026-4901";

export type ListingCategory = "apartments" | "student" | "commercial" | "fleet";

export interface CatalogItem {
  id: string;
  category: ListingCategory;
  bookingType: "viewing" | "rental";
  title: string;
  neighborhood: string;
  priceXaf: number;
  priceUnit: string;
  badge: string;
  image: string;
  specs: string[];
  description: string;
  featured?: boolean;
}

export const CATEGORY_TABS: Array<{
  id: ListingCategory;
  label: string;
  shortLabel: string;
  tagline: string;
}> = [
  {
    id: "apartments",
    label: "Modern Apartments & Homes",
    shortLabel: "Apartments & Homes",
    tagline:
      "Verified executive apartments, furnished residences, and family villas across Molyko, GRA, and Bonduma.",
  },
  {
    id: "student",
    label: "Student & UB Housing",
    shortLabel: "Student & UB Housing",
    tagline:
      "Safe, high-speed-ready studios and shared suites minutes from University of Buea main gate.",
  },
  {
    id: "commercial",
    label: "Commercial Offices & Land",
    shortLabel: "Offices & Land",
    tagline:
      "Prime Molyko–Buea Town commercial spaces and surveyor-verified titled plots ready for development.",
  },
  {
    id: "fleet",
    label: "Car Rental Fleet",
    shortLabel: "Car Rental Fleet",
    tagline:
      "Well-maintained 4x4 SUVs, executive sedans, and group vans for Buea, Limbe, and Douala airport transfers.",
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // 1. Modern Apartments & Homes
  {
    id: "apt-molyko-exec-2br",
    category: "apartments",
    bookingType: "viewing",
    title: "Executive 2-Bedroom Apartment",
    neighborhood: "Molyko – Buea Town Road",
    priceXaf: 185000,
    priceUnit: "/ month",
    badge: "Verified Title & Borehole",
    image: "/images/apartment.jpg",
    specs: ["2 Beds", "2 Baths", "Backup Power", "Gated Parking"],
    description:
      "Sunlit architectural living room, fitted kitchen with granite counters, 24/7 borehole water, and paved parking 2 minutes off Molyko main road.",
    featured: true,
  },
  {
    id: "apt-gra-villa-3br",
    category: "apartments",
    bookingType: "viewing",
    title: "Mount Cameroon View 3-Bedroom Villa",
    neighborhood: "GRA Buea",
    priceXaf: 380000,
    priceUnit: "/ month",
    badge: "Executive Residence",
    image: "/images/hero.jpg",
    specs: ["3 Beds", "3.5 Baths", "Private Garden", "24/7 Security"],
    description:
      "Serene diplomatic-grade compound in Government Residential Area featuring manicured lawns, inverter backup, and panoramic mountain air.",
  },
  {
    id: "apt-bonduma-furnished-1br",
    category: "apartments",
    bookingType: "viewing",
    title: "Fully Furnished 1-Bedroom Residence",
    neighborhood: "Bonduma Gate",
    priceXaf: 220000,
    priceUnit: "/ month",
    badge: "Move-In Ready",
    image: "/images/apartment.jpg",
    specs: ["1 Bed", "Smart TV & Wi-Fi", "AC", "Short / Long Stay"],
    description:
      "Ideal for visiting consultants, diaspora guests, and NGO staff. Contemporary furnishings, equipped kitchenette, and serene courtyard.",
  },
  {
    id: "apt-mile17-duplex-4br",
    category: "apartments",
    bookingType: "viewing",
    title: "Contemporary 4-Bedroom Family Duplex",
    neighborhood: "Mile 17 – Clerks Quarters Axis",
    priceXaf: 450000,
    priceUnit: "/ month",
    badge: "New Build",
    image: "/images/hero.jpg",
    specs: ["4 Beds", "4 Baths", "Boys Quarters", "CCTV Compound"],
    description:
      "Spacious dual-level residence with modern cabinetry, laundry room, ample parking for 3 vehicles, and quick highway access to Limbe and Douala.",
  },

  // 2. Student & UB Housing
  {
    id: "stu-ub-gate-studio",
    category: "student",
    bookingType: "viewing",
    title: "UB Junction Modern Studio",
    neighborhood: "Molyko – 4 mins to UB Gate",
    priceXaf: 55000,
    priceUnit: "/ month",
    badge: "UB Student Favorite",
    image: "/images/apartment.jpg",
    specs: ["Self-Contained", "Tiled Floor", "Borehole", "Secured Gate"],
    description:
      "Clean, quiet student studio with private bath, kitchenette nook, study desk space, and caretaker on-site along Molyko corridor.",
    featured: true,
  },
  {
    id: "stu-checkpoint-suite",
    category: "student",
    bookingType: "viewing",
    title: "Executive Student Studio with Balcony",
    neighborhood: "Checkpoint Molyko",
    priceXaf: 75000,
    priceUnit: "/ month",
    badge: "Solar Hallway Lights",
    image: "/images/apartment.jpg",
    specs: ["Large Room", "Private Balcony", "Wardrobe", "Water 24/7"],
    description:
      "Spacious tiled studio with fitted wardrobe, bright natural ventilation, and fast access to Silicon Mountain tech hubs and eateries.",
  },
  {
    id: "stu-sandpit-shared-2br",
    category: "student",
    bookingType: "viewing",
    title: "2-Room Shared Student Apartment",
    neighborhood: "Sandpit – Molyko",
    priceXaf: 110000,
    priceUnit: "/ month",
    badge: "Ideal for Roommates",
    image: "/images/hero.jpg",
    specs: ["2 Rooms", "Shared Lounge", "Kitchen", "Fenced Yard"],
    description:
      "Affordable two-bedroom student flat designed for roommates seeking quiet study space, reliable water, and transparent yearly lease terms.",
  },

  // 3. Commercial Offices & Land
  {
    id: "com-molyko-office-suite",
    category: "commercial",
    bookingType: "viewing",
    title: "Prime Commercial Office Suite (85m²)",
    neighborhood: "Molyko – Buea Town Road",
    priceXaf: 250000,
    priceUnit: "/ month",
    badge: "Main Road Frontage",
    image: "/images/hero.jpg",
    specs: ["85m² Floor", "Reception + 2 Offices", "Fiber Ready", "Parking"],
    description:
      "High-visibility executive office space directly along the Molyko–Buea Town commercial artery. Ideal for tech firms, NGOs, or consultancies.",
    featured: true,
  },
  {
    id: "com-bolifamba-land-500",
    category: "commercial",
    bookingType: "viewing",
    title: "500m² Titled Residential Plot",
    neighborhood: "Bolifamba – Mile 16",
    priceXaf: 9500000,
    priceUnit: "total price",
    badge: "Land Certificate Verified",
    image: "/images/hero.jpg",
    specs: ["500m² Flat Terrain", "Road Access", "Electricity", "Titled"],
    description:
      "Surveyor-verified, dispute-free building plot with clear road access and electricity poles already on site. Full dossier available at our office.",
  },
  {
    id: "com-bokwango-land-1000",
    category: "commercial",
    bookingType: "viewing",
    title: "1,000m² Investment Plot (2 Lots)",
    neighborhood: "Bokwango – Buea",
    priceXaf: 18500000,
    priceUnit: "total price",
    badge: "Diaspora Ready",
    image: "/images/apartment.jpg",
    specs: ["1,000m²", "Mountain View", "Notary Support", "Clear Title"],
    description:
      "Prime double plot suited for a boutique apartment block or private estate. Assisted site inspection and legal due diligence included.",
  },

  // 4. Car Rental Fleet
  {
    id: "car-prado-txl-4x4",
    category: "fleet",
    bookingType: "rental",
    title: "Toyota Land Cruiser Prado TX-L",
    neighborhood: "Buea • Limbe • Douala Airport",
    priceXaf: 65000,
    priceUnit: "/ day",
    badge: "Executive 4x4 SUV",
    image: "/images/hero.jpg",
    specs: ["7 Seats", "Automatic 4x4", "Full AC", "Chauffeur Optional"],
    description:
      "Flagship executive SUV for corporate delegations, weddings, diplomatic visits, and smooth Douala International Airport pickups.",
    featured: true,
  },
  {
    id: "car-rav4-awd",
    category: "fleet",
    bookingType: "rental",
    title: "Toyota RAV4 AWD Crossover",
    neighborhood: "Buea & South West Region",
    priceXaf: 40000,
    priceUnit: "/ day",
    badge: "Most Booked",
    image: "/images/hero.jpg",
    specs: ["5 Seats", "Automatic AWD", "Cold AC", "Fuel Efficient"],
    description:
      "Built for Buea's mountain terrain and inter-city drives to Limbe or Kumba. Immaculately serviced with comprehensive insurance.",
  },
  {
    id: "car-corolla-sedan",
    category: "fleet",
    bookingType: "rental",
    title: "Toyota Corolla Executive Sedan",
    neighborhood: "Molyko – Buea Town Dispatch",
    priceXaf: 28000,
    priceUnit: "/ day",
    badge: "Daily Business Rate",
    image: "/images/apartment.jpg",
    specs: ["5 Seats", "Automatic", "Ice-Cold AC", "Self-Drive / Driver"],
    description:
      "Clean, economical city sedan ideal for business errands, property tours, university visits, and comfortable daily commuting.",
  },
  {
    id: "car-hiace-14-van",
    category: "fleet",
    bookingType: "rental",
    title: "Toyota Hiace 14-Seater Executive Van",
    neighborhood: "Regional & Airport Transfers",
    priceXaf: 75000,
    priceUnit: "/ day",
    badge: "Group & NGO Transport",
    image: "/images/hero.jpg",
    specs: ["14 Seats", "Dual AC", "Luggage Space", "Pro Chauffeur Included"],
    description:
      "Reliable group transport for church delegations, corporate retreats, wedding guests, and NGO field missions across Cameroon.",
  },
];

export const CHAUFFEUR_DAILY_FEE_XAF = 10000;

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `ICP-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
