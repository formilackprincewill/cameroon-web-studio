export const BUSINESS_SLUG = "hotel-zetta";
export const BUSINESS_NAME = "Hotel Zetta Douala";
export const BUSINESS_DISTRICT = "Makepe, à proximité de Bonamoussadi";
export const BUSINESS_CITY = "Douala, Cameroun";
export const PRIMARY_PHONE_DISPLAY = "+237 6 95 66 22 58";
export const SECONDARY_PHONE_DISPLAY = "+237 6 53 38 94 15";
export const WHATSAPP_E164 = "237695662258";
export const DEMO_TRACKING_CODE = "HZD-2026-5001";

export type RoomCategory = "chambre" | "suite";

export interface RoomOption {
  id: string;
  name: string;
  subtitle: string;
  category: RoomCategory;
  priceXaf: number;
  sizeSqm: number;
  maxGuests: number;
  bedType: string;
  image: string;
  badge?: string;
  breakfastIncluded: boolean;
  description: string;
  amenities: string[];
}

export const ROOMS_CATALOG: RoomOption[] = [
  {
    id: "chambre-standard-confort",
    name: "Chambre Standard Confort",
    subtitle: "Élégance fonctionnelle pour séjours d'affaires",
    category: "chambre",
    priceXaf: 35000,
    sizeSqm: 24,
    maxGuests: 2,
    bedType: "Lit Queen Size",
    image: "/images/room.jpg",
    breakfastIncluded: false,
    description:
      "Un cocon calme et climatisé au cœur de Makepe, pensé pour le repos des voyageurs d'affaires et courts séjours à Douala.",
    amenities: [
      "Wi-Fi Fibre Optique 24/7",
      "Climatisation silencieuse",
      "Smart TV & chaînes internationales",
      "Douche à l'italienne",
      "Bureau de travail",
    ],
  },
  {
    id: "chambre-superieure-balcon",
    name: "Chambre Supérieure Balcon",
    subtitle: "Lumière naturelle et balcon privé sur Makepe",
    category: "chambre",
    priceXaf: 48000,
    sizeSqm: 32,
    maxGuests: 2,
    bedType: "Lit King Size",
    image: "/images/room.jpg",
    badge: "Très demandée",
    breakfastIncluded: true,
    description:
      "Spacieuse et baignée de lumière, avec un balcon privé donnant sur le quartier résidentiel arboré et un espace bureau soigné.",
    amenities: [
      "Petit-déjeuner continental inclus",
      "Balcon privé aménagé",
      "Minibar & plateau courtoisie",
      "Coffre-fort individuel",
      "Wi-Fi Fibre Optique 24/7",
    ],
  },
  {
    id: "suite-junior-makepe",
    name: "Suite Junior Makepe",
    subtitle: "Salon de détente et raffinement contemporain",
    category: "suite",
    priceXaf: 70000,
    sizeSqm: 46,
    maxGuests: 3,
    bedType: "Lit King Size + Salon",
    image: "/images/suite.jpg",
    badge: "Choix Affaires",
    breakfastIncluded: true,
    description:
      "Alliant chambre de grand confort et coin salon privé pour vos rendez-vous discrets ou vos séjours prolongés à Douala.",
    amenities: [
      "Petit-déjeuner gourmet inclus",
      "Espace salon indépendant",
      "Salle de bain marbrée & peignoirs",
      "Machine à expresso & minibar",
      "Service en chambre 24h/24",
    ],
  },
  {
    id: "suite-executive-zetta",
    name: "Suite Executive Zetta",
    subtitle: "Signature prestige, volume généreux et conciergerie",
    category: "suite",
    priceXaf: 95000,
    sizeSqm: 64,
    maxGuests: 4,
    bedType: "Lit Super King + Grand Salon",
    image: "/images/suite.jpg",
    badge: "Signature",
    breakfastIncluded: true,
    description:
      "Notre suite emblématique : vaste salon de réception, literie haute couture, vue dégagée et accueil personnalisé dès votre arrivée.",
    amenities: [
      "Petit-déjeuner complet inclus",
      "Grand salon de réception privé",
      "Accueil VIP & départ tardif (selon dispo)",
      "Navette aéroport offerte (séjour 3+ nuits)",
      "Conciergerie dédiée 24h/24",
    ],
  },
];

export const INQUIRY_TOPICS = [
  {
    value: "Séminaire & Réunion d'Entreprise",
    label: "Séminaire & Réunion d'Entreprise",
  },
  {
    value: "Transfert Aéroport International de Douala (DLA)",
    label: "Transfert Aéroport de Douala (DLA)",
  },
  {
    value: "Séjour Longue Durée / Tarif Corporate",
    label: "Séjour Longue Durée / Tarif Corporate",
  },
  {
    value: "Réservation de Groupe / Privatisation",
    label: "Réservation de Groupe / Privatisation",
  },
] as const;

export function getRoomById(roomId: string): RoomOption | undefined {
  return ROOMS_CATALOG.find((room) => room.id === roomId);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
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

export function generateReferenceCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `HZD-2026-${randomPart}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}

export function getStatusLabelFr(status: string): string {
  switch (status) {
    case "pending":
      return "En attente de confirmation";
    case "confirmed":
      return "Réservation confirmée";
    case "in_progress":
      return "Séjour en cours";
    case "ready":
      return "Chambre prête";
    case "completed":
      return "Séjour terminé";
    case "cancelled":
      return "Annulée";
    default:
      return status;
  }
}
