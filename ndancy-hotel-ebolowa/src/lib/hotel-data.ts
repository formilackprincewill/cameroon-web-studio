import type { RoomCategory } from "@/lib/types";

export const HOTEL_INFO = {
  name: "Ndancy Hotel — Ebolowa",
  shortName: "Ndancy Hotel",
  city: "Ebolowa",
  region: "Région du Sud, Cameroun",
  address: "Centre-Ville, Ebolowa, Région du Sud, Cameroun",
  phoneDisplay: "+237 6 57 23 04 42",
  phoneHref: "tel:+237657230442",
  whatsappBase: "https://wa.me/237657230442",
  hoursSummary: "Réception & Sécurité 24h/24, 7j/7",
  checkInTime: "14h00",
  checkOutTime: "12h00",
  demoLookupCode: "NHE-2027-9401",
  demoAdminPin: "2370",
} as const;

export const ADDON_PRICES = {
  breakfastPerNightXaf: 4500,
  meetingRoomFlatXaf: 30000,
} as const;

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: "standard-climatisee",
    name: "Chambre Standard Climatisée",
    subtitle: "Élégance fonctionnelle au cœur d'Ebolowa",
    badge: "Essentiel",
    priceXaf: 20000,
    maxGuests: 2,
    sizeSqm: "24 m²",
    bedType: "1 Lit Queen-Size",
    image: "/images/room.jpg",
    description:
      "Un cocon calme et climatisé, pensé pour les séjours de passage et les déplacements professionnels en centre-ville.",
    amenities: [
      "Climatisation silencieuse",
      "Wi-Fi haut débit",
      "TV écran plat & chaînes satellite",
      "Salle de bain privative eau chaude",
    ],
  },
  {
    id: "superieure-affaires",
    name: "Chambre Supérieure Affaires",
    subtitle: "Espace travail & détente sur mesure",
    badge: "Affaires",
    priceXaf: 27000,
    maxGuests: 2,
    sizeSqm: "30 m²",
    bedType: "1 Lit King-Size",
    image: "/images/room.jpg",
    description:
      "Volume généreux, bureau ergonomique et luminosité naturelle pour concilier missions officielles et repos absolu.",
    amenities: [
      "Bureau exécutif & Wi-Fi fibre",
      "Mini-réfrigérateur & plateau courtoisie",
      "Climatisation & insonorisation",
      "Accès prioritaire au parking sécurisé",
    ],
  },
  {
    id: "suite-confort-ebolowa",
    name: "Suite Confort Ebolowa",
    subtitle: "Salon privé & raffinement du Sud",
    badge: "Coup de cœur",
    priceXaf: 35000,
    maxGuests: 3,
    sizeSqm: "44 m²",
    bedType: "1 Lit King + Salon",
    image: "/images/suite.jpg",
    description:
      "Une suite harmonieuse dotée d'un salon indépendant, de boiseries chaleureuses et d'une vue dégagée sur Ebolowa.",
    amenities: [
      "Salon privé avec canapé d'accueil",
      "Salle de bain spacieuse premium",
      "Room service & bar lounge",
      "Coffre-fort individuel & Wi-Fi",
    ],
  },
  {
    id: "suite-familiale-vip",
    name: "Suite Familiale / VIP",
    subtitle: "Prestation d'exception & accueil protocolaire",
    badge: "Signature VIP",
    priceXaf: 50000,
    maxGuests: 4,
    sizeSqm: "62 m²",
    bedType: "Suite Double & Grand Salon",
    image: "/images/hero.jpg",
    description:
      "Notre plus vaste hébergement, idéal pour les familles, délégations officielles et longs séjours exigeant espace et discrétion.",
    amenities: [
      "Grand salon de réception privé",
      "Accueil personnalisé & check-in fluide",
      "Double espace nuit climatisé",
      "Service blanchisserie & conciergerie",
    ],
  },
];

export const HOTEL_HIGHLIGHTS = [
  {
    title: "Chambres & Suites Climatisées",
    detail: "Literie haut confort, eau chaude permanente et calme absolu.",
  },
  {
    title: "Restaurant & Bar Lounge",
    detail: "Saveurs du Sud-Cameroun, grillades fines et carte internationale.",
  },
  {
    title: "Parking Privé Sécurisé & Wi-Fi",
    detail: "Surveillance 24h/24, groupe électrogène et connexion haut débit.",
  },
  {
    title: "Proche Lac Municipal & Administrations",
    detail: "Emplacement stratégique en plein Centre-Ville d'Ebolowa.",
  },
] as const;

export const INQUIRY_SUBJECTS = [
  "Séminaire / Atelier professionnel",
  "Mission officielle / Délégation",
  "Tarif Long Séjour (+7 nuits)",
  "Privatisation Salle de Réunion",
  "Autre demande particulière",
] as const;

export function findRoomById(id: string): RoomCategory | undefined {
  return ROOM_CATEGORIES.find((room) => room.id === id);
}

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(60, nights));
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return HOTEL_INFO.whatsappBase;
  return `${HOTEL_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return getTodayIso();
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function formatFrenchDate(isoDate?: string | null): string {
  if (!isoDate) return "—";
  const parsed = new Date(isoDate.length === 10 ? `${isoDate}T00:00:00Z` : isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function getStatusMeta(status: string): {
  label: string;
  badgeClass: string;
} {
  switch (status) {
    case "confirmed":
      return {
        label: "Confirmée",
        badgeClass: "bg-emerald-900/10 text-emerald-900 border-emerald-800/25",
      };
    case "completed":
      return {
        label: "Séjour terminé",
        badgeClass: "bg-slate-900/10 text-slate-800 border-slate-700/20",
      };
    case "cancelled":
      return {
        label: "Annulée",
        badgeClass: "bg-rose-900/10 text-rose-900 border-rose-800/25",
      };
    case "replied":
      return {
        label: "Traitée",
        badgeClass: "bg-emerald-900/10 text-emerald-900 border-emerald-800/25",
      };
    case "archived":
      return {
        label: "Archivée",
        badgeClass: "bg-slate-900/10 text-slate-700 border-slate-600/20",
      };
    case "new":
      return {
        label: "Nouvelle demande",
        badgeClass: "bg-amber-700/10 text-amber-900 border-amber-700/25",
      };
    case "pending":
    default:
      return {
        label: "En attente de confirmation",
        badgeClass: "bg-amber-700/10 text-amber-900 border-amber-700/25",
      };
  }
}
