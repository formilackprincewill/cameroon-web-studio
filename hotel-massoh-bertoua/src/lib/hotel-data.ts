import type { BookingStatus, InquiryStatus, RoomTier } from "@/lib/types";

export const HOTEL_INFO = {
  name: "Hotel Massoh — Bertoua",
  shortName: "Hotel Massoh",
  slug: "hotel-massoh-bertoua",
  region: "Région de l'Est, Cameroun",
  district: "Quartier Nkolbikon / Centre-Ville",
  address: "Quartier Nkolbikon / Centre-Ville, Bertoua, Région de l'Est, Cameroun",
  phonePrimary: "+237 6 71 76 93 09",
  phoneSecondary: "+237 6 71 76 93 39",
  phonePrimaryHref: "tel:+237671769309",
  phoneSecondaryHref: "tel:+237671769339",
  whatsappBaseUrl: "https://wa.me/237671769309",
  hours: "Réception & Sécurité 24h/24, 7j/7",
  checkInTime: "14h00",
  checkOutTime: "12h00",
  demoLookupCode: "HMA-2027-9101",
  demoAdminPin: "2370",
} as const;

export const ADDON_PRICES = {
  breakfastPerNightXaf: 4500,
  meetingRoomFlatXaf: 30000,
} as const;

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "chambre-standard-nkolbikon",
    name: "Chambre Standard Nkolbikon",
    subtitle: "Calme, fraîcheur & fonctionnalité",
    priceXaf: 22000,
    image: "/images/room.jpg",
    surface: "24 m²",
    bedding: "Lit Queen (160×200)",
    maxGuests: 2,
    badge: "Essentiel",
    description:
      "Un refuge climatisé aux tons chauds pensé pour les voyageurs d'affaires et les haltes sereines au cœur de Nkolbikon.",
    amenities: [
      "Climatisation individuelle silencieuse",
      "Wi-Fi haut débit & alimentation secourue",
      "Bureau de travail & TV écran plat",
      "Salle de bain privative avec eau chaude",
    ],
  },
  {
    id: "chambre-superieure-affaires",
    name: "Chambre Supérieure Affaires",
    subtitle: "Espace exécutif & confort optimisé",
    priceXaf: 28000,
    image: "/images/room.jpg",
    surface: "30 m²",
    bedding: "Lit King (180×200)",
    maxGuests: 2,
    badge: "Plébiscitée",
    description:
      "Conçue pour les cadres, consultants et chefs de mission à Bertoua, avec coin travail ergonomique et literie premium.",
    amenities: [
      "Grand bureau exécutif & multiprises",
      "Mini-réfrigérateur & plateau de courtoisie",
      "Wi-Fi fibre & groupe électrogène 24h/24",
      "Room service & blanchisserie express",
    ],
  },
  {
    id: "suite-nkolbikon-confort",
    name: "Suite Nkolbikon Confort",
    subtitle: "Salon privatif & élégance de l'Est",
    priceXaf: 36000,
    image: "/images/suite.jpg",
    surface: "44 m²",
    bedding: "Lit King + Salon séparé",
    maxGuests: 3,
    badge: "Signature",
    description:
      "Alliant bois nobles et lumière douce, cette suite offre un espace salon distinct idéal pour recevoir un partenaire ou prolonger un séjour.",
    amenities: [
      "Salon de réception séparé avec canapé",
      "Lit King grand confort & linge coton fin",
      "Mini-bar, coffre-fort & TV chaînes internationales",
      "Priorité accueil & départ tardif sur demande",
    ],
  },
  {
    id: "suite-familiale-mission",
    name: "Suite Familiale / Mission",
    subtitle: "Grand volume pour familles & délégations ONG",
    priceXaf: 52000,
    image: "/images/hero.jpg",
    surface: "62 m²",
    bedding: "Chambre King + Espace double",
    maxGuests: 4,
    badge: "Délégations & Familles",
    description:
      "Notre plus vaste hébergement à Bertoua : parfait pour les familles, missions humanitaires, équipes projets et longs séjours.",
    amenities: [
      "Double espace nuit + grand salon convivial",
      "Espace réunion privé pour briefings d'équipe",
      "Climatisation multi-zones & Wi-Fi dédié",
      "Accès parking gardé & assistance conciergerie",
    ],
  },
];

export const HOTEL_HIGHLIGHTS = [
  {
    title: "Chambres & Suites Climatisées",
    subtitle: "Literie soignée, eau chaude 24h/24 et calme au cœur de Nkolbikon.",
  },
  {
    title: "Restaurant & Bar Lounge",
    subtitle: "Cuisine camerounaise raffinée, grillades et rafraîchissements en soirée.",
  },
  {
    title: "Wi-Fi Haut Débit & Groupe Électrogène",
    subtitle: "Continuité électrique et connexion fiable pour vos visioconférences.",
  },
  {
    title: "Parking Sécurisé & Accueil Missions ONG/Entreprises",
    subtitle: "Facturation proforma, tarifs longs séjours et salle de réunion équipée.",
  },
] as const;

export const INQUIRY_SUBJECTS = [
  "Mission ONG / Délégation institutionnelle",
  "Séminaire, atelier ou salle de réunion",
  "Long séjour & tarif préférentiel entreprise",
  "Réservation de groupe (5+ chambres)",
  "Autre demande à la réception",
] as const;

export function findRoomById(roomId: string): RoomTier | undefined {
  return ROOM_TIERS.find((room) => room.id === roomId);
}

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${new Intl.NumberFormat("fr-FR").format(safe)} FCFA`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(nights, 90));
}

export function buildWhatsAppUrl(message: string): string {
  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function getTodayIsoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatFrenchDate(isoDate?: string | null): string {
  if (!isoDate) return "—";
  const parsed = new Date(isoDate.includes("T") ? isoDate : `${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export const BOOKING_STATUS_META: Record<
  BookingStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: "En attente de confirmation",
    badgeClass: "bg-[#C59B5F]/15 text-[#8A6530] border-[#C59B5F]/40",
  },
  confirmed: {
    label: "Confirmée",
    badgeClass: "bg-[#1E4631]/12 text-[#1E4631] border-[#1E4631]/30",
  },
  completed: {
    label: "Séjour terminé",
    badgeClass: "bg-[#132238]/10 text-[#132238] border-[#132238]/25",
  },
  cancelled: {
    label: "Annulée",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
  },
};

export const INQUIRY_STATUS_META: Record<
  InquiryStatus,
  { label: string; badgeClass: string }
> = {
  new: {
    label: "Nouvelle demande",
    badgeClass: "bg-[#C59B5F]/15 text-[#8A6530] border-[#C59B5F]/40",
  },
  replied: {
    label: "Réponse envoyée",
    badgeClass: "bg-[#1E4631]/12 text-[#1E4631] border-[#1E4631]/30",
  },
  archived: {
    label: "Archivée",
    badgeClass: "bg-stone-100 text-stone-600 border-stone-200",
  },
};

export function getBookingStatusMeta(status?: string) {
  const key = (status || "pending") as BookingStatus;
  return (
    BOOKING_STATUS_META[key] ?? {
      label: status || "En attente",
      badgeClass: "bg-stone-100 text-stone-700 border-stone-200",
    }
  );
}

export function getInquiryStatusMeta(status?: string) {
  const key = (status || "new") as InquiryStatus;
  return (
    INQUIRY_STATUS_META[key] ?? {
      label: status || "Nouvelle",
      badgeClass: "bg-stone-100 text-stone-700 border-stone-200",
    }
  );
}
