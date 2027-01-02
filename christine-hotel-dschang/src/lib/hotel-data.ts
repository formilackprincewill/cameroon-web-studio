export const BUSINESS_SLUG = "christine-hotel-dschang" as const;
export const BUSINESS_NAME = "Christine Hôtel — Dschang" as const;
export const BUSINESS_SHORT_NAME = "Christine Hôtel" as const;
export const BUSINESS_ADDRESS =
  "Quartier Foto-Fialah (proche du Centre Climatique et de l'Université de Dschang), Dschang, Région de l'Ouest, Cameroun" as const;
export const BUSINESS_PHONE_DISPLAY = "+237 6 74 25 70 05" as const;
export const BUSINESS_WHATSAPP_NUMBER = "237674257005" as const;
export const BUSINESS_HOURS =
  "Réception 24h/24, 7j/7 | Check-in 14h00 | Check-out 12h00" as const;
export const DEMO_LOOKUP_CODE = "CHD-2027-9601" as const;
export const DEMO_ADMIN_PIN = "2370" as const;

export const BREAKFAST_PRICE_PER_NIGHT_XAF = 4500;
export const EXCURSION_FLAT_PRICE_XAF = 15000;

export interface RoomTier {
  id: string;
  name: string;
  subtitle: string;
  pricePerNightXaf: number;
  capacity: number;
  sizeSqm: number;
  bedType: string;
  image: string;
  badge?: string;
  description: string;
  amenities: string[];
}

export const ROOM_TIERS: RoomTier[] = [
  {
    id: "standard-foto-fialah",
    name: "Chambre Standard Foto-Fialah",
    subtitle: "Refuge calme au cœur des hauts-plateaux",
    pricePerNightXaf: 20000,
    capacity: 2,
    sizeSqm: 22,
    bedType: "Lit Double Confort (160×200)",
    image: "/images/room.jpg",
    description:
      "Idéale pour une escale sereine à Dschang. Ambiance chaleureuse en boiseries locales, literie soignée et fraîcheur naturelle du quartier Foto-Fialah.",
    amenities: [
      "Wi-Fi haut débit",
      "Salle de bain privative eau chaude",
      "Télévision écran plat",
      "Bureau de lecture",
    ],
  },
  {
    id: "superieure-universitaire",
    name: "Chambre Supérieure Universitaire / Affaires",
    subtitle: "Pensée pour chercheurs, cadres et missions",
    pricePerNightXaf: 28000,
    capacity: 2,
    sizeSqm: 28,
    bedType: "Lit Queen Size + Espace Travail",
    image: "/images/room.jpg",
    badge: "Favori Affaires",
    description:
      "À quelques minutes de l'Université de Dschang et du Centre Climatique. Grand bureau ergonomique, lumière naturelle généreuse et calme propice à la concentration.",
    amenities: [
      "Grand bureau & multiprises",
      "Wi-Fi fibre stable",
      "Mini-réfrigérateur & bouilloire",
      "Balcon vue jardins & collines",
    ],
  },
  {
    id: "suite-climatique-foto-fialah",
    name: "Suite Climatique Foto-Fialah",
    subtitle: "Élégance montagnarde & salon privé",
    pricePerNightXaf: 37000,
    capacity: 3,
    sizeSqm: 40,
    bedType: "Lit King Size + Salon Détente",
    image: "/images/suite.jpg",
    badge: "Signature",
    description:
      "Notre suite signature inspirée de la douceur climatique de Dschang. Salon séparé, finitions raffinées en bois et terre cuite, parfaite pour un séjour prolongé.",
    amenities: [
      "Salon privé indépendant",
      "Terrasse panoramique",
      "Eau chaude solaire 24h/24",
      "Accueil thé & café des hauts-plateaux",
    ],
  },
  {
    id: "suite-familiale-hauts-plateaux",
    name: "Suite Familiale des Hauts-Plateaux",
    subtitle: "Grand confort pour familles & cérémonies",
    pricePerNightXaf: 52000,
    capacity: 4,
    sizeSqm: 54,
    bedType: "1 Lit King + 2 Lits Simples / Canapé-Lit",
    image: "/images/hero.jpg",
    badge: "Familles & Groupes",
    description:
      "Spacieuse et lumineuse, conçue pour les séjours en famille, les retours au village et les cérémonies de l'Ouest. Intimité, espace de vie convivial et parking sécurisé.",
    amenities: [
      "Deux espaces nuit distincts",
      "Grand salon familial",
      "Réfrigérateur & coin repas",
      "Accès prioritaire parking sécurisé",
    ],
  },
];

export const HERO_HIGHLIGHTS = [
  {
    title: "Cadre Paisible & Climat Frais des Hauts-Plateaux",
    description:
      "Niché à 1 400 m d'altitude dans le quartier verdoyant de Foto-Fialah, loin de l'agitation urbaine.",
  },
  {
    title: "Proche Université & Lac Municipal de Dschang",
    description:
      "Accès rapide au Centre Climatique, au campus universitaire et au Musée des Civilisations.",
  },
  {
    title: "Restaurant & Bar Convivial",
    description:
      "Spécialités de l'Ouest, grillades montagnardes et petits-déjeuners chauds servis face aux collines.",
  },
  {
    title: "Wi-Fi & Parking Sécurisé",
    description:
      "Connexion fiable pour vos missions, enceinte gardiennée 24h/24 et réception disponible jour et nuit.",
  },
] as const;

export const EVENT_INQUIRY_TYPES = [
  "Colloque Universitaire / Mission",
  "Séjour Familial",
  "Cérémonie / Funérailles de l'Ouest",
  "Groupe / Délégation / Association",
  "Retraite Climatique / Séminaire",
] as const;

export function getRoomById(id: string): RoomTier | undefined {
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
  const diffDays = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return Math.max(1, Math.min(diffDays, 60));
}

export function calculateStayPricing(params: {
  pricePerNightXaf: number;
  nights: number;
  includeBreakfast: boolean;
  includeExcursion: boolean;
}) {
  const nights = Math.max(1, params.nights);
  const roomSubtotalXaf = params.pricePerNightXaf * nights;
  const breakfastTotalXaf = params.includeBreakfast
    ? BREAKFAST_PRICE_PER_NIGHT_XAF * nights
    : 0;
  const excursionTotalXaf = params.includeExcursion
    ? EXCURSION_FLAT_PRICE_XAF
    : 0;
  const totalXaf = roomSubtotalXaf + breakfastTotalXaf + excursionTotalXaf;

  return {
    nights,
    roomSubtotalXaf,
    breakfastTotalXaf,
    excursionTotalXaf,
    totalXaf,
  };
}

export function generateBookingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `CHD-2027-${digits}`;
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const departure = new Date(tomorrow);
  departure.setDate(tomorrow.getDate() + 2);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return {
    checkIn: fmt(tomorrow),
    checkOut: fmt(departure),
  };
}
