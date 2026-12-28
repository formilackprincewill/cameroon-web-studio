export const BUSINESS_SLUG = "level-rental-cars";
export const BUSINESS_NAME = "Level Rental Cars";
export const BUSINESS_LOCATION = "Carrefour Maçon, Bonamoussadi, Douala, Cameroun";
export const BUSINESS_EMAIL = "levelrentalcars@gmail.com";
export const SAMPLE_TRACKING_CODE = "LRC-2026-5301";
export const CHAUFFEUR_DAILY_SUPPLEMENT_XAF = 25000;

export type FleetCategoryId = "berlines" | "suv" | "aeroport" | "protocoles";

export interface FleetCategory {
  id: FleetCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
}

export interface FleetVehicle {
  id: string;
  category: FleetCategoryId;
  name: string;
  subtitle: string;
  dailyRateXaf: number;
  rateUnitLabel: string;
  chauffeurIncluded: boolean;
  seats: number;
  transmission: string;
  badge: string;
  highlights: string[];
  recordKind: "rental" | "transfer" | "protocol";
}

export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: "berlines",
    label: "Berlines de Luxe",
    shortLabel: "Berlines",
    tagline: "Mercedes-Benz & BMW — élégance statutaire pour vos rendez-vous à Bonanjo, Akwa et Bonapriso.",
  },
  {
    id: "suv",
    label: "SUV & 4x4 Prestige",
    shortLabel: "SUV & 4x4",
    tagline: "Toyota Prado TX-L, Range Rover & GLE — puissance, blindage confort et prestance sur tous les axes.",
  },
  {
    id: "aeroport",
    label: "Transferts Aéroport DLA & Chauffeur VIP",
    shortLabel: "Aéroport DLA",
    tagline: "Accueil nominatif dès la sortie du terminal de l'Aéroport International de Douala, 24h/24 et 7j/7.",
  },
  {
    id: "protocoles",
    label: "Mariages & Protocoles d'Entreprise",
    shortLabel: "Mariages & VIP",
    tagline: "Cortèges coordonnés, chauffeurs en costume et gestion logistique dédiée pour délégations et cérémonies.",
  },
];

export const FLEET_VEHICLES: FleetVehicle[] = [
  // 1. Berlines de Luxe
  {
    id: "mercedes-classe-e-exec",
    category: "berlines",
    name: "Mercedes-Benz Classe E 300",
    subtitle: "Berline Executive · Intérieur Cuir Nappa",
    dailyRateXaf: 95000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: false,
    seats: 4,
    transmission: "Automatique 9G-Tronic",
    badge: "Best-Seller Business",
    highlights: [
      "Climatisation tri-zone & vitres teintées confidentialité",
      "Wi-Fi embarqué & rafraîchissements offerts",
      "Disponible avec ou sans chauffeur protocole",
    ],
    recordKind: "rental",
  },
  {
    id: "bmw-serie-5-msport",
    category: "berlines",
    name: "BMW Série 5 Executive",
    subtitle: "Berline Direction · Pack Affaires",
    dailyRateXaf: 90000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: false,
    seats: 4,
    transmission: "Automatique Steptronic",
    badge: "Dynamisme & Prestige",
    highlights: [
      "Conduite feutrée idéale pour Bonamoussadi — Bonanjo",
      "Système audio Hi-Fi Harman Kardon",
      "Assurance tous risques & assistance Douala 24/7",
    ],
    recordKind: "rental",
  },
  {
    id: "mercedes-classe-s-vip",
    category: "berlines",
    name: "Mercedes-Benz Classe S 500",
    subtitle: "Limousine Direction Générale · Chauffeur Inclus",
    dailyRateXaf: 185000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: true,
    seats: 4,
    transmission: "Automatique · Chauffeur VIP",
    badge: "Signature Présidentielle",
    highlights: [
      "Sièges arrière inclinables avec fonction massage",
      "Chauffeur bilingue FR/EN en costume sombre inclus",
      "Accueil protocole & itinéraires optimisés à Douala",
    ],
    recordKind: "rental",
  },

  // 2. SUV & 4x4 Prestige
  {
    id: "toyota-prado-txl",
    category: "suv",
    name: "Toyota Land Cruiser Prado TX-L",
    subtitle: "4x4 Prestige · Référence Missions & VIP",
    dailyRateXaf: 110000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: false,
    seats: 7,
    transmission: "Automatique 4x4",
    badge: "Plébiscité Entreprises",
    highlights: [
      "Habitacle cuir 7 places, idéal missions interurbaines",
      "Suspension renforcée Douala, Kribi, Limbé & Yaoundé",
      "Entretien concessionnaire certifié avant chaque départ",
    ],
    recordKind: "rental",
  },
  {
    id: "range-rover-vogue",
    category: "suv",
    name: "Range Rover Vogue Autobiography",
    subtitle: "SUV Grand Luxe · Chauffeur Inclus",
    dailyRateXaf: 210000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: true,
    seats: 5,
    transmission: "Automatique · Chauffeur VIP",
    badge: "Prestige Absolu",
    highlights: [
      "Finition Autobiography noir métallisé & cuir perforé",
      "Chauffeur dédié formé au protocole diplomatique",
      "Service conciergerie hôtel, restaurant & aéroport",
    ],
    recordKind: "rental",
  },
  {
    id: "mercedes-gle-450",
    category: "suv",
    name: "Mercedes-Benz GLE 450 4MATIC",
    subtitle: "SUV Executive · Confort & Technologie",
    dailyRateXaf: 155000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: false,
    seats: 5,
    transmission: "Automatique 4MATIC",
    badge: "Nouvelle Flotte",
    highlights: [
      "Toit panoramique, éclairage d'ambiance & Apple CarPlay",
      "Coffre spacieux pour bagages internationaux",
      "Livraison offerte à Bonamoussadi & Bonapriso",
    ],
    recordKind: "rental",
  },

  // 3. Transferts Aéroport DLA & Chauffeur VIP
  {
    id: "transfert-dla-berline",
    category: "aeroport",
    name: "Transfert Aéroport DLA — Berline Luxe",
    subtitle: "Aéroport International de Douala ↔ Hôtel / Résidence",
    dailyRateXaf: 45000,
    rateUnitLabel: "/ transfert",
    chauffeurIncluded: true,
    seats: 3,
    transmission: "Chauffeur VIP Inclus",
    badge: "Suivi de Vol Temps Réel",
    highlights: [
      "Accueil pancarte nominative dès l'arrivée au terminal DLA",
      "Prise en charge des bagages & eau minérale fraîche",
      "Attente gratuite jusqu'à 60 min en cas de retard de vol",
    ],
    recordKind: "transfer",
  },
  {
    id: "transfert-dla-suv",
    category: "aeroport",
    name: "Transfert Aéroport DLA — SUV 4x4 Prestige",
    subtitle: "Prado TX-L ou GLE · Idéal Familles & Équipes",
    dailyRateXaf: 60000,
    rateUnitLabel: "/ transfert",
    chauffeurIncluded: true,
    seats: 5,
    transmission: "Chauffeur VIP Inclus",
    badge: "Espace Bagages XXL",
    highlights: [
      "Trajet direct Aéroport DLA vers Bonamoussadi, Bonanjo, Akwa",
      "Capacité jusqu'à 5 grandes valises en toute sérénité",
      "Facturation entreprise disponible sur demande",
    ],
    recordKind: "transfer",
  },
  {
    id: "chauffeur-vip-journee",
    category: "aeroport",
    name: "Mise à Disposition Chauffeur VIP (10h)",
    subtitle: "Berline Executive + Chauffeur Protocole à Douala",
    dailyRateXaf: 125000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: true,
    seats: 4,
    transmission: "Chauffeur VIP Inclus",
    badge: "Agenda Sur-Mesure",
    highlights: [
      "Enchaînez vos rendez-vous d'affaires sans contrainte de stationnement",
      "Chauffeur discret, ponctuel et parfaitement familier de Douala",
      "Carburant zone urbaine de Douala inclus",
    ],
    recordKind: "transfer",
  },

  // 4. Mariages & Protocoles d'Entreprise
  {
    id: "pack-mariage-royal",
    category: "protocoles",
    name: "Cortège Mariage Royal (3 Véhicules)",
    subtitle: "1 Range Rover ou Classe S + 2 Berlines Mercedes",
    dailyRateXaf: 360000,
    rateUnitLabel: "/ cérémonie",
    chauffeurIncluded: true,
    seats: 12,
    transmission: "3 Chauffeurs en Costume",
    badge: "Cérémonie Prestige",
    highlights: [
      "Préparation esthétique showroom & rubans floraux sur demande",
      "Coordination complète mairie, lieu de culte et salle de réception",
      "Chauffeurs en costume cravate & ponctualité garantie",
    ],
    recordKind: "protocol",
  },
  {
    id: "delegation-corporate",
    category: "protocoles",
    name: "Protocole Délégation & Ambassade",
    subtitle: "2 SUV Prado TX-L + 1 Berline Direction · Chauffeurs",
    dailyRateXaf: 340000,
    rateUnitLabel: "/ jour",
    chauffeurIncluded: true,
    seats: 14,
    transmission: "Convoi Coordonné",
    badge: "Corporate & Institutionnel",
    highlights: [
      "Interlocuteur unique basé à Carrefour Maçon, Bonamoussadi",
      "Accueil simultané à l'Aéroport DLA et transferts inter-sites",
      "Contrat cadre, bon de commande & facturation TVA",
    ],
    recordKind: "protocol",
  },
  {
    id: "pack-direction-mensuel",
    category: "protocoles",
    name: "Forfait Exécutif Longue Durée (Semaine)",
    subtitle: "SUV Prado TX-L ou Berline · Tarif Préférentiel 7 Jours",
    dailyRateXaf: 630000,
    rateUnitLabel: "/ forfait",
    chauffeurIncluded: true,
    seats: 5,
    transmission: "Chauffeur Dédié",
    badge: "Économie Corporate",
    highlights: [
      "Véhicule de remplacement immédiat en cas d'imprévu",
      "Idéal expatriés, consultants et missions de direction à Douala",
      "Assistance prioritaire 24/7 sur tout le Littoral",
    ],
    recordKind: "protocol",
  },
];

export const PICKUP_LOCATIONS = [
  "Aéroport International de Douala (DLA)",
  "Agence Carrefour Maçon, Bonamoussadi",
  "Bonanjo — Quartier Administratif & Affaires",
  "Bonapriso — Hôtels & Résidences",
  "Akwa — Centre-Ville Douala",
  "Kotto / Makepe / Logpom",
  "Autre adresse à Douala (préciser en notes)",
];

export function getVehicleById(id: string): FleetVehicle | undefined {
  return FLEET_VEHICLES.find((v) => v.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function calculateRentalDays(pickupDate: string, returnDate: string): number {
  const start = new Date(`${pickupDate}T00:00:00Z`);
  const end = new Date(`${returnDate}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 1;
  }
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

export function calculateBookingQuote(params: {
  vehicle: FleetVehicle;
  pickupDate: string;
  returnDate: string;
  withChauffeur: boolean;
}): {
  days: number;
  baseTotalXaf: number;
  chauffeurTotalXaf: number;
  totalXaf: number;
} {
  const { vehicle, pickupDate, returnDate, withChauffeur } = params;
  const days =
    vehicle.recordKind === "transfer" && vehicle.rateUnitLabel === "/ transfert"
      ? 1
      : calculateRentalDays(pickupDate, returnDate);

  const baseTotalXaf = vehicle.dailyRateXaf * days;
  const needsPaidChauffeur = withChauffeur && !vehicle.chauffeurIncluded;
  const chauffeurTotalXaf = needsPaidChauffeur
    ? CHAUFFEUR_DAILY_SUPPLEMENT_XAF * days
    : 0;

  return {
    days,
    baseTotalXaf,
    chauffeurTotalXaf,
    totalXaf: baseTotalXaf + chauffeurTotalXaf,
  };
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `LRC-2026-${randomDigits}`;
}

export function getStatusMeta(status: string): {
  label: string;
  description: string;
  stepIndex: number;
  badgeClass: string;
} {
  switch (status) {
    case "confirmed":
      return {
        label: "Confirmée",
        description: "Votre véhicule est réservé et bloqué dans notre planning de Bonamoussadi.",
        stepIndex: 1,
        badgeClass: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
      };
    case "in_progress":
      return {
        label: "Chauffeur Assigné",
        description: "Notre équipe protocole prépare le véhicule et a assigné votre chauffeur dédié.",
        stepIndex: 2,
        badgeClass: "border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#E8C96D]",
      };
    case "ready":
      return {
        label: "Véhicule Prêt / En Route",
        description: "Le véhicule a passé le contrôle qualité et est prêt pour la prise en charge.",
        stepIndex: 3,
        badgeClass: "border-sky-400/40 bg-sky-500/15 text-sky-300",
      };
    case "completed":
      return {
        label: "Mission Terminée",
        description: "Merci d'avoir choisi Level Rental Cars. Au plaisir de vous accompagner à nouveau.",
        stepIndex: 4,
        badgeClass: "border-zinc-400/30 bg-zinc-200/10 text-zinc-200",
      };
    case "cancelled":
      return {
        label: "Annulée",
        description: "Cette réservation a été annulée. Contactez notre conciergerie pour replanifier.",
        stepIndex: -1,
        badgeClass: "border-red-500/40 bg-red-500/15 text-red-300",
      };
    default:
      return {
        label: "En attente de validation",
        description: "Demande bien reçue par notre conciergerie de Carrefour Maçon. Validation sous peu.",
        stepIndex: 0,
        badgeClass: "border-amber-400/40 bg-amber-500/15 text-amber-200",
      };
  }
}
