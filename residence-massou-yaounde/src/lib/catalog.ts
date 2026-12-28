export const BUSINESS_SLUG = "residence-massou";
export const BUSINESS_NAME = "Résidence Massou Bastos Golf";
export const BUSINESS_TAGLINE = "Aparthotel 4★ · Quartier Diplomatique Bastos-Golf";
export const BUSINESS_ADDRESS =
  "Près du Rond-Point du Palais Présidentiel / Carrefour de l'Unité, Bastos-Golf, Yaoundé, Cameroun";
export const PHONE_DISPLAY = "+237 6 99 38 10 91";
export const WHATSAPP_NUMBER = "237699381091";
export const SAMPLE_REFERENCE_CODE = "RMB-2026-5101";

export interface SuiteOption {
  id: string;
  name: string;
  category: "Studio" | "Appartement" | "Penthouse";
  badge: string;
  areaSqm: number;
  maxGuests: number;
  bedrooms: string;
  nightlyXaf: number;
  weeklyXaf: number;
  image: string;
  shortDescription: string;
  highlights: string[];
}

export interface SpaAddonOption {
  id: string;
  name: string;
  category: "Spa & Bien-Être" | "Conciergerie" | "Gastronomie";
  priceXaf: number;
  perNight: boolean;
  durationOrNote: string;
  description: string;
}

export const SUITES: SuiteOption[] = [
  {
    id: "studio-executif-bastos",
    name: "Studio Exécutif Bastos",
    category: "Studio",
    badge: "Idéal Missions & Affaires",
    areaSqm: 48,
    maxGuests: 2,
    bedrooms: "Espace nuit King Size",
    nightlyXaf: 65000,
    weeklyXaf: 410000,
    image: "/images/living.jpg",
    shortDescription:
      "Un écrin lumineux pensé pour les cadres, consultants et diplomates en mission courte à Yaoundé, avec coin bureau ergonomique et cuisine équipée.",
    highlights: [
      "Lit King Size & literie hôtelière 4★",
      "Cuisine équipée & machine expresso",
      "Fibre optique haut débit & Smart TV 55\"",
      "Accès libre piscine extérieure & terrasse",
    ],
  },
  {
    id: "appartement-1ch-prestige",
    name: "Appartement 1 Chambre Prestige",
    category: "Appartement",
    badge: "Le Plus Réservé",
    areaSqm: 72,
    maxGuests: 3,
    bedrooms: "1 Chambre + Salon Privatif",
    nightlyXaf: 95000,
    weeklyXaf: 595000,
    image: "/images/living.jpg",
    shortDescription:
      "Salon de réception indépendant, chambre calme sur jardin et balcon privé donnant sur la quiétude résidentielle de Bastos-Golf.",
    highlights: [
      "Salon de réception & salle à manger",
      "Cuisine complète & lave-linge privatif",
      "Balcon aménagé vue jardin & piscine",
      "Service ménage quotidien & conciergerie 24h/24",
    ],
  },
  {
    id: "appartement-2ch-bastos-golf",
    name: "Appartement 2 Chambres Bastos-Golf",
    category: "Appartement",
    badge: "Familles & Délégations",
    areaSqm: 115,
    maxGuests: 4,
    bedrooms: "2 Chambres · 2 Salles de Bain",
    nightlyXaf: 145000,
    weeklyXaf: 910000,
    image: "/images/hero.jpg",
    shortDescription:
      "Volumes généreux pour les délégations officielles et familles exigeantes, alliant double suite parentale, cuisine américaine et vue dégagée.",
    highlights: [
      "2 suites indépendantes avec salles d'eau marbre",
      "Grand séjour lumineux & espace repas 6 places",
      "Climatisation centrale silencieuse & coffre-fort",
      "Parking privé sécurisé & vidéosurveillance 24h/24",
    ],
  },
  {
    id: "suite-diplomatique-penthouse",
    name: "Suite Diplomatique Penthouse",
    category: "Penthouse",
    badge: "Signature 4★ · Haute Représentation",
    areaSqm: 165,
    maxGuests: 6,
    bedrooms: "3 Chambres · Terrasse Panoramique",
    nightlyXaf: 220000,
    weeklyXaf: 1380000,
    image: "/images/hero.jpg",
    shortDescription:
      "Notre adresse la plus confidentielle au sommet de la résidence : terrasse panoramique sur les collines de Yaoundé, salon protocolaire et majordome dédié.",
    highlights: [
      "Terrasse panoramique privée sur Bastos-Golf",
      "Salon protocolaire & salle de réunion privée",
      "Accès privilégié Spa Bien-Être & Lounge Bar",
      "Transfert VIP Nsimalen offert dès 7 nuits",
    ],
  },
];

export const SPA_ADDONS: SpaAddonOption[] = [
  {
    id: "spa-massage-royal",
    name: "Rituel Massage Royal au Beurre de Karité",
    category: "Spa & Bien-Être",
    priceXaf: 35000,
    perNight: false,
    durationOrNote: "75 min · Huiles essentielles chaudes",
    description:
      "Soin signature décontracturant en cabine privée avec élixir chaud de karité pur et essences botaniques.",
  },
  {
    id: "spa-hammam-duo",
    name: "Parenthèse Spa, Hammam & Piscine (Duo)",
    category: "Spa & Bien-Être",
    priceXaf: 45000,
    perNight: false,
    durationOrNote: "2h · Accès privatif & tisanes",
    description:
      "Gommage oriental au savon noir, vapeur aromatique et détente au bord de la piscine avec jus frais.",
  },
  {
    id: "petit-dejeuner-diplomatique",
    name: "Petit-Déjeuner Gastronomique en Suite",
    category: "Gastronomie",
    priceXaf: 15000,
    perNight: true,
    durationOrNote: "Par nuit · Servi de 6h30 à 10h30",
    description:
      "Viennoiseries chaudes, fruits tropicaux de saison, œufs préparés à la minute et café arabica des hauts plateaux.",
  },
  {
    id: "transfert-nsimalen-vip",
    name: "Transfert VIP Aéroport Yaoundé-Nsimalen",
    category: "Conciergerie",
    priceXaf: 30000,
    perNight: false,
    durationOrNote: "Aller ou retour · Berline climatisée",
    description:
      "Accueil personnalisé avec pancarte nominative dès la sortie du terminal et chauffeur bilingue dédié.",
  },
];

export function getSuiteById(id: string): SuiteOption | undefined {
  return SUITES.find((s) => s.id === id);
}

export function getAddonById(id: string): SpaAddonOption | undefined {
  return SPA_ADDONS.find((a) => a.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("fr-FR")} XAF`;
}

export function computeNightsBetween(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export interface StayPricingBreakdown {
  suite: SuiteOption;
  nights: number;
  weeklyRateApplied: boolean;
  effectiveNightlyXaf: number;
  accommodationXaf: number;
  savingsXaf: number;
  addons: Array<{
    id: string;
    name: string;
    unit_xaf: number;
    per_night: boolean;
    subtotal_xaf: number;
  }>;
  addonsTotalXaf: number;
  totalXaf: number;
}

export function computeStayPricing(
  suite: SuiteOption,
  nights: number,
  addonIds: string[]
): StayPricingBreakdown {
  const safeNights = Math.max(1, nights);
  const weeklyRateApplied = safeNights >= 7;
  const standardAccommodation = suite.nightlyXaf * safeNights;

  let accommodationXaf = standardAccommodation;
  if (weeklyRateApplied) {
    const fullWeeks = Math.floor(safeNights / 7);
    const remainingNights = safeNights % 7;
    const proRatedNight = Math.round(suite.weeklyXaf / 7);
    accommodationXaf = fullWeeks * suite.weeklyXaf + remainingNights * proRatedNight;
  }

  const savingsXaf = Math.max(0, standardAccommodation - accommodationXaf);
  const effectiveNightlyXaf = Math.round(accommodationXaf / safeNights);

  const uniqueAddonIds = Array.from(new Set(addonIds));
  const resolvedAddons: StayPricingBreakdown["addons"] = [];
  let addonsTotalXaf = 0;

  for (const id of uniqueAddonIds) {
    const addon = getAddonById(id);
    if (!addon) continue;
    const subtotal = addon.perNight ? addon.priceXaf * safeNights : addon.priceXaf;
    addonsTotalXaf += subtotal;
    resolvedAddons.push({
      id: addon.id,
      name: addon.name,
      unit_xaf: addon.priceXaf,
      per_night: addon.perNight,
      subtotal_xaf: subtotal,
    });
  }

  return {
    suite,
    nights: safeNights,
    weeklyRateApplied,
    effectiveNightlyXaf,
    accommodationXaf,
    savingsXaf,
    addons: resolvedAddons,
    addonsTotalXaf,
    totalXaf: accommodationXaf + addonsTotalXaf,
  };
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `RMB-2026-${num}`;
}

export function buildWhatsAppLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
