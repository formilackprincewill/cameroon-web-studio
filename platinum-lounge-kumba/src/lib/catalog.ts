export const BUSINESS_SLUG = "platinum-lounge";
export const BUSINESS_NAME = "Platinum Snack Bar & VIP Lounge";
export const BUSINESS_TAGLINE = "Kumba's Premier Nightlife, Charcoal Grill & VIP Bottle Experience";
export const BUSINESS_ADDRESS = "Sata / Tavern Street, Kumba, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 54 72 48 51";
export const BUSINESS_PHONE_RAW = "237654724851";
export const DEMO_LOOKUP_CODE = "PLT-2026-3201";

export type MenuCategoryId = "grills" | "cocktails" | "bottles" | "booths";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceXaf: number;
  badge?: string;
  serves?: string;
  recordKind: "order" | "vip_booth";
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "grills",
    label: "Charcoal Grills & Pepper Soup",
    shortLabel: "Charcoal Grills",
    subtitle: "Live-fire Kumba specialties, smoky suya platters & spiced late-night pepper soup.",
  },
  {
    id: "cocktails",
    label: "Signature Cocktails & Mocktails",
    shortLabel: "Cocktails",
    subtitle: "Handcrafted spirit pours, chilled house infusions & zero-proof tropical refreshers.",
  },
  {
    id: "bottles",
    label: "VIP Bottle Service Packages",
    shortLabel: "VIP Bottles",
    subtitle: "Sparkler table parade, chilled mixers, ice bucket service & dedicated VIP host.",
  },
  {
    id: "booths",
    label: "Birthday & Private Booths",
    shortLabel: "Private Booths",
    subtitle: "Velvet platinum seating, bottle credit, grill platters & custom DJ shout-outs.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Charcoal Grills & Pepper Soup
  {
    id: "grill-braised-barracuda",
    category: "grills",
    name: "Whole Charcoal Braised Fish (Bar)",
    description:
      "Fresh Atlantic bar marinated in njangsa, white pepper, ginger & herbs, slow-grilled over glowing charcoal. Served with fried plantain, bobolo & spicy pepper sauce.",
    priceXaf: 9500,
    badge: "House Favorite",
    serves: "1–2 Guests",
    recordKind: "order",
  },
  {
    id: "grill-platinum-platter",
    category: "grills",
    name: "Platinum Mixed Charcoal Grill Platter",
    description:
      "Smoky peppered beef suya, half roasted spiced chicken, glazed pork ribs, crispy dodo plantains, roasted yam & house green chili dip.",
    priceXaf: 18500,
    badge: "Best Seller",
    serves: "3–4 Guests",
    recordKind: "order",
  },
  {
    id: "grill-goat-pepper-soup",
    category: "grills",
    name: "Midnight Goat Meat Pepper Soup",
    description:
      "Aromatic Cameroonian broth simmered with country spices, basil, scent leaf & tender goat cuts. Served steaming hot with boiled plantains or white yam.",
    priceXaf: 6500,
    serves: "1 Guest",
    recordKind: "order",
  },
  {
    id: "grill-roasted-pork",
    category: "grills",
    name: "Tavern Street Peppered Pork (Porc Braisé)",
    description:
      "Crispy-edged flame-charred pork tossed in caramelized onions, garlic butter & Kumba scotch bonnet glaze with golden fries.",
    priceXaf: 8000,
    serves: "1–2 Guests",
    recordKind: "order",
  },
  {
    id: "grill-spiced-chicken",
    category: "grills",
    name: "Full Charcoal Flame-Grilled Chicken",
    description:
      "Whole marinated chicken basted with smoked paprika and citrus herb oil, accompanied by fried plantain & crisp coleslaw.",
    priceXaf: 11000,
    serves: "2 Guests",
    recordKind: "order",
  },
  {
    id: "grill-catfish-peppersoup",
    category: "grills",
    name: "Point & Kill Catfish Pepper Soup",
    description:
      "Freshly prepared whole catfish in rich spiced pepper soup broth infused with ehuru, country onion & fresh utazi.",
    priceXaf: 8500,
    badge: "Late-Night Hit",
    serves: "1–2 Guests",
    recordKind: "order",
  },

  // Signature Cocktails & Mocktails
  {
    id: "cocktail-platinum-gold",
    category: "cocktails",
    name: "Platinum 24K Old Fashioned",
    description:
      "Aged bourbon stirred over crystal ice with spiced honey syrup, aromatic bitters & a torched orange peel twist.",
    priceXaf: 6000,
    badge: "Signature",
    serves: "Single Pour",
    recordKind: "order",
  },
  {
    id: "cocktail-sata-sunset",
    category: "cocktails",
    name: "Sata Street Passion Martini",
    description:
      "Premium vodka shaken hard with fresh Cameroonian passion fruit, vanilla nectar, lime zest & a chilled prosecco sidecar.",
    priceXaf: 5500,
    badge: "Crowd Favorite",
    serves: "Single Pour",
    recordKind: "order",
  },
  {
    id: "cocktail-kumba-mojito",
    category: "cocktails",
    name: "Kumba Spiced Ginger Mojito",
    description:
      "White rum muddled with fresh mint, crushed ginger root, lime wedges & sparkling soda over cracked ice.",
    priceXaf: 4500,
    serves: "Single Pour",
    recordKind: "order",
  },
  {
    id: "cocktail-obsidian-long-island",
    category: "cocktails",
    name: "Obsidian Long Island",
    description:
      "Five-spirit classic balanced with fresh lemon juice, agave & dark cola splash — built for high-energy nights.",
    priceXaf: 6500,
    serves: "Single Pour",
    recordKind: "order",
  },
  {
    id: "cocktail-pineapple-mocktail",
    category: "cocktails",
    name: "Golden Pineapple Hibiscus Cooler (0% ABV)",
    description:
      "Pressed sweet pineapple, chilled spiced foléré hibiscus infusion, mint leaf & sparkling tonic.",
    priceXaf: 3500,
    badge: "Zero-Proof",
    serves: "Single Glass",
    recordKind: "order",
  },
  {
    id: "cocktail-pitcher-mojito",
    category: "cocktails",
    name: "Table Cocktail Pitcher (Serves 5)",
    description:
      "Choice of Passion Fruit Martini, Ginger Mojito, or Blue Lagoon served in a frosted table carafe with glassware.",
    priceXaf: 20000,
    serves: "4–5 Guests",
    recordKind: "order",
  },

  // VIP Bottle Service Packages
  {
    id: "bottle-silver-night",
    category: "bottles",
    name: "Silver Lounge Bottle Pack",
    description:
      "1x Jameson Irish Whiskey OR Absolut Vodka + 4 Energy Drinks + 2 Juices + Chilled Ice Bucket & VIP Table Service.",
    priceXaf: 45000,
    serves: "3–5 Guests",
    recordKind: "order",
  },
  {
    id: "bottle-gold-sparkler",
    category: "bottles",
    name: "Amber Gold Sparkler Pack",
    description:
      "1x Hennessy VS OR Moët & Chandon Brut + 6 Mixers + Sparkler Presentation + 1x Platinum Mixed Charcoal Grill Platter.",
    priceXaf: 85000,
    badge: "Most Popular",
    serves: "4–6 Guests",
    recordKind: "order",
  },
  {
    id: "bottle-black-label-duo",
    category: "bottles",
    name: "Executive Black Label & Champagne Duo",
    description:
      "1x Johnnie Walker Black Label + 1x Belaire Luxe Rosé + 6 Energy Drinks + Full Charcoal Grill Platter + Priority Seating.",
    priceXaf: 115000,
    serves: "6–8 Guests",
    recordKind: "order",
  },
  {
    id: "bottle-platinum-sovereign",
    category: "bottles",
    name: "Platinum Sovereign Reserve",
    description:
      "1x Hennessy VSOP + 1x Moët & Chandon Nectar Impérial + 8 Mixers + 2x Mixed Grill Platters + Full Sparkler Parade.",
    priceXaf: 175000,
    badge: "Ultra VIP",
    serves: "8–10 Guests",
    recordKind: "order",
  },

  // Birthday & Private Booths
  {
    id: "booth-velvet-vip",
    category: "booths",
    name: "Velvet VIP Lounge Booth",
    description:
      "Reserved plush leather booth for up to 6 guests, 1x Premium Spirit or Champagne bottle, chilled mixers, and 1x Platinum Grill Platter.",
    priceXaf: 95000,
    badge: "Weekend Essential",
    serves: "Up to 6 Guests",
    recordKind: "vip_booth",
  },
  {
    id: "booth-birthday-royalty",
    category: "booths",
    name: "Birthday Royalty Celebration Booth",
    description:
      "Decorated VIP booth for up to 10 guests, 2x Premium Bottles (Hennessy VS + Belaire Rosé), 2x Mixed Charcoal Grill Platters, sparkler parade & custom DJ birthday shout-out.",
    priceXaf: 185000,
    badge: "Top Choice",
    serves: "Up to 10 Guests",
    recordKind: "vip_booth",
  },
  {
    id: "booth-executive-suite",
    category: "booths",
    name: "Platinum Sovereign Private Section",
    description:
      "Semi-private elevated lounge zone for up to 16 guests, 3x Top-Shelf Bottles, 3x Charcoal Grill Platters, dedicated VIP steward & priority valet parking on Tavern Street.",
    priceXaf: 320000,
    badge: "Private Section",
    serves: "Up to 16 Guests",
    recordKind: "vip_booth",
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `PLT-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
