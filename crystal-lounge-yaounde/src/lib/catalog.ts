export const BUSINESS_SLUG = "crystal-lounge-yaounde";
export const BUSINESS_NAME = "Crystal Lounge Bastos";
export const BUSINESS_LOCATION = "Carrefour Bastos, Yaoundé, Cameroun";
export const PRIMARY_PHONE_DISPLAY = "+237 6 91 50 26 59";
export const SECONDARY_PHONE_DISPLAY = "+237 6 83 85 29 29";
export const PRIMARY_WHATSAPP_NUMBER = "237691502659";
export const SECONDARY_WHATSAPP_NUMBER = "237683852929";
export const SAMPLE_LOOKUP_CODE = "CRL-2026-7101";

export type MenuCategoryId = "cocktails" | "grillades" | "vip" | "prive";

export interface LoungeMenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  priceXaf: number;
  tag?: string;
  serves?: string;
  isVipPack?: boolean;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: "cocktails",
    label: "Cocktails Signature & Spiritueux",
    shortLabel: "Cocktails & Bar",
    subtitle: "Créations maison, spiritueux d'exception et salon chicha parfumé.",
  },
  {
    id: "grillades",
    label: "Grillades & Tapas Bastos",
    shortLabel: "Grillades & Tapas",
    subtitle: "Braise au charbon de bois, poivre de Penja et planches gourmandes à partager.",
  },
  {
    id: "vip",
    label: "Packs Bouteilles & Salons VIP",
    shortLabel: "Packs VIP",
    subtitle: "Service en carré privé avec bouteilles prestigieuses, softs et accueil dédié.",
  },
  {
    id: "prive",
    label: "Anniversaires & Soirées Privées",
    shortLabel: "Anniversaires & Privé",
    subtitle: "Scénographie lumineuse, feux de Bengale, afterworks et privatisations sur-mesure.",
  },
];

export const LOUNGE_MENU_ITEMS: LoungeMenuItem[] = [
  // 1. Cocktails Signature & Spiritueux
  {
    id: "cocktail-crystal-sapphire",
    category: "cocktails",
    name: "Crystal Sapphire Martini",
    description:
      "Vodka ultra-premium, liqueur de curaçao bleu, litchi frais, citron vert pressé et brume cristalline.",
    priceXaf: 8500,
    tag: "Signature",
  },
  {
    id: "cocktail-bastos-gold",
    category: "cocktails",
    name: "Bastos Gold Old Fashioned",
    description:
      "Bourbon vieilli, sirop de miel sauvage du Cameroun, bitters aromatiques, zeste d'orange flambé.",
    priceXaf: 10000,
    tag: "Best-seller",
  },
  {
    id: "cocktail-diamant-passion",
    category: "cocktails",
    name: "Diamant Passion Mojito",
    description:
      "Rhum ambré, purée de fruit de la passion frais, menthe glacée, cassonade et champagne brut.",
    priceXaf: 7500,
  },
  {
    id: "cocktail-velours-hibiscus",
    category: "cocktails",
    name: "Velours d'Hibiscus & Gin",
    description:
      "Gin botanique infusé au foléré frais, gingembre doux, tonic artisanal et romarin fumé.",
    priceXaf: 8000,
    tag: "Création",
  },
  {
    id: "spirit-hennessy-vsop",
    category: "cocktails",
    name: "Hennessy V.S.O.P (Verre Dégustation)",
    description:
      "Servi sec ou sur sphère de glace sculptée, notes de vanille, cannelle et chêne grillé.",
    priceXaf: 14000,
  },
  {
    id: "shisha-crystal-prestige",
    category: "cocktails",
    name: "Chicha Crystal Prestige (Tête Kaloud)",
    description:
      "Parfums au choix : Love 66, Menthe Glaciale, Mangue-Passion ou Double Pomme avec charbon naturel.",
    priceXaf: 15000,
    tag: "Salon Chicha",
  },

  // 2. Grillades & Tapas Bastos
  {
    id: "grill-bar-braise",
    category: "grillades",
    name: "Bar Braisé Carrefour Bastos",
    description:
      "Bar entier mariné aux épices secrètes de Bastos, grillé au charbon, servi avec plantains mûrs et bâton de manioc.",
    priceXaf: 14500,
    tag: "Incontournable",
  },
  {
    id: "grill-brochettes-penja",
    category: "grillades",
    name: "Brochettes de Filet au Poivre de Penja",
    description:
      "Tendre filet de bœuf saisi à la braise, sauce crémeuse au poivre blanc de Penja, frites maison.",
    priceXaf: 11000,
  },
  {
    id: "grill-poulet-imperial",
    category: "grillades",
    name: "Poulet Braisé Impérial",
    description:
      "Demi-poulet fermier laqué au citron vert et herbes fines, accompagnement d'alloco croustillant et sauce piment doux.",
    priceXaf: 13000,
  },
  {
    id: "grill-gambas-cognac",
    category: "grillades",
    name: "Gambas Flambées au Cognac",
    description:
      "Grosses gambas de Kribi grillées, beurre persillé à l'ail doux et flambage minute au cognac.",
    priceXaf: 18500,
    tag: "Chef",
  },
  {
    id: "grill-plateau-tapas",
    category: "grillades",
    name: "Plateau Tapas Crystal (Pour 4)",
    description:
      "Mini-brochettes, ailes de poulet caramélisées, calamars croustillants, nems maison, plantains et trio de sauces.",
    priceXaf: 26000,
    serves: "3 à 4 convives",
    tag: "À partager",
  },
  {
    id: "grill-cotelettes-agneau",
    category: "grillades",
    name: "Côtelettes d'Agneau à la Braise",
    description:
      "Marinade romarin-thym, cuisson rosée au feu de bois, pommes grenailles rôties et légumes croquants.",
    priceXaf: 16000,
  },

  // 3. Packs Bouteilles & Salons VIP
  {
    id: "vip-diamant-brut",
    category: "vip",
    name: "Pack Diamant Brut",
    description:
      "1x Champagne Moët & Chandon Impérial, 1x Plateau Tapas Crystal, 4 softs et installation en carré lounge.",
    priceXaf: 125000,
    serves: "Jusqu'à 4 personnes",
    tag: "VIP",
    isVipPack: true,
  },
  {
    id: "vip-carre-saphir",
    category: "vip",
    name: "Carré Saphir Bastos",
    description:
      "1x Hennessy V.S.O.P (70cl), 1x Chicha Crystal Prestige, 6 softs & glaçons sculptés, table prioritaire face au DJ.",
    priceXaf: 165000,
    serves: "4 à 6 personnes",
    tag: "Populaire",
    isVipPack: true,
  },
  {
    id: "vip-table-royale",
    category: "vip",
    name: "Table Royale Crystal",
    description:
      "2x Veuve Clicquot Brut, 1x Vodka Belvedere, 1x Grand Plateau Grillades & Gambas, accueil hôtesse dédié.",
    priceXaf: 320000,
    serves: "6 à 10 personnes",
    tag: "Prestige",
    isVipPack: true,
  },
  {
    id: "vip-salon-prestige",
    category: "vip",
    name: "Salon Crystal Prestige",
    description:
      "1x Dom Pérignon Vintage, 1x Hennessy X.O, 2x Chichas Premium, assortiment royal de grillades et service majordome.",
    priceXaf: 550000,
    serves: "8 à 12 personnes",
    tag: "Ultra VIP",
    isVipPack: true,
  },

  // 4. Anniversaires & Soirées Privées
  {
    id: "prive-anniversaire-etincelle",
    category: "prive",
    name: "Pack Anniversaire Étincelle",
    description:
      "Carré décoré, gâteau signature avec feux de Bengale, 1x Champagne Brut, 1x Spiritueux au choix et dédicace DJ.",
    priceXaf: 190000,
    serves: "6 à 8 personnes",
    tag: "Anniversaire",
    isVipPack: true,
  },
  {
    id: "prive-afterwork-bastos",
    category: "prive",
    name: "Afterwork Corporate Bastos",
    description:
      "Espace réservé dès 18h, sélection de 20 cocktails signature, 3 plateaux tapas & grillades et sonorisation lounge.",
    priceXaf: 280000,
    serves: "10 à 15 personnes",
    tag: "Corporate",
    isVipPack: true,
  },
  {
    id: "prive-carre-exclusif",
    category: "prive",
    name: "Privatisation Carré VIP Exclusif",
    description:
      "Salon fermé pour vos soirées privées, 4 bouteilles premium, buffet grillades Bastos et service dédié toute la nuit.",
    priceXaf: 650000,
    serves: "20 à 30 personnes",
    tag: "Sur-mesure",
    isVipPack: true,
  },
  {
    id: "prive-soiree-totale",
    category: "prive",
    name: "Privatisation Lounge & DJ Set Privé",
    description:
      "Événement diplomatique, lancement de marque ou gala privé à Carrefour Bastos avec équipe complète.",
    priceXaf: 1200000,
    serves: "40 à 80 personnes",
    tag: "Exclusif",
    isVipPack: true,
  },
];

export const LOUNGE_ZONES = [
  {
    id: "carre_vip",
    label: "Carré VIP Intérieur (Face au DJ)",
    minSpendXaf: 50000,
  },
  {
    id: "terrasse_crystal",
    label: "Terrasse Lounge & Chicha",
    minSpendXaf: 25000,
  },
  {
    id: "salon_prive",
    label: "Salon Privé Saphir (8+ pers.)",
    minSpendXaf: 120000,
  },
  {
    id: "bar_comptoir",
    label: "Table Lounge & Bar à Cocktails",
    minSpendXaf: 0,
  },
] as const;

export type LoungeZoneId = (typeof LOUNGE_ZONES)[number]["id"];

export function getMenuItemById(id: string): LoungeMenuItem | undefined {
  return LOUNGE_MENU_ITEMS.find((item) => item.id === id);
}

export function getZoneById(id: string) {
  return LOUNGE_ZONES.find((zone) => zone.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CRL-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string, useSecondary = false): string {
  const number = useSecondary ? SECONDARY_WHATSAPP_NUMBER : PRIMARY_WHATSAPP_NUMBER;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
