export const BUSINESS_NAME = "M Square Lounge";
export const BUSINESS_SLUG = "m-square-lounge-yaounde";
export const BUSINESS_ADDRESS =
  "Avenue Rosa Park, Bastos (à 100m du Carrefour Golf), Yaoundé, Cameroun";
export const BUSINESS_PHONES = [
  "+237 6 59 31 48 81",
  "+237 6 76 96 11 13",
] as const;
export const WHATSAPP_NUMBER = "237659314881";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const BUSINESS_HOURS =
  "Lun–Dim 12h00–02h00 | Piano-Bar & Billard dès 18h00";
export const SAMPLE_LOOKUP_CODE = "MSQ-2027-7601";
export const DEMO_ADMIN_PIN = "2370";

export type MenuCategory = "all" | "vip" | "grillades" | "billard" | "cocktails";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "all">;
  categoryLabel: string;
  priceXaf: number;
  badge?: string;
  servingInfo: string;
  description: string;
  defaultZoneId: string;
  defaultGuests: number;
}

export interface LoungeZone {
  id: string;
  label: string;
  subtitle: string;
  capacity: string;
  minSpendXaf: number;
}

export const LOUNGE_ZONES: LoungeZone[] = [
  {
    id: "piano_bar_vip",
    label: "Carré Piano-Bar VIP",
    subtitle: "Vue directe sur la scène live & service dédié",
    capacity: "2 à 6 personnes",
    minSpendXaf: 65000,
  },
  {
    id: "carre_or",
    label: "Carré Or Signature",
    subtitle: "Salon velours privé, champagne & tapas maison",
    capacity: "4 à 10 personnes",
    minSpendXaf: 120000,
  },
  {
    id: "table_gastronomique",
    label: "Salle Gastronomique & Grill",
    subtitle: "Dîner raffiné, grillades au feu de bois & vins",
    capacity: "2 à 6 personnes",
    minSpendXaf: 35000,
  },
  {
    id: "espace_billard",
    label: "Espace Billard & Jeux Lounge",
    subtitle: "Tables de billard, cocktails & ambiance décontractée",
    capacity: "2 à 8 personnes",
    minSpendXaf: 40000,
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "table-piano-bar-vip",
    name: "Table Piano-Bar VIP + Plateau Grillades & Cocktails",
    category: "vip",
    categoryLabel: "Tables VIP",
    priceXaf: 65000,
    badge: "Best-Seller",
    servingInfo: "Idéal 4 pers.",
    description:
      "Emplacement privilégié face au piano-bar live, grand plateau de grillades braisées au feu de bois et 4 cocktails signature au choix.",
    defaultZoneId: "piano_bar_vip",
    defaultGuests: 4,
  },
  {
    id: "table-carre-or",
    name: "Table Carré Or + Champagne & Tapas",
    category: "vip",
    categoryLabel: "Tables VIP",
    priceXaf: 120000,
    badge: "Prestige",
    servingInfo: "4 à 6 pers.",
    description:
      "Notre salon le plus exclusif à Bastos : bouteille de Champagne Brut servie fraîche, assortiment de tapas gastronomiques et service majordome.",
    defaultZoneId: "carre_or",
    defaultGuests: 6,
  },
  {
    id: "diner-gastronomique-duo",
    name: "Dîner Gastronomique 2 Personnes",
    category: "grillades",
    categoryLabel: "Grillades & Cuisine",
    priceXaf: 35000,
    badge: "Duo Bastos",
    servingInfo: "2 pers.",
    description:
      "Entrée fine, plat signature au choix (grillades ou cuisine internationale), accompagnements maison et 2 verres de vin ou mocktails.",
    defaultZoneId: "table_gastronomique",
    defaultGuests: 2,
  },
  {
    id: "soiree-billard-cocktails",
    name: "Soirée Billard & Cocktails 4 Pers.",
    category: "billard",
    categoryLabel: "Billard & Jeux",
    priceXaf: 40000,
    badge: "After-Work",
    servingInfo: "4 pers.",
    description:
      "Accès réservé à l'espace billard dès 18h00, planche dégustation chaude et 4 cocktails créations du barman.",
    defaultZoneId: "espace_billard",
    defaultGuests: 4,
  },
  {
    id: "bar-braise-royal",
    name: "Bar Braisé Royal au Feu de Bois",
    category: "grillades",
    categoryLabel: "Grillades & Cuisine",
    priceXaf: 18000,
    badge: "Chef's Choice",
    servingInfo: "1 à 2 pers.",
    description:
      "Bar frais mariné aux épices secrètes camerounaises, braisé lentement sur braise vive, servi avec plantains dorés, bâtons de manioc et sauce verte.",
    defaultZoneId: "table_gastronomique",
    defaultGuests: 2,
  },
  {
    id: "cocktail-bastos-gold",
    name: "Cocktail Signature Bastos Gold",
    category: "cocktails",
    categoryLabel: "Cocktails",
    priceXaf: 7500,
    badge: "Signature",
    servingInfo: "1 verre",
    description:
      "Cognac ambré, infusion gingembre-hibiscus doré, citron vert frais et touche de miel sauvage — la signature nocturne du M Square.",
    defaultZoneId: "piano_bar_vip",
    defaultGuests: 2,
  },
];

export const MENU_CATEGORIES: Array<{ id: MenuCategory; label: string }> = [
  { id: "all", label: "Toute la Carte" },
  { id: "vip", label: "Tables VIP" },
  { id: "grillades", label: "Grillades & Cuisine" },
  { id: "billard", label: "Billard & Jeux" },
  { id: "cocktails", label: "Cocktails Signature" },
];

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getZoneById(id: string): LoungeZone | undefined {
  return LOUNGE_ZONES.find((zone) => zone.id === id);
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `MSQ-2027-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
