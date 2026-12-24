export const BUSINESS_SLUG = "network-lounge" as const;

export const BUSINESS_INFO = {
  name: "Network Restaurant & Lounge",
  shortName: "Network Lounge",
  tagline: "Upscale Charcoal Grill, Cocktail Bar & Chic Air-Conditioned Lounge in Molyko",
  rating: 4.6,
  ratingLabel: "4.6 ★",
  locationShort: "Chief Street, Opposite NFC Bank, Molyko, Buea",
  locationFull:
    "Entrance of Chief Street, Opposite NFC Bank (Adjacent to Main Palace), Molyko, Buea, South West Region, Cameroon",
  city: "Molyko, Buea",
  region: "South West Region, Cameroon",
  whatsappDisplay: "+237 6 73 65 45 54",
  whatsappE164: "237673654554",
  whatsappUrl: "https://wa.me/237673654554",
  secondaryPhoneDisplay: "+237 6 74 81 92 35",
  secondaryPhoneHref: "tel:+237674819235",
  primaryPhoneHref: "tel:+237673654554",
  hoursDisplay: "Open Daily 11:00 AM – 12:00 AM",
  deliveryHoursDisplay: "Molyko Delivery from 9:30 AM",
  demoCodes: ["NET-2026-1601", "NET-2026-1602"] as const,
} as const;

export type MenuCategory = "charcoal-grill" | "platters" | "cocktails-bottles";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  priceXaf: number;
  description: string;
  badge?: string;
  prepTime: string;
  spiceNote?: string;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "whole-fish-plantains",
    name: "Charcoal-Grilled Whole Fish & Fried Plantains",
    category: "charcoal-grill",
    categoryLabel: "Charcoal Grill",
    priceXaf: 6500,
    description:
      "Fresh whole tilapia marinated in Buea ginger, garlic, white pepper & country herbs, slow-seared over live hardwood charcoal with golden fried plantains and house piment.",
    badge: "House Signature",
    prepTime: "25–30 min",
    spiceNote: "House piment on side",
  },
  {
    id: "grilled-chicken-fried-rice",
    name: "Signature Grilled Chicken & Fried Rice",
    category: "charcoal-grill",
    categoryLabel: "Charcoal Grill",
    priceXaf: 5500,
    description:
      "Flame-kissed half chicken glazed in smoky ember marinade, paired with fragrant Cameroonian spiced fried rice and crisp garden slaw.",
    badge: "Guest Favorite",
    prepTime: "20–25 min",
    spiceNote: "Mild smoky glaze",
  },
  {
    id: "grilled-gambas-potatoes",
    name: "Grilled Gambas & Spiced Potatoes",
    category: "charcoal-grill",
    categoryLabel: "Charcoal Grill",
    priceXaf: 9500,
    description:
      "Jumbo coastal prawns brushed with charred citrus-garlic butter, flame-grilled to perfection and served alongside herb-roasted spiced potatoes.",
    badge: "Chef Reserve",
    prepTime: "20 min",
    spiceNote: "Garlic-citrus herb",
  },
  {
    id: "pork-beef-brochettes",
    name: "Pork & Beef Brochettes Platter",
    category: "platters",
    categoryLabel: "BBQ Platters",
    priceXaf: 5000,
    description:
      "Skewers of tender suya-dusted beef and smoky charcoal pork belly seared over glowing embers with charred onions, peppers, and peppercorn dip.",
    prepTime: "18–22 min",
    spiceNote: "Medium suya spice",
  },
  {
    id: "network-mixed-grill-feast",
    name: "Network Mixed Grill Feast (For 2)",
    category: "platters",
    categoryLabel: "BBQ Platters",
    priceXaf: 14000,
    description:
      "Our showstopping sharing board for two: charcoal grilled chicken, pork & beef brochettes, grilled sausages, caramelized fried plantains, crispy fries, and dual house sauces.",
    badge: "Best for Sharing",
    prepTime: "30–35 min",
    spiceNote: "Dual sauces included",
  },
  {
    id: "grilled-sausages-fries",
    name: "Grilled Sausages & Crispy Fries",
    category: "platters",
    categoryLabel: "BBQ Platters",
    priceXaf: 4500,
    description:
      "Savory charcoal-charred gourmet sausages served hot with double-cooked sea-salt crispy fries and smoky barbecue dipping sauce.",
    prepTime: "15 min",
    spiceNote: "Mild & smoky",
  },
  {
    id: "signature-house-cocktail",
    name: "Signature House Cocktail",
    category: "cocktails-bottles",
    categoryLabel: "Cocktails & Bar",
    priceXaf: 4000,
    description:
      "Handcrafted by our Chief Street mixologists—choose Midnight Ember Rum Punch, Passionfruit Mojito, or Spiced Hibiscus Negroni over crystal ice.",
    badge: "Mixologist Craft",
    prepTime: "5 min",
  },
  {
    id: "premium-bottle-service",
    name: "Premium Wine / Whiskey Bottle Service",
    category: "cocktails-bottles",
    categoryLabel: "Cocktails & Bar",
    priceXaf: 25000,
    description:
      "Chilled reserve red/white wine or aged single-malt/blended whiskey presentation complete with ice bucket, fresh lime, mixers, and dedicated lounge glassware.",
    badge: "VIP Bar",
    prepTime: "Immediate",
  },
] as const;

export interface VipTablePackage {
  id: string;
  name: string;
  guestsRange: string;
  minGuests: number;
  maxGuests: number;
  creditXaf: number;
  creditLabel: string;
  description: string;
  perks: readonly string[];
  featured?: boolean;
}

export const VIP_TABLE_PACKAGES: readonly VipTablePackage[] = [
  {
    id: "chic-indoor-ac-table",
    name: "Chic Indoor AC Table (2–4 Guests)",
    guestsRange: "2–4 Guests",
    minGuests: 1,
    maxGuests: 4,
    creditXaf: 0,
    creditLabel: "0 XAF deposit",
    description:
      "Intimate climate-controlled dining table inside our warmly lit Chief Street lounge—ideal for date nights, executive lunches, and relaxed charcoal-grill dinners.",
    perks: [
      "Air-conditioned indoor dining room",
      "Zero upfront deposit required",
      "Full charcoal grill & cocktail menu access",
      "Complimentary priority seating hold (15 min)",
    ],
  },
  {
    id: "vip-ac-lounge-table",
    name: "VIP Air-Conditioned Lounge Table (6–8 Guests)",
    guestsRange: "6–8 Guests",
    minGuests: 4,
    maxGuests: 8,
    creditXaf: 35000,
    creditLabel: "35,000 XAF bottle/grill credit",
    description:
      "Plush leather lounge banquette in the heart of our evening music zone, with 100% of your 35,000 XAF credit applied directly toward bottles, cocktails, or mixed grill platters.",
    perks: [
      "Full 35,000 XAF redeemable on bottles & grill",
      "Dedicated VIP server & chilled glassware setup",
      "Prime acoustic ambiance in the AC lounge",
      "Express charcoal kitchen priority",
    ],
    featured: true,
  },
  {
    id: "private-celebration-booth",
    name: "Private Celebration & Group Booth (10–15 Guests)",
    guestsRange: "10–15 Guests",
    minGuests: 8,
    maxGuests: 15,
    creditXaf: 75000,
    creditLabel: "75,000 XAF credit",
    description:
      "Reserved flagship corner booth designed for birthdays, graduation toasts, corporate after-work mixers, and private Buea celebrations with full bottle & platter service.",
    perks: [
      "Full 75,000 XAF redeemable toward feast & bottles",
      "Semi-private velvet booth seating up to 15",
      "Dedicated host & celebratory presentation",
      "Pre-order grill platters ready upon arrival",
    ],
  },
] as const;

export const MOLYKO_NEIGHBORHOODS = [
  "Chief Street / NFC Bank Axis",
  "UB Junction & University of Buea",
  "Molyko Omnisport / Check Point",
  "Bonduma & Mile 17",
  "Sandpit & Dirty South",
  "Great Soppo / Clerks Quarters",
  "GRA Buea & Bokwango",
] as const;

export const MENU_BY_ID = new Map<string, MenuItem>(
  MENU_ITEMS.map((item) => [item.id, item])
);

export const VIP_TABLE_BY_ID = new Map<string, VipTablePackage>(
  VIP_TABLE_PACKAGES.map((pkg) => [pkg.id, pkg])
);

export function formatXAF(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toLocaleString("en-US")} XAF`;
}

export function generateBookingCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `NET-2026-${randomPart}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
