export const BUSINESS_SLUG = "cafe-vienna-douala";
export const BUSINESS_NAME = "Café Vienna Bonamoussadi";
export const BUSINESS_LOCATION =
  "Face Lycée d'Akwa Nord, Bonamoussadi, Douala, Cameroun";
export const BUSINESS_PHONE_MOBILE = "+237 6 75 29 58 34";
export const BUSINESS_PHONE_LANDLINE = "+237 2 33 47 48 98";
export const WHATSAPP_NUMBER = "237675295834";
export const SAMPLE_LOOKUP_CODE = "CVN-2026-7001";

export type MenuCategoryId = "brunch" | "patisserie" | "bistro" | "cafes";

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
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "brunch",
    label: "Petits-Déjeuners & Brunchs",
    shortLabel: "Brunchs",
    subtitle: "Servis toute la matinée et en formule brunch le week-end.",
  },
  {
    id: "patisserie",
    label: "Boulangerie & Pâtisseries Viennoises",
    shortLabel: "Pâtisseries",
    subtitle: "Cuites au four chaque matin avec beurre fin et levain naturel.",
  },
  {
    id: "bistro",
    label: "Plats Bistro & Salades",
    shortLabel: "Bistro",
    subtitle: "Cuisine européenne généreuse et saveurs fraîches de Douala.",
  },
  {
    id: "cafes",
    label: "Cafés Spécialités & Smoothies",
    shortLabel: "Cafés & Jus",
    subtitle: "Arabica fraîchement moulu, recettes de Vienne et fruits tropicaux.",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Petits-Déjeuners & Brunchs
  {
    id: "brunch-viennois",
    category: "brunch",
    name: "Formule Petit-Déjeuner Viennois",
    description:
      "Croissant pur beurre, pain au levain grillé, confiture maison, beurre demi-sel, œufs brouillés, jus d'orange pressé et café ou thé.",
    priceXaf: 6500,
    badge: "Signature",
  },
  {
    id: "oeufs-benedicte",
    category: "brunch",
    name: "Œufs Bénédicte au Saumon Fumé",
    description:
      "Deux œufs pochés fermiers sur muffin brioché maison, saumon fumé, sauce hollandaise au citron et jeunes pousses.",
    priceXaf: 7500,
    badge: "Populaire",
  },
  {
    id: "avocado-toast",
    category: "brunch",
    name: "Avocado Toast & Œuf Poché",
    description:
      "Tartine de pain de campagne grillé, avocat écrasé au citron vert, graines torréfiées, feta émiettée et œuf poché.",
    priceXaf: 5500,
  },
  {
    id: "pancakes-erable",
    category: "brunch",
    name: "Pancakes Moelleux & Fruits Frais",
    description:
      "Trois pancakes dorés servis avec mangue fraîche, bananes caramélisées, chantilly vanillée et sirop d'érable.",
    priceXaf: 4500,
  },
  {
    id: "omelette-fermiere",
    category: "brunch",
    name: "Omelette Fermière Fines Herbes",
    description:
      "Trois œufs bio, emmental fondu, champignons sautés, ciboulette, accompagnée de pommes grenailles et salade verte.",
    priceXaf: 4200,
  },
  {
    id: "grand-brunch-bonamoussadi",
    category: "brunch",
    name: "Grand Brunch de Bonamoussadi",
    description:
      "Assiette complète à partager ou pour grand appétit : viennoiseries, œufs au choix, charcuterie fine, fromages affinés, fruits tropicaux et boisson chaude.",
    priceXaf: 9500,
    badge: "Coup de cœur",
  },

  // Boulangerie & Pâtisseries Viennoises
  {
    id: "apfelstrudel",
    category: "patisserie",
    name: "Apfelstrudel Viennois Tiède",
    description:
      "Pâte feuilletée ultra-fine garnie de pommes caramélisées à la cannelle et raisins secs, servie avec sa crème anglaise à la vanille.",
    priceXaf: 3500,
    badge: "Classique de Vienne",
  },
  {
    id: "sachertorte",
    category: "patisserie",
    name: "Sachertorte Authentique",
    description:
      "Célèbre gâteau viennois au chocolat noir intense, cœur fondant à la confiture d'abricot et glaçage miroir au cacao.",
    priceXaf: 4000,
    badge: "Signature",
  },
  {
    id: "croissant-beurre",
    category: "patisserie",
    name: "Croissant Pur Beurre au Levain",
    description:
      "Feuilletage croustillant et mie alvéolée, façonné et doré chaque matin dans notre fournil de Bonamoussadi.",
    priceXaf: 1200,
  },
  {
    id: "pain-chocolat",
    category: "patisserie",
    name: "Pain au Chocolat Artisanal",
    description:
      "Deux barres de chocolat noir 64 % enveloppées dans notre pâte feuilletée levée pur beurre.",
    priceXaf: 1400,
  },
  {
    id: "tartelette-citron",
    category: "patisserie",
    name: "Tartelette Citron Meringuée",
    description:
      "Pâte sucrée aux amandes, crémeux au citron vert du pays et meringue italienne légèrement flambée.",
    priceXaf: 2800,
  },
  {
    id: "coffret-viennoiseries",
    category: "patisserie",
    name: "Coffret 6 Viennoiseries du Matin",
    description:
      "Assortiment de 2 croissants, 2 pains au chocolat et 2 pains aux raisins, prêt à emporter au bureau ou en famille.",
    priceXaf: 7500,
    badge: "À emporter",
  },

  // Plats Bistro & Salades
  {
    id: "wiener-schnitzel",
    category: "bistro",
    name: "Escalope Viennoise (Wiener Schnitzel)",
    description:
      "Escalope fine panée minute à la chapelure dorée, citron frais, confiture d'airelles et pommes de terre persillées.",
    priceXaf: 8500,
    badge: "Spécialité",
  },
  {
    id: "supreme-volaille",
    category: "bistro",
    name: "Suprême de Volaille Sauce Forestière",
    description:
      "Filet de poulet rôti à basse température, sauce crémeuse aux champignons frais, purée maison ou riz parfumé.",
    priceXaf: 7800,
  },
  {
    id: "salade-cesar",
    category: "bistro",
    name: "Salade César Poulet Grillé",
    description:
      "Cœur de romaine croquant, blanc de poulet mariné grillé, copeaux de parmesan, croûtons à l'ail et sauce César maison.",
    priceXaf: 6000,
  },
  {
    id: "club-vienna",
    category: "bistro",
    name: "Club Sandwich Café Vienna",
    description:
      "Pain de mie brioché toasté, poulet rôti, œuf dur, avocat, tomate, bacon de bœuf et frites fraîches maison.",
    priceXaf: 5500,
    badge: "Populaire",
  },
  {
    id: "pave-capitaine",
    category: "bistro",
    name: "Pavé de Capitaine Grillé",
    description:
      "Filet de poisson capitaine saisi à l'huile d'olive, beurre blanc aux agrumes, légumes de saison sautés et plantains dorés.",
    priceXaf: 9000,
  },
  {
    id: "quiche-lorraine",
    category: "bistro",
    name: "Quiche Maison & Mesclun",
    description:
      "Part généreuse de quiche du jour (lardons de bœuf fumé & gruyère ou légumes grillés), servie avec salade vinaigrette moutarde.",
    priceXaf: 4800,
  },

  // Cafés Spécialités & Smoothies
  {
    id: "wiener-melange",
    category: "cafes",
    name: "Mélange Viennois (Wiener Melange)",
    description:
      "Double espresso d'arabica torréfié, lait chaud velouté et couronne de mousse fine saupoudrée de cacao.",
    priceXaf: 2500,
    badge: "Signature",
  },
  {
    id: "cappuccino-veloute",
    category: "cafes",
    name: "Cappuccino Crème Veloutée",
    description:
      "Espresso équilibré des hauts plateaux, micro-mousse de lait onctueuse et latte art réalisé par nos baristas.",
    priceXaf: 2200,
  },
  {
    id: "cafe-glace-caramel",
    category: "cafes",
    name: "Café Glacé Caramel Beurre Salé",
    description:
      "Double shot d'espresso sur glace, lait frais, caramel artisanal au beurre salé et touche de chantilly.",
    priceXaf: 2800,
    badge: "Rafraîchissant",
  },
  {
    id: "chocolat-viennois",
    category: "cafes",
    name: "Chocolat Chaud Viennois",
    description:
      "Cacao du Cameroun fondu dans du lait entier chaud, surmonté d'une généreuse crème chantilly maison.",
    priceXaf: 2600,
  },
  {
    id: "smoothie-mangue-passion",
    category: "cafes",
    name: "Smoothie Mangue, Passion & Gingembre",
    description:
      "Fruits frais mixés à la minute avec une pointe de gingembre frais et de miel naturel.",
    priceXaf: 3000,
  },
  {
    id: "jus-detox-ananas",
    category: "cafes",
    name: "Jus Pressé Ananas, Menthe & Citron Vert",
    description:
      "100 % pur jus pressé à froid, sans sucre ajouté, servi bien frais.",
    priceXaf: 2500,
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("fr-FR")} XAF`;
}

export function generateReferenceCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `CVN-2026-${digits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
