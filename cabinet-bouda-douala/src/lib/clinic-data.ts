export const BUSINESS_NAME = "Cabinet Dentaire Bouda Seidou";
export const PRACTITIONER_NAME = "Dr Bouda Seidou";
export const BUSINESS_SLUG = "cabinet-bouda-douala";
export const BUSINESS_ADDRESS =
  "Immeuble Neuilly II, Boulevard de la Liberté / Avenue du Général de Gaulle, Akwa, Douala, Cameroun";
export const BUSINESS_SHORT_ADDRESS =
  "Immeuble Neuilly II, Bd de la Liberté / Av. Général de Gaulle, Akwa, Douala";
export const PHONE_PRIMARY = "+237 6 77 76 03 49";
export const PHONE_SECONDARY = "+237 6 96 00 01 11";
export const PHONE_PRIMARY_HREF = "tel:+237677760349";
export const PHONE_SECONDARY_HREF = "tel:+237696000111";
export const WHATSAPP_NUMBER = "237677760349";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const BUSINESS_HOURS =
  "Lun–Ven 08h00–18h00 | Sam 08h30–14h00 | Urgences dentaires sur appel";
export const DEMO_LOOKUP_CODE = "CBD-2026-7301";
export const DEMO_ADMIN_PIN = "2370";

export type TreatmentCategory =
  | "Tous"
  | "Prévention"
  | "Esthétique"
  | "Soins & Prothèses"
  | "Spécialités"
  | "Urgence";

export interface DentalTreatment {
  id: string;
  name: string;
  category: Exclude<TreatmentCategory, "Tous">;
  priceXaf: number;
  durationLabel: string;
  summary: string;
  protocol: string;
  badge?: string;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  "Tous",
  "Prévention",
  "Esthétique",
  "Soins & Prothèses",
  "Spécialités",
  "Urgence",
];

export const DENTAL_TREATMENTS: DentalTreatment[] = [
  {
    id: "bilan-detartrage",
    name: "Bilan & Détartrage",
    category: "Prévention",
    priceXaf: 25000,
    durationLabel: "45 min",
    summary:
      "Examen bucco-dentaire complet, détartrage ultrasonique doux et polissage prophylactique pour des gencives saines.",
    protocol: "Ultrasons haute précision + contrôle radiographique si requis",
    badge: "Recommandé 2x/an",
  },
  {
    id: "blanchiment-led",
    name: "Blanchiment Dentaire LED",
    category: "Esthétique",
    priceXaf: 75000,
    durationLabel: "60 min",
    summary:
      "Éclaircissement professionnel au fauteuil sous lampe LED froide avec gel protecteur d'émail pour un sourire lumineux.",
    protocol: "Protection gingivale intégrale + sérum désensibilisant",
    badge: "Sourire Éclat",
  },
  {
    id: "soins-conservateurs",
    name: "Soins Conservateurs / Caries",
    category: "Soins & Prothèses",
    priceXaf: 30000,
    durationLabel: "45 min",
    summary:
      "Traitement indolore des caries et restaurations esthétiques en composite nanohybride assorti à la teinte naturelle.",
    protocol: "Anesthésie locale douce + composite esthétique biocompatible",
  },
  {
    id: "prothese-couronne",
    name: "Prothèse & Couronne Céramique",
    category: "Soins & Prothèses",
    priceXaf: 120000,
    durationLabel: "60 min",
    summary:
      "Réhabilitation fonctionnelle et esthétique par couronnes céramo-métalliques ou tout-céramique sur mesure.",
    protocol: "Empreinte de précision + laboratoire prothétique certifié",
    badge: "Haute Précision",
  },
  {
    id: "implantologie-consultation",
    name: "Implantologie Consultation",
    category: "Spécialités",
    priceXaf: 40000,
    durationLabel: "45 min",
    summary:
      "Bilan implantaire approfondi, étude osseuse sur radiographie numérique et plan de traitement personnalisé.",
    protocol: "Imagerie numérique + devis détaillé transparent",
  },
  {
    id: "orthodontie",
    name: "Orthodontie Enfant/Adulte",
    category: "Spécialités",
    priceXaf: 35000,
    durationLabel: "45 min",
    summary:
      "Consultation d'alignement dentaire pour enfants, adolescents et adultes (bagues esthétiques ou aligneurs).",
    protocol: "Diagnostic occlusal complet + calendrier de suivi",
  },
  {
    id: "urgence-dentaire",
    name: "Urgence Dentaire",
    category: "Urgence",
    priceXaf: 20000,
    durationLabel: "30 min",
    summary:
      "Prise en charge rapide des douleurs aiguës, abcès, dents fracturées ou descellements de couronnes.",
    protocol: "Soulagement immédiat + radiographie ciblée sur place",
    badge: "Prioritaire",
  },
];

export const TIME_SLOTS = [
  "08:30",
  "09:30",
  "10:30",
  "11:30",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
] as const;

export const INSURANCE_PARTNERS = [
  "Activa Assurances",
  "Allianz Cameroun",
  "NSIA Assurances",
  "SAHAM / Sanlam",
  "AXA Cameroun",
  "ASCOMA",
  "Gras Savoye / WTW",
  "Mutuelles d'entreprises",
] as const;

export function getTreatmentById(id: string): DentalTreatment | undefined {
  return DENTAL_TREATMENTS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function generateAppointmentCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CBD-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
