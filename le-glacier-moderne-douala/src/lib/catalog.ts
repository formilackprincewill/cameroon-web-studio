export const BUSINESS_SLUG = "le-glacier-moderne";
export const BUSINESS_NAME = "Le Glacier Moderne (LGM)";
export const PRIMARY_PHONE = "+237 6 96 75 15 75";
export const SECONDARY_PHONE = "+237 6 80 00 07 00";
export const WHATSAPP_NUMBER = "237696751575";
export const DEMO_TRACKING_CODE = "LGM-2026-3301";

export type BranchId = "akwa" | "bonapriso" | "bonamoussadi";

export interface BranchInfo {
  id: BranchId;
  name: string;
  subtitle: string;
  address: string;
  hours: string;
  phone: string;
  seating: string;
  ambiance: string;
  highlights: string[];
}

export const BRANCHES: BranchInfo[] = [
  {
    id: "akwa",
    name: "Akwa",
    subtitle: "La Maison Historique",
    address: "Boulevard de la Liberté, Face Salle des Fêtes, Akwa — Douala",
    hours: "Lun – Dim · 08h00 – 23h00",
    phone: PRIMARY_PHONE,
    seating: "Salon climatisé & comptoir glacier",
    ambiance:
      "L'adresse emblématique au cœur de Douala : vitrines de glaces turbinées chaque matin, pâtisserie française et pause café d'affaires.",
    highlights: [
      "Comptoir 32 parfums artisanaux",
      "Retrait gâteaux glacés express",
      "Service petit-déjeuner & pause déjeuner",
    ],
  },
  {
    id: "bonapriso",
    name: "Bonapriso",
    subtitle: "Salon Chic & Terrasse",
    address: "Rue Njo-Njo, Quartier Bonapriso — Douala",
    hours: "Lun – Dim · 08h30 – 23h30",
    phone: SECONDARY_PHONE,
    seating: "Terrasse arborée & salon lounge",
    ambiance:
      "Une atmosphère parisienne lumineuse au cœur de Bonapriso, idéale pour un goûter raffiné, une crêpe flambée ou un rendez-vous en soirée.",
    highlights: [
      "Terrasse lounge & bar à milkshakes",
      "Crêpes & gaufres minute à la demande",
      "Espace privatisable pour célébrations",
    ],
  },
  {
    id: "bonamoussadi",
    name: "Bonamoussadi",
    subtitle: "Espace Famille & Pâtisserie",
    address: "Carrefour Bonamoussadi, Douala Nord",
    hours: "Lun – Dim · 08h30 – 22h30",
    phone: PRIMARY_PHONE,
    seating: "Grande salle familiale & comptoir emporter",
    ambiance:
      "Le rendez-vous gourmand des familles de Douala Nord : coupes généreuses, bacs familiaux à emporter et gâteaux d'anniversaire sur mesure.",
    highlights: [
      "Bacs isothermes 500 ml & 1 L",
      "Atelier gâteaux d'anniversaire personnalisés",
      "Parking facile & accueil famille",
    ],
  },
];

export type MenuCategoryId = "glaces" | "gateaux" | "crepes" | "cafe";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "glaces",
    label: "Glaces Artisanales & Sorbets",
    shortLabel: "Glaces & Sorbets",
    tagline:
      "Turbinées chaque matin avec du lait frais, de la vanille de Madagascar, du cacao du Cameroun et des fruits tropicaux de saison.",
  },
  {
    id: "gateaux",
    label: "Gâteaux Glacés & Pâtisseries",
    shortLabel: "Gâteaux & Pâtisseries",
    tagline:
      "Entremets glacés, vacherins et créations sur mesure pour vos anniversaires, dîners et réceptions à Douala.",
  },
  {
    id: "crepes",
    label: "Crêpes & Gaufres",
    shortLabel: "Crêpes & Gaufres",
    tagline:
      "Pâte légère parfumée à la vanille bourbon, garnies minute de chocolat noir fondu, fruits frais et chantilly maison.",
  },
  {
    id: "cafe",
    label: "Café & Milkshakes",
    shortLabel: "Café & Milkshakes",
    tagline:
      "Torréfaction artisanale, cafés glacés onctueux et milkshakes signatures préparés avec nos propres crèmes glacées.",
  },
];

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceXaf: number;
  badge?: string;
  serving?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Glaces Artisanales & Sorbets
  {
    id: "coupe-lgm-signature",
    category: "glaces",
    name: "Coupe Le Glacier Moderne (3 Boules)",
    description:
      "Vanille de Madagascar, Chocolat Noir 70% du Cameroun et Pistache de Sicile, éclats de praliné, chantilly maison et tuile aux amandes.",
    priceXaf: 4500,
    badge: "Signature",
    serving: "Sur place",
  },
  {
    id: "coupe-mangue-penja",
    category: "glaces",
    name: "Coupe Tropique & Mangue de Penja",
    description:
      "Sorbets plein fruit mangue mûre, corossol givré et fruit de la passion, coulis d'hibiscus (foléré) et brunoise de fruits frais.",
    priceXaf: 4000,
    badge: "Coup de Cœur",
    serving: "100% Fruits",
  },
  {
    id: "dame-blanche-parisienne",
    category: "glaces",
    name: "Dame Blanche Parisienne",
    description:
      "Trois boules de crème glacée vanille bourbon, sauce chocolat noir chaud servie à part et crème fouettée légère.",
    priceXaf: 4200,
    serving: "Classique",
  },
  {
    id: "coupe-framboise-rose",
    category: "glaces",
    name: "Coupe Framboise & Rose Pâtissière",
    description:
      "Sorbet framboise intense, glace yaourt fermier, éclats de meringue croquante et coulis de fruits rouges.",
    priceXaf: 4500,
    serving: "Frais & Léger",
  },
  {
    id: "bac-isotherme-500ml",
    category: "glaces",
    name: "Bac Isotherme Artisanal (500 ml)",
    description:
      "Au choix jusqu'à 3 parfums de notre vitrine (Vanille, Chocolat, Pistache, Mangue, Corossol, Fraise, Caramel Beurre Salé).",
    priceXaf: 7500,
    serving: "À emporter · 4–5 parts",
  },
  {
    id: "bac-familial-1l",
    category: "glaces",
    name: "Grand Bac Familial (1 Litre)",
    description:
      "Emballage isotherme longue tenue avec jusqu'à 4 parfums artisanaux au choix pour vos déjeuners en famille.",
    priceXaf: 13500,
    badge: "Famille",
    serving: "À emporter · 8–10 parts",
  },

  // Gâteaux Glacés & Pâtisseries
  {
    id: "vacherin-framboise-vanille",
    category: "gateaux",
    name: "Vacherin Glacé Framboise-Vanille (8 Parts)",
    description:
      "Cœur de sorbet framboise et crème glacée vanille bourbon sur meringue croquante, habillé de chantilly vanillée et fruits rouges.",
    priceXaf: 22000,
    badge: "Best-seller",
    serving: "8–10 parts",
  },
  {
    id: "entremets-royal-chocolat",
    category: "gateaux",
    name: "Entremets Royal Chocolat-Praliné (8 Parts)",
    description:
      "Biscuit dacquoise noisette, croustillant feuilletine praliné et mousse intense au chocolat noir du Cameroun.",
    priceXaf: 24000,
    badge: "Pâtisserie",
    serving: "8–10 parts",
  },
  {
    id: "gateau-glace-anniversaire-15",
    category: "gateaux",
    name: "Gâteau Glacé d'Anniversaire Sur Mesure (15 Parts)",
    description:
      "Deux parfums artisanaux au choix, glaçage miroir ou chantilly, plaque chocolat avec inscription personnalisée.",
    priceXaf: 38000,
    badge: "Sur Mesure",
    serving: "15–18 parts",
  },
  {
    id: "omelette-norvegienne",
    category: "gateaux",
    name: "Omelette Norvégienne Flambée (10 Parts)",
    description:
      "Génoise moelleuse, duo de glaces vanille & praliné enrobé d'une meringue italienne dorée au chalumeau.",
    priceXaf: 28000,
    serving: "10–12 parts",
  },
  {
    id: "tarte-citron-meringuee",
    category: "gateaux",
    name: "Tarte Citron Vert Meringuée (Part Individuelle)",
    description:
      "Pâte sucrée pur beurre, crémeux citron vert frais du Cameroun et meringue légère toastée.",
    priceXaf: 3000,
    serving: "Individuel",
  },
  {
    id: "coffret-mignardises-12",
    category: "gateaux",
    name: "Coffret 12 Mignardises & Éclairs",
    description:
      "Assortiment de mini-éclairs chocolat/café, tartelettes aux fruits frais et choux craquelin vanille.",
    priceXaf: 16500,
    serving: "12 pièces",
  },

  // Crêpes & Gaufres
  {
    id: "crepe-chocolat-banane",
    category: "crepes",
    name: "Crêpe Chocolat Noir & Banane Caramélisée",
    description:
      "Crêpe fine dorée minute, rondelles de banane douce caramélisées au beurre, sauce chocolat noir maison et amandes effilées.",
    priceXaf: 3500,
    badge: "Incontournable",
    serving: "Sucrée",
  },
  {
    id: "crepe-suzette-lgm",
    category: "crepes",
    name: "Crêpe Suzette Agrumes & Boule Vanille",
    description:
      "Beurre d'orange fraîchement pressée, zestes confits et une boule de notre crème glacée vanille de Madagascar.",
    priceXaf: 4200,
    serving: "Sucrée",
  },
  {
    id: "gaufre-bruxelles-royale",
    category: "crepes",
    name: "Gaufre de Bruxelles Fruits Rouges & Chantilly",
    description:
      "Gaufre légère et croustillante servie chaude avec fraises, framboises, coulis rouge et chantilly montée minute.",
    priceXaf: 4000,
    badge: "Gourmand",
    serving: "Chaude",
  },
  {
    id: "gaufre-praline-glace",
    category: "crepes",
    name: "Gaufre Praliné Noisette & Glace Pistache",
    description:
      "Nappage praliné artisanal, éclats de noisettes torréfiées et une boule de glace pistache de Sicile.",
    priceXaf: 4500,
    serving: "Chaude",
  },
  {
    id: "crepe-salee-complete",
    category: "crepes",
    name: "Crêpe Salée Complète Poulet Forestier",
    description:
      "Émincé de poulet mariné, champignons sautés à la crème légère, emmental fondant et salade fraîche.",
    priceXaf: 5000,
    serving: "Salée",
  },

  // Café & Milkshakes
  {
    id: "milkshake-vanille-speculoos",
    category: "cafe",
    name: "Milkshake Signature Vanille & Spéculoos",
    description:
      "Mixé minute avec notre crème glacée vanille bourbon, éclats de spéculoos caramélisés et couronne de chantilly.",
    priceXaf: 3800,
    badge: "Signature",
    serving: "35 cl",
  },
  {
    id: "milkshake-fraise-framboise",
    category: "cafe",
    name: "Milkshake Velours Fraise-Framboise",
    description:
      "Glace fraise artisanale, sorbet framboise, lait frais entier et coulis de fruits rouges.",
    priceXaf: 3800,
    serving: "35 cl",
  },
  {
    id: "iced-caramel-macchiato",
    category: "cafe",
    name: "Iced Caramel Macchiato LGM",
    description:
      "Double espresso arabica des hauts plateaux, lait froid mousseux et caramel au beurre salé maison.",
    priceXaf: 3200,
    badge: "Frais",
    serving: "30 cl",
  },
  {
    id: "cappuccino-velours",
    category: "cafe",
    name: "Cappuccino Crème Velours",
    description:
      "Espresso torréfié sur mesure, micro-mousse de lait onctueuse et voile de cacao pur du Cameroun.",
    priceXaf: 2500,
    serving: "Chaud",
  },
  {
    id: "chocolat-chaud-viennois",
    category: "cafe",
    name: "Chocolat Chaud Viennois à l'Ancienne",
    description:
      "Véritable chocolat noir 70% fondu dans du lait entier et surmonté d'une généreuse chantilly maison.",
    priceXaf: 3000,
    serving: "Chaud",
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getBranchById(id: string): BranchInfo | undefined {
  return BRANCHES.find((branch) => branch.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("fr-FR")} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `LGM-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
