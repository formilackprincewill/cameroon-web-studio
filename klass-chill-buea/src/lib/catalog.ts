export const BUSINESS_SLUG = "klass-chill" as const;

export const LOUNGE_PROFILE = {
  name: "Klass Chill",
  tagline: "Buea's Nature-Inspired Grill, Cocktail Bar & Entertainment Lounge",
  rating: "4.7",
  ratingRange: "4.6–4.7 ★",
  locationShort: "Malingo Street, Molyko, Buea",
  locationFull: "Untarred Malingo Street, Molyko, Buea, South West Region, Cameroon",
  whatsappDisplay: "+237 6 53 23 85 44",
  whatsappRaw: "237653238544",
  altPhoneDisplay: "+237 6 54 85 50 07",
  altPhoneRaw: "237654855007",
  hours: [
    { days: "Tuesday – Saturday", time: "9:00 AM – 11:00 PM" },
    { days: "Sunday", time: "10:00 AM – 11:00 PM" },
    { days: "Monday", time: "Closed (Deep Clean & Prep)" },
  ],
  sampleBookingCode: "KLC-2026-2201",
  demoPin: "2370",
} as const;

export type MenuCategory = "grill" | "local" | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  categoryLabel: string;
  priceXaf: number;
  badge?: string;
  description: string;
  prepTime: string;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "grill-chicken-plantains",
    name: "Charcoal-Grilled Chicken & Fried Plantains",
    category: "grill",
    categoryLabel: "Charcoal Grill",
    priceXaf: 4500,
    badge: "House Favorite",
    description:
      "Slow-smoked Molyko herb-marinated half chicken off the live charcoal grill, served with golden dodo plantains and house piment.",
    prepTime: "20–25 min",
  },
  {
    id: "grill-pork-brochettes",
    name: "Grilled Pork & Spiced Brochettes",
    category: "grill",
    categoryLabel: "Charcoal Grill",
    priceXaf: 5000,
    badge: "Bestseller",
    description:
      "Char-seared pork cuts and flame-kissed spiced soya brochettes glazed with country-pepper reduction and crisp red onions.",
    prepTime: "20–25 min",
  },
  {
    id: "whole-grilled-fish",
    name: "Whole Grilled Fish & Potatoes",
    category: "grill",
    categoryLabel: "Charcoal Grill",
    priceXaf: 6000,
    badge: "Chef's Grill",
    description:
      "Fresh whole tilapia/bar stuffed with green Cameroon aromatics, grilled over embers and plated with seasoned fried potatoes.",
    prepTime: "25–30 min",
  },
  {
    id: "traditional-ndole",
    name: "Traditional Ndolé with Beef & Plantains",
    category: "local",
    categoryLabel: "Local Favorites",
    priceXaf: 4000,
    badge: "Buea Classic",
    description:
      "Velvety bitterleaf stew simmered with roasted groundnuts, tender braised beef, and sweet ripe plantains.",
    prepTime: "15–20 min",
  },
  {
    id: "klass-bouillon-pot",
    name: "Klass Local Bouillon Pot",
    category: "local",
    categoryLabel: "Local Favorites",
    priceXaf: 4500,
    description:
      "Aromatic Cameroonian pepper-soup bouillon infused with njangsa, country spices, and tender cuts — ideal for cool Buea evenings.",
    prepTime: "15–20 min",
  },
  {
    id: "signature-cocktail",
    name: "Signature House Cocktail",
    category: "drinks",
    categoryLabel: "Cocktails & Shots",
    priceXaf: 3500,
    badge: "Bar Craft",
    description:
      "Hand-shaken botanical citrus & tropical passion fruit fusion finished with fresh Buea mint and spiced ember syrup.",
    prepTime: "5–8 min",
  },
  {
    id: "party-shots-flight",
    name: "Party Shots Flight (6 Shots)",
    category: "drinks",
    categoryLabel: "Cocktails & Shots",
    priceXaf: 8000,
    badge: "Karaoke Hit",
    description:
      "Six-shot celebratory wooden flight — mixed tropical rum, spiced ginger, and electric citrus shooters for the whole table.",
    prepTime: "5 min",
  },
] as const;

export interface LoungeTablePackage {
  id: string;
  name: string;
  priceXaf: number;
  priceLabel: string;
  minGuests: number;
  maxGuests: number;
  guestsLabel: string;
  highlight: string;
  perks: readonly string[];
}

export const LOUNGE_TABLES: readonly LoungeTablePackage[] = [
  {
    id: "cozy-nature-table",
    name: "Cozy Nature Table & Board Games (2–4 Guests)",
    priceXaf: 0,
    priceLabel: "0 XAF Deposit",
    minGuests: 2,
    maxGuests: 4,
    guestsLabel: "2–4 Guests",
    highlight: "Garden Deck",
    perks: [
      "Zero reservation deposit required",
      "Complimentary Giant Jenga, Ludo & card deck",
      "Full grill & signature cocktail table service",
    ],
  },
  {
    id: "vip-karaoke-vr-table",
    name: "Weekend Karaoke & VR Lounge VIP Table (6 Guests)",
    priceXaf: 30000,
    priceLabel: "30,000 XAF Table Credit",
    minGuests: 2,
    maxGuests: 6,
    guestsLabel: "Up to 6 Guests",
    highlight: "Most Popular",
    perks: [
      "100% redeemable as grill, cocktails & shots credit",
      "Priority weekend karaoke stage queue & wireless mics",
      "Dedicated VR headset session pass for your crew",
    ],
  },
  {
    id: "birthday-group-booth",
    name: "Birthday & Group Chill Booth (10–14 Guests)",
    priceXaf: 60000,
    priceLabel: "60,000 XAF Credit",
    minGuests: 6,
    maxGuests: 14,
    guestsLabel: "10–14 Guests",
    highlight: "VIP Celebration",
    perks: [
      "60,000 XAF full food & bottle/cocktail credit",
      "Private twilight plush booth with dedicated host",
      "Birthday karaoke shoutout & complimentary sparkler setup",
    ],
  },
] as const;

export interface DeliveryZone {
  id: string;
  label: string;
  fulfillmentType: "pickup" | "delivery";
  feeXaf: number;
  eta: string;
}

export const DELIVERY_ZONES: readonly DeliveryZone[] = [
  {
    id: "pickup-malingo",
    label: "Pickup at Klass Chill (Malingo Street, Molyko)",
    fulfillmentType: "pickup",
    feeXaf: 0,
    eta: "Ready in 20–25 min",
  },
  {
    id: "delivery-molyko",
    label: "Molyko · UB Junction · Dirty South · Check Point",
    fulfillmentType: "delivery",
    feeXaf: 500,
    eta: "25–35 min",
  },
  {
    id: "delivery-mile17",
    label: "Mile 17 · Sandpit · Bomaka · Great Soppo",
    fulfillmentType: "delivery",
    feeXaf: 1000,
    eta: "35–45 min",
  },
  {
    id: "delivery-gra",
    label: "Clerks Quarters · GRA · Buea Town · Bokwango",
    fulfillmentType: "delivery",
    feeXaf: 1200,
    eta: "40–50 min",
  },
] as const;

export const MENU_ITEM_MAP = new Map<string, MenuItem>(
  MENU_ITEMS.map((item) => [item.id, item])
);

export const LOUNGE_TABLE_MAP = new Map<string, LoungeTablePackage>(
  LOUNGE_TABLES.map((table) => [table.id, table])
);

export const DELIVERY_ZONE_MAP = new Map<string, DeliveryZone>(
  DELIVERY_ZONES.map((zone) => [zone.id, zone])
);

export function findMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEM_MAP.get(id);
}

export function findTableById(id: string): LoungeTablePackage | undefined {
  return LOUNGE_TABLE_MAP.get(id);
}

export function findDeliveryZoneById(id: string): DeliveryZone | undefined {
  return DELIVERY_ZONE_MAP.get(id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${LOUNGE_PROFILE.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export function getDefaultScheduleDate(): string {
  const now = new Date();
  // If today is Monday (closed), default to Tuesday
  if (now.getDay() === 1) {
    now.setDate(now.getDate() + 1);
  }
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
