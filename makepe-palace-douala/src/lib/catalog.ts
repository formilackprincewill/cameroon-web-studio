export const BUSINESS_SLUG = "makepe-palace";
export const BUSINESS_NAME = "Makepe Palace Hotel";
export const BUSINESS_LOCATION = "Makepe Rhône Poulenc, Douala, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 97 14 80 32";
export const BUSINESS_WHATSAPP_NUMBER = "237697148032";
export const SAMPLE_BOOKING_CODE = "MPD-2026-5601";

export type RoomCategory = "chambre" | "prestige";

export interface RoomOption {
  id: string;
  name: string;
  tagline: string;
  category: RoomCategory;
  categoryLabel: string;
  pricePerNightXaf: number;
  sizeSqm: number;
  maxGuests: number;
  bedType: string;
  viewLabel: string;
  image: string;
  badge?: string;
  amenities: string[];
}

export const ROOMS_CATALOG: RoomOption[] = [
  {
    id: "classique-makepe",
    name: "Chambre Classique Makepe",
    tagline:
      "Un cocon calme et climatisé, idéal pour vos voyages d'affaires et courts séjours à Douala.",
    category: "chambre",
    categoryLabel: "Chambre",
    pricePerNightXaf: 45000,
    sizeSqm: 26,
    maxGuests: 2,
    bedType: "Lit Queen Size",
    viewLabel: "Vue Jardin & Cour Intérieure",
    image: "/images/room.jpg",
    amenities: [
      "Climatisation silencieuse",
      "Wi-Fi Fibre Haut Débit",
      "Accès piscine inclus",
      "Bureau & coffre-fort",
    ],
  },
  {
    id: "superieure-balcon",
    name: "Chambre Supérieure Balcon",
    tagline:
      "Espace généreux prolongé d'un balcon privé aménagé pour savourer la douceur des soirées de Makepe.",
    category: "chambre",
    categoryLabel: "Chambre",
    pricePerNightXaf: 60000,
    sizeSqm: 34,
    maxGuests: 2,
    bedType: "Lit King Size",
    viewLabel: "Balcon Privé Vue Quartier",
    image: "/images/room.jpg",
    badge: "Populaire",
    amenities: [
      "Balcon privé aménagé",
      "Petit-déjeuner continental",
      "Smart TV 50\" & Canal+",
      "Accès piscine & lounge",
    ],
  },
  {
    id: "prestige-vue-piscine",
    name: "Chambre Prestige Vue Piscine",
    tagline:
      "Lumineuse et raffinée, offrant un panorama direct sur notre piscine turquoise et ses transats.",
    category: "prestige",
    categoryLabel: "Prestige",
    pricePerNightXaf: 80000,
    sizeSqm: 42,
    maxGuests: 3,
    bedType: "Lit King Size + Coin Salon",
    viewLabel: "Vue Directe Piscine",
    image: "/images/suite.jpg",
    badge: "Vue Piscine",
    amenities: [
      "Panorama direct piscine",
      "Petit-déjeuner buffet inclus",
      "Machine espresso & minibar",
      "Salle de bain douche pluie",
    ],
  },
  {
    id: "suite-royale-palace",
    name: "Suite Royale Palace",
    tagline:
      "Notre adresse signature : salon de réception séparé, terrasse privative, baignoire spa et service VIP.",
    category: "prestige",
    categoryLabel: "Suite",
    pricePerNightXaf: 125000,
    sizeSqm: 68,
    maxGuests: 4,
    bedType: "Suite King + Salon Séparé",
    viewLabel: "Terrasse Panoramique Piscine",
    image: "/images/suite.jpg",
    badge: "Signature VIP",
    amenities: [
      "Salon privé & terrasse VIP",
      "Baignoire spa & peignoirs",
      "Petit-déjeuner en chambre",
      "Accueil prioritaire & transfert",
    ],
  },
];

export const HOTEL_PILLARS = [
  {
    id: "piscine",
    title: "Piscine Extérieure & Solarium",
    subtitle: "Oasis Turquoise à Makepe",
    description:
      "Détendez-vous au bord de notre piscine extérieure cristalline bordée de transats, parasols et service de cocktails frais toute la journée.",
  },
  {
    id: "gastronomie",
    title: "Restaurant Gastronomique & Bar",
    subtitle: "Saveurs du Cameroun & d'Ailleurs",
    description:
      "Poissons braisés, spécialités camerounaises revisitées et cuisine internationale raffinée, accompagnés de notre bar lounge ouvert jusqu'à minuit.",
  },
  {
    id: "securite",
    title: "Sécurité & Énergie 24h/24",
    subtitle: "Sérénité Absolue",
    description:
      "Parking privé surveillé, contrôle d'accès permanent, groupe électrogène industriel à bascule automatique et eau chaude continue.",
  },
  {
    id: "direct",
    title: "Réservation Directe Sans Commission",
    subtitle: "Meilleur Tarif Garanti",
    description:
      "Réservez directement auprès de la réception de Makepe Palace Hotel sans frais d'intermédiaire, avec confirmation immédiate par WhatsApp.",
  },
];

export const EVENT_TOPICS = [
  "Séminaire d'Entreprise & Conférence",
  "Mariage & Réception au Bord de la Piscine",
  "Cocktail Privé & Anniversaire",
  "Hébergement de Groupe / Délégation",
  "Autre Demande sur Mesure",
] as const;

export function getRoomById(id: string): RoomOption | undefined {
  return ROOMS_CATALOG.find((room) => room.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function generateBookingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `MPD-2026-${digits}`;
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

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}
