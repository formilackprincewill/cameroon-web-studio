export const BUSINESS_SLUG = "cabinet-etoa-meki";
export const BUSINESS_NAME = "Cabinet Dentaire d'Etoa-Meki";
export const BUSINESS_SHORT_NAME = "Cabinet d'Etoa-Meki";
export const BUSINESS_ADDRESS =
  "Face Supermarché Mahima, Rue Joseph Essono Mballa (Elig-Essono / Etoa-Meki), Yaoundé, Cameroun";
export const BUSINESS_PHONE_MOBILE = "+237 6 99 99 71 63";
export const BUSINESS_PHONE_LANDLINE = "+237 2 22 21 39 20";
export const BUSINESS_WHATSAPP_NUMBER = "237699997163";
export const BUSINESS_EMAIL = "jawoukeng@yahoo.com";
export const SAMPLE_TRACKING_CODE = "CDE-2026-6501";

export type TreatmentCategoryId =
  | "consultations"
  | "conservateurs"
  | "esthetique"
  | "protheses";

export interface TreatmentItem {
  id: string;
  category: TreatmentCategoryId;
  name: string;
  subtitle: string;
  duration: string;
  priceXaf: number;
  priceNote?: string;
  featured?: boolean;
}

export interface TreatmentCategory {
  id: TreatmentCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    id: "consultations",
    label: "Consultations & Détartrage",
    shortLabel: "Consultations",
    description:
      "Bilan bucco-dentaire complet, radiographie rétro-alvéolaire et prophylaxie douce par ultrasons.",
  },
  {
    id: "conservateurs",
    label: "Soins Conservateurs & Urgences",
    shortLabel: "Soins & Urgences",
    description:
      "Prise en charge rapide des douleurs, traitement des caries esthétiques et endodontie de précision.",
  },
  {
    id: "esthetique",
    label: "Esthétique & Blanchiment",
    shortLabel: "Esthétique",
    description:
      "Éclaircissement dentaire encadré, facettes composites et harmonisation naturelle du sourire.",
  },
  {
    id: "protheses",
    label: "Prothèses, Couronnes & Orthodontie",
    shortLabel: "Prothèses & Ortho",
    description:
      "Réhabilitation fonctionnelle durable : couronnes céramo-métalliques, zircone, appareils amovibles et alignement.",
  },
];

export const TREATMENTS: TreatmentItem[] = [
  // 1. Consultations & Détartrage
  {
    id: "consultation-bilan",
    category: "consultations",
    name: "Consultation & Bilan Bucco-Dentaire",
    subtitle:
      "Examen clinique complet, plan de traitement personnalisé et devis clair.",
    duration: "30 min",
    priceXaf: 10000,
    featured: true,
  },
  {
    id: "detartrage-polissage",
    category: "consultations",
    name: "Détartrage Ultrasons & Polissage",
    subtitle:
      "Élimination douce du tartre supra-gingival, polissage fluoré et conseils d'hygiène.",
    duration: "45 min",
    priceXaf: 25000,
    featured: true,
  },
  {
    id: "bilan-pediatrique",
    category: "consultations",
    name: "Consultation Pédodontique (Enfant)",
    subtitle:
      "Accueil rassurant des enfants, dépistage précoce et scellement préventif des sillons.",
    duration: "30 min",
    priceXaf: 10000,
  },
  {
    id: "radiographie-retro",
    category: "consultations",
    name: "Radiographie Rétro-Alvéolaire",
    subtitle:
      "Cliché numérique de diagnostic ciblé pour évaluer racines et tissus osseux.",
    duration: "15 min",
    priceXaf: 5000,
  },

  // 2. Soins Conservateurs & Urgences
  {
    id: "urgence-douleur",
    category: "conservateurs",
    name: "Consultation d'Urgence & Soulagement",
    subtitle:
      "Prise en charge prioritaire des rages de dents, abcès, traumatismes ou pansements sédatifs.",
    duration: "30 min",
    priceXaf: 15000,
    featured: true,
  },
  {
    id: "soin-carie-composite",
    category: "conservateurs",
    name: "Traitement de Carie (Composite Esthétique)",
    subtitle:
      "Éviction carieuse sous anesthésie locale indolore et restauration teinte naturelle.",
    duration: "45 min",
    priceXaf: 25000,
    priceNote: "à partir de",
  },
  {
    id: "devitalisation-endodontie",
    category: "conservateurs",
    name: "Dévitalisation / Traitement Canalaire",
    subtitle:
      "Désinfection complète des canaux radiculaires et obturation hermétique.",
    duration: "60 min",
    priceXaf: 45000,
    priceNote: "à partir de",
  },
  {
    id: "extraction-dentaire",
    category: "conservateurs",
    name: "Extraction Dentaire Atraumatique",
    subtitle:
      "Extraction simple sous anesthésie locale moderne avec suivi post-opératoire.",
    duration: "30 min",
    priceXaf: 20000,
    priceNote: "à partir de",
  },

  // 3. Esthétique & Blanchiment
  {
    id: "blanchiment-fauteuil",
    category: "esthetique",
    name: "Blanchiment Dentaire au Fauteuil",
    subtitle:
      "Éclaircissement sécurisé sous protection gingivale pour un sourire lumineux en une séance.",
    duration: "60 min",
    priceXaf: 85000,
    featured: true,
  },
  {
    id: "blanchiment-gouttieres",
    category: "esthetique",
    name: "Kit Éclaircissement sur Mesure",
    subtitle:
      "Empreintes personnalisées, gouttières thermoformées et gel professionnel encadré.",
    duration: "45 min",
    priceXaf: 70000,
  },
  {
    id: "facette-composite",
    category: "esthetique",
    name: "Facette Esthétique en Composite",
    subtitle:
      "Correction de forme, diastème ou dyschromie par stratification directe.",
    duration: "60 min",
    priceXaf: 55000,
    priceNote: "par dent",
  },
  {
    id: "aeropolissage-eclat",
    category: "esthetique",
    name: "Aéropolissage & Détachage Éclat",
    subtitle:
      "Élimination en douceur des taches de café, thé et tabac sans agresser l'émail.",
    duration: "35 min",
    priceXaf: 30000,
  },

  // 4. Prothèses, Couronnes & Orthodontie
  {
    id: "couronne-ceramo",
    category: "protheses",
    name: "Couronne Céramo-Métallique",
    subtitle:
      "Restauration fixe robuste et esthétique pour dent fragilisée ou dévitalisée.",
    duration: "2 séances",
    priceXaf: 150000,
    priceNote: "à partir de",
    featured: true,
  },
  {
    id: "couronne-zircone",
    category: "protheses",
    name: "Couronne Tout-Céramique / Zircone",
    subtitle:
      "Biocompatibilité optimale et rendu translucide naturel pour le secteur antérieur.",
    duration: "2 séances",
    priceXaf: 220000,
    priceNote: "à partir de",
  },
  {
    id: "prothese-amovible",
    category: "protheses",
    name: "Prothèse Amovible Partielle / Résine",
    subtitle:
      "Remplacement confortable d'une ou plusieurs dents manquantes avec essayage clinique.",
    duration: "Sur mesure",
    priceXaf: 90000,
    priceNote: "à partir de",
  },
  {
    id: "bilan-orthodontique",
    category: "protheses",
    name: "Bilan & Plan Orthodontique",
    subtitle:
      "Étude d'alignement pour adolescents et adultes (bagues classiques ou aligneurs).",
    duration: "45 min",
    priceXaf: 20000,
    priceNote: "bilan initial",
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

export const PATIENT_TYPES = [
  { id: "nouveau", label: "Nouveau patient" },
  { id: "suivi", label: "Patient déjà suivi au cabinet" },
  { id: "enfant", label: "Enfant / Pédodontie" },
  { id: "urgence", label: "Urgence dentaire" },
] as const;

export const INQUIRY_TOPICS = [
  "Urgence dentaire / Douleur aiguë",
  "Prise en charge Assurance / Mutuelle",
  "Demande de devis (Prothèse, Couronne, Ortho)",
  "Information sur les soins & horaires",
] as const;

export const STATUS_META: Record<
  string,
  { label: string; badgeClass: string; description: string; step: number }
> = {
  pending: {
    label: "Demande enregistrée",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    description:
      "Votre demande de rendez-vous est bien reçue par le secrétariat d'Etoa-Meki et en cours de validation.",
    step: 1,
  },
  confirmed: {
    label: "Rendez-vous confirmé",
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    description:
      "Votre créneau au fauteuil est confirmé. Merci de vous présenter 10 minutes avant l'heure prévue.",
    step: 2,
  },
  in_progress: {
    label: "En consultation",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    description:
      "Prise en charge clinique en cours au Cabinet Dentaire d'Etoa-Meki.",
    step: 3,
  },
  completed: {
    label: "Soin terminé",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    description:
      "Séance effectuée avec succès. N'hésitez pas à nous contacter pour tout suivi post-opératoire.",
    step: 4,
  },
  cancelled: {
    label: "Annulé / Reporté",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    description:
      "Ce rendez-vous a été annulé ou reporté. Contactez le cabinet pour fixer une nouvelle date.",
    step: 0,
  },
};

export function getTreatmentById(id: string): TreatmentItem | undefined {
  return TREATMENTS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${Math.round(amount).toLocaleString("fr-FR")} FCFA`;
}

export function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `CDE-2026-${num}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
