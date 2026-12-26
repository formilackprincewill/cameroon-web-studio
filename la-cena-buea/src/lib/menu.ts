export const BUSINESS_SLUG = "la-cena";
export const BUSINESS_NAME = "LA CENA Restaurant & Lounge";
export const BUSINESS_SHORT_NAME = "LA CENA";
export const BUSINESS_LOCATION =
  "Near Total Energies, Molyko, Buea, South West Region, Cameroon";
export const BUSINESS_PHONE_DISPLAY = "+237 6 76 28 32 47";
export const BUSINESS_PHONE_RAW = "237676283247";
export const SAMPLE_LOOKUP_CODE = "LCN-2026-3101";

export type MenuCategoryId =
  | "grills"
  | "continental"
  | "cocktails"
  | "platters";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceXaf: number;
  tag?: string;
  spicy?: boolean;
  serves?: string;
}

export interface VipLoungePackage {
  id: string;
  name: string;
  guests: string;
  priceXaf: number;
  highlights: string[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "grills",
    label: "Cameroonian Grills & Braised Fish",
    subtitle: "Charcoal-fired heritage classics infused with Molyko spices & wild njangsa",
  },
  {
    id: "continental",
    label: "Continental Mains",
    subtitle: "Refined European & contemporary evening plates crafted to order",
  },
  {
    id: "cocktails",
    label: "Signature Cocktails & Wines",
    subtitle: "Artisanal lounge pours, vintage bottles & botanical zero-proof elixirs",
  },
  {
    id: "platters",
    label: "VIP Platters & Sharing",
    subtitle: "Generous candlelit boards curated for tables, celebrations & lounge booths",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Cameroonian Grills & Braised Fish
  {
    id: "grill-bar-fish",
    category: "grills",
    name: "Charcoal-Braised Bar Fish (Poisson Braisé)",
    description:
      "Whole wild Atlantic bar marinated in crushed white pepper, ginger, country onion & herbs, grilled over glowing embers. Served with roasted ripe plantain, miondo & house piment.",
    priceXaf: 9500,
    tag: "House Signature",
    spicy: true,
  },
  {
    id: "grill-tilapia",
    category: "grills",
    name: "Royal Braised Tilapia",
    description:
      "Fresh whole tilapia basted in aromatic garlic-herb oil, charred to crisp perfection with golden bobolo, fried sweet yam & tangy onion relish.",
    priceXaf: 7500,
    spicy: true,
  },
  {
    id: "grill-pork-ribs",
    category: "grills",
    name: "Molyko Ember-Glazed Pork Ribs",
    description:
      "Slow-smoked pork ribs lacquered in caramelized Penja pepper & palm honey glaze, plated with crispy plantain chips & charred lime.",
    priceXaf: 8500,
    tag: "Chef's Choice",
  },
  {
    id: "grill-suya-brochettes",
    category: "grills",
    name: "Aged Beef Suya Brochettes",
    description:
      "Tenderloin skewers dusted in toasted peanut-ginger kankankan spice, seared over hardwood charcoal with pickled red shallots & roasted potatoes.",
    priceXaf: 6500,
    spicy: true,
  },
  {
    id: "grill-mbongo-chicken",
    category: "grills",
    name: "Smoked Flame-Grilled Half Chicken",
    description:
      "Free-range chicken marinated 24 hours in lemongrass, garlic & green chili, served with sautéed seasonal greens & spiced jollof rice.",
    priceXaf: 7000,
  },
  {
    id: "grill-prawns",
    category: "grills",
    name: "Limbe Jumbo Prawns in Garlic-Ginger Butter",
    description:
      "Chargrilled coastal tiger prawns finished with flambéed cognac herb butter, toasted brioche & fresh citrus salad.",
    priceXaf: 13500,
    tag: "Coastal Catch",
  },

  // Continental Mains
  {
    id: "cont-beef-fillet",
    category: "continental",
    name: "Pan-Seared Beef Fillet au Poivre de Penja",
    description:
      "250g prime tenderloin seared in browned butter, draped in creamy Cameroonian Penja peppercorn jus with truffle pomme purée & glazed carrots.",
    priceXaf: 14500,
    tag: "Signature Main",
  },
  {
    id: "cont-rack-lamb",
    category: "continental",
    name: "Herb-Crusted Rack of Lamb",
    description:
      "Rosemary & Dijon-crusted lamb cutlets roasted medium-rare, paired with red wine reduction, charred asparagus & dauphinoise potatoes.",
    priceXaf: 17000,
  },
  {
    id: "cont-seafood-risotto",
    category: "continental",
    name: "Saffron & Coastal Seafood Risotto",
    description:
      "Carnaroli rice slow-simmered in white wine fumet with prawns, calamari, aged parmesan & lemon zest.",
    priceXaf: 12500,
  },
  {
    id: "cont-duck-breast",
    category: "continental",
    name: "Crispy Duck Breast with Hibiscus Jus",
    description:
      "Rendered duck magret served rosy with tangy foléré-berry glaze, roasted baby turnips & sweet potato mousseline.",
    priceXaf: 15500,
    tag: "Evening Special",
  },
  {
    id: "cont-truffle-pasta",
    category: "continental",
    name: "Wild Mushroom & Black Truffle Tagliatelle",
    description:
      "Silky ribbon pasta tossed with roasted forest mushrooms, garlic confit, aged grana padano & cold-pressed truffle oil.",
    priceXaf: 10500,
  },
  {
    id: "cont-chicken-supreme",
    category: "continental",
    name: "Pan-Roasted Chicken Supreme",
    description:
      "Crisp-skinned chicken breast over saffron velouté, charred broccolini & herb-infused baby potatoes.",
    priceXaf: 9500,
  },

  // Signature Cocktails & Wines
  {
    id: "drink-ember-old-fashioned",
    category: "cocktails",
    name: "Mount Cameroon Ember Old Fashioned",
    description:
      "Small-batch bourbon stirred with smoked palm sugar syrup, aromatic bitters & expressed orange oil over hand-carved crystal ice.",
    priceXaf: 5500,
    tag: "Lounge Icon",
  },
  {
    id: "drink-buea-mist",
    category: "cocktails",
    name: "Buea Mist Hibiscus Martini",
    description:
      "Botanical gin shaken with spiced foléré reduction, fresh lime, elderflower liqueur & velvety foam.",
    priceXaf: 5000,
  },
  {
    id: "drink-champagne-spritz",
    category: "cocktails",
    name: "La Cena Champagne Gold Spritz",
    description:
      "Chilled brut sparkling wine layered with passionfruit nectar, peach bitters & an edible gold shimmer.",
    priceXaf: 6500,
    tag: "Best Seller",
  },
  {
    id: "drink-smoked-mojito",
    category: "cocktails",
    name: "Charred Pineapple & Ginger Mojito",
    description:
      "Aged dark rum muddled with grilled Buea pineapple, fresh mint, lime & fiery ginger beer.",
    priceXaf: 4500,
  },
  {
    id: "drink-folere-elixir",
    category: "cocktails",
    name: "Royal Ginger-Foléré Elixir (Zero-Proof)",
    description:
      "Cold-steeped hibiscus petals, fresh ginger root, crushed mint & sparkling botanical tonic.",
    priceXaf: 3000,
  },
  {
    id: "drink-bordeaux-reserve",
    category: "cocktails",
    name: "Saint-Émilion Grand Cru Reserve (Bottle)",
    description:
      "Velvety dark plum, cedar & warm spice — cellared and decanted tableside for evening dining.",
    priceXaf: 35000,
    tag: "Cellar Select",
  },
  {
    id: "drink-moet-brut",
    category: "cocktails",
    name: "Moët & Chandon Impérial Brut (Bottle)",
    description:
      "Vibrant green apple, citrus & brioche notes served chilled in a brass ice bucket.",
    priceXaf: 65000,
  },

  // VIP Platters & Sharing
  {
    id: "platter-royal-grill",
    category: "platters",
    name: "The La Cena Royal Grill Board",
    description:
      "Whole braised bar fish, half flame-grilled chicken, ember pork ribs, beef suya brochettes, fried plantain, miondo, crispy fries & three signature dipping sauces.",
    priceXaf: 32000,
    tag: "Serves 4",
    serves: "4 Guests",
  },
  {
    id: "platter-coastal-seafood",
    category: "platters",
    name: "Coastal Seafood Celebration Platter",
    description:
      "Two braised bar fish, 8 jumbo garlic prawns, crispy spiced calamari, grilled lobster tail, roasted plantain & herb butter.",
    priceXaf: 48000,
    tag: "VIP Favorite",
    serves: "4–5 Guests",
  },
  {
    id: "platter-lounge-tapas",
    category: "platters",
    name: "Executive Lounge Tapas & Mezze Tower",
    description:
      "Crispy suya sliders, peppered gizzard skewers, truffle arancini, grilled halloumi, spiced wings & caramelized onion dip.",
    priceXaf: 22000,
    serves: "3–4 Guests",
  },
  {
    id: "platter-champagne-booth",
    category: "platters",
    name: "La Cena Night Out Platter & Wine Duo",
    description:
      "Royal Grill Board paired with one bottle of house reserve red or white wine and chilled artisanal water.",
    priceXaf: 55000,
    tag: "Table Bundle",
    serves: "4 Guests",
  },
];

export const VIP_LOUNGE_PACKAGES: VipLoungePackage[] = [
  {
    id: "vip-gold-booth",
    name: "Gold Velvet Booth",
    guests: "Up to 6 Guests",
    priceXaf: 85000,
    highlights: [
      "Reserved candlelit velvet lounge booth",
      "1 Royal Grill Board + 1 Premium Spirit or Champagne Bottle",
      "Dedicated VIP host & priority kitchen service",
    ],
  },
  {
    id: "vip-obsidian-suite",
    name: "Obsidian Executive Lounge Table",
    guests: "Up to 10 Guests",
    priceXaf: 165000,
    highlights: [
      "Private corner lounge area with custom music ambiance",
      "Royal Grill Board + Coastal Seafood Platter + 2 Reserve Bottles",
      "Complimentary welcome cocktails & celebratory sparkler presentation",
    ],
  },
  {
    id: "vip-celebration-table",
    name: "Candlelit Birthday / Anniversary Table",
    guests: "2–4 Guests",
    priceXaf: 50000,
    highlights: [
      "Rose-petal & candle table styling",
      "3-course chef's dinner for two + sparkling wine toast",
      "Custom dessert plating with message",
    ],
  },
];

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} XAF`;
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getVipPackageById(id: string): VipLoungePackage | undefined {
  return VIP_LOUNGE_PACKAGES.find((pkg) => pkg.id === id);
}

export function generateBookingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `LCN-2026-${digits}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
