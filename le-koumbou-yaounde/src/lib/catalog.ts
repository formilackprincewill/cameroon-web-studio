export const BUSINESS_NAME = "Le Koumbou — Odza";
export const BUSINESS_SLUG = "le-koumbou-yaounde";
export const BUSINESS_ADDRESS =
  "Petit Marché Odza (Allée en Bambou proche d'Orange Money), Yaoundé, Région du Centre, Cameroun";
export const BUSINESS_SHORT_ADDRESS =
  "Petit Marché Odza · Allée en Bambou, Yaoundé";
export const BUSINESS_PHONE_PRIMARY = "+237 6 75 25 57 98";
export const BUSINESS_PHONE_SECONDARY = "+237 6 56 10 27 15";
export const WHATSAPP_NUMBER = "237675255798";
export const OPENING_HOURS =
  "Tous les jours 11h00–00h30 | Grillades au Feu de Bois dès 12h00";
export const DEMO_LOOKUP_CODE = "LKY-2027-9001";
export const DEMO_ADMIN_PIN = "2370";

export type MenuCategory =
  | "Tous"
  | "Grillades"
  | "Spécialités"
  | "Plateaux & Groupes";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "Tous">;
  priceXaf: number;
  servings: string;
  defaultGuests: number;
  badge: string;
  description: string;
  highlights: string[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "Tous",
  "Grillades",
  "Spécialités",
  "Plateaux & Groupes",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "table-bambou-plateau-4",
    name: "Table Allée en Bambou + Plateau Grillades & Poulet DG (4 pers.)",
    category: "Plateaux & Groupes",
    priceXaf: 38000,
    servings: "4 personnes",
    defaultGuests: 4,
    badge: "Incontournable",
    description:
      "Votre table dressée sous l'Allée en Bambou accompagnée d'un grand plateau de grillades au feu de bois, Poulet DG mijoté, plantains mûrs, bâtons de manioc et piment maison.",
    highlights: ["Table réservée", "Mix Grillades & Poulet DG", "Accompagnements inclus"],
  },
  {
    id: "bar-braise-royal",
    name: "Bar Braisé Royal au Feu de Bois",
    category: "Grillades",
    priceXaf: 14000,
    servings: "1 à 2 personnes",
    defaultGuests: 2,
    badge: "Feu de Bois",
    description:
      "Bar entier frais mariné aux épices camerounaises (djansang, rondelle, gingembre et ail), grillé lentement sur braise vive et servi avec miondo ou plantains frits.",
    highlights: ["Marinade maison", "Braise vive dès 12h00", "Sauce piment & citron vert"],
  },
  {
    id: "poulet-dg-traditionnel",
    name: "Poulet DG Traditionnel Camerounais",
    category: "Spécialités",
    priceXaf: 12500,
    servings: "1 à 2 personnes",
    defaultGuests: 2,
    badge: "Signature",
    description:
      "Morceaux de poulet dorés et sautés avec plantains mûrs caramélisés, légumes croquants, poivrons, carottes et aromates du terroir dans une sauce onctueuse.",
    highlights: ["Recette authentique", "Plantains mûrs dorés", "Servi chaud en marmite"],
  },
  {
    id: "ndole-royal",
    name: "Ndolé Royal Crevettes & Viande",
    category: "Spécialités",
    priceXaf: 11000,
    servings: "1 personne",
    defaultGuests: 1,
    badge: "Tradition",
    description:
      "Feuilles de ndolé finement préparées à la pâte d'arachide fraîche, généreusement garnies de viande de bœuf tendre, crevettes sautées et huile parfumée aux oignons.",
    highlights: ["Arachides pilées", "Crevettes & bœuf", "Miondo ou plantain vapeur"],
  },
  {
    id: "brochettes-boeuf-plantains",
    name: "Brochettes de Bœuf & Plantains Mûrs",
    category: "Grillades",
    priceXaf: 8500,
    servings: "1 personne",
    defaultGuests: 1,
    badge: "Braise",
    description:
      "Brochettes de filet de bœuf tendre saisies au feu de bois, saupoudrées d'épices soya maison, accompagnées de plantains mûrs dorés et d'oignons croquants.",
    highlights: ["Filet de bœuf tendre", "Épices soya", "Plantains mûrs chauds"],
  },
  {
    id: "pack-anniversaire-8",
    name: "Pack Soirée Anniversaire (8 pers.)",
    category: "Plateaux & Groupes",
    priceXaf: 75000,
    servings: "8 personnes",
    defaultGuests: 8,
    badge: "Soirée & Fête",
    description:
      "Espace privatif décoré sous l'Allée en Bambou avec 2 grands plateaux de bars braisés, poulets DG, brochettes assorties, accompagnements et tournée de cocktails frais.",
    highlights: ["Espace réservé 8 pers.", "Double plateau royal", "Cocktails & ambiance bar"],
  },
];

export interface DiningZone {
  id: string;
  label: string;
  description: string;
}

export const DINING_ZONES: DiningZone[] = [
  {
    id: "allee-bambou",
    label: "Allée en Bambou (Jardin)",
    description: "Cadre verdoyant, frais et convivial au cœur d'Odza",
  },
  {
    id: "terrasse-grill",
    label: "Terrasse Grillades",
    description: "Ambiance chaleureuse près du feu de bois",
  },
  {
    id: "bar-lounge",
    label: "Espace Bar & Cocktails",
    description: "Idéal pour afterworks, bières glacées et cocktails",
  },
  {
    id: "a-emporter",
    label: "À Emporter / Retrait Odza",
    description: "Préparation rapide prête à votre arrivée",
  },
];

export const TIME_SLOTS: string[] = [
  "12:00",
  "13:00",
  "14:00",
  "16:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
  "23:00",
];

export const EVENT_TOPICS: string[] = [
  "Anniversaire & Soirée Privée",
  "Privatisation Allée en Bambou",
  "Déjeuner d'Affaires / Groupe",
  "Service Traiteur & Buffets",
  "Autre Demande",
];

export const STATUS_LABELS: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  completed: "Terminée",
  cancelled: "Annulée",
  new: "Nouvelle",
  contacted: "Contactée",
  resolved: "Traitée",
};

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getDiningZoneById(id: string): DiningZone | undefined {
  return DINING_ZONES.find((zone) => zone.id === id);
}

export function formatXaf(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `LKY-2027-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
