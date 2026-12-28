export const BUSINESS_SLUG = "ck-pastries";
export const BUSINESS_NAME = "C$K Pastries";
export const BUSINESS_LOCATION = "Molyko, Buea, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 83 78 40 27";
export const BUSINESS_PHONE_RAW = "237683784027";
export const SAMPLE_TRACKING_CODE = "CKP-2026-4001";

export type MenuCategoryId =
  | "cakes"
  | "cupcakes"
  | "savory"
  | "platters";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export interface BakeryItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceXaf: number;
  serves: string;
  badge?: string;
  sameDay?: boolean;
}

export interface CakeSizeOption {
  id: string;
  label: string;
  serves: string;
  basePriceXaf: number;
}

export interface CakeOption {
  id: string;
  label: string;
  extraXaf: number;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "cakes",
    label: "Celebration & Wedding Cakes",
    shortLabel: "Cakes",
    tagline: "Hand-frosted buttercream, velvet sponges & bespoke floral finishes.",
  },
  {
    id: "cupcakes",
    label: "Cupcake & Dessert Boxes",
    shortLabel: "Cupcakes & Boxes",
    tagline: "Swirled to order daily — ideal for UB surprises & sweet gifting.",
  },
  {
    id: "savory",
    label: "Savory Meat Pies & Chin-Chin",
    shortLabel: "Meat Pies & Savory",
    tagline: "Flaky golden crusts, spiced Buea fillings & crisp honey-nutmeg chin-chin.",
  },
  {
    id: "platters",
    label: "Party & Corporate Platters",
    shortLabel: "Party Platters",
    tagline: "Curated sweet-and-savory boxes for graduations, offices & family gatherings.",
  },
];

export const BAKERY_MENU: BakeryItem[] = [
  // Celebration & Wedding Cakes
  {
    id: "cake-bento-6",
    category: "cakes",
    name: "Molyko Buttercream Bento Cake (6-inch)",
    description:
      "Fluffy vanilla bean or rich cocoa sponge finished in silky Swiss buttercream with custom piped message.",
    priceXaf: 15000,
    serves: "6–8 slices",
    badge: "Same-Day Favorite",
    sameDay: true,
  },
  {
    id: "cake-rose-velvet-8",
    category: "cakes",
    name: "Rose-Berry Red Velvet Celebration (8-inch)",
    description:
      "Signature crimson cocoa layers filled with whipped mascarpone cream cheese and fresh berry glaze drip.",
    priceXaf: 25000,
    serves: "12–16 slices",
    badge: "Bestseller",
    sameDay: true,
  },
  {
    id: "cake-belgian-cocoa-8",
    category: "cakes",
    name: "Double Cocoa Velvet Ganache (8-inch)",
    description:
      "Moist dark chocolate sponge layered with salted caramel and glossy cocoa ganache curls.",
    priceXaf: 28000,
    serves: "12–16 slices",
    sameDay: true,
  },
  {
    id: "cake-honey-lemon-10",
    category: "cakes",
    name: "Honey Gold Lemon & Coconut Cake (10-inch)",
    description:
      "Bright citrus-soaked sponge paired with toasted coconut cream and edible gold leaf accents.",
    priceXaf: 38000,
    serves: "20–25 slices",
  },
  {
    id: "cake-two-tier-celebration",
    category: "cakes",
    name: "Two-Tier Floral Celebration Cake (6\" + 8\")",
    description:
      "Showstopping dual-flavor tiered cake adorned with silk-textured buttercream florals and custom topper.",
    priceXaf: 65000,
    serves: "35–45 slices",
    badge: "Graduations & Milestones",
  },
  {
    id: "cake-wedding-three-tier",
    category: "cakes",
    name: "Bespoke Three-Tier Wedding Centerpiece",
    description:
      "Architectural 3-tier wedding masterpiece (6\" + 8\" + 10\") with custom palette, sugar blooms & Buea venue setup.",
    priceXaf: 145000,
    serves: "80–100 slices",
    badge: "Bridal Atelier",
  },

  // Cupcake & Dessert Boxes
  {
    id: "box-cupcakes-6",
    category: "cupcakes",
    name: "Signature Swirl Cupcake Box (6 pcs)",
    description:
      "Assorted vanilla bean, red velvet, and chocolate fudge cupcakes piped with rose-berry & honey buttercream.",
    priceXaf: 6000,
    serves: "6 cupcakes",
    badge: "UB Student Favorite",
    sameDay: true,
  },
  {
    id: "box-cupcakes-12",
    category: "cupcakes",
    name: "Grand Celebration Cupcake Box (12 pcs)",
    description:
      "A dozen gourmet filled cupcakes with custom celebration toppers and ribbon-tied gift box.",
    priceXaf: 11500,
    serves: "12 cupcakes",
    badge: "Most Gifted",
    sameDay: true,
  },
  {
    id: "box-cinnamon-rolls",
    category: "cupcakes",
    name: "Warm Glazed Brioche Cinnamon Rolls (6 pcs)",
    description:
      "Pillow-soft brown-sugar cinnamon rolls finished with warm vanilla-cream glaze and toasted pecans.",
    priceXaf: 7500,
    serves: "6 large rolls",
    sameDay: true,
  },
  {
    id: "box-fudge-brownies",
    category: "cupcakes",
    name: "Salted Caramel Cocoa Brownie Box (8 pcs)",
    description:
      "Crackly-top dark chocolate brownies swirled with house-made honey caramel and sea salt flakes.",
    priceXaf: 8000,
    serves: "8 squares",
    sameDay: true,
  },
  {
    id: "box-berry-tarts",
    category: "cupcakes",
    name: "Artisanal Fruit & Custard Tartlets (6 pcs)",
    description:
      "Crisp almond pastry shells filled with Madagascar vanilla pastry cream and glazed seasonal fruit.",
    priceXaf: 9000,
    serves: "6 tartlets",
  },

  // Savory Meat Pies & Chin-Chin
  {
    id: "savory-meatpies-6",
    category: "savory",
    name: "Golden Spiced Beef Meat Pies (Box of 6)",
    description:
      "Buttery, melt-in-your-mouth shortcrust pastry generously packed with slow-braised spiced beef & vegetables.",
    priceXaf: 4500,
    serves: "6 meat pies",
    badge: "Baked Hourly",
    sameDay: true,
  },
  {
    id: "savory-meatpies-12",
    category: "savory",
    name: "Family Beef Meat Pie Box (12 pcs)",
    description:
      "A warm dozen of our signature flaky Molyko meat pies — crisp outside, juicy savory filling inside.",
    priceXaf: 8500,
    serves: "12 meat pies",
    sameDay: true,
  },
  {
    id: "savory-chicken-puffs",
    category: "savory",
    name: "Herb Chicken & Sweet Corn Puffs (8 pcs)",
    description:
      "Flaky laminated pastry pockets stuffed with creamy herb-roasted chicken and bell peppers.",
    priceXaf: 6500,
    serves: "8 puffs",
    sameDay: true,
  },
  {
    id: "savory-sausage-rolls",
    category: "savory",
    name: "Flaky Glazed Sausage Rolls (10 pcs)",
    description:
      "Seasoned pork or chicken sausage wrapped in golden sesame-brushed puff pastry.",
    priceXaf: 6000,
    serves: "10 rolls",
    sameDay: true,
  },
  {
    id: "savory-chinchin-jar",
    category: "savory",
    name: "Crunchy Honey-Nutmeg Chin-Chin Bucket (1 kg)",
    description:
      "Light, aromatic, golden-fried Cameroonian chin-chin delicately spiced with freshly grated nutmeg & milk.",
    priceXaf: 5500,
    serves: "1 kg sealed tub",
    badge: "Pantry Classic",
    sameDay: true,
  },

  // Party & Corporate Platters
  {
    id: "platter-ub-grad",
    category: "platters",
    name: "UB Celebration Sweet & Savory Platter",
    description:
      "12 meat pies, 12 sausage rolls, 12 glazed cupcakes, and 1 kg chin-chin — ready for campus or home parties.",
    priceXaf: 26000,
    serves: "12–15 guests",
    badge: "Best Value",
    sameDay: true,
  },
  {
    id: "platter-office-box",
    category: "platters",
    name: "Buea Executive Boardroom Pastry Box",
    description:
      "20 assorted mini meat pies, 15 chicken puffs, 12 cinnamon roll bites & 12 brownie squares for seminars.",
    priceXaf: 35000,
    serves: "15–20 guests",
  },
  {
    id: "platter-birthday-combo",
    category: "platters",
    name: "Complete Birthday Surprise Bundle",
    description:
      "8-inch custom celebration cake + 6 matching cupcakes + 6 warm beef meat pies + birthday candle & card.",
    priceXaf: 34000,
    serves: "12–16 guests",
    badge: "All-in-One",
    sameDay: true,
  },
  {
    id: "platter-wedding-dessert",
    category: "platters",
    name: "Reception Dessert & Finger-Food Table",
    description:
      "40 mini cupcakes, 40 meat pies, 40 spring/sausage rolls & 30 tartlets styled for weddings and traditional ceremonies.",
    priceXaf: 85000,
    serves: "40–50 guests",
  },
];

export const CAKE_SIZES: CakeSizeOption[] = [
  { id: "6-inch", label: "6-inch Petite (2 layers)", serves: "6–8 guests", basePriceXaf: 15000 },
  { id: "8-inch", label: "8-inch Classic (3 layers)", serves: "12–16 guests", basePriceXaf: 25000 },
  { id: "10-inch", label: "10-inch Grand (3 layers)", serves: "20–28 guests", basePriceXaf: 36000 },
  { id: "2-tier", label: "2-Tier Celebration (6\" + 8\")", serves: "35–45 guests", basePriceXaf: 65000 },
  { id: "3-tier", label: "3-Tier Wedding (6\" + 8\" + 10\")", serves: "80–100 guests", basePriceXaf: 145000 },
];

export const CAKE_FLAVORS: CakeOption[] = [
  { id: "vanilla-bean", label: "Madagascar Vanilla Bean", extraXaf: 0 },
  { id: "red-velvet", label: "Rose-Berry Red Velvet", extraXaf: 2500 },
  { id: "double-cocoa", label: "Rich Buea Dark Cocoa", extraXaf: 2000 },
  { id: "lemon-coconut", label: "Honey Lemon & Coconut", extraXaf: 2000 },
  { id: "marble-swirl", label: "Buttercream Marble Swirl", extraXaf: 1500 },
];

export const CAKE_FROSTINGS: CakeOption[] = [
  { id: "swiss-buttercream", label: "Silky Ivory Buttercream", extraXaf: 0 },
  { id: "cream-cheese", label: "Whipped Mascarpone Cream Cheese", extraXaf: 3000 },
  { id: "rose-berry-glaze", label: "Rose-Berry Glaze & Floral Pipings", extraXaf: 3500 },
  { id: "cocoa-ganache", label: "Glossy Dark Chocolate Ganache", extraXaf: 3000 },
  { id: "fondant-editorial", label: "Smooth Editorial Fondant Finish", extraXaf: 8000 },
];

export const DELIVERY_FEES: Record<"pickup" | "molyko_ub" | "buea_town", { label: string; feeXaf: number; eta: string }> = {
  pickup: {
    label: "Bakery Pickup (Molyko, Buea)",
    feeXaf: 0,
    eta: "Ready at your chosen slot",
  },
  molyko_ub: {
    label: "Molyko & UB Same-Day Delivery",
    feeXaf: 1000,
    eta: "45–90 mins after baking",
  },
  buea_town: {
    label: "Greater Buea Delivery (Soppo, Bonduma, Mile 17, Clerks Qtrs)",
    feeXaf: 2000,
    eta: "60–120 mins after baking",
  },
};

export function getMenuItemById(id: string): BakeryItem | undefined {
  return BAKERY_MENU.find((item) => item.id === id);
}

export function getCakeSizeById(id: string): CakeSizeOption | undefined {
  return CAKE_SIZES.find((s) => s.id === id);
}

export function getCakeFlavorById(id: string): CakeOption | undefined {
  return CAKE_FLAVORS.find((f) => f.id === id);
}

export function getCakeFrostingById(id: string): CakeOption | undefined {
  return CAKE_FROSTINGS.find((f) => f.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `CKP-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
