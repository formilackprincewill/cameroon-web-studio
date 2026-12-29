export const BUSINESS_SLUG = "afro-grill-md";
export const BUSINESS_NAME = "Afro Grill";
export const BUSINESS_TAGLINE = "Authentic Cameroonian Cuisine & DMV Event Catering";
export const BUSINESS_ADDRESS = "13400 Baltimore Avenue, Suite A1, Laurel, MD 20707";
export const BUSINESS_PHONE_DISPLAY = "+1 (240) 543-4765";
export const BUSINESS_PHONE_E164 = "12405434765";
export const DEMO_TRACKING_CODE = "AFG-2026-6101";

export type MenuCategoryId =
  | "charcoal-grills"
  | "cameroonian-classics"
  | "sides-drinks"
  | "catering-trays";

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  recordKind: "order" | "event";
  name: string;
  subtitle: string;
  description: string;
  priceUsd: number;
  servingNote: string;
  badge?: string;
  spicyLevel?: 0 | 1 | 2 | 3;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "charcoal-grills",
    label: "Charcoal Grills & Braised Fish",
    shortLabel: "Charcoal Grills",
    tagline: "Marinated overnight in country spices, njangsa & fresh herbs, finished over live hardwood charcoal.",
  },
  {
    id: "cameroonian-classics",
    label: "Authentic Cameroonian Classics",
    shortLabel: "Classics",
    tagline: "Slow-simmered heritage dishes crafted from authentic Cameroonian ingredients.",
  },
  {
    id: "sides-drinks",
    label: "Sides & Craft Drinks",
    shortLabel: "Sides & Drinks",
    tagline: "Golden sweet plantains, fermented cassava bobolo, and house-brewed hibiscus & ginger coolers.",
  },
  {
    id: "catering-trays",
    label: "Full-Service Event Catering Trays",
    shortLabel: "Catering Trays",
    tagline: "Generous banquet pans & full-service wedding, graduation, and corporate packages across MD, DC & VA.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Charcoal Grills & Braised Fish
  {
    id: "grilled-tilapia",
    category: "charcoal-grills",
    recordKind: "order",
    name: "Whole Charcoal-Grilled Tilapia",
    subtitle: "Poisson Braisé · Signature House Specialty",
    description:
      "Whole butterflied tilapia marinated in crushed ginger, garlic, white pepper, rondelle, and fresh basil, slow-grilled over charcoal. Served with fried sweet plantains, baton de manioc (bobolo), and house habanero pepper sauce.",
    priceUsd: 26,
    servingNote: "Includes plantains & bobolo",
    badge: "House Signature",
    spicyLevel: 2,
  },
  {
    id: "braised-mackerel",
    category: "charcoal-grills",
    recordKind: "order",
    name: "Braised Mackerel (Maquereau Braisé)",
    subtitle: "Douala Street-Grill Style",
    description:
      "Rich whole Atlantic mackerel scored and basted with spiced herb oil over open embers, paired with caramelized onions, crispy plantains, and spicy green piment.",
    priceUsd: 24,
    servingNote: "Includes plantains & herb onion relish",
    spicyLevel: 2,
  },
  {
    id: "beef-suya",
    category: "charcoal-grills",
    recordKind: "order",
    name: "Cameroonian Beef Suya (Soya)",
    subtitle: "Spiced Peanut-Crusted Charcoal Beef",
    description:
      "Tender strips of prime beef dusted in roasted groundnut kankan spice blend, flame-seared on skewers and served hot with red onion rings, fresh tomatoes, and extra suya spice.",
    priceUsd: 22,
    servingNote: "Generous grill platter",
    badge: "Crowd Favorite",
    spicyLevel: 3,
  },
  {
    id: "poulet-braise",
    category: "charcoal-grills",
    recordKind: "order",
    name: "Charcoal-Grilled Chicken (Poulet Braisé)",
    subtitle: "Half Chicken · Country Spice Marinade",
    description:
      "Juicy bone-in half chicken steeped for 24 hours in country onion, celery leaf, white pepper, and lemon, roasted over hardwood charcoal with golden dodo.",
    priceUsd: 21,
    servingNote: "Served with plantains or fries",
    spicyLevel: 1,
  },
  {
    id: "grilled-lamb-chops",
    category: "charcoal-grills",
    recordKind: "order",
    name: "Ember-Seared Lamb Chops",
    subtitle: "Côtelettes d'Agneau Grillées",
    description:
      "Four thick-cut lamb chops rubbed with Cameroonian bush pepper, rosemary, and smoked paprika, grilled medium-char with roasted plantain medallions.",
    priceUsd: 32,
    servingNote: "4 chops + choice of side",
    badge: "Chef's Cut",
    spicyLevel: 1,
  },

  // 2. Authentic Cameroonian Classics
  {
    id: "ndole-royale",
    category: "cameroonian-classics",
    recordKind: "order",
    name: "Ndolé Royale (Shrimp & Beef)",
    subtitle: "Cameroon's Celebrated National Dish",
    description:
      "Velvety stewed bitterleaf simmered with freshly ground raw peanuts, aromatic crayfish, tender stewed beef, and plump Gulf shrimp, finished with sautéed onions.",
    priceUsd: 25,
    servingNote: "Choice of miondo, plantains, or rice",
    badge: "National Classic",
    spicyLevel: 1,
  },
  {
    id: "eru-water-fufu",
    category: "cameroonian-classics",
    recordKind: "order",
    name: "Eru & Water Fufu",
    subtitle: "Southwest Heritage Delicacy",
    description:
      "Finely shredded wild eru and waterleaf slow-cooked in unrefined red palm oil with tender beef, canda (cow skin), and smoked stockfish. Paired with pillowy cassava water fufu.",
    priceUsd: 24,
    servingNote: "Includes 2 wraps of water fufu",
    badge: "Most Ordered",
    spicyLevel: 2,
  },
  {
    id: "poulet-dg",
    category: "cameroonian-classics",
    recordKind: "order",
    name: "Poulet DG (Directeur Général)",
    subtitle: "Festive Braised Chicken & Ripe Plantains",
    description:
      "Crisp golden chicken pieces tossed in a rich ginger-tomato reduction with caramelized sweet plantains, bell peppers, carrots, and green beans.",
    priceUsd: 24,
    servingNote: "Complete one-pot feast",
    spicyLevel: 1,
  },
  {
    id: "mbongo-tchobi",
    category: "cameroonian-classics",
    recordKind: "order",
    name: "Mbongo Tchobi with Catfish",
    subtitle: "Spiced Black Bassa Heritage Stew",
    description:
      "Deeply aromatic ebony sauce crafted from toasted mbongo bark, njangsa, and country spices simmered with fresh catfish steaks. Served with steamed plantains or cassava.",
    priceUsd: 26,
    servingNote: "Served with boiled plantains or bobolo",
    spicyLevel: 2,
  },
  {
    id: "koki-beans",
    category: "cameroonian-classics",
    recordKind: "order",
    name: "Steamed Koki Beans & Sweet Plantain",
    subtitle: "Banana-Leaf Steamed Black-Eyed Pea Cake",
    description:
      "Whipped black-eyed peas folded with warm red palm oil and habanero essence, steamed tender in banana leaves and served with sweet boiled plantain.",
    priceUsd: 19,
    servingNote: "Naturally vegetarian",
    spicyLevel: 1,
  },

  // 3. Sides & Drinks
  {
    id: "fried-plantains",
    category: "sides-drinks",
    recordKind: "order",
    name: "Golden Fried Sweet Plantains (Dodo)",
    subtitle: "Caramelized Ripe Plantain Cuts",
    description:
      "Hand-sliced ripe plantains fried to crisp caramelized edges and tender sweet centers.",
    priceUsd: 8,
    servingNote: "Shareable side",
    spicyLevel: 0,
  },
  {
    id: "jollof-rice",
    category: "sides-drinks",
    recordKind: "order",
    name: "Smoky Party Jollof Rice",
    subtitle: "Tomato, Pepper & Thyme Parboiled Rice",
    description:
      "Long-grain rice braised in roasted Roma tomato, red bell pepper, and sweet bay leaf reduction.",
    priceUsd: 9,
    servingNote: "16 oz side",
    spicyLevel: 1,
  },
  {
    id: "bobolo-miondo",
    category: "sides-drinks",
    recordKind: "order",
    name: "Bobolo / Miondo (2 Wraps)",
    subtitle: "Traditional Fermented Cassava Batons",
    description:
      "Authentic leaf-wrapped steamed cassava batons — the essential accompaniment to grilled fish and Ndolé.",
    priceUsd: 7,
    servingNote: "2 wraps per order",
    spicyLevel: 0,
  },
  {
    id: "puff-puff-basket",
    category: "sides-drinks",
    recordKind: "order",
    name: "Warm Puff-Puff Basket (Beignets)",
    subtitle: "Golden Spiced Doughnuts (10 Pieces)",
    description:
      "Pillowy West African fried dough scented with nutmeg and vanilla, served warm.",
    priceUsd: 10,
    servingNote: "10 pieces",
    spicyLevel: 0,
  },
  {
    id: "folere-hibiscus",
    category: "sides-drinks",
    recordKind: "order",
    name: "Foléré (Spiced Hibiscus Cooler)",
    subtitle: "House-Brewed Bissap · 16 oz",
    description:
      "Ruby-red dried hibiscus petals steeped with fresh pineapple peel, cloves, and garden mint, served chilled.",
    priceUsd: 6,
    servingNote: "Chilled 16 oz bottle",
    spicyLevel: 0,
  },
  {
    id: "ginger-pineapple",
    category: "sides-drinks",
    recordKind: "order",
    name: "Fresh Ginger Pineapple Juice",
    subtitle: "Cold-Pressed Root Ginger & Gold Pineapple",
    description:
      "Zesty house-pressed organic ginger balanced with ripe tropical pineapple and a hint of lime.",
    priceUsd: 7,
    servingNote: "Chilled 16 oz bottle",
    spicyLevel: 1,
  },

  // 4. Full-Service Event Catering Trays
  {
    id: "tray-ndole-full",
    category: "catering-trays",
    recordKind: "order",
    name: "Ndolé Royale Banquet Tray (Full Pan)",
    subtitle: "Serves 20–25 Guests · Beef & Gulf Shrimp",
    description:
      "Full deep hotel pan of our signature Ndolé with tender beef and shrimp, ready for chafing warmers at weddings, graduations, and family celebrations.",
    priceUsd: 195,
    servingNote: "Full pan · Serves 20–25",
    badge: "Event Favorite",
    spicyLevel: 1,
  },
  {
    id: "tray-poulet-dg-full",
    category: "catering-trays",
    recordKind: "order",
    name: "Poulet DG Banquet Tray (Full Pan)",
    subtitle: "Serves 20–25 Guests · Chicken & Plantains",
    description:
      "Festive full pan of braised chicken, caramelized sweet plantains, and colorful garden vegetables in our signature aromatic sauce.",
    priceUsd: 185,
    servingNote: "Full pan · Serves 20–25",
    spicyLevel: 1,
  },
  {
    id: "tray-tilapia-platter",
    category: "catering-trays",
    recordKind: "order",
    name: "Charcoal Tilapia Celebration Platter (10 Whole)",
    subtitle: "10 Whole Basted Tilapia + Pepper Sauce",
    description:
      "Ten whole charcoal-grilled tilapia arranged with caramelized herb onions, lemon wedges, and pint jars of house piment.",
    priceUsd: 240,
    servingNote: "10 whole fish · Serves 15–20",
    badge: "Showstopper",
    spicyLevel: 2,
  },
  {
    id: "tray-beef-suya",
    category: "catering-trays",
    recordKind: "order",
    name: "Beef Suya Party Tray (Half / Full)",
    subtitle: "Serves 20 Guests · Sliced & Ready to Serve",
    description:
      "Charcoal-seared suya beef sliced for effortless cocktail-hour grazing, garnished with red onions, cabbage slaw, and kankan spice.",
    priceUsd: 165,
    servingNote: "Serves 20 guests",
    spicyLevel: 3,
  },
  {
    id: "tray-eru-fufu",
    category: "catering-trays",
    recordKind: "order",
    name: "Eru & Water Fufu Event Tray",
    subtitle: "Full Pan Eru + 25 Fufu Wraps",
    description:
      "Authentic Southwest Eru loaded with beef, canda, and stockfish, bundled with 25 freshly steamed water fufu wraps.",
    priceUsd: 210,
    servingNote: "Serves 20–25 guests",
    spicyLevel: 2,
  },
  {
    id: "tray-jollof-plantain",
    category: "catering-trays",
    recordKind: "order",
    name: "Smoky Jollof & Sweet Plantain Duo Tray",
    subtitle: "Full Pan Jollof + Half Pan Fried Plantains",
    description:
      "The essential DMV celebration pairing: smoky party Jollof rice alongside golden fried sweet plantains.",
    priceUsd: 135,
    servingNote: "Serves 25–30 guests",
    spicyLevel: 1,
  },
  {
    id: "dmv-full-catering-package",
    category: "catering-trays",
    recordKind: "event",
    name: "DMV Full-Service Wedding & Gala Package",
    subtitle: "Base Package for 50 Guests · Chafers & Delivery Included",
    description:
      "Choice of 3 signature entrees (Ndolé, Poulet DG, Eru, Charcoal Tilapia, or Suya), 2 sides (Jollof, Plantains, Bobolo), Foléré & Ginger drinks, plus chafing setup across Laurel, Silver Spring, Bowie, DC & Northern VA. Additional guests above 50 billed at $18/guest.",
    priceUsd: 950,
    servingNote: "Base 50 guests · +$18 per extra guest",
    badge: "Full Service",
    spicyLevel: 1,
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatUsd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(safe);
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `AFG-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_E164}?text=${encodeURIComponent(message)}`;
}
