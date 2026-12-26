export const BUSINESS_SLUG = "dolly-fast-food";
export const BUSINESS_NAME = "Dolly Fast Food";
export const BUSINESS_PHONE_DISPLAY = "+237 6 78 14 06 82";
export const BUSINESS_PHONE_E164 = "237678140682";
export const BUSINESS_ADDRESS =
  "Malingo Street, Molyko, Buea, South West Region, Cameroon";
export const SAMPLE_TRACKING_CODE = "DFF-2026-3701";

export type MenuCategoryId =
  | "shawarma"
  | "chicken"
  | "burgers"
  | "drinks";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  tagline: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceXaf: number;
  badge?: string;
  spicyLevel?: "Mild" | "Medium" | "Hot";
  prepMinutes: number;
}

export interface DeliveryZone {
  id: string;
  label: string;
  areas: string;
  feeXaf: number;
  eta: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "shawarma",
    label: "Shawarma & Wraps",
    tagline: "Char-grilled on our Malingo rotisserie, toasted crisp & loaded with house garlic sauce.",
  },
  {
    id: "chicken",
    label: "Crispy Chicken & Combos",
    tagline: "Double-dredged golden crunch, spiced Cameroonian herbs & piping-hot fries.",
  },
  {
    id: "burgers",
    label: "Burgers, Pizza & Fries",
    tagline: "Smashed seared beef patties, melted cheddar, stone-baked personal pizza & loaded fries.",
  },
  {
    id: "drinks",
    label: "Drinks & Smoothies",
    tagline: "Freshly blended tropical smoothies, chilled foléré & ice-cold sodas.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Shawarma & Wraps
  {
    id: "shawarma-classic-chicken",
    category: "shawarma",
    name: "Classic Chicken Shawarma",
    description:
      "Marinated rotisserie chicken, crisp cabbage slaw, pickled cucumber, roasted garlic mayo & hot pepper drizzle in toasted flatbread.",
    priceXaf: 2000,
    badge: "Buea #1 Best Seller",
    spicyLevel: "Medium",
    prepMinutes: 10,
  },
  {
    id: "shawarma-double-beef",
    category: "shawarma",
    name: "Double Beef & Sausage Shawarma",
    description:
      "Extra-generous spiced suya-style beef strips, grilled frankfurter sausage, melted cheese, onions & creamy Dolly signature sauce.",
    priceXaf: 2500,
    badge: "Crowd Favorite",
    spicyLevel: "Medium",
    prepMinutes: 12,
  },
  {
    id: "shawarma-dolly-loaded",
    category: "shawarma",
    name: "Dolly Special Mega Shawarma",
    description:
      "Mixed chicken & beef, double sausage, cheddar melt, crispy fries tucked inside & smoky chili-garlic glaze.",
    priceXaf: 3000,
    badge: "Chef Special",
    spicyLevel: "Hot",
    prepMinutes: 14,
  },
  {
    id: "wrap-crispy-chicken",
    category: "shawarma",
    name: "Crispy Chicken Fillet Wrap",
    description:
      "Crunchy golden chicken tenders, shredded lettuce, ripe tomatoes & honey-mustard dressing in a warm flour tortilla.",
    priceXaf: 2200,
    spicyLevel: "Mild",
    prepMinutes: 12,
  },

  // Crispy Chicken & Combos
  {
    id: "chicken-2pc-combo",
    category: "chicken",
    name: "2-Piece Crispy Chicken & Fries",
    description:
      "Two juicy pressure-fried chicken pieces with seasoned potato fries, creamy coleslaw & fiery house pepper dip.",
    priceXaf: 3500,
    badge: "Hot Favorite",
    spicyLevel: "Medium",
    prepMinutes: 15,
  },
  {
    id: "chicken-ub-saver",
    category: "chicken",
    name: "UB Campus Crunch Box",
    description:
      "Crispy chicken thigh, golden fries, mini garlic roll & a chilled 33cl soda — built for hungry Molyko students.",
    priceXaf: 2800,
    badge: "Campus Deal",
    spicyLevel: "Mild",
    prepMinutes: 12,
  },
  {
    id: "chicken-spicy-wings",
    category: "chicken",
    name: "Spicy Glazed Wings (6 pcs)",
    description:
      "Six crispy chicken wings tossed in our sweet-heat Buea ginger-chili glaze, served with cool garlic ranch.",
    priceXaf: 3000,
    spicyLevel: "Hot",
    prepMinutes: 15,
  },
  {
    id: "chicken-family-bucket",
    category: "chicken",
    name: "6-Piece Malingo Share Bucket",
    description:
      "Six golden crispy chicken pieces, two large seasoned fries, two coleslaws & three signature dipping sauces.",
    priceXaf: 8500,
    badge: "Best Value",
    spicyLevel: "Medium",
    prepMinutes: 20,
  },

  // Burgers, Pizza & Fries
  {
    id: "burger-dolly-classic",
    category: "burgers",
    name: "Dolly Classic Cheeseburger",
    description:
      "Flame-seared beef patty, melted cheddar, caramelized onions, crisp lettuce, tomato & smoky burger sauce on toasted sesame brioche.",
    priceXaf: 2500,
    badge: "Fan Favorite",
    spicyLevel: "Mild",
    prepMinutes: 12,
  },
  {
    id: "burger-double-smash",
    category: "burgers",
    name: "Double Smash & Fries Combo",
    description:
      "Two lace-edged beef patties, double cheddar, pickles, house mustard-relish & a full portion of golden fries.",
    priceXaf: 4000,
    badge: "Heavy Hitter",
    spicyLevel: "Mild",
    prepMinutes: 15,
  },
  {
    id: "pizza-pepperoni-personal",
    category: "burgers",
    name: "Molyko Pepperoni & Chicken Pizza (10\")",
    description:
      "Hand-stretched crust, rich tomato basil sauce, bubbly mozzarella, spiced chicken chunks, beef pepperoni & sweet bell peppers.",
    priceXaf: 4500,
    badge: "Fresh Baked",
    spicyLevel: "Medium",
    prepMinutes: 18,
  },
  {
    id: "fries-loaded-cheesy",
    category: "burgers",
    name: "Loaded Shawarma Cheese Fries",
    description:
      "Crisp golden fries smothered in warm cheddar sauce, chopped rotisserie chicken, jalapeños & garlic drizzle.",
    priceXaf: 2200,
    spicyLevel: "Medium",
    prepMinutes: 10,
  },

  // Drinks & Smoothies
  {
    id: "drink-mango-passion",
    category: "drinks",
    name: "Fresh Mango-Passion Smoothie",
    description:
      "Thick blended ripe Buea mango, tangy passion fruit & chilled yogurt — zero artificial syrups.",
    priceXaf: 1500,
    badge: "Fresh Blend",
    prepMinutes: 5,
  },
  {
    id: "drink-pineapple-ginger",
    category: "drinks",
    name: "Pineapple-Ginger Zinger",
    description:
      "Cold-pressed sweet pineapple infused with fresh Cameroonian ginger root and a squeeze of lime.",
    priceXaf: 1200,
    prepMinutes: 5,
  },
  {
    id: "drink-folere-chilled",
    category: "drinks",
    name: "Chilled Foléré (Hibiscus) 50cl",
    description:
      "Slow-steeped ruby hibiscus petals lightly spiced with clove, mint & pineapple peel, served ice-cold.",
    priceXaf: 800,
    prepMinutes: 2,
  },
  {
    id: "drink-soda-malta",
    category: "drinks",
    name: "Ice-Cold Soda or Malta (33cl)",
    description:
      "Choice of Coca-Cola, Fanta, Sprite, Top Grenadine, or Malta Guinness straight from the chiller.",
    priceXaf: 600,
    prepMinutes: 2,
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "malingo-ub",
    label: "Malingo Street & UB Campus",
    areas: "Malingo, UB Junction, UB Main Gate, Dirty South, Bomaka Junction",
    feeXaf: 500,
    eta: "15–20 mins",
  },
  {
    id: "molyko-checkpoint",
    label: "Molyko, Checkpoint & Mile 17",
    areas: "Molyko Main Road, Mayor Street, Checkpoint, Mile 17, Clerks Quarters",
    feeXaf: 700,
    eta: "20–30 mins",
  },
  {
    id: "soppo-bonduma",
    label: "Great Soppo, Bonduma & Bokwango",
    areas: "Great Soppo, Bonduma Gate, Sandpit, Bokwango, Buea Town",
    feeXaf: 1000,
    eta: "25–40 mins",
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getDeliveryZoneById(id: string): DeliveryZone | undefined {
  return DELIVERY_ZONES.find((zone) => zone.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateOrderCode(): string {
  const randomFour = Math.floor(1000 + Math.random() * 9000);
  return `DFF-2026-${randomFour}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_E164}?text=${encodeURIComponent(message)}`;
}
