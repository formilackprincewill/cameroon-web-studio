export const BUSINESS_NAME = "Clinique Riverside Medical Center";
export const BUSINESS_SHORT_NAME = "Riverside Medical Center";
export const BUSINESS_SLUG = "riverside-medical-douala";
export const BUSINESS_ADDRESS =
  "Bonamoussadi — Quartier Mbanya, lieu-dit Sable / Entrée Mboa (BP 4126), Douala, Cameroun";
export const PHONE_PRIMARY = "+237 6 96 75 61 94";
export const PHONE_SECONDARY = "+237 2 33 47 87 32";
export const WHATSAPP_NUMBER = "237696756194";
export const HOURS_EMERGENCY = "Urgences & Hospitalisation 24h/24, 7j/7";
export const HOURS_CONSULTATIONS = "Consultations Lun–Sam 07h30–19h00";
export const DEMO_LOOKUP_CODE = "RMC-2027-7901";
export const DEMO_ADMIN_PIN = "2370";

export type ServiceCategory =
  | "tous"
  | "medecine"
  | "specialites"
  | "femme-enfant"
  | "diagnostic";

export interface MedicalService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, "tous">;
  categoryLabel: string;
  priceXaf: number;
  duration: string;
  department: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: "tous", label: "Tous les pôles" },
  { id: "medecine", label: "Médecine & Bilan" },
  { id: "femme-enfant", label: "Femme & Enfant" },
  { id: "specialites", label: "Spécialités" },
  { id: "diagnostic", label: "Diagnostic & Corporate" },
];

export const MEDICAL_SERVICES: MedicalService[] = [
  {
    id: "bilan-sante-complet",
    name: "Bilan de Santé Complet + Médecine Interne",
    category: "medecine",
    categoryLabel: "Médecine & Bilan",
    priceXaf: 30000,
    duration: "60 min",
    department: "Pôle Médecine Interne",
    description:
      "Évaluation clinique approfondie par un médecin interniste, dépistage métabolique et synthèse personnalisée de prévention.",
    highlights: ["Examen clinique complet", "Interprétation biologique", "Plan de suivi annuel"],
    featured: true,
  },
  {
    id: "medecine-generale",
    name: "Consultation Médecine Générale",
    category: "medecine",
    categoryLabel: "Médecine & Bilan",
    priceXaf: 12000,
    duration: "30 min",
    department: "Consultations Externes",
    description:
      "Prise en charge rapide des pathologies aiguës, suivi des maladies chroniques, renouvellement d'ordonnance et orientation spécialisée.",
    highlights: ["Prise de constantes", "Diagnostic & ordonnance", "Suivi dossier patient"],
  },
  {
    id: "pediatrie-suivi",
    name: "Consultation Pédiatrie & Suivi Enfant",
    category: "femme-enfant",
    categoryLabel: "Femme & Enfant",
    priceXaf: 15000,
    duration: "35 min",
    department: "Pôle Pédiatrie",
    description:
      "Suivi de croissance du nourrisson et de l'enfant, calendrier vaccinal, urgences fébriles et accompagnement nutritionnel.",
    highlights: ["Courbe de croissance", "Calendrier vaccinal", "Accueil pédiatrique dédié"],
  },
  {
    id: "gynecologie-echographie",
    name: "Gynécologie & Échographie",
    category: "femme-enfant",
    categoryLabel: "Femme & Enfant",
    priceXaf: 22000,
    duration: "45 min",
    department: "Pôle Mère & Femme",
    description:
      "Consultation gynécologique, suivi prénatal, échographie pelvienne ou obstétricale haute définition et dépistage préventif.",
    highlights: ["Échographie sur place", "Suivi grossesse", "Confidentialité absolue"],
    featured: true,
  },
  {
    id: "laboratoire-analyses",
    name: "Laboratoire & Analyses Biologiques",
    category: "diagnostic",
    categoryLabel: "Diagnostic & Corporate",
    priceXaf: 18000,
    duration: "25 min",
    department: "Laboratoire 24h/24",
    description:
      "Prélèvements hématologiques, biochimiques, parasitologiques et sérologiques avec résultats fiables disponibles rapidement.",
    highlights: ["Prélèvement doux", "Automates certifiés", "Résultats rapides"],
  },
  {
    id: "cardiologie-ecg",
    name: "Cardiologie & ECG",
    category: "specialites",
    categoryLabel: "Spécialités",
    priceXaf: 25000,
    duration: "45 min",
    department: "Pôle Cardiologie",
    description:
      "Bilan cardiovasculaire complet, électrocardiogramme de repos, prise en charge de l'hypertension artérielle et suivi rythmologique.",
    highlights: ["ECG 12 dérivations", "Bilan tensionnel", "Avis cardiologique"],
  },
  {
    id: "visite-corporate",
    name: "Visite Médicale Corporate",
    category: "diagnostic",
    categoryLabel: "Diagnostic & Corporate",
    priceXaf: 20000,
    duration: "40 min",
    department: "Santé au Travail",
    description:
      "Visite d'embauche, certificat d'aptitude au poste et bilan périodique pour dirigeants, collaborateurs et entreprises de Douala.",
    highlights: ["Certificat d'aptitude", "Facturation entreprise", "Créneaux prioritaires"],
  },
];

export const CONSULTATION_MODES = [
  { value: "consultation_cabinet", label: "Consultation en clinique (Bonamoussadi)" },
  { value: "bilan_preventif", label: "Bilan de santé / Prélèvement à jeun" },
  { value: "suivi_assurance", label: "Prise en charge Assurance / Mutuelle" },
  { value: "visite_entreprise", label: "Visite Médicale Corporate / Entreprise" },
] as const;

export const INSURANCE_PROVIDERS = [
  "Paiement direct (Espèces / OM / MoMo)",
  "Activa Assurances",
  "Allianz Cameroun",
  "AXA Cameroun",
  "NSIA Assurances",
  "SAAR Assurances",
  "Sanlam / Saham",
  "ASCOMA / Gras Savoye",
  "Convention Entreprise / Autre",
] as const;

export const TIME_SLOTS = [
  "07:30",
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "13:30",
  "14:30",
  "15:30",
  "16:30",
  "17:30",
  "18:30",
] as const;

export function getServiceById(id: string): MedicalService | undefined {
  return MEDICAL_SERVICES.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `RMC-2027-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
