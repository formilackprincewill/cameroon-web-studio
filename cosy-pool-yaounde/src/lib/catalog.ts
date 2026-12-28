export const BUSINESS_SLUG = "cosy-pool";
export const BUSINESS_NAME = "Cosy Pool Restaurant & Lounge";
export const BUSINESS_SHORT_NAME = "Cosy Pool";
export const BUSINESS_LOCATION = "Quartier Bastos, Villa Privée avec Piscine, Yaoundé, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 98 90 99 48";
export const BUSINESS_WHATSAPP_NUMBER = "237698909948";
export const SAMPLE_REFERENCE_CODE = "CPY-2026-5701";

export type MenuCategoryId =
  | "tapas"
  | "grillades"
  | "cocktails"
  | "formules";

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
  tag?: string;
  unitLabel?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "tapas",
    label: "Tapas & Entrées Fraîches",
    shortLabel: "Tapas & Entrées",
    subtitle: "Assiettes ensoleillées à partager au bord de l'eau, herbes fraîches et produits du terroir.",
  },
  {
    id: "grillades",
    label: "Grillades & Cuisine du Marché",
    shortLabel: "Grillades & Marché",
    subtitle: "Cuissons à la braise douce, poissons frais de Kribi et classiques revisités de la villa.",
  },
  {
    id: "cocktails",
    label: "Cocktails Signature & Vins Frais",
    shortLabel: "Cocktails & Vins",
    subtitle: "Créations maison infusées aux agrumes tropicaux, rosés glacés et champagnes de soirée.",
  },
  {
    id: "formules",
    label: "Formules Poolside Brunch & Privatisation",
    shortLabel: "Brunch & Poolside",
    subtitle: "Expériences clés en main autour de la piscine pour vos week-ends, anniversaires et cocktails privés.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Tapas & Entrées Fraîches
  {
    id: "tartare-avocat-mangue-crevettes",
    category: "tapas",
    name: "Tartare d'Avocat, Mangue & Gambas de Kribi",
    description: "Avocat crémeux de l'Ouest, mangue fraîche, gambas pochées au citron vert et huile de basilic.",
    priceXaf: 9500,
    tag: "Signature",
  },
  {
    id: "burrata-tomates-confit",
    category: "tapas",
    name: "Burrata Crémeuse & Tomates Cerises Confites",
    description: "Pesto maison au basilic frais, réduction balsamique, pain brioché grillé à l'huile d'olive.",
    priceXaf: 11000,
  },
  {
    id: "planche-tapas-bastos",
    category: "tapas",
    name: "Planche Poolside à Partager (2 pers.)",
    description: "Samoussas au bœuf épicé, brochettes de poulet mariné, calamars croustillants, houmous et dips maison.",
    priceXaf: 18500,
    tag: "Idéal Apéro",
  },
  {
    id: "carpaccio-bar-passion",
    category: "tapas",
    name: "Carpaccio de Bar Frais aux Fruits de la Passion",
    description: "Fines tranches de bar sauvage, vinaigrette passion-gingembre, baies roses et pickles d'oignon rouge.",
    priceXaf: 10500,
  },
  {
    id: "salade-cosy-cesar",
    category: "tapas",
    name: "Salade César de la Villa au Poulet Fermier",
    description: "Cœur de romaine croquant, suprême de poulet grillé, copeaux de parmesan 24 mois et croûtons dorés.",
    priceXaf: 8500,
  },

  // Grillades & Cuisine du Marché
  {
    id: "bar-braise-kribi",
    category: "grillades",
    name: "Bar Entier Braisé Façon Cosy Pool",
    description: "Marinade secrète aux herbes fraîches et poivre de Penja, servi avec plantains dorés et sauce vierge.",
    priceXaf: 16500,
    tag: "Coup de Cœur",
  },
  {
    id: "gambas-royales-flambees",
    category: "grillades",
    name: "Gambas Royales Flambées au Rhum Ambré",
    description: "Ail confit, beurre citronné, riz parfumé au jasmin et légumes croquants de saison.",
    priceXaf: 22000,
    tag: "Signature",
  },
  {
    id: "filet-boeuf-penja",
    category: "grillades",
    name: "Filet de Bœuf Grillé, Sauce au Poivre Blanc de Penja",
    description: "Cœur de filet tendre saisi à la plancha, gratin dauphinois crémeux et jus corsé.",
    priceXaf: 19500,
  },
  {
    id: "brochettes-poulet-citronnelle",
    category: "grillades",
    name: "Brochettes de Poulet Fermier Citronnelle & Gingembre",
    description: "Cuites au charbon doux, accompagnées de pommes grenailles rôties et salade verte.",
    priceXaf: 12500,
  },
  {
    id: "cote-agneau-thym",
    category: "grillades",
    name: "Carré d'Agneau Rôti au Thym Citron",
    description: "Mousseline de patate douce, légumes grillés du marché et jus réduit au romarin.",
    priceXaf: 21000,
  },

  // Cocktails Signature & Vins Frais
  {
    id: "cocktail-bastos-sunset",
    category: "cocktails",
    name: "Bastos Sunset Spritz",
    description: "Prosecco glacé, liqueur d'orange sanguine, purée de fruit de la passion frais et romarin fumé.",
    priceXaf: 7500,
    tag: "Signature",
  },
  {
    id: "cocktail-turquoise-mojito",
    category: "cocktails",
    name: "Cosy Pool Mojito Ananas & Menthe Fraîche",
    description: "Rhum blanc premium, ananas rôti, menthe du jardin, citron vert et touche de gingembre.",
    priceXaf: 7000,
  },
  {
    id: "mocktail-hibiscus-litchi",
    category: "cocktails",
    name: "Élixir Foléré & Litchi (Sans Alcool)",
    description: "Infusion fraîche de fleurs d'hibiscus, jus de litchi, citron vert pressé et perles de menthe.",
    priceXaf: 4500,
    tag: "Sans Alcool",
  },
  {
    id: "rose-provence-bouteille",
    category: "cocktails",
    name: "Côtes de Provence Rosé — Bouteille Glacée",
    description: "Notes de pêche blanche et d'agrumes, servi dans son seau à glace au bord du bassin.",
    priceXaf: 35000,
  },
  {
    id: "champagne-brut-soiree",
    category: "cocktails",
    name: "Champagne Brut Grande Réserve",
    description: "Bulles fines et élégantes pour célébrer un coucher de soleil ou un dîner aux chandelles.",
    priceXaf: 75000,
    tag: "Soirée",
  },

  // Formules Poolside Brunch & Privatisation
  {
    id: "formule-daypass-transat",
    category: "formules",
    name: "Formule Détente Piscine & Déjeuner",
    description: "Accès piscine & transat servi avec serviette, 1 plat au choix et 1 cocktail ou mocktail signature.",
    priceXaf: 25000,
    unitLabel: "/ pers.",
    tag: "Populaire",
  },
  {
    id: "formule-brunch-dimanche",
    category: "formules",
    name: "Brunch Poolside du Dimanche",
    description: "Viennoiseries artisanales, œufs Bénédicte, grillades fraîches, fruits tropicaux et 1 coupe de Mimosa.",
    priceXaf: 28000,
    unitLabel: "/ pers.",
    tag: "Dimanche 10h–15h",
  },
  {
    id: "formule-cabana-sunset",
    category: "formules",
    name: "Cabana Lounge Coucher de Soleil (4 pers.)",
    description: "Espace lounge privé au bord de l'eau, 1 bouteille de rosé ou 4 cocktails signature + grande planche tapas.",
    priceXaf: 85000,
    unitLabel: "/ cabana",
    tag: "4 Personnes",
  },
  {
    id: "formule-diner-chandelles",
    category: "formules",
    name: "Dîner Romantique aux Chandelles (2 pers.)",
    description: "Table dressée au ras de la piscine illuminée, menu 3 temps au choix et 2 coupes de champagne.",
    priceXaf: 75000,
    unitLabel: "/ couple",
    tag: "Romantique",
  },
  {
    id: "formule-privatisation-cocktail",
    category: "formules",
    name: "Privatisation Pool Party & Cocktail (dès 25 pers.)",
    description: "Accès exclusif à la piscine et la terrasse, pièces cocktail salées/sucrées, bar dédié et sonorisation lounge.",
    priceXaf: 450000,
    unitLabel: "à partir de",
    tag: "Sur Mesure",
  },
];

export interface SeatingSpace {
  id: "poolside_table" | "cabana_lounge" | "villa_terrace" | "sunday_brunch";
  label: string;
  description: string;
  depositHintXaf: number;
}

export const SEATING_SPACES: SeatingSpace[] = [
  {
    id: "poolside_table",
    label: "Table Bord de Piscine",
    description: "Déjeuner ensoleillé ou dîner aux chandelles face au bassin.",
    depositHintXaf: 15000,
  },
  {
    id: "cabana_lounge",
    label: "Cabana & Transats Lounge",
    description: "Fauteuils bas, transats et service cocktails au bord de l'eau.",
    depositHintXaf: 25000,
  },
  {
    id: "villa_terrace",
    label: "Terrasse Couverte de la Villa",
    description: "Cadre intime et ombragé idéal pour vos déjeuners d'affaires.",
    depositHintXaf: 15000,
  },
  {
    id: "sunday_brunch",
    label: "Brunch Poolside (Week-end)",
    description: "Ambiance musicale douce et buffet/assiettes brunch au soleil.",
    depositHintXaf: 28000,
  },
];

export const TIME_SLOTS = [
  "10:30",
  "12:00",
  "13:30",
  "15:00",
  "17:30",
  "19:00",
  "20:30",
  "21:30",
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getSeatingSpaceById(id: string): SeatingSpace | undefined {
  return SEATING_SPACES.find((space) => space.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("fr-FR")} FCFA`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `CPY-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
