export const BUSINESS_SLUG = "chill-and-grill";
export const BUSINESS_NAME = "Chill and Grill Douala";
export const BUSINESS_LOCATION = "Bonamoussadi, Douala, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 59 02 10 97";
export const BUSINESS_PHONE_WHATSAPP = "237659021097";
export const SAMPLE_REFERENCE_CODE = "CGD-2026-4201";

export type MenuCategoryId =
  | "grillades"
  | "burgers-plateaux"
  | "cocktails"
  | "formules";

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
  spicyLevel?: 0 | 1 | 2;
  serves?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "grillades",
    label: "Grillades au Feu de Bois & Poissons Braisés",
    shortLabel: "Grillades & Braisés",
    tagline:
      "Cuits à la commande sur charbon de bois incandescent, marinés aux épices du terroir camerounais.",
  },
  {
    id: "burgers-plateaux",
    label: "Burgers & Plateaux Partage",
    shortLabel: "Burgers & Plateaux",
    tagline:
      "Généreux, fumés à la flamme et pensés pour les grandes tablées entre amis à Bonamoussadi.",
  },
  {
    id: "cocktails",
    label: "Cocktails & Boissons Glacées",
    shortLabel: "Cocktails & Bar",
    tagline:
      "Créations tropicales au bar, infusions bissap-gingembre et bières locales servies givrées.",
  },
  {
    id: "formules",
    label: "Formules Afterwork & Anniversaires",
    shortLabel: "Afterwork & VIP",
    tagline:
      "Packs clés en main pour célébrer vos fins de journée, anniversaires et soirées privées.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Grillades au Feu de Bois & Poissons Braisés
  {
    id: "bar-braise-royal",
    category: "grillades",
    name: "Bar Braisé Royal au Charbon",
    description:
      "Bar entier frais mariné au djansang, pèbè et herbes du jardin, servi avec plantains mûrs grillés, bâton de manioc et piment maison.",
    priceXaf: 8500,
    badge: "Best-seller",
    spicyLevel: 1,
    serves: "1–2 pers.",
  },
  {
    id: "carpe-braisee-bonamoussadi",
    category: "grillades",
    name: "Carpe Braisée Signature",
    description:
      "Carpe dorée sur braises vives, badigeonnée d'huile aux aromates, accompagnée de frites d'igname croustillantes et sauce verte.",
    priceXaf: 7500,
    badge: "Spécialité",
    spicyLevel: 1,
    serves: "1–2 pers.",
  },
  {
    id: "demi-poulet-braise-fume",
    category: "grillades",
    name: "Demi-Poulet Braisé Fumé au Bois",
    description:
      "Poulet fermier mariné 12h, glacé au miel et gingembre frais sur feu de bois, servi avec alloco doré et crudités croquantes.",
    priceXaf: 6500,
    spicyLevel: 1,
    serves: "1 pers.",
  },
  {
    id: "brochettes-soya-prestige",
    category: "grillades",
    name: "Brochettes de Bœuf Soya Prestige",
    description:
      "4 généreuses brochettes de filet de bœuf saisies à la flamme, poudre d'arachide épicée kankan, oignons rouges et miondo.",
    priceXaf: 5500,
    spicyLevel: 2,
    serves: "1 pers.",
  },
  {
    id: "cotelettes-agneau-braises",
    category: "grillades",
    name: "Côtelettes d'Agneau aux Braises",
    description:
      "Côtelettes tendres saisies au romarin et ail rôti, servies avec pommes sautées aux herbes et sauce barbecue fumée.",
    priceXaf: 11000,
    badge: "Chef",
    spicyLevel: 0,
    serves: "1 pers.",
  },
  {
    id: "travers-porc-caramelises",
    category: "grillades",
    name: "Travers de Porc Caramélisés au Feu de Bois",
    description:
      "Ribs fondants cuits lentement puis laqués à la braise aux épices douces, accompagnés de frites maison et coleslaw.",
    priceXaf: 9500,
    spicyLevel: 1,
    serves: "1–2 pers.",
  },

  // Burgers & Plateaux Partage
  {
    id: "smash-burger-braise",
    category: "burgers-plateaux",
    name: "Smash Burger Braise & Cheddar Affiné",
    description:
      "Double steak de bœuf grillé à la flamme, cheddar fondant, oignons caramélisés, sauce fumée Chill & Grill et frites dorées.",
    priceXaf: 6000,
    badge: "Populaire",
    spicyLevel: 0,
    serves: "1 pers.",
  },
  {
    id: "burger-poulet-avocat",
    category: "burgers-plateaux",
    name: "Burger Poulet Croustillant & Avocat",
    description:
      "Filet de poulet mariné pané minute, tranches d'avocat frais, mayonnaise au citron vert, pickles et frites de patate douce.",
    priceXaf: 5500,
    spicyLevel: 0,
    serves: "1 pers.",
  },
  {
    id: "plateau-chill-duo",
    category: "burgers-plateaux",
    name: "Plateau Chill & Grill Duo",
    description:
      "1 poisson braisé entier, ½ poulet fumé, 4 brochettes soya, plantains mûrs, frites maison, miondo et trio de sauces.",
    priceXaf: 18500,
    badge: "À partager",
    spicyLevel: 1,
    serves: "2 pers.",
  },
  {
    id: "grand-plateau-bonamoussadi",
    category: "burgers-plateaux",
    name: "Grand Plateau Bonamoussadi",
    description:
      "2 poissons braisés, 1 poulet entier braisé, 6 brochettes soya, travers de porc caramélisés et accompagnements assortis.",
    priceXaf: 35000,
    badge: "Table Royale",
    spicyLevel: 1,
    serves: "4 pers.",
  },
  {
    id: "assiette-tapas-terrasse",
    category: "burgers-plateaux",
    name: "Assiette Tapas de la Terrasse",
    description:
      "Ailes de poulet fumées au barbecue, nems croustillants au bœuf, accras épicés et beignets de plantain avec sauce cocktail.",
    priceXaf: 9000,
    spicyLevel: 1,
    serves: "2–3 pers.",
  },

  // Cocktails & Boissons Glacées
  {
    id: "braise-passion-spritz",
    category: "cocktails",
    name: "Braise Passion Spritz",
    description:
      "Rhum ambré, fruit de la passion frais, sirop de gingembre maison, citron vert pressé et feuilles de menthe.",
    priceXaf: 4500,
    badge: "Signature",
    spicyLevel: 0,
  },
  {
    id: "bonamoussadi-sunset",
    category: "cocktails",
    name: "Bonamoussadi Sunset",
    description:
      "Gin aromatique, infusion glacée de bissap, jus d'ananas rôti au feu de bois et trait de tonic pétillant.",
    priceXaf: 4500,
    badge: "Best-seller",
    spicyLevel: 0,
  },
  {
    id: "mojito-mangue-basilic",
    category: "cocktails",
    name: "Mojito Mangue & Basilic Frais",
    description:
      "Rhum blanc, purée de mangue mûre de saison, citron vert pilé, basilic frais, sucre de canne et glace pilée.",
    priceXaf: 4000,
    spicyLevel: 0,
  },
  {
    id: "mocktail-bissap-gingembre",
    category: "cocktails",
    name: "Mocktail Bissap Gingembre Glacé",
    description:
      "Infusion artisanale sans alcool de fleurs d'hibiscus, gingembre frais, menthe verte et zeste d'orange douce.",
    priceXaf: 2500,
    spicyLevel: 0,
  },
  {
    id: "seau-bieres-glacees",
    category: "cocktails",
    name: "Seau de 5 Bières Locales Glacées",
    description:
      "Assortiment au choix (33 Export, Castel, Kadji Beer ou Mützig) servi dans un seau de glace pilée bien frais.",
    priceXaf: 6500,
    badge: "Terrasse",
    spicyLevel: 0,
  },
  {
    id: "jus-naturels-presses",
    category: "cocktails",
    name: "Jus Naturels Pressés du Jour",
    description:
      "Pressés à froid chaque matin : Ananas-Gingembre, Corossol onctueux ou Pastèque-Citron Vert.",
    priceXaf: 2000,
    spicyLevel: 0,
  },

  // Formules Afterwork & Anniversaires
  {
    id: "formule-afterwork-duo",
    category: "formules",
    name: "Formule Afterwork Terrasse",
    description:
      "1 Assiette Tapas de la Terrasse + 2 Cocktails Signature (ou 4 bières locales glacées). Idéal dès 17h30.",
    priceXaf: 15000,
    badge: "17h–21h",
    serves: "2 pers.",
  },
  {
    id: "pack-team-afterwork",
    category: "formules",
    name: "Pack Team Afterwork",
    description:
      "1 Grand Plateau Bonamoussadi + 2 Assiettes Tapas + 2 Seaux de bières glacées ou 6 Cocktails au choix.",
    priceXaf: 55000,
    badge: "Équipe",
    serves: "6 pers.",
  },
  {
    id: "pack-anniversaire-vip",
    category: "formules",
    name: "Pack Anniversaire VIP Lounge",
    description:
      "2 Grands Plateaux Bonamoussadi, 10 Cocktails Signature, espace lounge réservé, musique et gâteau avec bougies étincelles.",
    priceXaf: 110000,
    badge: "Anniversaire",
    serves: "10 pers.",
  },
  {
    id: "privatisation-carre-terrasse",
    category: "formules",
    name: "Privatisation Carré Terrasse",
    description:
      "Buffet grillades au feu de bois sur mesure, bar à cocktails dédié, sonorisation lounge et maître d'hôtel privé.",
    priceXaf: 220000,
    badge: "Sur mesure",
    serves: "15–25 pers.",
  },
];

export const SEATING_ZONES = [
  {
    id: "terrasse",
    label: "Terrasse Grillades",
    description: "En plein air près des braises & ambiance musicale",
  },
  {
    id: "lounge",
    label: "Carré Lounge & Bar",
    description: "Banquettes confortables, cocktails & afterwork",
  },
  {
    id: "vip",
    label: "Salon VIP Privatif",
    description: "Espace réservé pour anniversaires et dîners d'affaires",
  },
] as const;

export const EVENT_TYPES = [
  "Afterwork d'entreprise",
  "Anniversaire VIP",
  "Soirée Privée / Privatisation",
  "Dîner de Groupe / Retrouvailles",
  "Pot de départ / Célébration",
] as const;

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${formatted} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CGD-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_WHATSAPP}?text=${encodeURIComponent(message)}`;
}
