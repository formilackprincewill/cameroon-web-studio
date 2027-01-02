import type { RoomTier } from "@/lib/types";

export const HOTEL_INFO = {
  name: "Bengo Hotel — Ebolowa",
  shortName: "Bengo Hotel",
  city: "Ebolowa",
  region: "Région du Sud, Cameroun",
  slug: "bengo-hotel-ebolowa",
  address: "Carrefour Elat, Ebolowa, Région du Sud, Cameroun",
  landmark: "Carrefour Elat • Accès rapide Centre-Ville & Lac Municipal d'Ebolowa",
  phonePrimary: "+237 6 74 09 40 43",
  phoneSecondary: "+237 6 56 86 68 10",
  whatsappNumber: "237674094043",
  whatsappBaseUrl: "https://wa.me/237674094043",
  hoursLabel: "Réception & Sécurité 24h/24, 7j/7",
  checkInTime: "14h00",
  checkOutTime: "12h00",
  demoLookupCode: "BHE-2027-8801",
  demoAdminPin: "2370",
} as const;

export const ADDON_PRICES = {
  fullBreakfastPerNightXaf: 4500,
  conferenceRoomFlatXaf: 35000,
} as const;

export const HERO_HIGHLIGHTS = [
  {
    title: "Chambres & Suites Climatisées",
    subtitle: "Literie hôtelière, Wi-Fi fibre & eau chaude",
  },
  {
    title: "Restaurant & Bar Privé",
    subtitle: "Saveurs du Sud & cuisine internationale",
  },
  {
    title: "Parking Sécurisé 24h/24",
    subtitle: "Gardiennage continu & groupe électrogène",
  },
  {
    title: "Carrefour Elat — Ebolowa",
    subtitle: "Accès rapide Centre-Ville & Lac Municipal",
  },
] as const;

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-elat",
    name: "Chambre Standard Elat",
    subtitle: "Élégance fonctionnelle & quiétude",
    priceXaf: 22000,
    image: "/images/room.jpg",
    surface: "24 m²",
    bedding: "Lit Queen Size",
    maxGuests: 2,
    description:
      "Conçue pour les séjours professionnels et escales à Ebolowa. Décoration chaleureuse en bois précieux du Sud, climatisation silencieuse et salle d'eau privative avec eau chaude.",
    amenities: [
      "Climatisation individuelle",
      "Wi-Fi haut débit",
      "TV écran plat satellite",
      "Bureau de travail",
      "Eau chaude 24h/24",
    ],
  },
  {
    id: "superieure-affaires",
    name: "Chambre Supérieure Affaires",
    subtitle: "Espace optimisé pour missions & cadres",
    priceXaf: 28000,
    image: "/images/room.jpg",
    surface: "32 m²",
    bedding: "Lit King Size",
    maxGuests: 2,
    badge: "Populaire Affaires",
    description:
      "Pensée pour les délégations, cadres en mission et séjours prolongés. Dispose d'un coin salon accueillant, d'un grand bureau lumineux et d'un mini-réfrigérateur.",
    amenities: [
      "Lit King Size premium",
      "Espace bureau exécutif",
      "Mini-réfrigérateur",
      "Wi-Fi fibre & TV Canal+",
      "Service en chambre",
    ],
  },
  {
    id: "suite-executive-elat",
    name: "Suite Exécutive Elat",
    subtitle: "Salon privé & raffinement équatorial",
    priceXaf: 38000,
    image: "/images/suite.jpg",
    surface: "46 m²",
    bedding: "Lit King Size + Salon",
    maxGuests: 3,
    badge: "Recommandée",
    description:
      "Un sanctuaire spacieux séparant l'espace nuit d'un salon privé dédié aux rendez-vous confidentiels ou à la détente après une journée à Ebolowa.",
    amenities: [
      "Salon indépendant",
      "Balcon vue verdure",
      "Mini-bar & plateau courtoisie",
      "Salle de bain spacieuse",
      "Check-in prioritaire",
    ],
  },
  {
    id: "suite-presidentielle-sud",
    name: "Suite Présidentielle du Sud",
    subtitle: "Prestige absolu & réception privée",
    priceXaf: 55000,
    image: "/images/hero.jpg",
    surface: "68 m²",
    bedding: "Master King + Grand Salon",
    maxGuests: 4,
    badge: "Signature",
    description:
      "Notre adresse la plus prestigieuse à Ebolowa, idéale pour les hautes personnalités, chefs de mission et séjours d'exception. Volume généreux, finitions nobles et accueil VIP.",
    amenities: [
      "Grand salon de réception",
      "Terrasse privée panoramique",
      "Espace dîner & mini-bar",
      "Accueil VIP & conciergerie",
      "Priorité salle de conférence",
    ],
  },
];

export function findRoomById(id: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === id);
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
  return Math.max(1, Math.min(90, nights));
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return HOTEL_INFO.whatsappBaseUrl;
  }
  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function formatFrenchDate(dateStr?: string | null): string {
  if (!dateStr) return "—";
  const parsed = new Date(
    dateStr.includes("T") ? dateStr : `${dateStr}T12:00:00Z`
  );
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function getBookingStatusMeta(status: string): {
  label: string;
  classes: string;
} {
  switch (status) {
    case "confirmed":
      return {
        label: "Confirmée",
        classes: "bg-emerald-950/10 text-emerald-900 border-emerald-800/25",
      };
    case "completed":
      return {
        label: "Séjour terminé",
        classes: "bg-stone-200/80 text-stone-800 border-stone-400/40",
      };
    case "cancelled":
      return {
        label: "Annulée",
        classes: "bg-rose-950/10 text-rose-900 border-rose-800/25",
      };
    default:
      return {
        label: "En attente de confirmation",
        classes: "bg-amber-900/10 text-amber-950 border-amber-700/30",
      };
  }
}

export function getInquiryStatusMeta(status: string): {
  label: string;
  classes: string;
} {
  switch (status) {
    case "replied":
      return {
        label: "Traitée / Répondue",
        classes: "bg-emerald-950/10 text-emerald-900 border-emerald-800/25",
      };
    case "archived":
      return {
        label: "Archivée",
        classes: "bg-stone-200/80 text-stone-700 border-stone-400/40",
      };
    default:
      return {
        label: "Nouvelle demande",
        classes: "bg-amber-900/10 text-amber-950 border-amber-700/30",
      };
  }
}
