export const BUSINESS_NAME = "Relais de la Porte Mayo";
export const BUSINESS_SLUG = "relais-porte-mayo-maroua";
export const BUSINESS_ADDRESS =
  "Quartier Domayo, Maroua, Région de l'Extrême-Nord, Cameroun";
export const BUSINESS_HOURS =
  "Réception 24h/24 · Restaurant & Grillades du Terroir 07h00–22h30";

export const PHONES = {
  whatsappDisplay: "+237 6 92 97 37 87",
  whatsappDigits: "237692973787",
  secondary1: "+237 6 99 50 01 49",
  secondary2: "+237 6 99 85 50 47",
} as const;

export const DEMO_LOOKUP_CODE = "RPM-2027-8201";
export const DEMO_ADMIN_PIN = "2370";

export const ADDONS = {
  airportTransfer: {
    id: "airport_transfer",
    label: "Transfert Aéroport Maroua-Salak",
    description: "Accueil personnalisé à l'arrivée et navette climatisée directe vers Domayo",
    priceXaf: 10000,
  },
  terroirDinner: {
    id: "terroir_dinner",
    label: "Dîner Terroir & Grillades",
    description: "Assiette signature du Nord (grillades au feu de bois, accompagnement & boisson fraîche)",
    priceXaf: 8500,
  },
} as const;

export interface StayTier {
  id: string;
  name: string;
  badge: string;
  pricePerNightXaf: number;
  maxGuests: number;
  sizeLabel: string;
  image: string;
  description: string;
  amenities: string[];
}

export const STAY_TIERS: StayTier[] = [
  {
    id: "standard-climatisee",
    name: "Chambre Standard Climatisée",
    badge: "Essentiel & Calme",
    pricePerNightXaf: 20000,
    maxGuests: 2,
    sizeLabel: "22 m² · Lit Queen",
    image: "/images/room.jpg",
    description:
      "Un refuge frais et silencieux au cœur de Domayo, idéal pour les haltes d'affaires ou les voyageurs en transit dans l'Extrême-Nord.",
    amenities: [
      "Climatisation silencieuse & ventilateur",
      "Wi-Fi haut débit & bureau de travail",
      "Salle d'eau privative avec eau chaude",
      "Moustiquaire fine & literie coton frais",
    ],
  },
  {
    id: "sahel-confort",
    name: "Chambre Sahel Confort",
    badge: "Coup de Cœur",
    pricePerNightXaf: 30000,
    maxGuests: 2,
    sizeLabel: "30 m² · Vue Jardin",
    image: "/images/room.jpg",
    description:
      "Volumes généreux, matériaux ocre et boiseries locales, coin salon lumineux et accès direct à la terrasse ombragée du Relais.",
    amenities: [
      "Petit-déjeuner continental inclus",
      "Climatisation renforcée & réfrigérateur",
      "Coin détente & terrasse privative",
      "Télévision écran plat & coffre-fort",
    ],
  },
  {
    id: "suite-domayo-prestige",
    name: "Suite Domayo Prestige",
    badge: "Signature",
    pricePerNightXaf: 45000,
    maxGuests: 3,
    sizeLabel: "46 m² · Salon Séparé",
    image: "/images/suite.jpg",
    description:
      "Notre suite emblématique mêlant élégance sahélienne contemporaine, salon de réception privé et calme absolu pour séjours de prestige.",
    amenities: [
      "Salon privé pour rendez-vous & repos",
      "Lit King Size & linge de maison premium",
      "Petit-déjeuner servi en chambre ou terrasse",
      "Priorité navette Aéroport Maroua-Salak",
    ],
  },
  {
    id: "formule-mission-ong",
    name: "Formule Mission ONG / Séjour Pro + Demi-Pension",
    badge: "Missions & Pro",
    pricePerNightXaf: 38000,
    maxGuests: 2,
    sizeLabel: "30 m² · Demi-Pension",
    image: "/images/hero.jpg",
    description:
      "Conçue pour les équipes humanitaires, consultants et cadres en mission à Maroua : chambre climatisée, Wi-Fi fiable, petit-déjeuner et dîner inclus.",
    amenities: [
      "Petit-déjeuner matinal (dès 06h30) & Dîner inclus",
      "Facturation institutionnelle avec reçu officiel",
      "Connexion Wi-Fi dédiée & groupe électrogène 24/7",
      "Accès salle de réunion climatisée sur demande",
    ],
  },
];

export function getStayTierById(id: string): StayTier | undefined {
  return STAY_TIERS.find((tier) => tier.id === id);
}

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toLocaleString("fr-FR").replace(/\u202f/g, " ")} FCFA`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? Math.min(nights, 60) : 1;
}

export function generateReferenceCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `RPM-2027-${randomPart}`;
}

export function buildWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${PHONES.whatsappDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const checkOutDate = new Date(today);
  checkOutDate.setDate(today.getDate() + 3);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return {
    checkIn: fmt(tomorrow),
    checkOut: fmt(checkOutDate),
  };
}
