export const BUSINESS_SLUG = "opiom-lounge-douala";
export const BUSINESS_NAME = "Opiom Lounge Bonamoussadi";
export const BUSINESS_SHORT_NAME = "OPIOM LOUNGE";
export const BUSINESS_LOCATION = "Carrefour Ancien JC, Bonamoussadi, Douala";
export const BUSINESS_PHONE_DISPLAY = "+237 6 96 65 63 26";
export const BUSINESS_PHONE_RAW = "237696656326";
export const SAMPLE_LOOKUP_CODE = "OPL-2026-6901";

export type MenuCategoryId =
  | "cocktails"
  | "grillades"
  | "bouteilles"
  | "salons";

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
  serves?: string;
}

export interface LoungeZone {
  id: string;
  name: string;
  capacity: string;
  minSpendXaf: number;
  description: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "cocktails",
    label: "Cocktails Signatures & Mocktails",
    shortLabel: "Cocktails",
    tagline:
      "Créations maison aux spiritueux premium, infusions locales et notes fumées.",
  },
  {
    id: "grillades",
    label: "Grillades & Plateaux Partage",
    shortLabel: "Grillades",
    tagline:
      "Cuisine au charbon de bois, épices camerounaises raffinées et planches généreuses.",
  },
  {
    id: "bouteilles",
    label: "Packs Bouteilles VIP",
    shortLabel: "Bouteilles VIP",
    tagline:
      "Service bouteille avec seau lumineux, accompagnements frais et accueil dédié.",
  },
  {
    id: "salons",
    label: "Anniversaires & Salons Privés",
    shortLabel: "Salons Privés",
    tagline:
      "Carrés velours privatisés, célébrations sur mesure et afterworks corporate.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Cocktails Signatures & Mocktails
  {
    id: "cocktail-opiom-gold",
    category: "cocktails",
    name: "Opiom Gold Fashioned",
    description:
      "Bourbon vieilli, sirop de fève tonka, bitters aromatiques, zeste d'orange brûlé et fumée de bois précieux.",
    priceXaf: 8500,
    badge: "Signature",
  },
  {
    id: "cocktail-velours-bona",
    category: "cocktails",
    name: "Velours de Bonamoussadi",
    description:
      "Gin botanique, réduction d'hibiscus rouge, liqueur de framboise, citron vert frais et mousse légère.",
    priceXaf: 7500,
    badge: "Best-Seller",
  },
  {
    id: "cocktail-douala-midnight",
    category: "cocktails",
    name: "Douala Midnight Espresso",
    description:
      "Vodka premium, espresso arabica de l'Ouest Cameroun fraîchement extrait, liqueur de café et pointe de vanille.",
    priceXaf: 8000,
  },
  {
    id: "cocktail-ancien-jc-mule",
    category: "cocktails",
    name: "Ancien JC Ginger Mule",
    description:
      "Rhum ambré épicé, bière de gingembre artisanale, menthe fraîche et trait de citron vert pressé.",
    priceXaf: 7000,
  },
  {
    id: "cocktail-smoky-passion",
    category: "cocktails",
    name: "Smoky Passion Mezcal",
    description:
      "Mezcal artisanal, purée de fruit de la passion frais, piment doux infusé et givre de sel fumé.",
    priceXaf: 9000,
    badge: "Chef Barman",
  },
  {
    id: "mocktail-gingembre-royal",
    category: "cocktails",
    name: "Éclat Gingembre & Hibiscus (Sans Alcool)",
    description:
      "Infusion glacée de foléré, gingembre frais pressé, ananas rôti et eau pétillante finement bullée.",
    priceXaf: 4500,
    badge: "Mocktail",
  },

  // Grillades & Plateaux Partage
  {
    id: "grill-plateau-royal",
    category: "grillades",
    name: "Plateau Royal Opiom",
    description:
      "Ailes de poulet glacées, brochettes suya de bœuf, gambas grillées au beurre d'herbes, alloco dorés et duo de sauces maison.",
    priceXaf: 32000,
    badge: "Pour 3-4 pers.",
    serves: "3 à 4 personnes",
  },
  {
    id: "grill-gambas-braisees",
    category: "grillades",
    name: "Gambas Géantes Braisées",
    description:
      "Grosses gambas de Kribi saisies sur braise, beurre d'ail et persil, accompagnées de plantains mûrs rôtis.",
    priceXaf: 16500,
    badge: "Signature",
  },
  {
    id: "grill-brochettes-suya",
    category: "grillades",
    name: "Brochettes Suya Filet de Bœuf",
    description:
      "Tendre filet de bœuf mariné aux épices suya torréfiées, oignons rouges croquants et sauce pimentée douce.",
    priceXaf: 9500,
  },
  {
    id: "grill-ailes-glacees",
    category: "grillades",
    name: "Ailes de Poulet Glacées Miel & Poivre de Penja",
    description:
      "Ailes caramélisées au miel sauvage et poivre blanc de Penja, servies avec pommes sautées ou bâtons de manioc.",
    priceXaf: 8500,
    badge: "Afterwork",
  },
  {
    id: "grill-bar-braise",
    category: "grillades",
    name: "Bar Braisé du Chef",
    description:
      "Poisson bar entier mariné aux condiments verts du terroir, grillé lentement au charbon avec miondo et alloco.",
    priceXaf: 14000,
  },
  {
    id: "grill-planche-tapas",
    category: "grillades",
    name: "Planche Tapas & Charcuterie Fine",
    description:
      "Assortiment de nems croustillants, samoussas bœuf, accras de morue, fromages affinés et dips aromatiques.",
    priceXaf: 18000,
    serves: "2 à 3 personnes",
  },

  // Packs Bouteilles VIP
  {
    id: "vip-moet-imperial",
    category: "bouteilles",
    name: "Pack Moët & Chandon Impérial Brut",
    description:
      "1 bouteille 75cl servie en seau lumineux avec 4 softs/mixers au choix et accueil hôtesse au carré VIP.",
    priceXaf: 95000,
    badge: "Classique VIP",
  },
  {
    id: "vip-hennessy-vsop",
    category: "bouteilles",
    name: "Pack Hennessy V.S.O.P Privilège",
    description:
      "1 bouteille 70cl, carafe de glace sculptée, 4 mixers premium (tonic, ginger ale, jus frais) et amuse-bouches.",
    priceXaf: 120000,
    badge: "Best-Seller",
  },
  {
    id: "vip-belvedere-club",
    category: "bouteilles",
    name: "Pack Belvedere Vodka Night",
    description:
      "1 bouteille 70cl Belvedere, 4 Red Bull ou jus exotiques, plateau de fruits frais de saison.",
    priceXaf: 85000,
  },
  {
    id: "vip-glenfiddich-15",
    category: "bouteilles",
    name: "Pack Glenfiddich 15 Ans Solera",
    description:
      "Single Malt 70cl servi avec verres cristal, eau minérale pétillante et assortiment de tapas chauds.",
    priceXaf: 110000,
  },
  {
    id: "vip-duo-prestige",
    category: "bouteilles",
    name: "Duo Prestige (Hennessy VSOP + Moët Brut)",
    description:
      "Le combo ultime des nuits de Bonamoussadi : 2 bouteilles prestige, 6 mixers et 1 Plateau Royal Opiom offert.",
    priceXaf: 205000,
    badge: "Table VIP",
  },
  {
    id: "vip-dom-perignon",
    category: "bouteilles",
    name: "Pack Dom Pérignon Vintage",
    description:
      "Champagne d'exception 75cl présenté avec fontaine d'étincelles, service majordome dédié et planche gastronomique.",
    priceXaf: 360000,
    badge: "Ultra Prestige",
  },

  // Anniversaires & Salons Privés
  {
    id: "salon-carre-velours",
    category: "salons",
    name: "Carré VIP Velours (6 à 8 pers.)",
    description:
      "Banquette velours cramoisi réservée toute la soirée, 1 bouteille prestige incluse et 1 plateau partage au choix.",
    priceXaf: 150000,
    badge: "Populaire",
    serves: "6 à 8 personnes",
  },
  {
    id: "salon-anniversaire-gold",
    category: "salons",
    name: "Pack Anniversaire Opiom Gold",
    description:
      "Espace décoré, 2 bouteilles premium, 2 Plateaux Royaux, gâteau signature avec étincelles et dédicace DJ en direct.",
    priceXaf: 280000,
    badge: "Célébration",
    serves: "10 à 12 personnes",
  },
  {
    id: "salon-afterwork-corporate",
    category: "salons",
    name: "Afterwork Corporate & Équipe",
    description:
      "Zone lounge dédiée dès 18h, 20 cocktails signatures ou mocktails, 4 planches tapas & grillades et sonorisation douce.",
    priceXaf: 320000,
    serves: "15 à 25 personnes",
  },
  {
    id: "salon-prive-imperial",
    category: "salons",
    name: "Privatisation Salon Privé Impérial",
    description:
      "Salon exclusif isolé, service serveur dédié, crédit consommation bouteilles & grillades inclus, accueil voiturier.",
    priceXaf: 480000,
    badge: "Sur Mesure",
    serves: "15 à 30 personnes",
  },
];

export const LOUNGE_ZONES: LoungeZone[] = [
  {
    id: "carre-vip-velours",
    name: "Carré VIP Velours",
    capacity: "4 à 10 personnes",
    minSpendXaf: 100000,
    description: "Banquettes velours cramoisi avec vue directe sur le DJ booth et service prioritaire.",
  },
  {
    id: "table-lounge-centrale",
    name: "Table Lounge Centrale",
    capacity: "2 à 6 personnes",
    minSpendXaf: 35000,
    description: "Tables marbre noir au cœur de l'ambiance musicale, idéales pour cocktails & grillades.",
  },
  {
    id: "salon-prive-gold",
    name: "Salon Privé Gold",
    capacity: "8 à 18 personnes",
    minSpendXaf: 250000,
    description: "Espace semi-privatif feutré pour anniversaires, célébrations et réceptions d'affaires.",
  },
  {
    id: "comptoir-mixologie",
    name: "Bar & Comptoir Mixologie",
    capacity: "1 à 4 personnes",
    minSpendXaf: 20000,
    description: "Face aux étagères rétro-éclairées dorées, au plus près de nos chefs barmans.",
  },
];

export const WEEKLY_NIGHTS = [
  {
    day: "Jeudi",
    title: "Afterwork Chic & Jazz-Afro",
    hours: "18h00 – 02h00",
    vibe: "Cocktails signatures, grillades fines et DJ set lounge décontracté.",
  },
  {
    day: "Vendredi",
    title: "Opiom Afro-House & Amapiano",
    hours: "19h00 – 04h00",
    vibe: "Montée en puissance avec nos DJs résidents et service bouteilles VIP.",
  },
  {
    day: "Samedi",
    title: "Bonamoussadi Prestige Night",
    hours: "19h00 – 05h00",
    vibe: "La grande nuit Opiom : hits urbains, Makossa moderne, champagne & carré VIP.",
  },
  {
    day: "Dimanche",
    title: "Sunday Chill & Charcoal Grill",
    hours: "17h00 – 01h00",
    vibe: "Plateaux braisés au charbon, mocktails glacés et ambiance détendue.",
  },
];

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getZoneById(id: string): LoungeZone | undefined {
  return LOUNGE_ZONES.find((z) => z.id === id);
}

export function generateReferenceCode(): string {
  const randomFour = Math.floor(1000 + Math.random() * 9000);
  return `OPL-2026-${randomFour}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}
