export const BUSINESS_SLUG = "residence-taz-kribi";
export const BUSINESS_NAME = "Résidence Hôtelière TAZ";
export const BUSINESS_LOCATION = "Mpalla, Kribi, Région du Sud, Cameroun";
export const PRIMARY_PHONE = "+237 6 95 48 99 92";
export const SECONDARY_PHONE = "+237 6 57 91 76 93";
export const WHATSAPP_NUMBER = "237695489992";
export const SAMPLE_BOOKING_CODE = "TAZ-2026-6401";

export type AccommodationCategory = "chambre" | "appartement";

export interface Accommodation {
  id: string;
  name: string;
  subtitle: string;
  category: AccommodationCategory;
  categoryLabel: string;
  nightlyXaf: number;
  sizeSqm: number;
  maxGuests: number;
  bedConfig: string;
  viewLabel: string;
  image: string;
  badge?: string;
  description: string;
  amenities: string[];
}

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: "chambre-vue-jardin",
    name: "Chambre Vue Jardin",
    subtitle: "Refuge tropical apaisant à deux pas de la piscine",
    category: "chambre",
    categoryLabel: "Chambre",
    nightlyXaf: 45000,
    sizeSqm: 28,
    maxGuests: 2,
    bedConfig: "1 Lit Queen Size",
    viewLabel: "Jardins tropicaux",
    image: "/images/room.jpg",
    description:
      "Baignée de lumière naturelle, la Chambre Vue Jardin ouvre sur nos allées de cocotiers et bougainvilliers. Idéale pour une escapade reposante à Mpalla avec accès direct à la piscine extérieure.",
    amenities: [
      "Climatisation silencieuse",
      "Terrasse privative",
      "Wi-Fi haut débit",
      "Petit-déjeuner continental",
      "Accès piscine & plage",
    ],
  },
  {
    id: "chambre-superieure-vue-mer",
    name: "Chambre Supérieure Vue Mer",
    subtitle: "Balcon panoramique face aux vagues de l'Atlantique",
    category: "chambre",
    categoryLabel: "Chambre",
    nightlyXaf: 65000,
    sizeSqm: 36,
    maxGuests: 2,
    bedConfig: "1 Lit King Size",
    viewLabel: "Vue Mer Panoramique",
    image: "/images/room.jpg",
    badge: "Coup de cœur",
    description:
      "Endormez-vous au murmure de l'océan Atlantique. Cette chambre spacieuse dispose d'un balcon aménagé face au coucher de soleil de Kribi, d'une literie haut de gamme et d'un coin salon élégant.",
    amenities: [
      "Balcon face à l'océan",
      "Lit King Size & linge satiné",
      "Smart TV & Wi-Fi fibre",
      "Mini-bar & plateau café",
      "Accès plage privée Mpalla",
    ],
  },
  {
    id: "appartement-familial-mpalla",
    name: "Appartement Familial Vue Mer Mpalla",
    subtitle: "L'espace d'une résidence balnéaire pour familles & longs séjours",
    category: "appartement",
    categoryLabel: "Appartement",
    nightlyXaf: 95000,
    sizeSqm: 68,
    maxGuests: 4,
    bedConfig: "2 Chambres · 1 King + 2 Lits Simples",
    viewLabel: "Vue Mer & Piscine",
    image: "/images/suite.jpg",
    badge: "Idéal Familles",
    description:
      "Conçu pour savourer Kribi en toute liberté : deux chambres climatisées, un vaste séjour ouvert sur une terrasse marine et une kitchenette équipée pour vos séjours en famille ou entre amis.",
    amenities: [
      "2 chambres séparées",
      "Grand salon & cuisine équipée",
      "Terrasse vue mer & piscine",
      "2 salles d'eau modernes",
      "Service ménage quotidien",
    ],
  },
  {
    id: "suite-penthouse-ocean",
    name: "Suite Penthouse Océan",
    subtitle: "Horizon à 180° sur la baie de Mpalla et prestige côtier",
    category: "appartement",
    categoryLabel: "Suite Prestige",
    nightlyXaf: 135000,
    sizeSqm: 95,
    maxGuests: 4,
    bedConfig: "Suite Master King + Salon Lounge",
    viewLabel: "Panorama Océan 180°",
    image: "/images/suite.jpg",
    badge: "Signature 3★",
    description:
      "Notre écrin d'exception au dernier niveau de la résidence. Terrasse privée plein ouest pour admirer les couchers de soleil dorés de Kribi, salon de réception, prestations VIP et accueil personnalisé.",
    amenities: [
      "Terrasse panoramique 180°",
      "Salon privé & espace repas",
      "Accueil VIP & fruits tropicaux",
      "Petit-déjeuner servi en terrasse",
      "Conciergerie excursions Lobé",
    ],
  },
];

export const INQUIRY_TOPICS = [
  {
    value: "Mariage & Cérémonie sur la Plage",
    label: "Mariage & Cérémonie sur la Plage",
  },
  {
    value: "Séminaire & Retraite d'Entreprise",
    label: "Séminaire & Retraite d'Entreprise",
  },
  {
    value: "Excursion Chutes de la Lobé & Pirogue",
    label: "Excursion Chutes de la Lobé & Pirogue",
  },
  {
    value: "Séjour Longue Durée / Groupe",
    label: "Séjour Longue Durée / Groupe",
  },
] as const;

export function getAccommodationById(id: string): Accommodation | undefined {
  return ACCOMMODATIONS.find((item) => item.id === id);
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
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TAZ-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
