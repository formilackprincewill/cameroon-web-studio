export type Language = "fr" | "en";
export type Currency = "XAF" | "EUR";

export const XAF_PER_EUR = 655.957;

export interface ResidenceUnit {
  id: string;
  unitType: string;
  nameFr: string;
  nameEn: string;
  taglineFr: string;
  taglineEn: string;
  descriptionFr: string;
  descriptionEn: string;
  nightlyRateXaf: number;
  maxGuests: number;
  areaSqm: number;
  bedroomsFr: string;
  bedroomsEn: string;
  image: string;
  secondaryImage?: string;
  badgeFr?: string;
  badgeEn?: string;
  featuresFr: string[];
  featuresEn: string[];
}

export const RESIDENCE_UNITS: ResidenceUnit[] = [
  {
    id: "chambre-haut-standing",
    unitType: "Chambre Haut Standing",
    nameFr: "Chambre Haut Standing",
    nameEn: "Executive Standing Room",
    taglineFr: "Élégance calme pour séjours d'affaires et escales",
    taglineEn: "Calm architectural elegance for business trips & short stays",
    descriptionFr:
      "Un cocon climatisé à la literie orthopédique soignée, équipé d'un dressing sur mesure, d'une Smart TV avec Canal+ et d'une salle de bain privative avec eau chaude permanente.",
    descriptionEn:
      "An air-conditioned sanctuary with a tailored orthopedic queen bed, custom illuminated wardrobe, Smart TV with Canal+, and private en-suite bathroom with 24/7 hot water.",
    nightlyRateXaf: 30000,
    maxGuests: 2,
    areaSqm: 28,
    bedroomsFr: "1 Lit Queen Orthopédique",
    bedroomsEn: "1 Orthopedic Queen Bed",
    image: "/images/apartment-bedroom.jpg",
    featuresFr: [
      "Matelas orthopédique Queen",
      "Climatisation silencieuse",
      "Smart TV & Canal+",
      "Dressing aménagé",
      "Salle de bain eau chaude",
      "Wi-Fi Haut Débit",
    ],
    featuresEn: [
      "Orthopedic Queen Mattress",
      "Quiet Air Conditioning",
      "Smart TV & Canal+",
      "Custom Dressing Closet",
      "Private Hot-Water Bath",
      "High-Speed Wi-Fi",
    ],
  },
  {
    id: "studio-haut-standing",
    unitType: "Studio Haut Standing",
    nameFr: "Studio Haut Standing",
    nameEn: "Executive Furnished Studio",
    taglineFr: "Autonomie complète dans un espace lumineux et contemporain",
    taglineEn: "Complete autonomy in a luminous contemporary space",
    descriptionFr:
      "Conçu pour les cadres en mission et séjours prolongés : espace nuit et salon harmonieux, kitchenette équipée (réfrigérateur, micro-ondes, bouilloire), climatisation, Canal+ et fibre Wi-Fi.",
    descriptionEn:
      "Designed for visiting executives and extended stays: seamless living and sleeping area, equipped kitchenette (fridge, microwave, kettle), AC, Canal+, and fast Wi-Fi.",
    nightlyRateXaf: 35000,
    maxGuests: 2,
    areaSqm: 38,
    bedroomsFr: "Espace Nuit & Salon Ouvert",
    bedroomsEn: "Open Living & Sleeping Suite",
    image: "/images/equipped-kitchen.jpg",
    secondaryImage: "/images/apartment-bedroom.jpg",
    featuresFr: [
      "Salon & coin nuit ouvert",
      "Kitchenette équipée",
      "Matelas orthopédique",
      "Smart TV & Canal+",
      "Climatisation & Eau chaude",
      "Wi-Fi Haut Débit",
    ],
    featuresEn: [
      "Open Living & Sleeping Area",
      "Equipped Kitchenette",
      "Orthopedic Mattress",
      "Smart TV & Canal+",
      "AC & 24/7 Hot Water",
      "High-Speed Wi-Fi",
    ],
  },
  {
    id: "appartement-1-chambre",
    unitType: "Appartement 1 Chambre Standing",
    nameFr: "Appartement 1 Chambre Standing",
    nameEn: "1-Bedroom Standing Apartment",
    taglineFr: "Notre signature — salon indépendant, cuisine équipée et suite privée",
    taglineEn: "Our signature residence — separate lounge, full kitchen & private suite",
    descriptionFr:
      "L'équilibre parfait entre intimité et réception. Salon-salle à manger indépendant, chambre climatisée avec grand dressing, cuisine complète (réfrigérateur, plaque, micro-ondes, ustensiles) et Canal+.",
    descriptionEn:
      "The ideal balance of privacy and hospitality. Separate living and dining lounge, air-conditioned suite with dressing closet, full kitchen (fridge, stove, microwave, cookware), and Canal+.",
    nightlyRateXaf: 50000,
    maxGuests: 3,
    areaSqm: 62,
    bedroomsFr: "1 Chambre · 1 Salon Indépendant",
    bedroomsEn: "1 Bedroom · 1 Separate Lounge",
    image: "/images/apartment-bedroom.jpg",
    secondaryImage: "/images/equipped-kitchen.jpg",
    badgeFr: "Le Plus Demandé",
    badgeEn: "Most Requested",
    featuresFr: [
      "Salon & salle à manger séparés",
      "Cuisine entièrement équipée",
      "Chambre climatisée + dressing",
      "Smart TV & Canal+",
      "Eau chaude, Forage & Groupe 24/7",
      "Jusqu'à 3 voyageurs",
    ],
    featuresEn: [
      "Separate Living & Dining Room",
      "Fully Equipped Kitchen",
      "AC Bedroom + Custom Dressing",
      "Smart TV & Canal+",
      "Hot Water, Borehole & 24/7 Generator",
      "Up to 3 Guests",
    ],
  },
  {
    id: "appartement-2-chambres",
    unitType: "Appartement 2 Chambres Standing",
    nameFr: "Appartement 2 Chambres Standing",
    nameEn: "2-Bedroom Standing Apartment",
    taglineFr: "Idéal familles, diaspora européenne et délégations corporate",
    taglineEn: "Ideal for families, European diaspora homecomings & corporate teams",
    descriptionFr:
      "Un vaste appartement architectural pensé comme chez vous à Makepe : grand salon-salle à manger lumineux, cuisine complète en pierre, deux chambres climatisées avec literie orthopédique et sérénité 24h/24.",
    descriptionEn:
      "A generous architectural residence designed as your home in Makepe: expansive living and dining lounge, full stone-island kitchen, two AC bedrooms with orthopedic mattresses, and 24/7 peace of mind.",
    nightlyRateXaf: 65000,
    maxGuests: 5,
    areaSqm: 95,
    bedroomsFr: "2 Chambres Climatisées · Grand Salon",
    bedroomsEn: "2 AC Bedrooms · Expansive Lounge",
    image: "/images/hero-living.jpg",
    secondaryImage: "/images/equipped-kitchen.jpg",
    badgeFr: "Favori Diaspora & Familles",
    badgeEn: "Diaspora & Family Favorite",
    featuresFr: [
      "2 chambres climatisées orthopédiques",
      "Vaste salon & salle à manger",
      "Cuisine complète (frigo, four, micro-ondes)",
      "Smart TV, Canal+ & Wi-Fi",
      "Groupe électrogène & Forage 24/7",
      "Jusqu'à 5 voyageurs",
    ],
    featuresEn: [
      "2 AC Orthopedic Bedrooms",
      "Spacious Living & Dining Lounge",
      "Full Kitchen (Fridge, Stove, Microwave)",
      "Smart TV, Canal+ & Wi-Fi",
      "24/7 Generator & Borehole Water",
      "Up to 5 Guests",
    ],
  },
];

export function findUnit(identifier: string): ResidenceUnit | undefined {
  const normalized = identifier.trim().toLowerCase();
  return RESIDENCE_UNITS.find(
    (u) =>
      u.id.toLowerCase() === normalized ||
      u.unitType.toLowerCase() === normalized ||
      u.nameFr.toLowerCase() === normalized ||
      u.nameEn.toLowerCase() === normalized
  );
}

export function getDiscountPct(nights: number): number {
  if (nights >= 21) return 20;
  if (nights >= 7) return 10;
  return 0;
}

export function xafToEur(xaf: number): number {
  return Math.round(xaf / XAF_PER_EUR);
}

export function formatXaf(amount: number, lang: Language = "fr"): string {
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${formatted} XAF`;
}

export function formatEur(xafAmount: number, lang: Language = "fr"): string {
  const eur = xafToEur(xafAmount);
  const formatted = new Intl.NumberFormat(lang === "fr" ? "fr-FR" : "en-US", {
    maximumFractionDigits: 0,
  }).format(eur);
  return lang === "fr" ? `${formatted} €` : `€${formatted}`;
}

export function formatMoney(
  xafAmount: number,
  currency: Currency,
  lang: Language
): string {
  return currency === "EUR"
    ? `~${formatEur(xafAmount, lang)}`
    : formatXaf(xafAmount, lang);
}

export interface StayPricing {
  unit: ResidenceUnit;
  nights: number;
  nightlyRateXaf: number;
  subtotalXaf: number;
  discountPct: number;
  discountXaf: number;
  totalXaf: number;
  totalEur: number;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 0;
  }
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function calculateStayPricing(
  unitIdentifier: string,
  checkIn: string,
  checkOut: string
): StayPricing | null {
  const unit = findUnit(unitIdentifier);
  if (!unit) return null;

  const nights = calculateNights(checkIn, checkOut);
  if (nights < 1 || nights > 365) return null;

  const subtotalXaf = unit.nightlyRateXaf * nights;
  const discountPct = getDiscountPct(nights);
  const discountXaf = Math.round((subtotalXaf * discountPct) / 100);
  const totalXaf = subtotalXaf - discountXaf;

  return {
    unit,
    nights,
    nightlyRateXaf: unit.nightlyRateXaf,
    subtotalXaf,
    discountPct,
    discountXaf,
    totalXaf,
    totalEur: xafToEur(totalXaf),
  };
}
