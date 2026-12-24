export type Language = "fr" | "en";

export type OrderType = "pastry_box" | "custom_cake" | "catering";

export type FulfillmentType = "pickup" | "delivery";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "in_kitchen"
  | "ready"
  | "delivered"
  | "cancelled";

export type InquiryStatus = "new" | "read" | "replied" | "archived";

export interface CatalogItem {
  id: string;
  orderType: OrderType;
  productName: string; // Canonical French name stored in DB
  nameFr: string;
  nameEn: string;
  subtitleFr: string;
  subtitleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  priceXaf: number;
  unitType: "box" | "cake" | "per_guest";
  minQty: number;
  maxQty: number;
  defaultQty: number;
  badgeFr?: string;
  badgeEn?: string;
  imageCrop: "object-left" | "object-center" | "object-right";
  highlightsFr: string[];
  highlightsEn: string[];
}

export interface CakeFlavor {
  id: string;
  value: string; // Canonical stored value
  labelFr: string;
  labelEn: string;
  notesFr: string;
  notesEn: string;
}

export interface DeliveryZone {
  id: string;
  value: string;
  labelFr: string;
  labelEn: string;
  feeXaf: number;
}

export const BUSINESS_INFO = {
  slug: "caramel-patisserie",
  name: "Caramel Artisan Pâtissier",
  subtitleFr: "Haute Pâtisserie Française & Traiteur d'Exception",
  subtitleEn: "French Haute Pâtisserie & Bespoke Catering",
  address: "Rue Batibois (Rue 1.235), Bonapriso, Douala, Cameroun",
  addressShort: "Rue Batibois · Bonapriso, Douala",
  whatsappDisplay: "+237 6 97 54 63 42",
  whatsappNumber: "237697546342",
  whatsappUrl: "https://wa.me/237697546342",
  landlineDisplay: "+237 233 42 12 21",
  landlineHref: "tel:+237233421221",
  facebookHandle: "Caramel.Artisan.Patissier",
  facebookUrl: "https://www.facebook.com/Caramel.Artisan.Patissier",
  hoursFr: "Ouvert tous les jours · 07h00 – 19h00",
  hoursEn: "Open Daily · 07:00 – 19:00",
  hoursShort: "07:00 – 19:00",
} as const;

export const CATALOG_ITEMS: CatalogItem[] = [
  // 1. Coffrets Pâtisserie (pastry_box)
  {
    id: "coffret-decouverte-6",
    orderType: "pastry_box",
    productName: "Coffret Découverte 6 Éclairs & Tartelettes",
    nameFr: "Coffret Découverte 6 Éclairs & Tartelettes",
    nameEn: "Discovery Box — 6 Éclairs & Tartelettes",
    subtitleFr: "6 pièces signature façonnées le matin",
    subtitleEn: "6 signature pieces crafted fresh every morning",
    descriptionFr:
      "Un assortiment raffiné d'éclairs au chocolat noir grand cru, caramel beurre salé et tartelettes aux fruits rouges & figues fraîches.",
    descriptionEn:
      "A refined assortment of dark chocolate éclairs, salted caramel choux, and crisp tartelettes topped with fresh berries and figs.",
    priceXaf: 12000,
    unitType: "box",
    minQty: 1,
    maxQty: 50,
    defaultQty: 1,
    badgeFr: "Best-Seller Bonapriso",
    badgeEn: "Bonapriso Favorite",
    imageCrop: "object-left",
    highlightsFr: ["3 Éclairs Grand Cru", "3 Tartelettes Fruits Frais", "Écrin cadeau rubané"],
    highlightsEn: ["3 Grand Cru Éclairs", "3 Fresh Fruit Tartelettes", "Ribboned gift box"],
  },
  {
    id: "coffret-macarons-12",
    orderType: "pastry_box",
    productName: "Coffret Prestige 12 Macarons Artisanaux",
    nameFr: "Coffret Prestige 12 Macarons Artisanaux",
    nameEn: "Prestige Box — 12 Artisanal Macarons",
    subtitleFr: "12 coques meringuées aux ganaches maison",
    subtitleEn: "12 delicate meringue shells with house ganaches",
    descriptionFr:
      "Vanille Bourbon, pistache torréfiée, framboise acidulée, caramel fleur de sel, mangue-passion et chocolat noir intense.",
    descriptionEn:
      "Bourbon vanilla, roasted pistachio, tangy raspberry, fleur de sel caramel, mango-passion, and intense dark chocolate.",
    priceXaf: 10000,
    unitType: "box",
    minQty: 1,
    maxQty: 60,
    defaultQty: 1,
    badgeFr: "Idée Cadeau",
    badgeEn: "Signature Gift",
    imageCrop: "object-center",
    highlightsFr: ["6 parfums assortis", "Amandes finement broyées", "Sans arômes artificiels"],
    highlightsEn: ["6 curated flavors", "Finely milled almonds", "Pure natural infusions"],
  },
  {
    id: "box-petit-dejeuner-8",
    orderType: "pastry_box",
    productName: "Box Petit-Déjeuner Viennoiseries Bonapriso (8 pièces)",
    nameFr: "Box Petit-Déjeuner Viennoiseries Bonapriso (8 pièces)",
    nameEn: "Bonapriso Morning Viennoiserie Box (8 pieces)",
    subtitleFr: "Pur beurre de baratte, feuilletage 27 couches",
    subtitleEn: "Cultured butter pastry, 27-layer lamination",
    descriptionFr:
      "Croissants dorés, pains au chocolat Valrhona, pains aux raisins et brioches feuilletées sortis du four dès 07h00.",
    descriptionEn:
      "Golden croissants, Valrhona pains au chocolat, escargots aux raisins, and flaky brioches baked fresh from 07:00.",
    priceXaf: 9500,
    unitType: "box",
    minQty: 1,
    maxQty: 40,
    defaultQty: 1,
    badgeFr: "Matinées & Bureaux",
    badgeEn: "Mornings & Offices",
    imageCrop: "object-right",
    highlightsFr: ["4 Croissants pur beurre", "4 Pains au chocolat", "Cuit au lever du jour"],
    highlightsEn: ["4 Pure-butter croissants", "4 Pains au chocolat", "Baked at dawn"],
  },
  {
    id: "coffret-royal-18",
    orderType: "pastry_box",
    productName: "Coffret Dégustation Royal (18 pièces assorties)",
    nameFr: "Coffret Dégustation Royal (18 pièces assorties)",
    nameEn: "Royal Tasting Coffret (18 assorted pieces)",
    subtitleFr: "La vitrine Caramel réunie pour vos réceptions",
    subtitleEn: "The full Caramel showcase for discerning hosts",
    descriptionFr:
      "Notre écrin d'apparat mêlant éclairs signature, tartelettes de saison, macarons précieux et financiers dorés au miel.",
    descriptionEn:
      "Our grand tasting coffret bringing together signature éclairs, seasonal fruit tartelettes, macarons, and golden honey financiers.",
    priceXaf: 24000,
    unitType: "box",
    minQty: 1,
    maxQty: 30,
    defaultQty: 1,
    badgeFr: "Prestige",
    badgeEn: "Grand Coffret",
    imageCrop: "object-center",
    highlightsFr: ["18 mignardises & classiques", "Présentation haute pâtisserie", "Idéal dîners & VIP"],
    highlightsEn: ["18 classics & mignardises", "Haute pâtisserie presentation", "Ideal for dinners & VIPs"],
  },

  // 2. Gâteaux Sur-Mesure (custom_cake)
  {
    id: "gateau-signature-8-10",
    orderType: "custom_cake",
    productName: "Gâteau Signature (8–10 parts)",
    nameFr: "Gâteau Signature (8–10 parts)",
    nameEn: "Signature Entremet Cake (8–10 servings)",
    subtitleFr: "Pour les dîners intimes & célébrations en famille",
    subtitleEn: "For intimate dinners & family celebrations",
    descriptionFr:
      "Entremet de haute pâtisserie à la finition glaçage miroir ou velours, décor délicat à la feuille d'or et plaque chocolat personnalisée.",
    descriptionEn:
      "Haute-pâtisserie entremet finished in mirror glaze or velvet cocoa spray, delicate gold-leaf accents, and custom chocolate plaque.",
    priceXaf: 22000,
    unitType: "cake",
    minQty: 1,
    maxQty: 10,
    defaultQty: 1,
    badgeFr: "8–10 Parts",
    badgeEn: "8–10 Servings",
    imageCrop: "object-left",
    highlightsFr: ["5 parfums au choix", "Inscription offerte", "Prêt sous 24h–48h"],
    highlightsEn: ["5 signature flavors", "Complimentary inscription", "Ready in 24–48h"],
  },
  {
    id: "gateau-anniversaire-16-20",
    orderType: "custom_cake",
    productName: "Gâteau Anniversaire Sur-Mesure (16–20 parts)",
    nameFr: "Gâteau Anniversaire Sur-Mesure (16–20 parts)",
    nameEn: "Bespoke Birthday Cake (16–20 servings)",
    subtitleFr: "Création sur-mesure à vos couleurs & saveurs",
    subtitleEn: "Custom-crafted to your theme, palette & flavor",
    descriptionFr:
      "Montage artisanal généreux garni de mousses légères, inserts fruités ou praliné croustillant, habillé selon votre thème.",
    descriptionEn:
      "Generous artisanal cake layered with airy mousses, fruit confits or crispy praline, styled gracefully to your celebration.",
    priceXaf: 45000,
    unitType: "cake",
    minQty: 1,
    maxQty: 10,
    defaultQty: 1,
    badgeFr: "Plus Demandé",
    badgeEn: "Most Requested",
    imageCrop: "object-center",
    highlightsFr: ["16 à 20 parts généreuses", "Décor macarons & fruits frais", "Inscription calligraphiée"],
    highlightsEn: ["16–20 generous servings", "Macaron & fresh fruit crown", "Calligraphed plaque"],
  },
  {
    id: "gateau-prestige-2-etages",
    orderType: "custom_cake",
    productName: "Gâteau Prestige 2 Étages (30–40 parts)",
    nameFr: "Gâteau Prestige 2 Étages (30–40 parts)",
    nameEn: "Prestige 2-Tier Cake (30–40 servings)",
    subtitleFr: "Fiançailles, baptêmes & grandes réceptions",
    subtitleEn: "Engagements, christenings & milestone receptions",
    descriptionFr:
      "Pièce architecturale à deux étages équilibrant légèreté française et allure spectaculaire, personnalisée avec fleurs fraîches ou décors chocolat.",
    descriptionEn:
      "Two-tier architectural centerpiece balancing French lightness and sculptural elegance, finished with fresh blooms or chocolate craft.",
    priceXaf: 85000,
    unitType: "cake",
    minQty: 1,
    maxQty: 5,
    defaultQty: 1,
    badgeFr: "2 Étages · 30–40 Parts",
    badgeEn: "2 Tiers · 30–40 Servings",
    imageCrop: "object-center",
    highlightsFr: ["Architecture 2 étages", "Décor floral ou doré", "Consultation chef incluse"],
    highlightsEn: ["2-tier architecture", "Floral or gold-leaf finish", "Chef consultation included"],
  },
  {
    id: "piece-montee-wedding-60",
    orderType: "custom_cake",
    productName: "Pièce Montée / Wedding Cake Sur-Mesure (60+ parts)",
    nameFr: "Pièce Montée / Wedding Cake Sur-Mesure (60+ parts)",
    nameEn: "Bespoke Wedding Cake / Pièce Montée (60+ servings)",
    subtitleFr: "Mariages d'exception & galas à Douala",
    subtitleEn: "Signature weddings & grand galas in Douala",
    descriptionFr:
      "Création monumentale sur-mesure — pièce montée choux caramélisés ou wedding cake multi-étages haute couture — livrée et installée par nos chefs.",
    descriptionEn:
      "Monumental bespoke creation — caramelized choux pièce montée or multi-tier couture wedding cake — crafted and styled by our pastry chefs.",
    priceXaf: 160000,
    unitType: "cake",
    minQty: 1,
    maxQty: 3,
    defaultQty: 1,
    badgeFr: "Haute Couture · 60+ Parts",
    badgeEn: "Couture · 60+ Servings",
    imageCrop: "object-right",
    highlightsFr: ["60+ convives", "Dégustation préalable possible", "Finition haute couture"],
    highlightsEn: ["60+ guests", "Tasting session available", "Couture patisserie finish"],
  },

  // 3. Service Traiteur & Événements (catering — min 15 guests)
  {
    id: "traiteur-pause-cafe",
    orderType: "catering",
    productName: "Pause Café & Viennoiseries Entreprise",
    nameFr: "Pause Café & Viennoiseries Entreprise",
    nameEn: "Corporate Coffee Break & Viennoiserie",
    subtitleFr: "Séminaires, conseils d'administration & petits-déjeuners",
    subtitleEn: "Seminars, boardrooms & executive breakfasts",
    descriptionFr:
      "Mini-croissants pur beurre, mini-pains au chocolat, financiers, madeleines tièdes et brochettes de fruits de saison prêts à dresser.",
    descriptionEn:
      "Mini butter croissants, mini pains au chocolat, almond financiers, warm madeleines, and seasonal fruit skewers styled for effortless service.",
    priceXaf: 2500,
    unitType: "per_guest",
    minQty: 15,
    maxQty: 500,
    defaultQty: 25,
    badgeFr: "Min. 15 invités",
    badgeEn: "Min. 15 guests",
    imageCrop: "object-right",
    highlightsFr: ["2 500 XAF / invité", "Livraison matinale dès 07h30", "Plateaux élégants prêts à servir"],
    highlightsEn: ["2,500 XAF / guest", "Morning delivery from 07:30", "Ready-to-serve presentation trays"],
  },
  {
    id: "traiteur-cocktail-sucre",
    orderType: "catering",
    productName: "Cocktail Sucré Prestige (Mini-Éclairs, Tartelettes, Macarons)",
    nameFr: "Cocktail Sucré Prestige (Mini-Éclairs, Tartelettes, Macarons)",
    nameEn: "Prestige Sweet Cocktail (Mini-Éclairs, Tartelettes, Macarons)",
    subtitleFr: "Lancements, cocktails d'ambassade & réceptions privées",
    subtitleEn: "Launches, diplomatic receptions & private soirées",
    descriptionFr:
      "Une sélection joaillière de mignardises françaises : mini-éclairs praliné, tartelettes framboise & citron meringué, macarons signature et verrines.",
    descriptionEn:
      "A jewel-box curation of French mignardises: praline mini-éclairs, raspberry & lemon-meringue tartelettes, macarons, and chilled verrines.",
    priceXaf: 3000,
    unitType: "per_guest",
    minQty: 15,
    maxQty: 500,
    defaultQty: 40,
    badgeFr: "Cocktail VIP",
    badgeEn: "VIP Cocktail",
    imageCrop: "object-center",
    highlightsFr: ["3 000 XAF / invité", "5 pièces fines par convive", "Dressage haute pâtisserie"],
    highlightsEn: ["3,000 XAF / guest", "5 fine pieces per guest", "Haute pâtisserie styling"],
  },
  {
    id: "traiteur-buffet-complet",
    orderType: "catering",
    productName: "Buffet Traiteur Complet Sucré & Salé",
    nameFr: "Buffet Traiteur Complet Sucré & Salé",
    nameEn: "Complete Sweet & Savory Catering Buffet",
    subtitleFr: "Mariages, galas d'entreprise & célébrations familiales",
    subtitleEn: "Weddings, corporate galas & family milestones",
    descriptionFr:
      "Pièces salées feuilletées (quiches fines, navettes briochées, gougères au comté, mini-brochettes) suivies de notre grand buffet sucré Caramel.",
    descriptionEn:
      "Flaky savory delights (fine quiches, brioche navettes, Comté gougères, savory bites) paired with our signature Caramel sweet buffet.",
    priceXaf: 5500,
    unitType: "per_guest",
    minQty: 15,
    maxQty: 500,
    defaultQty: 50,
    badgeFr: "Formule Complète",
    badgeEn: "Full Experience",
    imageCrop: "object-left",
    highlightsFr: ["5 500 XAF / invité", "Assortiment salé & sucré", "Accompagnement dédié"],
    highlightsEn: ["5,500 XAF / guest", "Savory & sweet curation", "Dedicated event coordination"],
  },
];

export const CAKE_FLAVORS: CakeFlavor[] = [
  {
    id: "valrhona-praline",
    value: "Chocolat Noir Valrhona & Praliné Noisette",
    labelFr: "Chocolat Noir Valrhona & Praliné Noisette",
    labelEn: "Valrhona Dark Chocolate & Hazelnut Praline",
    notesFr: "Mousse 70%, croustillant feuilletine, biscuit cacao",
    notesEn: "70% mousse, crispy feuilletine, cocoa sponge",
  },
  {
    id: "vanille-fruits-rouges",
    value: "Vanille Bourbon & Fruits Rouges",
    labelFr: "Vanille Bourbon & Fruits Rouges",
    labelEn: "Bourbon Vanilla & Red Berries",
    notesFr: "Crème diplomate vanille, compotée fraise-framboise",
    notesEn: "Vanilla diplomate cream, strawberry-raspberry confit",
  },
  {
    id: "caramel-beurre-sale",
    value: "Caramel Beurre Salé",
    labelFr: "Caramel Beurre Salé",
    labelEn: "Salted Butter Caramel",
    notesFr: "Signature de la Maison, cœur coulant fleur de sel",
    notesEn: "House signature, fleur de sel caramel heart",
  },
  {
    id: "mangue-passion",
    value: "Mangue-Passion Exotique",
    labelFr: "Mangue-Passion Exotique",
    labelEn: "Exotic Mango & Passion Fruit",
    notesFr: "Fraîcheur tropicale du Cameroun & biscuit coco",
    notesEn: "Cameroonian tropical brightness & coconut sponge",
  },
  {
    id: "pistache-framboise",
    value: "Pistache-Framboise",
    labelFr: "Pistache-Framboise",
    labelEn: "Pistachio & Raspberry",
    notesFr: "Mousseline pistache torréfiée & framboises fraîches",
    notesEn: "Roasted pistachio mousseline & fresh raspberries",
  },
];

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: "zone-bonapriso",
    value: "Bonapriso / Bonanjo / Akwa",
    labelFr: "Bonapriso / Bonanjo / Akwa",
    labelEn: "Bonapriso / Bonanjo / Akwa",
    feeXaf: 2500,
  },
  {
    id: "zone-douala-extended",
    value: "Bali / Deido / Makepe / Bonamoussadi",
    labelFr: "Bali / Deido / Makepe / Bonamoussadi",
    labelEn: "Bali / Deido / Makepe / Bonamoussadi",
    feeXaf: 3500,
  },
];

export function findCatalogItem(
  productName: string,
  orderType?: OrderType
): CatalogItem | undefined {
  return CATALOG_ITEMS.find(
    (item) =>
      item.productName === productName &&
      (!orderType || item.orderType === orderType)
  );
}

export function findDeliveryZone(zoneValue?: string | null): DeliveryZone | undefined {
  if (!zoneValue) return undefined;
  return DELIVERY_ZONES.find(
    (z) => z.value === zoneValue || z.id === zoneValue
  );
}

export interface PriceEstimate {
  unitPriceXaf: number;
  subtotalXaf: number;
  deliveryFeeXaf: number;
  totalXaf: number;
  resolvedZoneLabel: string | null;
}

export function computeOrderEstimate(params: {
  orderType: OrderType;
  productName: string;
  servingsOrQty: number;
  fulfillmentType: FulfillmentType;
  deliveryZone?: string | null;
}): PriceEstimate | null {
  const item = findCatalogItem(params.productName, params.orderType);
  if (!item) return null;

  const qty = Math.max(1, Math.floor(params.servingsOrQty));
  const subtotalXaf = item.priceXaf * qty;

  let deliveryFeeXaf = 0;
  let resolvedZoneLabel: string | null = null;

  if (params.fulfillmentType === "delivery") {
    const zone = findDeliveryZone(params.deliveryZone);
    if (!zone) return null;
    deliveryFeeXaf = zone.feeXaf;
    resolvedZoneLabel = zone.value;
  }

  return {
    unitPriceXaf: item.priceXaf,
    subtotalXaf,
    deliveryFeeXaf,
    totalXaf: subtotalXaf + deliveryFeeXaf,
    resolvedZoneLabel,
  };
}

export function formatXaf(amount: number, lang: Language = "fr"): string {
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${formatted} XAF`;
}

export function generateBookingCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `CAR-2026-${randomPart}`;
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  {
    labelFr: string;
    labelEn: string;
    badgeClass: string;
    stepIndex: number;
  }
> = {
  pending: {
    labelFr: "En attente",
    labelEn: "Pending",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
    stepIndex: 0,
  },
  confirmed: {
    labelFr: "Confirmée",
    labelEn: "Confirmed",
    badgeClass: "bg-sky-50 text-sky-900 border-sky-200",
    stepIndex: 1,
  },
  in_kitchen: {
    labelFr: "En Atelier",
    labelEn: "In Kitchen",
    badgeClass: "bg-[#F7ECE1] text-[#8A4D18] border-[#DFB992]",
    stepIndex: 2,
  },
  ready: {
    labelFr: "Prête",
    labelEn: "Ready",
    badgeClass: "bg-emerald-50 text-emerald-900 border-emerald-200",
    stepIndex: 3,
  },
  delivered: {
    labelFr: "Livrée / Retirée",
    labelEn: "Delivered / Picked Up",
    badgeClass: "bg-[#231712] text-[#FCF9F4] border-[#231712]",
    stepIndex: 4,
  },
  cancelled: {
    labelFr: "Annulée",
    labelEn: "Cancelled",
    badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
    stepIndex: -1,
  },
};

export const ORDER_TYPE_META: Record<
  OrderType,
  {
    labelFr: string;
    labelEn: string;
    badgeClass: string;
  }
> = {
  pastry_box: {
    labelFr: "Coffret Pâtisserie",
    labelEn: "Pastry Box",
    badgeClass: "bg-[#F3ECE1] text-[#5B3A29] border-[#DFD2C0]",
  },
  custom_cake: {
    labelFr: "Gâteau Sur-Mesure",
    labelEn: "Custom Cake",
    badgeClass: "bg-[#F9EDF0] text-[#8F434C] border-[#E7C6CC]",
  },
  catering: {
    labelFr: "Service Traiteur",
    labelEn: "Catering",
    badgeClass: "bg-[#FAF0E4] text-[#9A5B22] border-[#E5C6A4]",
  },
};
