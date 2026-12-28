export const BUSINESS_NAME = "Kumba Foods & Services Ltd";
export const BUSINESS_SHORT_NAME = "Kumba Foods";
export const BUSINESS_SLUG = "kumba-foods";
export const BUSINESS_LOCATION = "Kumba, Meme Division, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 93 44 40 44";
export const BUSINESS_WHATSAPP_NUMBER = "237693444044";
export const BUSINESS_EMAIL = "kumbafs@protonmail.com";
export const SAMPLE_TRACKING_CODE = "KFS-2026-4101";

export type CatalogCategoryId = "seafood" | "staples" | "packs" | "bulk";

export interface CatalogCategory {
  id: CatalogCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface CatalogItem {
  id: string;
  category: CatalogCategoryId;
  name: string;
  unit: string;
  priceXaf: number;
  origin: string;
  description: string;
  badge?: string;
}

export type DeliveryZoneId =
  | "kumba_pickup"
  | "kumba_delivery"
  | "buea_limbe"
  | "douala";

export interface DeliveryZone {
  id: DeliveryZoneId;
  label: string;
  eta: string;
  feeXaf: number;
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "kumba_pickup",
    label: "Kumba Depot Pickup (Fiango / Town)",
    eta: "Same-day pickup (2–3 hrs)",
    feeXaf: 0,
  },
  {
    id: "kumba_delivery",
    label: "Kumba Town Doorstep Delivery",
    eta: "Same-day dispatch",
    feeXaf: 1500,
  },
  {
    id: "buea_limbe",
    label: "Buea / Limbe / Mutengene Dispatch",
    eta: "Next-day agency or doorstep",
    feeXaf: 4000,
  },
  {
    id: "douala",
    label: "Douala Express Supply Corridor",
    eta: "24–48 hrs scheduled delivery",
    feeXaf: 5500,
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: "seafood",
    label: "Fresh & Smoked Seafood / Crayfish",
    shortLabel: "Seafood & Crayfish",
    description:
      "Hand-sorted, sand-free Ndian & Bakassi crayfish, kiln-smoked bonga, and dried stockfish cleaned for home and export kitchens.",
  },
  {
    id: "staples",
    label: "Palm Oil & Local Staples",
    shortLabel: "Palm Oil & Staples",
    description:
      "First-press unrefined Meme red palm oil, sun-cured egusi, garri, plantain flour, and forest spices straight from South West farmers.",
  },
  {
    id: "packs",
    label: "Family & Diaspora Supply Packs",
    shortLabel: "Family & Diaspora Packs",
    description:
      "Curated monthly household hampers and vacuum-sealed diaspora parcels delivered reliably to loved ones in Kumba, Buea, or Douala.",
  },
  {
    id: "bulk",
    label: "Bulk & Catering Supplies",
    shortLabel: "Bulk & Catering",
    description:
      "Wholesale sacks, 20L oil drums, and event-scale provision lots for restaurants, boarding schools, NGOs, and traditional ceremonies.",
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  // Fresh & Smoked Seafood / Crayfish
  {
    id: "kfs-crayfish-1kg",
    category: "seafood",
    name: "Premium Sun-Dried Crayfish (Sand-Free)",
    unit: "1 kg sealed pouch",
    priceXaf: 9500,
    origin: "Ndian / Idenau Coast",
    description:
      "Whole golden-pink crayfish, double-sieved and hand-picked to remove shells and grit. Ready for eru, ndolé, and okro.",
    badge: "Best Seller",
  },
  {
    id: "kfs-crayfish-paint",
    category: "seafood",
    name: "Whole Crayfish Paint Bucket (4L Measure)",
    unit: "4L food-grade bucket",
    priceXaf: 26000,
    origin: "Bakassi / Rio del Rey",
    description:
      "Generous household measure of aromatic whole crayfish sealed in an airtight food-grade bucket for long pantry shelf life.",
  },
  {
    id: "kfs-smoked-bonga",
    category: "seafood",
    name: "Kiln-Smoked Bonga Fish (Cleaned Pack)",
    unit: "1.5 kg pack (8–10 pcs)",
    priceXaf: 8500,
    origin: "Limbe Smokehouses",
    description:
      "Firm, naturally wood-smoked coastal bonga fish with rich savory aroma—ideal for pepper soup, egusi, and banga.",
  },
  {
    id: "kfs-smoked-catfish",
    category: "seafood",
    name: "Dried Smoked Catfish (Coiled Whole)",
    unit: "1 kg pack (5–6 pcs)",
    priceXaf: 12500,
    origin: "Meme River Basin",
    description:
      "Slow-smoked freshwater catfish cleaned and gutted before drying. Zero bitter residue, deep authentic flavor.",
    badge: "Chef Pick",
  },
  {
    id: "kfs-stockfish-cuts",
    category: "seafood",
    name: "Selected Stockfish Cuts (Okporoko)",
    unit: "1 kg assorted cuts",
    priceXaf: 16500,
    origin: "Imported Grade A",
    description:
      "Thick, meaty cod cuts trimmed and portioned for traditional Cameroonian soups, celebrations, and family Sunday pots.",
  },

  // Palm Oil & Local Staples
  {
    id: "kfs-palm-oil-5l",
    category: "staples",
    name: "First-Press Red Palm Oil (Zero Additives)",
    unit: "5L sealed jerrycan",
    priceXaf: 7500,
    origin: "Kumba – Mbonge Road Mills",
    description:
      "Vibrant, low-acid virgin red palm oil milled from freshly harvested Meme palm fruit. Rich in aroma and naturally settled.",
    badge: "Farm Direct",
  },
  {
    id: "kfs-egusi-2kg",
    category: "staples",
    name: "Hand-Peeled White Egusi Seeds",
    unit: "2 kg zip-sealed pack",
    priceXaf: 7000,
    origin: "Konye & Tombel Farms",
    description:
      "Plump, sun-dried melon seeds thoroughly winnowed and free of husks—grinds smoothly into creamy egusi pudding or soup.",
  },
  {
    id: "kfs-garri-yellow-5kg",
    category: "staples",
    name: "Crispy Palm-Oil Yellow Garri",
    unit: "5 kg woven sack",
    priceXaf: 5500,
    origin: "Meme Cassava Co-op",
    description:
      "Lightly fermented, evenly toasted cassava granules with a mild tangy finish. Swells cleanly for water fufu or soaking.",
  },
  {
    id: "kfs-njansa-bushmango",
    category: "staples",
    name: "Forest Spice Duo: Njansa & Ogbono (Bush Mango)",
    unit: "500g Njansa + 500g Ogbono",
    priceXaf: 9000,
    origin: "South West Forest Belt",
    description:
      "Fresh-crop aromatic njansa kernels paired with high-draw ogbono seeds, sorted and moisture-checked before packing.",
  },
  {
    id: "kfs-eru-dried-bundle",
    category: "staples",
    name: "Shredded & Sun-Dried Eru Leaves",
    unit: "500g export-grade pack",
    priceXaf: 6500,
    origin: "Manyu & Meme Forest",
    description:
      "Finely sliced wild Gnetum africanum leaves washed and shade-dried to preserve deep green color and tender texture.",
  },

  // Family & Diaspora Supply Packs
  {
    id: "kfs-family-monthly-box",
    category: "packs",
    name: "Kumba Family Monthly Pantry Box",
    unit: "Complete 10-item household bundle",
    priceXaf: 48500,
    origin: "Curated in Kumba",
    description:
      "Includes 25kg perfumed rice, 5L red palm oil, 2L vegetable oil, 5kg yellow garri, 1kg crayfish, 2kg egusi, smoked bonga, and seasoning essentials.",
    badge: "Most Popular",
  },
  {
    id: "kfs-diaspora-care-hamper",
    category: "packs",
    name: "Diaspora Parents Care Hamper (With Delivery Proof)",
    unit: "Premium 12-item family box",
    priceXaf: 72000,
    origin: "Kumba / Buea / Douala",
    description:
      "Order from abroad for your parents or family in Cameroon. Includes staple rice, palm oil, crayfish, stockfish, milk, tea, oats, and WhatsApp photo proof on delivery.",
    badge: "Diaspora Favorite",
  },
  {
    id: "kfs-student-buea-pack",
    category: "packs",
    name: "University Student Monthly Provision Pack",
    unit: "Compact 8-item bundle",
    priceXaf: 29500,
    origin: "Buea & Kumba Delivery",
    description:
      "Tailored for UB & Kumba students: 10kg rice, 5kg garri, 2L cooking oil, crayfish, sardine pack, spaghetti, beans, and groundnut paste.",
  },
  {
    id: "kfs-export-vacuum-kit",
    category: "packs",
    name: "Travel & Diaspora Vacuum-Sealed Agro Kit",
    unit: "6 kg luggage-ready box",
    priceXaf: 42000,
    origin: "Export-Sorted in Kumba",
    description:
      "Odor-locked double-vacuum packs of crayfish, dried eru, egusi, njansa, ogbono, and smoked catfish—ready for international travel.",
  },

  // Bulk & Catering Supplies
  {
    id: "kfs-palm-oil-20l",
    category: "bulk",
    name: "Wholesale Red Palm Oil Drum (20 Liters)",
    unit: "20L heavy-duty jerrycan",
    priceXaf: 27500,
    origin: "Meme Agro Mills",
    description:
      "Consistent restaurant-grade first-press palm oil with tamper-evident seal. Ideal for hotels, chop-houses, and caterers.",
    badge: "Wholesale Rate",
  },
  {
    id: "kfs-rice-50kg",
    category: "bulk",
    name: "Premium Long-Grain Perfumed Rice (50 kg)",
    unit: "50 kg full sack",
    priceXaf: 31500,
    origin: "Douala Port Verified",
    description:
      "Clean, low-broken aromatic white rice stocked fresh in our Kumba warehouse for households, schools, and catering events.",
  },
  {
    id: "kfs-crayfish-wholesale-bag",
    category: "bulk",
    name: "Catering & Retailer Crayfish Sack (5 kg)",
    unit: "5 kg lined wholesale sack",
    priceXaf: 44000,
    origin: "Ndian Direct Supply",
    description:
      "Sorted Grade-A whole crayfish priced for restaurants, food vendors, and regional resellers across South West & Littoral.",
  },
  {
    id: "kfs-event-catering-lot",
    category: "bulk",
    name: "Traditional Ceremony & Event Provision Lot",
    unit: "Feeds 150–200 guests",
    priceXaf: 165000,
    origin: "Kumba Warehouse Dispatch",
    description:
      "2× 50kg rice, 20L palm oil, 20L refined oil, 3kg crayfish, 5kg egusi, 3kg stockfish, and spice lot delivered straight to your venue.",
    badge: "Event Bundle",
  },
];

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.id === id);
}

export function getDeliveryZoneById(id: DeliveryZoneId): DeliveryZone {
  return DELIVERY_ZONES.find((zone) => zone.id === id) ?? DELIVERY_ZONES[0];
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `KFS-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
