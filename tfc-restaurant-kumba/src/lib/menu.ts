export const BUSINESS_SLUG = "tfc-restaurant";
export const BUSINESS_NAME = "TFC Restaurant & Bar Kosala";
export const BUSINESS_LOCATION =
  "Kosala 3, Pa Mbunda Junction, Kumba, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 75 12 60 64";
export const BUSINESS_WHATSAPP_DIGITS = "237675126064";
export const SAMPLE_TRACKING_CODE = "TFC-2026-4401";

export type MenuCategoryId = "chicken" | "grills" | "local" | "drinks";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceXaf: number;
  badge?: string;
  spicy?: boolean;
  serves?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "chicken",
    label: "TFC Crispy Chicken & Buckets",
    shortLabel: "Crispy Chicken",
    tagline: "Double-marinated in our signature Kosala paprika spice blend and fried golden to order.",
  },
  {
    id: "grills",
    label: "Roasted Fish & Cameroonian Grills",
    shortLabel: "Fish & Grills",
    tagline: "Fresh charcoal-grilled tilapia, mackerel, and smoky street-style skewers with house pepper sauce.",
  },
  {
    id: "local",
    label: "Local Dishes & Rice Specials",
    shortLabel: "Local & Rice",
    tagline: "Hearty South West favorites and fragrant party jollof cooked fresh in our Kosala kitchen.",
  },
  {
    id: "drinks",
    label: "Cold Drinks, Beers & Bar Combos",
    shortLabel: "Bar & Drinks",
    tagline: "Ice-cold Cameroonian lagers, chilled malts, fresh tropical juices, and shareable bar buckets.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // TFC Crispy Chicken & Buckets
  {
    id: "tfc-2pc-combo",
    category: "chicken",
    name: "TFC 2-Piece Crispy Combo",
    description:
      "Two golden paprika-spiced chicken pieces served with seasoned fries, creamy coleslaw, and house garlic-pepper dip.",
    priceXaf: 3500,
    badge: "Most Popular",
    serves: "1 Person",
  },
  {
    id: "tfc-kosala-bucket-6",
    category: "chicken",
    name: "6-Piece Kosala Family Bucket",
    description:
      "Six crunchy drumsticks & thighs, 2 large fries, sweet fried plantains, coleslaw, and 3 signature dipping sauces.",
    priceXaf: 10500,
    badge: "House Favorite",
    serves: "2–3 People",
  },
  {
    id: "tfc-party-bucket-10",
    category: "chicken",
    name: "10-Piece Pa Mbunda Party Bucket",
    description:
      "Ten pieces of signature TFC crispy chicken, 4 portions of fries or fried plantains, large coleslaw, and spicy ketchup.",
    priceXaf: 16500,
    badge: "Best Value",
    serves: "4–5 People",
  },
  {
    id: "tfc-spicy-wings",
    category: "chicken",
    name: "Paprika Hot Wings (8 Pieces)",
    description:
      "Crisp wings tossed in smoky Kumba pepper glaze with chilled ranch dip and lime wedges.",
    priceXaf: 4500,
    spicy: true,
    serves: "1–2 People",
  },
  {
    id: "tfc-crispy-burger",
    category: "chicken",
    name: "TFC Crunch Fillet Burger & Fries",
    description:
      "Buttermilk-fried chicken breast, melted cheddar, crunchy slaw, and spicy paprika mayo in a toasted brioche bun.",
    priceXaf: 4000,
    serves: "1 Person",
  },
  {
    id: "tfc-chicken-jollof-box",
    category: "chicken",
    name: "Crispy Chicken & Jollof Box",
    description:
      "Two pieces of TFC fried chicken over smoky party jollof rice with golden dodo plantains.",
    priceXaf: 4500,
    badge: "Lunch Hit",
    serves: "1 Person",
  },

  // Roasted Fish & Cameroonian Grills
  {
    id: "grill-tilapia-plantain",
    category: "grills",
    name: "Whole Charcoal-Grilled Tilapia",
    description:
      "Fresh whole tilapia marinated in ginger, white pepper, and njansa herbs, served with roasted plantains, miondo, and piment.",
    priceXaf: 6500,
    badge: "Chef's Grill",
    spicy: true,
    serves: "1–2 People",
  },
  {
    id: "grill-mackerel-bobolo",
    category: "grills",
    name: "Spiced Roasted Mackerel (Maquereau)",
    description:
      "Flame-kissed mackerel basted in garlic-herb oil, paired with warm bobolo, fried yam sticks, and green pepper relish.",
    priceXaf: 4500,
    spicy: true,
    serves: "1 Person",
  },
  {
    id: "grill-pork-soya-platter",
    category: "grills",
    name: "Kosala Soya & Grilled Pork Platter",
    description:
      "Tender charcoal-seared beef soya & pork ribs dusted with roasted peanut suya spice, sliced red onions, and fried plantains.",
    priceXaf: 5500,
    spicy: true,
    serves: "1–2 People",
  },
  {
    id: "grill-full-poulet-braise",
    category: "grills",
    name: "Whole Charcoal Poulet Braisé",
    description:
      "Slow-roasted whole chicken glazed with green herb marinade, served with double fried plantains and grilled peppers.",
    priceXaf: 9500,
    badge: "Shareable",
    serves: "2–3 People",
  },

  // Local Dishes & Rice Specials
  {
    id: "local-eru-waterfufu",
    category: "local",
    name: "South West Eru & Water Fufu",
    description:
      "Rich traditional eru simmered with canda (cow skin), smoked fish, crayfish, and beef, served with soft water fufu or garri.",
    priceXaf: 3500,
    badge: "Kumba Classic",
    serves: "1 Person",
  },
  {
    id: "local-ndole-plantain",
    category: "local",
    name: "Royal Ndolé with Shrimp & Beef",
    description:
      "Creamy groundnut bitterleaf stew topped with sautéed prawns and tender beef, paired with sweet fried plantains or miondo.",
    priceXaf: 4500,
    serves: "1 Person",
  },
  {
    id: "local-poulet-dg",
    category: "local",
    name: "Signature Poulet DG",
    description:
      "Pan-seared chicken simmered with ripe fried plantain cubes, bell peppers, carrots, and aromatic green spices.",
    priceXaf: 6000,
    badge: "Weekend Favorite",
    serves: "1–2 People",
  },
  {
    id: "local-goat-peppersoup",
    category: "local",
    name: "Spicy Goat Meat Pepper Soup",
    description:
      "Aromatic country-spice broth with tender goat meat and boiled unripe plantains — perfect for evening bar sessions.",
    priceXaf: 4000,
    spicy: true,
    serves: "1 Person",
  },
  {
    id: "local-fried-rice-special",
    category: "local",
    name: "TFC Special Fried Rice & Grilled Quarter",
    description:
      "Wok-tossed vegetable fried rice with diced gizzards, sweet plantains, and a smoky grilled chicken quarter.",
    priceXaf: 4000,
    serves: "1 Person",
  },

  // Cold Drinks, Beers & Bar Combos
  {
    id: "drink-cold-lager",
    category: "drinks",
    name: "Ice-Cold Cameroonian Lager (65cl)",
    description:
      "Served frosty straight from our Kosala bar chiller — choose 33 Export, Castel, Beaufort, or Kadji Beer.",
    priceXaf: 1000,
    serves: "1 Bottle",
  },
  {
    id: "drink-malta-soda",
    category: "drinks",
    name: "Chilled Malta Guinness / Top Soda",
    description:
      "Crisp non-alcoholic refreshment: Malta Guinness, Top Grenadine, Top Ananas, Coca-Cola, or Tangui mineral water.",
    priceXaf: 800,
    serves: "1 Bottle",
  },
  {
    id: "drink-pineapple-ginger",
    category: "drinks",
    name: "Fresh Pineapple & Ginger Cooler",
    description:
      "House-pressed sweet Kumba pineapple blended with zesty local ginger root and fresh mint over crushed ice.",
    priceXaf: 1500,
    badge: "Freshly Pressed",
    serves: "450ml Glass",
  },
  {
    id: "drink-bar-bucket-combo",
    category: "drinks",
    name: "Pa Mbunda Bar Bucket (5 Beers + Wings)",
    description:
      "Five ice-cold 65cl beers in a frosty ice bucket paired with a platter of 8 paprika spicy chicken wings.",
    priceXaf: 9000,
    badge: "Matchday Hit",
    spicy: true,
    serves: "2–4 Friends",
  },
  {
    id: "drink-sunset-mocktail",
    category: "drinks",
    name: "Kosala Sunset Hibiscus (Foléré) Mocktail",
    description:
      "Chilled spiced hibiscus infusion shaken with fresh orange juice, cinnamon, and lime.",
    priceXaf: 2000,
    serves: "450ml Glass",
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `TFC-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    message
  )}`;
}
