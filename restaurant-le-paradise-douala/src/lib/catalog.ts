export const BUSINESS_SLUG = "restaurant-le-paradise";
export const BUSINESS_NAME = "Restaurant Le Paradise";
export const BUSINESS_ADDRESS = "520 Rue Tokoto, Bonapriso, Douala, Cameroun";
export const PRIMARY_PHONE = "+237 6 96 56 41 84";
export const SECONDARY_PHONE = "+237 6 75 60 28 88";
export const WHATSAPP_NUMBER = "237696564184";
export const DEMO_REFERENCE_CODE = "RLP-2026-3601";

export type MenuCategoryId =
  | "entrees"
  | "grillades"
  | "afro-fusion"
  | "cave-desserts";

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
  signature?: boolean;
  tag?: string;
}

export interface DiningZone {
  id: string;
  label: string;
  description: string;
}

export interface EventPackage {
  id: string;
  name: string;
  description: string;
  basePriceXaf: number;
  includedGuests: number;
  extraGuestXaf: number;
  highlights: string[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "entrees",
    label: "Entrées & Carpaccios",
    subtitle: "Fraîcheur côtière, herbes du jardin et dressages délicats",
  },
  {
    id: "grillades",
    label: "Grillades & Poissons Braisés",
    subtitle: "Cuissons au feu de bois, poissons nobles du Wouri et pièces choisies",
  },
  {
    id: "afro-fusion",
    label: "Spécialités Camerounaises & Afro-Fusion",
    subtitle: "Terroir camerounais revisité avec précision gastronomique",
  },
  {
    id: "cave-desserts",
    label: "Vins, Cocktails & Desserts",
    subtitle: "Créations botaniques, grands crus sélectionnés et douceurs maison",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Entrées & Carpaccios
  {
    id: "carpaccio-bar-mangue",
    category: "entrees",
    name: "Carpaccio de Bar Sauvage & Mangue Verte",
    description:
      "Fines tranches de bar du littoral, vinaigrette au citron vert, poivre de Penja blanc, coriandre fraîche et tuile de manioc.",
    priceXaf: 9500,
    signature: true,
    tag: "Frais",
  },
  {
    id: "carpaccio-boeuf-truffe",
    category: "entrees",
    name: "Carpaccio de Bœuf au Parmesan 24 Mois",
    description:
      "Filet de bœuf mariné à l'huile de truffe noire, roquette sauvage, câpres croquantes et éclats de parmesan affiné.",
    priceXaf: 11000,
    tag: "Classique",
  },
  {
    id: "tartare-avocat-crevettes",
    category: "entrees",
    name: "Tartare d'Avocat de l'Ouest & Gambas Poêlées",
    description:
      "Avocat crémeux au gingembre doux, queues de gambas snackées au beurre citronné et pickles d'oignons rouges.",
    priceXaf: 10500,
    signature: true,
  },
  {
    id: "burrata-tomates-heirloom",
    category: "entrees",
    name: "Burrata Crémeuse des Pouilles & Basilic Pourpre",
    description:
      "Tomates confites au thym, huile d'olive vierge extra, réduction balsamique et focaccia tiède au romarin.",
    priceXaf: 12000,
    tag: "Végétarien",
  },

  // Grillades & Poissons Braisés
  {
    id: "bar-braise-tokoto",
    category: "grillades",
    name: "Bar Entier Braisé « Rue Tokoto »",
    description:
      "Bar frais mariné aux épices secrètes de la maison, braisé à la flamme, servi avec plantains mûrs rôtis, bâton de manioc et sauce verte.",
    priceXaf: 18500,
    signature: true,
    tag: "Incontournable",
  },
  {
    id: "gambas-royales-penja",
    category: "grillades",
    name: "Gambas Royales Grillées au Poivre de Penja",
    description:
      "Grosses gambas flambées au cognac, beurre persillé à l'ail confit, riz basmati safrané et légumes croquants.",
    priceXaf: 22000,
    signature: true,
  },
  {
    id: "cote-de-boeuf-matures",
    category: "grillades",
    name: "Entrecôte Grillée Sauce Poivre Noir & Échalotes",
    description:
      "Pièce de 320g saisie sur pierre chaude, mousseline de pommes de terre fumées et asperges vertes grillées.",
    priceXaf: 19500,
  },
  {
    id: "brochettes-capitaine",
    category: "grillades",
    name: "Brochettes de Capitaine & Chorizo Doux",
    description:
      "Cubes de capitaine marinés au citron confit, poivrons grillés, coulis de tomates rôties et pommes grenailles.",
    priceXaf: 16500,
  },

  // Spécialités Camerounaises & Afro-Fusion
  {
    id: "ndole-royal-gambas",
    category: "afro-fusion",
    name: "Ndolé Royal aux Gambas & Bœuf Fondant",
    description:
      "Feuilles de ndolé mijotées lentement aux arachides fraîches, gambas rôties, bœuf braisé et miondo artisanal ou plantains dorés.",
    priceXaf: 16000,
    signature: true,
    tag: "Terroir",
  },
  {
    id: "poulet-dg-paradise",
    category: "afro-fusion",
    name: "Poulet DG Signature Le Paradise",
    description:
      "Volaille fermière dorée, plantains mûrs caramélisés, julienne de poivrons, carottes glacées et jus réduit au gingembre frais.",
    priceXaf: 15500,
    signature: true,
  },
  {
    id: "mbongo-tchobi-silure",
    category: "afro-fusion",
    name: "Mbongo Tchobi de Machoiron Façon Gastronomique",
    description:
      "Sauce noire parfumée au hiomi et djansang torréfié, filet de poisson tendre, ignames vapeur et huile parfumée au basilic.",
    priceXaf: 14500,
    tag: "Authentique",
  },
  {
    id: "souris-agneau-bissap",
    category: "afro-fusion",
    name: "Souris d'Agneau Confite au Jus de Foléré & Épices",
    description:
      "Cuisson lente 7 heures, réduction d'hibiscus et cannelle douce, purée de patate douce rôtie et éclats de noix de cajou.",
    priceXaf: 21000,
    tag: "Afro-Fusion",
  },

  // Vins, Cocktails & Desserts
  {
    id: "cocktail-jardin-bonapriso",
    category: "cave-desserts",
    name: "Cocktail Signature « Jardin de Bonapriso »",
    description:
      "Gin botanique infusé à la citronnelle, liqueur de fleur de sureau, purée de fruit de la passion et tonic artisanal.",
    priceXaf: 7500,
    signature: true,
    tag: "Bar",
  },
  {
    id: "vin-saint-emilion",
    category: "cave-desserts",
    name: "Château Grand Cru Saint-Émilion (Bouteille)",
    description:
      "Notes de fruits noirs mûrs, boisé soyeux et finale veloutée — sélectionné par notre sommelier pour accompagner nos grillades.",
    priceXaf: 48000,
    tag: "Cave",
  },
  {
    id: "moelleux-cacao-cameroun",
    category: "cave-desserts",
    name: "Moelleux au Grand Cru de Cacao du Cameroun",
    description:
      "Cœur coulant chocolat noir 70%, glace artisanale à la vanille de Madagascar et praliné aux cacahuètes grillées.",
    priceXaf: 7000,
    signature: true,
    tag: "Dessert",
  },
  {
    id: "pavlova-mangue-passion",
    category: "cave-desserts",
    name: "Pavlova Exotique Mangue, Passion & Citron Vert",
    description:
      "Meringue croquante, chantilly légère au mascarpone, brunoise de mangue fraîche et sorbet fruit de la passion.",
    priceXaf: 6500,
    tag: "Dessert",
  },
];

export const DINING_ZONES: DiningZone[] = [
  {
    id: "terrasse-jardin",
    label: "Terrasse Jardin Tropical",
    description: "Sous les palmiers illuminés, ambiance douce et brise du soir.",
  },
  {
    id: "salle-climatisee",
    label: "Salle Principale Climatisée",
    description: "Cadre feutré et élégant pour déjeuners d'affaires et dîners.",
  },
  {
    id: "salon-prive",
    label: "Salon Privé VIP (8–18 pers.)",
    description: "Espace confidentiel avec service dédié et carte des vins.",
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: "dejeuner-affaires",
    name: "Dîner ou Déjeuner d'Affaires",
    description:
      "Menu 3 temps sur-mesure, eau minérale, café et service discret en salon privé.",
    basePriceXaf: 250000,
    includedGuests: 12,
    extraGuestXaf: 22000,
    highlights: [
      "Salon privé climatisé",
      "Menu 3 temps personnalisé",
      "Accord mets & vins en option",
    ],
  },
  {
    id: "soiree-anniversaire",
    name: "Célébration & Anniversaire en Terrasse",
    description:
      "Cocktail d'accueil tropical, sélection de grillades & spécialités afro-fusion, gâteau signature.",
    basePriceXaf: 480000,
    includedGuests: 25,
    extraGuestXaf: 19000,
    highlights: [
      "Espace terrasse décoré",
      "Cocktail de bienvenue inclus",
      "Gâteau signature au cacao du Cameroun",
    ],
  },
  {
    id: "privatisation-gala",
    name: "Privatisation Complète & Gala Prestige",
    description:
      "Privatisation totale de la terrasse et de la salle, buffet gastronomique ou service à l'assiette.",
    basePriceXaf: 1200000,
    includedGuests: 60,
    extraGuestXaf: 20000,
    highlights: [
      "Accès exclusif 520 Rue Tokoto",
      "Bar à cocktails dédié",
      "Sonorisation d'ambiance & maître d'hôtel",
    ],
  },
];

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `RLP-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getEventPackageById(id: string): EventPackage | undefined {
  return EVENT_PACKAGES.find((p) => p.id === id);
}

export function getDiningZoneById(id: string): DiningZone | undefined {
  return DINING_ZONES.find((z) => z.id === id);
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((m) => m.id === id);
}
