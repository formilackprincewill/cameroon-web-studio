export const BUSINESS_NAME = "Circle Club Bastos";
export const BUSINESS_SLUG = "circle-club-bastos";
export const BUSINESS_ADDRESS =
  "Quartier Bastos (derrière le Laboratoire Meka), Yaoundé, Cameroun";
export const BUSINESS_PHONES = ["+237 6 50 36 27 99", "+237 6 69 22 43 62"] as const;
export const WHATSAPP_BASE_URL = "https://wa.me/237650362799";
export const BUSINESS_HOURS =
  "Mar–Dim 14h00–02h00 | Rooftop & After-Work dès 17h00";
export const DEMO_LOOKUP_CODE = "CCB-2027-8001";
export const DEMO_ADMIN_PIN = "2370";

export type MenuCategory = "all" | "vip" | "rooftop" | "grillades" | "cocktails";

export interface MenuExperience {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "all">;
  categoryLabel: string;
  priceXaf: number;
  guestsLabel: string;
  badge?: string;
  description: string;
  highlights: string[];
  defaultZoneId: string;
}

export interface RooftopZone {
  id: string;
  label: string;
  capacityLabel: string;
  minSpendXaf: number;
  description: string;
}

export const MENU_CATEGORIES: Array<{ id: MenuCategory; label: string }> = [
  { id: "all", label: "Toute la Carte" },
  { id: "vip", label: "Tables VIP" },
  { id: "rooftop", label: "Dîner & After-Work" },
  { id: "grillades", label: "Grillades du Chef" },
  { id: "cocktails", label: "Cocktails Signature" },
];

export const MENU_EXPERIENCES: MenuExperience[] = [
  {
    id: "table-rooftop-vip",
    name: "Table Rooftop VIP + Grillades & Cocktails 4 pers.",
    category: "vip",
    categoryLabel: "Table VIP",
    priceXaf: 60000,
    guestsLabel: "Jusqu'à 4 pers.",
    badge: "Best-Seller",
    description:
      "Salon velours face à la skyline de Bastos avec grand plateau de grillades afro-fusion, accompagnements maison et 4 cocktails signature.",
    highlights: [
      "Emplacement panoramique privilégié",
      "Grand plateau grillades & brochettes du chef",
      "4 cocktails Circle Sunset ou mocktails",
    ],
    defaultZoneId: "terrasse_vip",
  },
  {
    id: "carre-panoramique-champagne",
    name: "Carré Panoramique Champagne & Tapas",
    category: "vip",
    categoryLabel: "Carré VIP",
    priceXaf: 115000,
    guestsLabel: "4 à 6 pers.",
    badge: "Prestige",
    description:
      "Notre carré le plus convoité sur le rooftop : bouteille de Champagne brut sélection de la cave, assortiment de tapas gastronomiques et service dédié.",
    highlights: [
      "1 bouteille de Champagne brut millésimé",
      "Assortiment tapas terre & mer afro-fusion",
      "Service maître d'hôtel dédié toute la soirée",
    ],
    defaultZoneId: "carre_panoramique",
  },
  {
    id: "diner-rooftop-2",
    name: "Dîner Rooftop pour 2",
    category: "rooftop",
    categoryLabel: "Dîner Rooftop",
    priceXaf: 32000,
    guestsLabel: "2 pers.",
    badge: "Romantique",
    description:
      "Table intimiste sous les lumières dorées de Bastos : 2 plats signature au choix, accompagnements au feu de bois et 2 verres de vin ou cocktails.",
    highlights: [
      "Table dressée côté terrasse coucher de soleil",
      "2 plats afro-fusion ou grillades au choix",
      "2 verres de la cave ou cocktails maison",
    ],
    defaultZoneId: "terrasse_rooftop",
  },
  {
    id: "after-work-tapas-4",
    name: "After-Work Tapas & Cocktails 4 pers.",
    category: "rooftop",
    categoryLabel: "After-Work",
    priceXaf: 38000,
    guestsLabel: "4 pers.",
    badge: "Dès 17h00",
    description:
      "La formule idéale dès la sortie du bureau : planche généreuse de tapas chauds, brochettes épicées et 4 cocktails créations signés par nos mixologues.",
    highlights: [
      "Accès rooftop dès 17h00 & DJ set chill",
      "Planche tapas afro-fusion à partager",
      "4 cocktails signature au choix",
    ],
    defaultZoneId: "lounge_afterwork",
  },
  {
    id: "brochettes-poisson-braise",
    name: "Brochettes & Poisson Braisé du Chef",
    category: "grillades",
    categoryLabel: "Grillades",
    priceXaf: 16500,
    guestsLabel: "1 à 2 pers.",
    description:
      "Bar ou carpe braisée aux épices fines du terroir, brochettes de bœuf marinées, plantains dorés, bâton de manioc et sauce pimentée maison.",
    highlights: [
      "Cuisson lente au charbon de bois",
      "Marinade secrète aux épices camerounaises",
      "Accompagnements frais au choix",
    ],
    defaultZoneId: "terrasse_rooftop",
  },
  {
    id: "cocktail-circle-sunset",
    name: "Cocktail Circle Sunset",
    category: "cocktails",
    categoryLabel: "Signature",
    priceXaf: 7000,
    guestsLabel: "1 verre",
    badge: "Maison",
    description:
      "L'élixir emblématique du Circle Club : rhum ambré vieilli, infusion d'hibiscus bissap, gingembre frais, fruit de la passion et zeste d'orange brûlé.",
    highlights: [
      "Préparé à la minute par nos bartenders",
      "Disponible en version sans alcool sur demande",
      "Servi sur glace sculptée au bar rooftop",
    ],
    defaultZoneId: "bar_panoramique",
  },
];

export const ROOFTOP_ZONES: RooftopZone[] = [
  {
    id: "terrasse_vip",
    label: "Terrasse Rooftop VIP",
    capacityLabel: "2 à 6 pers.",
    minSpendXaf: 40000,
    description: "Canapés velours en bordure panoramique sur le quartier Bastos.",
  },
  {
    id: "carre_panoramique",
    label: "Carré Panoramique Prestige",
    capacityLabel: "4 à 10 pers.",
    minSpendXaf: 85000,
    description: "Espace surélevé face au DJ booth avec service bouteille dédié.",
  },
  {
    id: "terrasse_rooftop",
    label: "Tables Dîner Rooftop",
    capacityLabel: "2 à 6 pers.",
    minSpendXaf: 20000,
    description: "Ambiance tamisée pour dîners afro-fusion et grillades au feu de bois.",
  },
  {
    id: "lounge_afterwork",
    label: "Lounge After-Work",
    capacityLabel: "2 à 8 pers.",
    minSpendXaf: 25000,
    description: "Espace convivial dès 17h00 pour cocktails, tapas et rencontres.",
  },
  {
    id: "bar_panoramique",
    label: "Comptoir Bar & Cave à Vins",
    capacityLabel: "1 à 4 pers.",
    minSpendXaf: 10000,
    description: "Vue directe sur nos mixologues et notre sélection de grands crus.",
  },
];

export const OCCASION_OPTIONS = [
  "Soirée Rooftop & Détente",
  "After-Work entre Collègues",
  "Dîner Romantique",
  "Anniversaire VIP",
  "Rendez-vous d'Affaires",
  "Soirée DJ & Cocktails",
] as const;

export const EVENT_TYPES = [
  "Privatisation Rooftop",
  "Anniversaire VIP",
  "Corporate After-Work",
  "Cocktail & Lancement de Marque",
  "Dîner de Gala Privé",
] as const;

export const HERO_HIGHLIGHTS = [
  {
    title: "Rooftop Panoramique",
    subtitle: "Vue imprenable sur les collines de Bastos au crépuscule",
  },
  {
    title: "Grillades & Cuisine Afro-Fusion",
    subtitle: "Poissons braisés, brochettes marinées & créations du chef",
  },
  {
    title: "Cocktails Signature & Cave à Vins",
    subtitle: "Mixologie créative, champagnes millésimés & spiritueux rares",
  },
  {
    title: "Soirées DJ & Tables VIP",
    subtitle: "Programmation afrobeats, amapiano, deep house & carrés privés",
  },
] as const;

export function formatXaf(amount: number): string {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function getExperienceById(id: string): MenuExperience | undefined {
  return MENU_EXPERIENCES.find((item) => item.id === id);
}

export function getZoneById(id: string): RooftopZone | undefined {
  return ROOFTOP_ZONES.find((zone) => zone.id === id);
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CCB-2027-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
