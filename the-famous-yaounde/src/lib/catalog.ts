export const BUSINESS_SLUG = "the-famous";
export const BUSINESS_NAME = "The Famous Restaurant & Lounge";
export const BUSINESS_SHORT_NAME = "The Famous";
export const BUSINESS_LOCATION = "Bastos, Yaoundé, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 56 89 80 01";
export const BUSINESS_PHONE_DIGITS = "237656898001";
export const SAMPLE_REFERENCE_CODE = "TFY-2026-5401";

export type MenuCategoryId =
  | "entrees"
  | "plats"
  | "cave"
  | "desserts";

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
  pairing?: string;
  badge?: string;
}

export interface SeatingSpace {
  id: "salle_gastronomique" | "terrasse_bastos" | "salon_vip_cave" | "lounge_cocktails";
  label: string;
  subtitle: string;
  depositPerGuestXaf: number;
  minGuests: number;
  maxGuests: number;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "entrees",
    label: "Entrées Gastronomiques & Fruits de Mer",
    shortLabel: "Entrées & Mer",
    subtitle:
      "Mises en bouche raffinées, produits de la côte atlantique et classiques de haute table revisités.",
  },
  {
    id: "plats",
    label: "Plats Signatures & Grillades Fines",
    shortLabel: "Plats Signatures",
    subtitle:
      "Pièces maturées, poissons nobles et accords subtils entre haute gastronomie internationale et terroir camerounais.",
  },
  {
    id: "cave",
    label: "Cave à Vins & Cocktails Création",
    shortLabel: "Cave & Mixologie",
    subtitle:
      "Grands crus de Bordeaux et de Bourgogne, champagnes millésimés et cocktails signatures préparés au bar.",
  },
  {
    id: "desserts",
    label: "Desserts Pâtissiers & Menus Dégustation",
    shortLabel: "Desserts & Menus",
    subtitle:
      "Haute pâtisserie française au cacao grand cru du Cameroun et parcours dégustation du Chef.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Entrées Gastronomiques & Fruits de Mer
  {
    id: "carpaccio-st-jacques",
    category: "entrees",
    name: "Carpaccio de Saint-Jacques & Agrumes de Bastos",
    description:
      "Noix de Saint-Jacques tranchées minute, huile de truffe blanche, perles de yuzu et jeunes pousses.",
    priceXaf: 16500,
    pairing: "Chablis 1er Cru",
    badge: "Signature",
  },
  {
    id: "foie-gras-maison",
    category: "entrees",
    name: "Foie Gras de Canard Mi-Cuit au Poivre de Penja",
    description:
      "Terrine maison marinée au cognac, chutney de mangue rôtie et brioche feuilletée tiède.",
    priceXaf: 19000,
    pairing: "Sauternes Château",
    badge: "Coup de Cœur",
  },
  {
    id: "gambas-kribi-flambees",
    category: "entrees",
    name: "Gambas Royales de Kribi Flambées au Cognac",
    description:
      "Grosses gambas sauvages snackées au beurre demi-sel, émulsion bisque safranée et ail confit.",
    priceXaf: 18500,
    pairing: "Pouilly-Fumé",
  },
  {
    id: "burrata-truffe-noire",
    category: "entrees",
    name: "Burrata des Pouilles, Tomates Anciennes & Truffe",
    description:
      "Crème de burrata fraîche, pétales de truffe noire, balsamique vieilli 12 ans et basilic pourpre.",
    priceXaf: 15000,
  },
  {
    id: "tartare-thon-rouge",
    category: "entrees",
    name: "Tartare de Thon Rouge au Couteau & Avocat",
    description:
      "Thon rouge frais, vinaigrette sésame-gingembre, mousseline d'avocat et tuile croustillante au riz noir.",
    priceXaf: 14500,
  },

  // Plats Signatures & Grillades Fines
  {
    id: "filet-boeuf-rossini",
    category: "plats",
    name: "Tournedos de Bœuf Rossini & Jus Truffé",
    description:
      "Cœur de filet maturé 28 jours, escalope de foie gras poêlée, mousseline de pommes de terre et jus corsé.",
    priceXaf: 32000,
    pairing: "Saint-Émilion Grand Cru",
    badge: "Incontournable",
  },
  {
    id: "carre-agneau-penja",
    category: "plats",
    name: "Carré d'Agneau Rôti en Croûte d'Herbes & Penja",
    description:
      "Agneau rosé à la perfection, gratin dauphinois doré, légumes glacés de saison et jus au thym.",
    priceXaf: 29500,
    pairing: "Pauillac",
  },
  {
    id: "bar-sauvage-champagne",
    category: "plats",
    name: "Filet de Bar Sauvage, Beurre Blanc au Champagne",
    description:
      "Bar de ligne rôti sur peau, risotto crémeux aux asperges vertes et œufs de saumon.",
    priceXaf: 26500,
    pairing: "Meursault",
    badge: "Chef",
  },
  {
    id: "cote-boeuf-grille",
    category: "plats",
    name: "Côte de Bœuf Maturée à Partager (900g)",
    description:
      "Saisie à la flamme, os à moelle rôti, trio de sauces maison (poivre de Penja, béarnaise, échalote) et garnitures.",
    priceXaf: 58000,
    pairing: "Pomerol",
  },
  {
    id: "homard-bleu-thermidor",
    category: "plats",
    name: "Demi-Homard Grillé au Beurre d'Estragon",
    description:
      "Homard entier préparé minute, purée de patate douce vanillée et beurre blanc légèrement relevé.",
    priceXaf: 38000,
    badge: "Prestige",
  },

  // Cave à Vins & Cocktails Création
  {
    id: "cocktail-famous-gold",
    category: "cave",
    name: "Le Famous Gold Martini (Signature)",
    description:
      "Vodka ultra-premium, liqueur de fleur de sureau, purée de fruit de la passion frais et voile de champagne brut.",
    priceXaf: 11000,
    badge: "Signature",
  },
  {
    id: "cocktail-velours-bastos",
    category: "cave",
    name: "Velours de Bastos (Old Fashioned Fumé)",
    description:
      "Bourbon small batch infusé à la fève tonka, bitter cacao du Cameroun, fumé au bois de chêne devant vous.",
    priceXaf: 12500,
    badge: "Bar Lounge",
  },
  {
    id: "bordeaux-saint-emilion",
    category: "cave",
    name: "Château Saint-Émilion Grand Cru (Bouteille 75cl)",
    description:
      "Robe grenat profonde, notes de mûre, cuir fin et épices douces. Sélection exclusive de notre sommelier.",
    priceXaf: 65000,
  },
  {
    id: "champagne-brut-imperial",
    category: "cave",
    name: "Champagne Brut Impérial — Maison de Reims (75cl)",
    description:
      "Bulle fine et persistante, arômes de poire blanche, brioche dorée et agrumes frais. Servi en seau d'argent.",
    priceXaf: 95000,
    badge: "Cave Prestige",
  },
  {
    id: "mocktail-hibiscus-royal",
    category: "cave",
    name: "Élixir Hibiscus & Gingembre Royal (Sans Alcool)",
    description:
      "Infusion froide de fleurs d'hibiscus, gingembre pressé, citron vert, sirop de miel et eau pétillante fine.",
    priceXaf: 7500,
  },

  // Desserts Pâtissiers & Menus Dégustation
  {
    id: "sphere-chocolat-cameroun",
    category: "desserts",
    name: "Sphère Chocolat Grand Cru du Cameroun 72%",
    description:
      "Coque chocolat noir, cœur fondant praliné noisette, glace vanille Bourbon et caramel chaud versé à table.",
    priceXaf: 10500,
    badge: "Signature",
  },
  {
    id: "millefeuille-vanille-bourbon",
    category: "desserts",
    name: "Mille-Feuille Caramélisé à la Vanille de Madagascar",
    description:
      "Feuilletage inversé ultra-croustillant, crème légère diplomate à la gousse de vanille et coulis caramel.",
    priceXaf: 9500,
  },
  {
    id: "pavlova-exotique",
    category: "desserts",
    name: "Pavlova Craquante Mangue, Passion & Citron Vert",
    description:
      "Meringue française légère, chantilly mascarpone et brunoise de fruits tropicaux frais.",
    priceXaf: 9000,
  },
  {
    id: "menu-degustation-prestige",
    category: "desserts",
    name: "Menu Dégustation « L'Excellence de Bastos » (4 Temps)",
    description:
      "Amuse-bouche du Chef, Entrée gastronomique, Plat signature au choix et Dessert pâtissier. (Par personne)",
    priceXaf: 48000,
    pairing: "Accord Mets & Vins disponible (+25 000 FCFA)",
    badge: "Menu Chef",
  },
  {
    id: "menu-diplomatique-cave",
    category: "desserts",
    name: "Menu Gastronomique « Table des Ambassadeurs » (5 Temps)",
    description:
      "Parcours complet avec Foie Gras ou Saint-Jacques, Bar Sauvage, Tournedos Rossini, Fromages affinés & Dessert.",
    priceXaf: 68000,
    badge: "Haute Table",
  },
];

export const SEATING_SPACES: SeatingSpace[] = [
  {
    id: "salle_gastronomique",
    label: "Salle Gastronomique Principale",
    subtitle: "Ambiance feutrée, nappes blanches, service à l'assiette et lumière tamisée.",
    depositPerGuestXaf: 15000,
    minGuests: 1,
    maxGuests: 16,
  },
  {
    id: "terrasse_bastos",
    label: "Terrasse Extérieure & Jardin Lounge",
    subtitle: "Soirées sous les étoiles au cœur de Bastos, brise fraîche et cocktails signatures.",
    depositPerGuestXaf: 12000,
    minGuests: 1,
    maxGuests: 24,
  },
  {
    id: "salon_vip_cave",
    label: "Salon Privé VIP & Cave à Vins",
    subtitle: "Discrétion absolue pour dîners d'affaires, délégations diplomatiques et célébrations.",
    depositPerGuestXaf: 25000,
    minGuests: 4,
    maxGuests: 20,
  },
  {
    id: "lounge_cocktails",
    label: "Bar Lounge & Carré Mixologie",
    subtitle: "Fauteuils velours, dégustation de grands spiritueux, tapas gastronomiques et musique lounge.",
    depositPerGuestXaf: 10000,
    minGuests: 1,
    maxGuests: 12,
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getSeatingSpaceById(id: string): SeatingSpace | undefined {
  return SEATING_SPACES.find((space) => space.id === id);
}

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toLocaleString("fr-FR").replace(/\u202f/g, " ")} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `TFY-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_DIGITS}?text=${encodeURIComponent(message)}`;
}
