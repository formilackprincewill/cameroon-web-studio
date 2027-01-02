export interface RoomTier {
  id: "standard" | "superieure" | "executive" | "royale";
  name: string;
  shortLabel: string;
  pricePerNight: number;
  image: string;
  area: string;
  capacity: string;
  bedding: string;
  badge?: string;
  description: string;
  amenities: string[];
}

export const HOTEL_INFO = {
  name: "Hôtel Martino",
  tagline: "L'Élégance Exécutive au Cœur de la Région de l'Est",
  slug: "hotel-martino-bertoua",
  address: "Quartier Koume-Bonis, Route Nationale N10, Bertoua, Région de l'Est, Cameroun",
  shortAddress: "Quartier Koume-Bonis, Route Nationale N10 — Bertoua",
  phonePrimary: "+237 6 70 23 07 07",
  phonePrimaryHref: "tel:+237670230707",
  phoneSecondary: "+237 6 97 38 97 33",
  phoneSecondaryHref: "tel:+237697389733",
  whatsappUrl: "https://wa.me/237670230707",
  hours: "Réception, Restaurant & Bar 24h/24, 7j/7",
  meetingHours: "Salle de Réunion VIP sur réservation",
  demoCode: "HMB-2027-8301",
  demoPin: "2370",
} as const;

export const ADDON_PRICES = {
  breakfastPerNight: 5000,
  vipMeetingFlat: 35000,
} as const;

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard",
    name: "Chambre Standard Climatisée",
    shortLabel: "Standard",
    pricePerNight: 25000,
    image: "/images/room.jpg",
    area: "24 m²",
    capacity: "1–2 personnes",
    bedding: "Lit Queen Size",
    description:
      "Un cocon calme et fonctionnel aux boiseries chaleureuses, idéal pour vos étapes professionnelles ou séjours individuels à Bertoua.",
    amenities: [
      "Climatisation silencieuse",
      "Wi-Fi Fibre Haut Débit",
      "TV écran plat & chaînes satellite",
      "Bureau de travail & eau chaude 24h/24",
    ],
  },
  {
    id: "superieure",
    name: "Chambre Supérieure Affaires",
    shortLabel: "Supérieure Affaires",
    pricePerNight: 32000,
    image: "/images/room.jpg",
    area: "30 m²",
    capacity: "1–2 personnes",
    bedding: "Lit King Size",
    badge: "Favori Affaires",
    description:
      "Conçue pour les cadres en mission et consultants, offrant un espace bureau élargi, un confort acoustique soigné et un plateau de courtoisie.",
    amenities: [
      "Grand bureau exécutif ergonomique",
      "Coffre-fort individuel & minibar",
      "Climatisation & Wi-Fi Haut Débit",
      "Service en chambre 24h/24",
    ],
  },
  {
    id: "executive",
    name: "Suite Exécutive Climatisée",
    shortLabel: "Suite Exécutive",
    pricePerNight: 40000,
    image: "/images/suite.jpg",
    area: "42 m²",
    capacity: "2 personnes",
    bedding: "Lit King + Coin Salon",
    badge: "Prestige",
    description:
      "Volumes généreux, coin salon distinct pour recevoir en toute confidentialité et finitions raffinées inspirées de la forêt équatoriale.",
    amenities: [
      "Espace salon privé intégré",
      "Salle de bain spacieuse & peignoirs",
      "Minibar garni & TV grand écran",
      "Accès prioritaire Restaurant & Bar",
    ],
  },
  {
    id: "royale",
    name: "Suite Royale VIP + Salon Privé",
    shortLabel: "Suite Royale VIP",
    pricePerNight: 60000,
    image: "/images/hero.jpg",
    area: "65 m²",
    capacity: "2–3 personnes",
    bedding: "Chambre Master + Grand Salon Privé",
    badge: "Signature VIP",
    description:
      "L'adresse de référence des délégations officielles et dirigeants à Bertoua : vaste salon de réception séparé, accueil personnalisé et discrétion absolue.",
    amenities: [
      "Grand salon privé de réception",
      "Accueil VIP & enregistrement express",
      "Salle de bain luxe & literie haut de gamme",
      "Parking sécurisé réservé & concierge 24h/24",
    ],
  },
];

export function getRoomById(id: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === id);
}

export function formatXAF(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffMs = end.getTime() - start.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export const STATUS_LABELS: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  checked_in: "Client arrivé",
  completed: "Terminée",
  cancelled: "Annulée",
  new: "Nouvelle",
  contacted: "Contactée",
  resolved: "Traitée",
};

export const STATUS_BADGE_CLASSES: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800 border-amber-200",
  confirmed: "bg-emerald-50 text-emerald-800 border-emerald-200",
  checked_in: "bg-sky-50 text-sky-800 border-sky-200",
  completed: "bg-stone-100 text-stone-700 border-stone-200",
  cancelled: "bg-rose-50 text-rose-800 border-rose-200",
  new: "bg-amber-50 text-amber-800 border-amber-200",
  contacted: "bg-sky-50 text-sky-800 border-sky-200",
  resolved: "bg-emerald-50 text-emerald-800 border-emerald-200",
};

export function formatStatusLabel(status: string | null | undefined): string {
  if (!status) return "En attente";
  return STATUS_LABELS[status.toLowerCase()] ?? status;
}

export function getStatusBadgeClass(status: string | null | undefined): string {
  if (!status) return STATUS_BADGE_CLASSES.pending;
  return (
    STATUS_BADGE_CLASSES[status.toLowerCase()] ??
    "bg-stone-100 text-stone-700 border-stone-200"
  );
}
