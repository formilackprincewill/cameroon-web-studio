export const BUSINESS_SLUG = "destiny-eye-clinic-douala";
export const BUSINESS_NAME = "Destiny Eye Clinic";
export const BUSINESS_SUBTITLE = "Clinique des Yeux Logpom";
export const BUSINESS_ADDRESS =
  "Logpom (en face de Tradex Logpom, à côté du Centre Lobeké), Douala, Cameroun";
export const BUSINESS_PHONE_DISPLAY = "+237 6 77 83 92 16";
export const BUSINESS_PHONE_RAW = "237677839216";
export const BUSINESS_HOURS =
  "Lun–Sam 08h00–18h00 | Urgences ophtalmologiques sur appel";
export const DEMO_LOOKUP_CODE = "DEC-2027-7801";
export const DEMO_ADMIN_PIN = "2370";

export type ServiceCategory =
  | "all"
  | "consultations"
  | "depistage"
  | "optique";

export interface EyeCareService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, "all">;
  categoryLabel: string;
  priceXaf: number;
  duration: string;
  badge?: string;
  description: string;
  includes: string[];
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: "all", label: "Tous les soins" },
  { id: "consultations", label: "Consultations & Pédiatrie" },
  { id: "depistage", label: "Dépistage & Optométrie" },
  { id: "optique", label: "Lunetterie & Lentilles" },
];

export const EYE_CARE_SERVICES: EyeCareService[] = [
  {
    id: "consultation-ophtalmo-complete",
    name: "Consultation Ophtalmologique Complète",
    category: "consultations",
    categoryLabel: "Ophtalmologie Médicale",
    priceXaf: 20000,
    duration: "40 min",
    badge: "Bilan complet",
    description:
      "Examen approfondi du segment antérieur et du fond d'œil à la lampe à fente, mesure de l'acuité visuelle et prescription médicale personnalisée.",
    includes: [
      "Acuité visuelle & biomicroscopie",
      "Contrôle du fond d'œil & tension oculaire",
      "Ordonnance médicale et plan de suivi",
    ],
  },
  {
    id: "examen-vue-refraction",
    name: "Examen de la Vue & Réfraction",
    category: "depistage",
    categoryLabel: "Optométrie Précise",
    priceXaf: 12000,
    duration: "25 min",
    description:
      "Mesure informatisée (autoréfractomètre) et réfraction subjective de haute précision pour corriger myopie, hypermétropie, astigmatisme et presbytie.",
    includes: [
      "Autoréfractométrie & kératométrie",
      "Test binoculaire de confort visuel",
      "Relevé d'ordonnance optique complet",
    ],
  },
  {
    id: "depistage-glaucome-tension",
    name: "Dépistage Glaucome & Tension Oculaire",
    category: "depistage",
    categoryLabel: "Prévention & Dépistage",
    priceXaf: 15000,
    duration: "30 min",
    badge: "Recommandé dès 40 ans",
    description:
      "Mesure précise de la pression intraoculaire (tonométrie) et évaluation du nerf optique pour dépister précocement le glaucome et la cataracte.",
    includes: [
      "Tonométrie & contrôle du nerf optique",
      "Évaluation des facteurs de risque",
      "Compte-rendu de dépistage détaillé",
    ],
  },
  {
    id: "ophtalmologie-pediatrique",
    name: "Ophtalmologie Pédiatrique",
    category: "consultations",
    categoryLabel: "Vision de l'Enfant",
    priceXaf: 15000,
    duration: "35 min",
    description:
      "Bilan visuel adapté aux nourrissons, enfants et adolescents : dépistage du strabisme, de l'amblyopie et suivi de la vision scolaire.",
    includes: [
      "Tests ludiques adaptés à l'âge",
      "Dépistage amblyopie & strabisme",
      "Conseils visuels pour la scolarité",
    ],
  },
  {
    id: "pack-monture-anti-lumiere-bleue",
    name: "Pack Monture + Verres Anti-Lumière Bleue",
    category: "optique",
    categoryLabel: "Lunetterie Médicale",
    priceXaf: 38000,
    duration: "45 min",
    badge: "Offre Clarté",
    description:
      "Monture sélectionnée en boutique équipée de verres organiques antireflets avec filtre anti-lumière bleue pour protéger vos yeux devant les écrans.",
    includes: [
      "Monture garantie & ajustage anatomique",
      "Verres unifocaux filtre lumière bleue",
      "Étui rigide et spray nettoyant offerts",
    ],
  },
  {
    id: "verres-progressifs-sur-mesure",
    name: "Verres Progressifs Sur Mesure",
    category: "optique",
    categoryLabel: "Haute Précision Optique",
    priceXaf: 85000,
    duration: "50 min",
    badge: "Vision toutes distances",
    description:
      "Verres multifocaux dernière génération à couloir de progression fluide, centrés au millimètre pour une vision nette de près, intermédiaire et de loin.",
    includes: [
      "Prise de mesures digitales de centrage",
      "Traitement antireflet haute transparence",
      "Garantie d'adaptation & suivi atelier",
    ],
  },
  {
    id: "adaptation-lentilles-contact",
    name: "Adaptation Lentilles de Contact",
    category: "optique",
    categoryLabel: "Contactologie",
    priceXaf: 25000,
    duration: "40 min",
    description:
      "Bilan lacrymal, mesure de courbure cornéenne et essai de lentilles souples ou toriques avec formation complète à la pose et à l'hygiène.",
    includes: [
      "Évaluation cornéenne & film lacrymal",
      "Paire de lentilles d'essai incluse",
      "Formation manipulation & entretien",
    ],
  },
];

export const VISIT_REASONS = [
  { id: "consultation_medicale", label: "Consultation ophtalmologique" },
  { id: "depistage_glaucome_cataracte", label: "Dépistage glaucome / cataracte" },
  { id: "bilan_vue_ordonnance", label: "Examen de la vue & ordonnance" },
  { id: "lunetterie_lentilles", label: "Équipement lunettes / lentilles" },
  { id: "controle_pediatrique", label: "Bilan visuel enfant" },
  { id: "urgence_oculaire", label: "Gêne / Urgence oculaire" },
] as const;

export const INQUIRY_TOPICS = [
  "Devis sur ordonnance optique",
  "Prise en charge assurance / mutuelle",
  "Campagne de dépistage visuel en entreprise",
  "Question sur une consultation ou chirurgie",
] as const;

export const TIME_SLOTS = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "13:30",
  "14:30",
  "15:30",
  "16:30",
  "17:15",
] as const;

export function getServiceById(id: string): EyeCareService | undefined {
  return EYE_CARE_SERVICES.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}

export function generateReferenceCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `DEC-2027-${randomPart}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

export function getStatusMeta(status: string): {
  label: string;
  badgeClass: string;
  stepIndex: number;
} {
  switch (status.toLowerCase()) {
    case "confirmed":
      return {
        label: "Confirmé",
        badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
        stepIndex: 1,
      };
    case "in_progress":
    case "processing":
      return {
        label: "En cours / Montage",
        badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
        stepIndex: 2,
      };
    case "ready":
      return {
        label: "Prêt au retrait",
        badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
        stepIndex: 3,
      };
    case "completed":
      return {
        label: "Terminé",
        badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
        stepIndex: 3,
      };
    case "cancelled":
      return {
        label: "Annulé",
        badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
        stepIndex: 0,
      };
    case "reviewed":
    case "contacted":
      return {
        label: "Traité",
        badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
        stepIndex: 2,
      };
    case "new":
    case "pending":
    default:
      return {
        label: "En attente de confirmation",
        badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
        stepIndex: 0,
      };
  }
}
