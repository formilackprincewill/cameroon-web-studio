export const BUSINESS_SLUG = "the-seven";
export const BUSINESS_NAME = "The Seven Restaurant & Lounge";
export const BUSINESS_SHORT_NAME = "The Seven";
export const BUSINESS_LOCATION =
  "Près du Rond-Point Maetur, Bonamoussadi, Douala, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 51 23 23 97";
export const BUSINESS_WHATSAPP_NUMBER = "237651232397";
export const DEMO_LOOKUP_CODE = "TSV-2026-6001";

export type MenuCategoryId =
  | "entrees-tapas"
  | "grillades-poissons"
  | "cocktails-vip"
  | "plateaux-soirees";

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
  badge?: string;
  serves?: string;
}

export interface BookingZoneOption {
  id: string;
  label: string;
  recordKind: "reservation" | "vip_booth" | "event";
  description: string;
  minSpendXaf: number;
  capacityLabel: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "entrees-tapas",
    label: "Entrées & Tapas Lounge",
    shortLabel: "Entrées & Tapas",
    subtitle:
      "Bouchées raffinées et assiettes à partager pour ouvrir l'appétit dès l'afterwork.",
  },
  {
    id: "grillades-poissons",
    label: "Grillades & Poissons Braisés",
    shortLabel: "Grillades & Braisés",
    subtitle:
      "La signature culinaire de The Seven : braise maîtrisée, épices fines du Cameroun et cuissons minute.",
  },
  {
    id: "cocktails-vip",
    label: "Cocktails Signatures & Bouteilles VIP",
    shortLabel: "Cocktails & VIP",
    subtitle:
      "Mixologie d'auteur, spiritueux d'exception et service bouteille avec accueil carré VIP.",
  },
  {
    id: "plateaux-soirees",
    label: "Plateaux Partage & Soirées Privées",
    shortLabel: "Plateaux & Soirées",
    subtitle:
      "Formules généreuses pensées pour les anniversaires, afterworks d'entreprise et tables festives.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Entrées & Tapas Lounge
  {
    id: "gambas-flambees",
    category: "entrees-tapas",
    name: "Gambas Flambées au Cognac & Gingembre",
    description:
      "Grosses gambas de Kribi saisies minute, beurre parfumé au gingembre frais, zeste de citron vert et huile de persil.",
    priceXaf: 9500,
    badge: "Signature",
  },
  {
    id: "carpaccio-boeuf",
    category: "entrees-tapas",
    name: "Carpaccio de Bœuf au Poivre de Penja",
    description:
      "Fines tranches de filet marinées à l'huile de truffe, copeaux de parmesan affiné, roquette et poivre blanc de Penja.",
    priceXaf: 8500,
  },
  {
    id: "nems-poulet-crevettes",
    category: "entrees-tapas",
    name: "Croustillants The Seven (Poulet & Crevettes)",
    description:
      "Assortiment de 6 pièces dorées, sauce aigre-douce maison à la mangue et piment doux.",
    priceXaf: 6500,
  },
  {
    id: "brochettes-soya-lounge",
    category: "entrees-tapas",
    name: "Mini-Brochettes de Filet Soya Revisitées",
    description:
      "Cœur de filet tendre aux épices soya torréfiées, pickles d'oignons rouges et crème d'avocat.",
    priceXaf: 7000,
    badge: "Favori Afterwork",
  },
  {
    id: "salade-burrata-mangue",
    category: "entrees-tapas",
    name: "Salade Fraîcheur Mangue, Avocat & Burrata",
    description:
      "Cœur de burrata crémeux, dés de mangue mûre, avocat de l'Ouest, noix de cajou grillées et réduction balsamique.",
    priceXaf: 8000,
  },

  // Grillades & Poissons Braisés
  {
    id: "bar-braise-seven",
    category: "grillades-poissons",
    name: "Bar Entier Braisé Façon The Seven",
    description:
      "Bar frais mariné 12h aux herbes et épices secrètes, braisé au charbon de bois, servi avec plantains mûrs, bâton de manioc et sauce verte.",
    priceXaf: 14500,
    badge: "Best-Seller",
  },
  {
    id: "entrecote-penja",
    category: "grillades-poissons",
    name: "Entrecôte Grillée Sauce Poivre de Penja",
    description:
      "Pièce de bœuf maturée 300g grillée à la demande, jus corsé au poivre blanc de Penja, pommes grenailles rôties.",
    priceXaf: 16000,
    badge: "Chef",
  },
  {
    id: "poulet-dg-prestige",
    category: "grillades-poissons",
    name: "Poulet DG Prestige",
    description:
      "Suprême et cuisse de poulet fermier dorés, plantains caramélisés, légumes croquants et sauce réduite parfumée.",
    priceXaf: 13500,
  },
  {
    id: "travers-porc-miel",
    category: "grillades-poissons",
    name: "Travers de Porc Laqués au Miel & Romarin",
    description:
      "Cuisson lente puis caramélisation à la braise, accompagnement frites de patate douce et salade croquante.",
    priceXaf: 14000,
  },
  {
    id: "sole-meuniere-braisee",
    category: "grillades-poissons",
    name: "Sole Braisée Beurre Citronné & Câpres",
    description:
      "Belle sole entière grillée, beurre noisette au citron vert, riz parfumé ou ignames sautées.",
    priceXaf: 17500,
  },

  // Cocktails Signatures & Bouteilles VIP
  {
    id: "cocktail-seven-velvet",
    category: "cocktails-vip",
    name: "The Seven Velvet (Cocktail Signature)",
    description:
      "Rhum ambré vieilli, purée de fruit de la passion, sirop d'hibiscus épicé, citron vert pressé et brume dorée.",
    priceXaf: 6500,
    badge: "Signature",
  },
  {
    id: "cocktail-maetur-gold",
    category: "cocktails-vip",
    name: "Maetur Gold Martini",
    description:
      "Vodka premium, liqueur de fleur de sureau, ananas rôti, trait de champagne brut.",
    priceXaf: 7500,
  },
  {
    id: "cocktail-bonamoussadi-sunset",
    category: "cocktails-vip",
    name: "Bonamoussadi Sunset (Mocktail Sans Alcool)",
    description:
      "Infusion bissap gingembre, jus de mangue fraîche, citronnelle et eau pétillante glacée.",
    priceXaf: 4500,
  },
  {
    id: "bouteille-champagne-brut",
    category: "cocktails-vip",
    name: "Champagne Brut Prestige (75 cl)",
    description:
      "Servi en seau lumineux avec flûtes en cristal et accompagnement mignardises salées.",
    priceXaf: 95000,
    badge: "Service VIP",
  },
  {
    id: "bouteille-whisky-18",
    category: "cocktails-vip",
    name: "Single Malt / Cognac VSOP — Service Carré",
    description:
      "Bouteille 70 cl servie avec 4 softs au choix, glaçons sphériques et service dédié à table.",
    priceXaf: 110000,
    badge: "Carré VIP",
  },

  // Plateaux Partage & Soirées Privées
  {
    id: "plateau-afterwork-4",
    category: "plateaux-soirees",
    name: "Plateau Afterwork The Seven (4 Pers.)",
    description:
      "Mini-brochettes soya, ailes laquées, nems croustillants, calamars frits, plantains dorés et 4 sauces maison.",
    priceXaf: 28000,
    serves: "3 à 4 personnes",
    badge: "Afterwork",
  },
  {
    id: "plateau-royal-braise",
    category: "plateaux-soirees",
    name: "Grand Plateau Royal Braise & Mer (6 Pers.)",
    description:
      "2 bars braisés, gambas grillées, travers de porc laqués, poulet braisé, accompagnements variés à discrétion.",
    priceXaf: 65000,
    serves: "5 à 6 personnes",
    badge: "Best-Seller",
  },
  {
    id: "pack-anniversaire-gold",
    category: "plateaux-soirees",
    name: "Pack Carré VIP Anniversaire Gold",
    description:
      "Carré VIP réservé jusqu'à 8 personnes, 1 bouteille de Champagne ou Cognac VSOP, 1 plateau Royal Braise & animation bougie.",
    priceXaf: 145000,
    serves: "Jusqu'à 8 personnes",
    badge: "VIP Gold",
  },
  {
    id: "pack-soiree-privee",
    category: "plateaux-soirees",
    name: "Formule Salon Privé & Corporate (12 Pers.)",
    description:
      "Espace semi-privatisé, 2 grands plateaux mixtes, 2 bouteilles prestige au choix et service maître d'hôtel dédié.",
    priceXaf: 185000,
    serves: "10 à 12 personnes",
    badge: "Sur Mesure",
  },
];

export const BOOKING_ZONES: BookingZoneOption[] = [
  {
    id: "table-gastronomique",
    label: "Table Restaurant Gastronomique",
    recordKind: "reservation",
    description:
      "Dîner à la carte dans une atmosphère feutrée, éclairage tamisé et service de table attentif.",
    minSpendXaf: 15000,
    capacityLabel: "2 à 8 convives",
  },
  {
    id: "carre-vip-velvet",
    label: "Carré VIP Velvet Lounge",
    recordKind: "vip_booth",
    description:
      "Banquettes velours, vue directe sur l'espace DJ & bar, service bouteille prioritaire.",
    minSpendXaf: 75000,
    capacityLabel: "4 à 10 convives",
  },
  {
    id: "terrasse-afterwork",
    label: "Table Lounge Afterwork & Cocktails",
    recordKind: "reservation",
    description:
      "Idéal dès 17h pour savourer nos cocktails signatures et tapas entre collègues ou amis.",
    minSpendXaf: 10000,
    capacityLabel: "2 à 6 convives",
  },
  {
    id: "salon-prive-seven",
    label: "Salon Privé Anniversaire & Soirée",
    recordKind: "event",
    description:
      "Espace exclusif pour anniversaires, dîners d'affaires ou célébrations privées à Bonamoussadi.",
    minSpendXaf: 145000,
    capacityLabel: "8 à 25 convives",
  },
];

export function formatXaf(amount: number): string {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function generateReferenceCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `TSV-2026-${randomPart}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getBookingZoneById(id: string): BookingZoneOption | undefined {
  return BOOKING_ZONES.find((zone) => zone.id === id);
}
