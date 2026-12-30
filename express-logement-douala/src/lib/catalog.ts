export const BUSINESS_SLUG = "express-logement-douala";
export const BUSINESS_NAME = "Express Logement Cameroun";
export const BUSINESS_TAGLINE =
  "Appartements & Studios Meublés Haut Standing à Douala";
export const PHONE_PRIMARY = "+237 6 55 34 66 68";
export const PHONE_SECONDARY = "+237 6 72 60 56 05";
export const WHATSAPP_NUMBER = "237655346668";
export const AIRPORT_PICKUP_XAF = 15000;
export const DEMO_TRACKING_CODE = "ELC-2026-7201";

export type DistrictId = "bali" | "bonapriso" | "akwa";

export interface DistrictInfo {
  id: DistrictId;
  name: string;
  landmark: string;
  airportDrive: string;
  vibe: string;
  highlights: string[];
}

export const DISTRICTS: DistrictInfo[] = [
  {
    id: "bali",
    name: "Bali",
    landmark: "Rue Prince Bell",
    airportDrive: "12 min de l'Aéroport International",
    vibe: "Quartier calme et stratégique au cœur de Douala, prisé par les cadres en mission et la diaspora.",
    highlights: [
      "Accès rapide Bonanjo & Akwa",
      "Résidences sécurisées 24/7",
      "Commerces & pharmacies à pied",
    ],
  },
  {
    id: "bonapriso",
    name: "Bonapriso",
    landmark: "Avenue Charles de Gaulle & Rue des Palmiers",
    airportDrive: "8 min de l'Aéroport International",
    vibe: "L'adresse résidentielle la plus prestigieuse de Douala : ambassades, restaurants gastronomiques et sérénité.",
    highlights: [
      "À 8 min de l'aéroport",
      "Tables gastronomiques & lounges",
      "Standing diplomatique & expatriés",
    ],
  },
  {
    id: "akwa",
    name: "Akwa",
    landmark: "Boulevard de la Liberté",
    airportDrive: "15 min de l'Aéroport International",
    vibe: "Le centre névralgique des affaires, banques et sièges sociaux pour un séjour professionnel ultra-fluide.",
    highlights: [
      "Sièges bancaires & corporates",
      "Vie urbaine dynamique",
      "Mobilité immédiate centre-ville",
    ],
  },
];

export interface ApartmentListing {
  id: string;
  name: string;
  subtitle: string;
  district: DistrictId;
  districtLabel: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  areaSqm: number;
  nightlyXaf: number;
  weeklyXaf: number;
  image: string;
  badge: string;
  description: string;
  amenities: string[];
}

export const APARTMENTS: ApartmentListing[] = [
  {
    id: "studio-moderne-bali",
    name: "Studio Moderne Bali",
    subtitle: "Rue Prince Bell · Idéal mission solo & couple",
    district: "bali",
    districtLabel: "Bali · Rue Prince Bell",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    areaSqm: 42,
    nightlyXaf: 35000,
    weeklyXaf: 220000,
    image: "/images/bedroom.jpg",
    badge: "Favori Business",
    description:
      "Studio architectural lumineux avec literie hôtelière King Size, espace bureau ergonomique, cuisine équipée et balcon privé sur Rue Prince Bell.",
    amenities: [
      "Wi-Fi Fibre Haut Débit",
      "Groupe Électrogène Auto",
      "Cuisine Américaine",
      "Gardiennage 24/7",
    ],
  },
  {
    id: "appartement-1ch-akwa",
    name: "Appartement 1 Chambre Akwa",
    subtitle: "Centre d'Affaires · Séjour exécutif clé en main",
    district: "akwa",
    districtLabel: "Akwa · Centre d'Affaires",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    areaSqm: 65,
    nightlyXaf: 50000,
    weeklyXaf: 315000,
    image: "/images/kitchen.jpg",
    badge: "Proximité Sièges",
    description:
      "Salon indépendant contemporain, cuisine intégrée complète avec électroménager inox, climatisation silencieuse et accès direct aux pôles bancaires d'Akwa.",
    amenities: [
      "Salon + Chambre Séparée",
      "Smart TV & Canal+",
      "Cuisine Tout Équipée",
      "Parking Sécurisé",
    ],
  },
  {
    id: "appartement-2ch-prestige-bonapriso",
    name: "Appartement 2 Chambres Prestige Bonapriso",
    subtitle: "Quartier Résidentiel · Standing diplomatique",
    district: "bonapriso",
    districtLabel: "Bonapriso · Prestige",
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 4,
    areaSqm: 110,
    nightlyXaf: 75000,
    weeklyXaf: 470000,
    image: "/images/hero.jpg",
    badge: "Signature Prestige",
    description:
      "Volumes généreux, finitions marbre & bois chaud, deux suites avec salles d'eau privatives et terrasse aérée au cœur du quartier prisé de Bonapriso.",
    amenities: [
      "2 Suites Privatives",
      "Forage & Eau Chaude 24/7",
      "Ménage Inclus 3x/sem.",
      "À 8 min de l'Aéroport",
    ],
  },
  {
    id: "residence-familiale-3ch",
    name: "Résidence Familiale 3 Chambres",
    subtitle: "Bonapriso & Bali · Diaspora, familles & délégations",
    district: "bonapriso",
    districtLabel: "Bonapriso · Résidentiel",
    bedrooms: 3,
    bathrooms: 3,
    maxGuests: 6,
    areaSqm: 155,
    nightlyXaf: 110000,
    weeklyXaf: 690000,
    image: "/images/bedroom.jpg",
    badge: "Famille & Diaspora",
    description:
      "Grand appartement familial pensé pour les séjours de la diaspora et les délégations d'entreprise : grand séjour réception, cuisine familiale et sécurité renforcée.",
    amenities: [
      "3 Chambres & 3 Salles d'Eau",
      "Lave-linge & Cuisine Complète",
      "Conciergerie 7j/7",
      "Groupe Électrogène & Fibre",
    ],
  },
];

export function getApartmentById(id: string): ApartmentListing | undefined {
  return APARTMENTS.find((apt) => apt.id === id);
}

export function getDistrictLabel(district: DistrictId): string {
  const found = DISTRICTS.find((d) => d.id === district);
  return found ? `${found.name} (${found.landmark})` : district;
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

export interface StayPricingBreakdown {
  nights: number;
  weeksCount: number;
  remainingNights: number;
  accommodationXaf: number;
  weeklySavingsXaf: number;
  airportPickupXaf: number;
  totalXaf: number;
}

export function calculateStayPricing(
  apartment: ApartmentListing,
  nights: number,
  airportPickup: boolean
): StayPricingBreakdown {
  const safeNights = Math.max(1, nights);
  const weeksCount = Math.floor(safeNights / 7);
  const remainingNights = safeNights % 7;

  const standardTotal = safeNights * apartment.nightlyXaf;
  const discountedAccommodation =
    weeksCount * apartment.weeklyXaf + remainingNights * apartment.nightlyXaf;
  const weeklySavingsXaf = Math.max(0, standardTotal - discountedAccommodation);
  const airportPickupXaf = airportPickup ? AIRPORT_PICKUP_XAF : 0;

  return {
    nights: safeNights,
    weeksCount,
    remainingNights,
    accommodationXaf: discountedAccommodation,
    weeklySavingsXaf,
    airportPickupXaf,
    totalXaf: discountedAccommodation + airportPickupXaf,
  };
}

export function formatXaf(amount: number): string {
  const formatted = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return `${formatted} FCFA`;
}

export function generateReferenceCode(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ELC-2026-${random}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
