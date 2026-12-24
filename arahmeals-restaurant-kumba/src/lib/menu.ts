export type MenuCategory =
  | "Manyu Signatures"
  | "Classics & Grills"
  | "Combos & Drinks";

export interface MenuItem {
  id: string;
  name: string;
  shortName: string;
  category: MenuCategory;
  priceXaf: number;
  description: string;
  culturalNote?: string;
  tag?: string;
  isSignature2000?: boolean;
  prepMinutes: string;
  spiceLevel: "Mild" | "Medium" | "Fiery" | "Refreshing";
}

export interface DeliveryZone {
  id: string;
  label: string;
  shortLabel: string;
  fulfillmentType: "pickup" | "delivery";
  feeXaf: number;
  eta: string;
  neighborhoods: string;
}

export interface OrderItemPayload {
  name: string;
  qty: number;
  price_xaf: number;
}

export type OrderStatus =
  | "pending"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export const BUSINESS_SLUG = "arahmeals-restaurant" as const;

export const BUSINESS_INFO = {
  name: "Arahmeals Restaurant",
  tagline: "Authentic Manyu (Ejagham & Bayangi) Traditional Cuisine & Event Catering",
  established: 2019,
  rating: "4.8",
  addressLine1: "Bisec Junction, Ejed Clinic Building (beside Fokou)",
  addressLine2: "Buea Road, Kumba, South West Region, Cameroon",
  whatsappDigits: "237679880705",
  whatsappDisplay: "+237 6 79 88 07 05",
  whatsappUrl: "https://wa.me/237679880705",
  phoneHref: "tel:+237651710501",
  phoneDisplay: "+237 6 51 71 05 01",
  email: "arahmeals@gmail.com",
  socialHandle: "@arahmeals",
  hours: "Mon – Sat: 8:30 AM – 8:30 PM · Sun: 11:00 AM – 7:30 PM",
  sampleOrderCode: "ARM-2026-501",
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  "Manyu Signatures",
  "Classics & Grills",
  "Combos & Drinks",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "tanchot-soup",
    name: "Tanchot Soup (with Fufu or Garri)",
    shortName: "Tanchot Soup",
    category: "Manyu Signatures",
    priceXaf: 2000,
    description:
      "Authentic Ejagham cultural soup crafted with fresh & dried tanchot leaves, tender beef, and smoky dried fish, served hot with soft water fufu or yellow garri.",
    culturalNote: "Signature Ejagham Heritage Dish",
    tag: "2,000 FCFA Signature",
    isSignature2000: true,
    prepMinutes: "15–20 min",
    spiceLevel: "Medium",
  },
  {
    id: "bayangi-eru",
    name: "Traditional Bayangi Eru (with Water Fufu)",
    shortName: "Traditional Bayangi Eru",
    category: "Manyu Signatures",
    priceXaf: 2000,
    description:
      "Rich slow-simmered Bayangi wild eru leaves and waterleaf enriched with palm oil, tender cow skin (kanda), slow-braised beef, and smoked fish, paired with fresh water fufu or garri.",
    culturalNote: "Kumba's Most Ordered Dish",
    tag: "2,000 FCFA Signature",
    isSignature2000: true,
    prepMinutes: "15–20 min",
    spiceLevel: "Mild",
  },
  {
    id: "born-house-plantains",
    name: "Born House Plantains (Special Manyu Plantain Dish)",
    shortName: "Born House Plantains",
    category: "Manyu Signatures",
    priceXaf: 2000,
    description:
      "Traditional celebratory Manyu dish of ripe and unripe plantains gently simmered in rich palm oil with washed bitterleaf, dried fish, and savory dried meat.",
    culturalNote: "Traditional Manyu Celebration Pot",
    tag: "2,000 FCFA Signature",
    isSignature2000: true,
    prepMinutes: "20–25 min",
    spiceLevel: "Medium",
  },
  {
    id: "ndole-royale",
    name: "Arahmeals Ndolé Royale (with Plantains or Rice)",
    shortName: "Arahmeals Ndolé Royale",
    category: "Classics & Grills",
    priceXaf: 2500,
    description:
      "Velvety groundnut and sweet bitterleaf stew cooked with garlic, ginger, tender beef, and caramelized onions, served with golden fried ripe plantains or steamed rice.",
    tag: "House Favorite",
    prepMinutes: "20–25 min",
    spiceLevel: "Mild",
  },
  {
    id: "grilled-mackerel",
    name: "Grilled Whole Mackerel Fish & Fried Plantains",
    shortName: "Grilled Whole Mackerel",
    category: "Classics & Grills",
    priceXaf: 3500,
    description:
      "Whole Atlantic mackerel marinated in crushed njangsa, white pepper, ginger, and herbs, flame-grilled over charcoal and plated with crispy fried plantains and house pepper sauce.",
    tag: "Charcoal Grill",
    prepMinutes: "25–30 min",
    spiceLevel: "Medium",
  },
  {
    id: "charcoal-chicken-jollof",
    name: "Charcoal-Grilled Quarter Chicken & Jollof Rice",
    shortName: "Grilled Chicken & Jollof",
    category: "Classics & Grills",
    priceXaf: 2500,
    description:
      "Spiced charcoal-grilled quarter chicken glazed with aromatic herb oil, served alongside smoky Cameroonian party jollof rice and crisp market slaw.",
    prepMinutes: "20–25 min",
    spiceLevel: "Medium",
  },
  {
    id: "pepper-soup-pot",
    name: "Pepper Soup Pot (Beef or Goat Meat)",
    shortName: "Pepper Soup Pot",
    category: "Classics & Grills",
    priceXaf: 2500,
    description:
      "Steaming restorative broth brewed with traditional country spices, bush pepper, and scent leaf over tender slow-cooked beef or goat meat.",
    tag: "Spicy & Warming",
    prepMinutes: "15–20 min",
    spiceLevel: "Fiery",
  },
  {
    id: "office-lunch-combo",
    name: "Executive Office Lunch Combo (Eru or Tanchot + Juice)",
    shortName: "Executive Office Combo",
    category: "Combos & Drinks",
    priceXaf: 2500,
    description:
      "Designed for busy Kumba professionals: your choice of Traditional Bayangi Eru or Ejagham Tanchot Soup with fufu or garri, paired with a chilled bottle of homemade juice.",
    tag: "Best Lunch Value",
    prepMinutes: "15–20 min",
    spiceLevel: "Medium",
  },
  {
    id: "extra-fufu-garri",
    name: "Extra Water Fufu / Yellow Garri Wrap",
    shortName: "Extra Fufu / Garri",
    category: "Combos & Drinks",
    priceXaf: 500,
    description:
      "An extra wrap of silky fresh water fufu or smooth golden yellow garri — ideal for hearty soup lovers.",
    prepMinutes: "5 min",
    spiceLevel: "Mild",
  },
  {
    id: "folere-ginger-drink",
    name: "Chilled Homemade Foléré (Hibiscus) or Ginger Drink",
    shortName: "Foléré / Ginger Drink",
    category: "Combos & Drinks",
    priceXaf: 500,
    description:
      "Small-batch chilled hibiscus calyx (Foléré) infused with pineapple and clove, or fiery fresh-pressed Cameroonian ginger root drink.",
    tag: "Freshly Brewed",
    prepMinutes: "Ready chilled",
    spiceLevel: "Refreshing",
  },
];

export const MENU_ITEM_MAP = new Map<string, MenuItem>(
  MENU_ITEMS.map((item) => [item.id, item])
);

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "pickup-bisec",
    label: "Pickup at Bisec Junction (Ejed Clinic Building)",
    shortLabel: "Pickup at Bisec Junction",
    fulfillmentType: "pickup",
    feeXaf: 0,
    eta: "15–20 min",
    neighborhoods: "Ejed Clinic Building (beside Fokou), Buea Road",
  },
  {
    id: "buea-road-fiango",
    label: "Buea Road / Fiango / Bisec",
    shortLabel: "Buea Road / Fiango / Bisec",
    fulfillmentType: "delivery",
    feeXaf: 500,
    eta: "20–30 min",
    neighborhoods: "Buea Road, Fiango, Bisec Junction, Fokou area",
  },
  {
    id: "kumba-town",
    label: "Kumba Town / Town Green / Sonac Street",
    shortLabel: "Kumba Town / Town Green",
    fulfillmentType: "delivery",
    feeXaf: 500,
    eta: "25–35 min",
    neighborhoods: "Kumba Town, Town Green, Sonac Street, Main Market",
  },
  {
    id: "kosala-three-corners",
    label: "Kosala / Three Corners / Mbeng / Barombi Road",
    shortLabel: "Kosala / Three Corners / Mbeng",
    fulfillmentType: "delivery",
    feeXaf: 1000,
    eta: "35–45 min",
    neighborhoods: "Kosala, Three Corners, Mbeng, Barombi Road",
  },
];

export const DELIVERY_ZONE_MAP = new Map<string, DeliveryZone>(
  DELIVERY_ZONES.map((zone) => [zone.id, zone])
);

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `ARM-2026-${num}`;
}

export function buildWhatsAppOrderUrl(params: {
  bookingCode: string;
  customerName: string;
  customerPhone: string;
  fulfillmentType: "delivery" | "pickup";
  deliveryArea: string;
  deliveryAddress?: string | null;
  items: OrderItemPayload[];
  subtotalXaf: number;
  deliveryFeeXaf: number;
  totalXaf: number;
  notes?: string | null;
}): string {
  const itemLines = params.items
    .map(
      (item) =>
        `• ${item.qty}x ${item.name} — ${formatXaf(item.price_xaf * item.qty)}`
    )
    .join("\n");

  const fulfillmentLine =
    params.fulfillmentType === "pickup"
      ? `Pickup: ${params.deliveryArea}`
      : `Delivery Area: ${params.deliveryArea}\nAddress/Landmark: ${
          params.deliveryAddress || "To be confirmed"
        }`;

  const lines = [
    `Hello Arahmeals Restaurant! I just placed an order on your website.`,
    ``,
    `Order Code: ${params.bookingCode}`,
    `Customer: ${params.customerName} (${params.customerPhone})`,
    fulfillmentLine,
    ``,
    `Order Items:`,
    itemLines,
    ``,
    `Subtotal: ${formatXaf(params.subtotalXaf)}`,
    `Delivery Fee: ${formatXaf(params.deliveryFeeXaf)}`,
    `Total Payable: ${formatXaf(params.totalXaf)}`,
  ];

  if (params.notes?.trim()) {
    lines.push(`Kitchen Notes: ${params.notes.trim()}`);
  }

  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function getStatusMeta(status: string): {
  label: string;
  stepIndex: number;
  badgeClass: string;
  description: string;
} {
  switch (status) {
    case "pending":
      return {
        label: "Order Received",
        stepIndex: 0,
        badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
        description:
          "Your ticket has arrived at our Bisec Junction kitchen and is awaiting confirmation.",
      };
    case "preparing":
      return {
        label: "Preparing in Kitchen",
        stepIndex: 1,
        badgeClass: "bg-orange-100 text-orange-900 border-orange-300",
        description:
          "Our chefs are freshly dishing and warming your Manyu meal & accompaniments.",
      };
    case "out_for_delivery":
      return {
        label: "Out for Delivery",
        stepIndex: 2,
        badgeClass: "bg-sky-100 text-sky-900 border-sky-300",
        description:
          "Your hot meal has left Bisec Junction and our Kumba dispatch rider is on the way.",
      };
    case "delivered":
      return {
        label: "Delivered / Completed",
        stepIndex: 3,
        badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
        description:
          "Delivered piping hot! Thank you for dining with Arahmeals Restaurant.",
      };
    case "cancelled":
      return {
        label: "Cancelled",
        stepIndex: -1,
        badgeClass: "bg-rose-100 text-rose-900 border-rose-300",
        description:
          "This order was cancelled. Please call +237 6 51 71 05 01 if you need assistance.",
      };
    default:
      return {
        label: status.replaceAll("_", " "),
        stepIndex: 0,
        badgeClass: "bg-stone-100 text-stone-800 border-stone-300",
        description: "Status updated by Arahmeals kitchen team.",
      };
  }
}
