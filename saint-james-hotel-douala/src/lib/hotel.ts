export const BUSINESS_SLUG = "saint-james-douala";
export const BUSINESS_NAME = "Saint James Hôtel Bonamoussadi";
export const BUSINESS_SHORT_NAME = "Saint James Hôtel";
export const BUSINESS_ADDRESS = "Rue de la Joie, Bonamoussadi, Douala, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 90 54 68 33";
export const BUSINESS_PHONE_E164 = "237690546833";
export const SAMPLE_BOOKING_CODE = "SJH-2026-6601";
export const AIRPORT_TRANSFER_XAF = 15000;

export type RoomCategory = "chambre" | "suite";

export interface HotelRoom {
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
  description: string;
  amenities: string[];
}

export const HOTEL_ROOMS: HotelRoom[] = [
  {
    id: "chambre-classique-confort",
    name: "Chambre Classique Confort",
    subtitle: "Élégance intimiste & calme absolu",
    category: "chambre",
    priceXaf: 35000,
    sizeSqm: 24,
    maxGuests: 2,
    bedType: "Lit Queen (160×200)",
    image: "/images/room.jpg",
    description:
      "Un cocon chaleureux pensé pour vos séjours professionnels ou escapades à Bonamoussadi. Literie haut de gamme, climatisation silencieuse et espace bureau dédié.",
    amenities: [
      "Fibre optique haut débit",
      "Électricité 24h/24",
      "Bureau affaires",
      "Douche à l'italienne",
      "TV Smart 43\"",
    ],
  },
  {
    id: "chambre-superieure-rue-de-la-joie",
    name: "Chambre Supérieure Rue de la Joie",
    subtitle: "Lumière naturelle & balcon privé",
    category: "chambre",
    priceXaf: 48000,
    sizeSqm: 30,
    maxGuests: 2,
    bedType: "Lit King (180×200)",
    image: "/images/room.jpg",
    badge: "La plus demandée",
    description:
      "Spacieuse et lumineuse, dotée d'un balcon privatif donnant sur l'animation élégante de la Rue de la Joie. Petit-déjeuner continental offert chaque matin.",
    amenities: [
      "Petit-déjeuner inclus",
      "Balcon privatif",
      "Mini-bar garni",
      "Coffre-fort digital",
      "Fibre optique & 24h/24",
    ],
  },
  {
    id: "suite-junior-saint-james",
    name: "Suite Junior Saint James",
    subtitle: "Salon privé & raffinement parisien",
    category: "suite",
    priceXaf: 75000,
    sizeSqm: 44,
    maxGuests: 3,
    bedType: "Lit King + Salon privé",
    image: "/images/suite.jpg",
    badge: "Signature",
    description:
      "Alliant boiseries chaleureuses et lignes contemporaines, la Suite Junior offre un coin salon distinct, une machine à expresso et un accès privilégié au Lounge Bar.",
    amenities: [
      "Salon privé séparé",
      "Petit-déjeuner inclus",
      "Machine à expresso",
      "Accès Lounge Bar",
      "Peignoirs & produits d'accueil",
    ],
  },
  {
    id: "suite-prestige-affaires",
    name: "Suite Prestige Affaires",
    subtitle: "L'adresse des dirigeants à Douala",
    category: "suite",
    priceXaf: 105000,
    sizeSqm: 62,
    maxGuests: 4,
    bedType: "Suite Master + Espace réunion",
    image: "/images/suite.jpg",
    badge: "Prestige",
    description:
      "Notre plus vaste suite, conçue pour les séjours de direction et délégations : vaste salon de réception, table de travail exécutive et service de conciergerie 24h/24.",
    amenities: [
      "Espace réunion privé",
      "Petit-déjeuner VIP inclus",
      "Conciergerie 24h/24",
      "Transfert offert dès 3 nuits",
      "Pressing express prioritaire",
    ],
  },
];

export function getRoomById(id: string): HotelRoom | undefined {
  return HOTEL_ROOMS.find((room) => room.id === id);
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

export function generateBookingCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SJH-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_E164}?text=${encodeURIComponent(message)}`;
}

export interface StatusMeta {
  label: string;
  badgeClass: string;
  description: string;
}

export const BOOKING_STATUS_META: Record<string, StatusMeta> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-amber-50 text-amber-900 border border-amber-300/80",
    description:
      "Votre demande a bien été enregistrée. Notre réception confirme la disponibilité sous peu.",
  },
  confirmed: {
    label: "Confirmée",
    badgeClass: "bg-emerald-50 text-emerald-900 border border-emerald-300/80",
    description:
      "Votre chambre est réservée et préparée pour votre arrivée au Saint James Hôtel.",
  },
  checked_in: {
    label: "En séjour (Check-in)",
    badgeClass: "bg-sky-50 text-sky-900 border border-sky-300/80",
    description:
      "Bienvenue chez nous ! Toute notre équipe reste à votre disposition 24h/24.",
  },
  completed: {
    label: "Séjour terminé",
    badgeClass: "bg-stone-100 text-stone-700 border border-stone-300",
    description:
      "Merci d'avoir choisi Saint James Hôtel Bonamoussadi. Au plaisir de vous revoir bientôt.",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-rose-50 text-rose-900 border border-rose-300/80",
    description:
      "Cette réservation a été annulée. Contactez la réception pour toute nouvelle demande.",
  },
};

export function getStatusMeta(status: string): StatusMeta {
  return (
    BOOKING_STATUS_META[status] ?? {
      label: status,
      badgeClass: "bg-stone-100 text-stone-800 border border-stone-300",
      description: "Statut de votre réservation.",
    }
  );
}
