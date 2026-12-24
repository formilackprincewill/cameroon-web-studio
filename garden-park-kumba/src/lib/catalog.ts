export const BUSINESS_SLUG = "garden-park" as const;
export const BUSINESS_NAME = "Garden Park Restaurant";
export const WHATSAPP_NUMBER = "237674788511";
export const WHATSAPP_DISPLAY = "+237 6 74 78 85 11";
export const WHATSAPP_URL = "https://wa.me/237674788511";
export const LOCATION_SHORT = "Beside Post Office, Kumba Town";
export const LOCATION_FULL =
  "Beside the Post Office, Kumba Town, South West Region, Cameroon";
export const HOURS_SHORT = "Open Daily 6:00 AM – 11:00 PM";
export const HOURS_FULL =
  "Open Daily (Mon–Sun) · 6:00 AM – 11:00 PM · Breakfast, Lunch, Dinner & Evening Al Fresco Dining";
export const DEMO_TRACKING_CODE = "GPR-2026-2901";

export type RecordKind = "order" | "event";

export interface MenuItem {
  id: string;
  name: string;
  priceXaf: number;
  recordKind: RecordKind;
  category: "Dining & Takeaway" | "Group Table" | "Event & Catering";
  tag: string;
  servingNote: string;
  description: string;
  featured?: boolean;
}

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: "jollof-grilled-chicken",
    name: "Spicy Cameroonian Jollof Rice & Grilled Chicken",
    priceXaf: 3000,
    recordKind: "order",
    category: "Dining & Takeaway",
    tag: "House Favorite",
    servingNote: "Single Plate · Lunch & Dinner",
    description:
      "Fragrant smoky Jollof rice simmered with fresh Kumba tomatoes and aromatic spices, paired with flame-grilled marinated chicken and crisp garden slaw.",
    featured: true,
  },
  {
    id: "charcoal-grilled-meat",
    name: "Charcoal-Grilled Beef / Pork & Fried Plantains",
    priceXaf: 4000,
    recordKind: "order",
    category: "Dining & Takeaway",
    tag: "Open-Flame Grill",
    servingNote: "Single Plate · Suya Spiced",
    description:
      "Tender cuts of beef or pork seared over live wood charcoal with signature pepper-spice rub, served alongside caramelized sweet fried plantains.",
    featured: true,
  },
  {
    id: "roasted-fish-potatoes",
    name: "Fresh Roasted Fish & Spiced Potatoes",
    priceXaf: 5000,
    recordKind: "order",
    category: "Dining & Takeaway",
    tag: "Chef Signature",
    servingNote: "Whole Fish · Herb & Pepper Sauce",
    description:
      "Fresh whole fish marinated in ginger, garlic, and country herbs, slow-roasted over glowing coals and served with spiced golden potatoes and house piment.",
    featured: true,
  },
  {
    id: "garden-breakfast-platter",
    name: "Garden Park Breakfast Continental & Local Platter",
    priceXaf: 3000,
    recordKind: "order",
    category: "Dining & Takeaway",
    tag: "Morning 6 AM – 11 AM",
    servingNote: "Breakfast Platter + Hot Drink",
    description:
      "Start your morning under the garden palms with farm-fresh omelette, toasted bread, warm golden plantains or puff-puff, and freshly brewed Cameroonian coffee or spiced tea.",
  },
  {
    id: "alfresco-table-platter",
    name: "Al Fresco Garden Table & Grilled Platter (4 Guests)",
    priceXaf: 24000,
    recordKind: "order",
    category: "Group Table",
    tag: "Best for Groups",
    servingNote: "Reserved Garden Table · 4 Guests",
    description:
      "A shaded lantern-lit garden table reserved for four, featuring an abundant platter of grilled chicken, beef & pork skewers, roasted fish, fried plantains, Jollof rice, and chilled refreshments.",
    featured: true,
  },
  {
    id: "garden-party-catering",
    name: "Outdoor Garden Party & Catering Package (40 Guests)",
    priceXaf: 120000,
    recordKind: "event",
    category: "Event & Catering",
    tag: "Private Garden Hosting",
    servingNote: "Full Courtyard Setup · 40 Guests",
    description:
      "Exclusive al-fresco garden lawn arrangement for birthdays, receptions, and corporate luncheons. Includes live charcoal grill station, full Cameroonian & continental buffet for 40 guests, table dressing, and dedicated hospitality team.",
    featured: true,
  },
] as const;

export const ORDER_MENU_ITEMS = MENU_ITEMS.filter(
  (item) => item.recordKind === "order"
);

export const EVENT_PACKAGES = MENU_ITEMS.filter(
  (item) => item.recordKind === "event"
);

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `GPR-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
