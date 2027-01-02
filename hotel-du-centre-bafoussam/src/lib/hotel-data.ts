export const BUSINESS_NAME = "Hôtel du Centre — Bafoussam";
export const BUSINESS_SHORT_NAME = "Hôtel du Centre";
export const BUSINESS_SLUG = "hotel-du-centre-bafoussam";
export const BUSINESS_ADDRESS =
  "Centre-Ville, Carrefour Total (Immeuble Hôtel du Centre), Bafoussam, Région de l'Ouest, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 76 96 95 73";
export const BUSINESS_PHONE_E164 = "+237676969573";
export const BUSINESS_WHATSAPP_BASE = "https://wa.me/237676969573";
export const BUSINESS_HOURS =
  "Réception 24h/24, 7j/7 · Check-in 13h00 · Check-out 12h00";
export const DEMO_LOOKUP_CODE = "HCB-2027-8401";
export const DEMO_ADMIN_PIN = "2370";

export const BREAKFAST_PRICE_PER_NIGHT_XAF = 4500;
export const TRANSFER_FLAT_PRICE_XAF = 8000;

export interface RoomTier {
  id: string;
  name: string;
  badge: string;
  pricePerNightXaf: number;
  maxGuests: number;
  surface: string;
  bedding: string;
  image: string;
  description: string;
  amenities: string[];
}

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "economique-confort",
    name: "Chambre Économique Confort",
    badge: "Essentiel & Calme",
    pricePerNightXaf: 18000,
    maxGuests: 2,
    surface: "20 m²",
    bedding: "Lit Queen 160×200",
    image: "/images/room.jpg",
    description:
      "Un refuge soigné et silencieux en plein cœur de Bafoussam, idéal pour les haltes professionnelles et les courts séjours sur les hauts plateaux.",
    amenities: [
      "Wi-Fi Fibre Haut Débit",
      "Eau chaude 24h/24",
      "TV écran plat Canal+",
      "Bureau de travail",
    ],
  },
  {
    id: "affaires-carrefour",
    name: "Chambre Affaires Carrefour Total",
    badge: "Coup de Cœur Affaires",
    pricePerNightXaf: 25000,
    maxGuests: 2,
    surface: "26 m²",
    bedding: "Lit King 180×200",
    image: "/images/room.jpg",
    description:
      "Pensée pour les cadres, consultants et voyageurs d'affaires : espace bureau ergonomique, insonorisation renforcée et vue dégagée sur le centre-ville.",
    amenities: [
      "Poste de travail & Wi-Fi dédié",
      "Climatisation silencieuse",
      "Mini-réfrigérateur & plateau café",
      "Coffre-fort individuel",
    ],
  },
  {
    id: "double-superieure",
    name: "Chambre Double Supérieure",
    badge: "Espace & Sérénité",
    pricePerNightXaf: 32000,
    maxGuests: 3,
    surface: "34 m²",
    bedding: "Lit King + Coin Salon",
    image: "/images/suite.jpg",
    description:
      "Volumes généreux, literie haut de gamme et coin détente chaleureux pour les couples, familles ou séjours prolongés dans la Région de l'Ouest.",
    amenities: [
      "Coin salon indépendant",
      "Salle de bain spacieuse",
      "Climatisation & balcon privé",
      "Room service dédié",
    ],
  },
  {
    id: "suite-panoramique",
    name: "Suite Panoramique de l'Ouest",
    badge: "Signature Hauts Plateaux",
    pricePerNightXaf: 45000,
    maxGuests: 4,
    surface: "48 m²",
    bedding: "Suite Royale King + Salon VIP",
    image: "/images/hero.jpg",
    description:
      "Notre adresse la plus prestigieuse : salon de réception privé, vue panoramique sur les collines de Bafoussam et accueil personnalisé à toute heure.",
    amenities: [
      "Salon privé de réception",
      "Vue panoramique Bafoussam",
      "Accueil VIP & départ tardif prioritaire",
      "Minibar & machine espresso",
    ],
  },
];

export const INQUIRY_EVENT_TYPES = [
  "Mission & Séminaire d'Entreprise",
  "Funérailles & Cérémonies Traditionnelles de l'Ouest",
  "Mariage, Dot & Cortège Familial",
  "Groupe Touristique & Circuit des Chefferies",
  "Long Séjour / ONG & Partenaires",
] as const;

export function getRoomById(roomId: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === roomId);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffDays = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return Math.max(1, Math.min(60, diffDays));
}

export function calculateStayPricing(params: {
  pricePerNightXaf: number;
  nights: number;
  includeBreakfast: boolean;
  includeTransfer: boolean;
}) {
  const roomSubtotalXaf = params.pricePerNightXaf * params.nights;
  const breakfastTotalXaf = params.includeBreakfast
    ? BREAKFAST_PRICE_PER_NIGHT_XAF * params.nights
    : 0;
  const transferTotalXaf = params.includeTransfer ? TRANSFER_FLAT_PRICE_XAF : 0;
  const totalXaf = roomSubtotalXaf + breakfastTotalXaf + transferTotalXaf;

  return {
    roomSubtotalXaf,
    breakfastTotalXaf,
    transferTotalXaf,
    totalXaf,
  };
}

export function generateBookingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `HCB-2027-${digits}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}
