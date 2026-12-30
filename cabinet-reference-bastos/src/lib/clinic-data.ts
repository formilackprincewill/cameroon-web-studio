export const BUSINESS_SLUG = "cabinet-reference-bastos";
export const BUSINESS_NAME = "Cabinet Dentaire La Référence Plus";
export const BUSINESS_SHORT_NAME = "La Référence Plus";
export const BUSINESS_LOCATION =
  "Carrefour Hôtel Azur (à côté de l'Ambassade de Chine), Bastos, Yaoundé";
export const BUSINESS_PHONE_DISPLAY = "+237 6 99 38 13 63";
export const BUSINESS_WHATSAPP_DIGITS = "237699381363";
export const SAMPLE_TRACKING_CODE = "CRP-2026-6701";

export type TreatmentCategoryId =
  | "bilan"
  | "esthetique"
  | "implantologie"
  | "orthodontie";

export interface TreatmentItem {
  id: string;
  category: TreatmentCategoryId;
  name: string;
  duration: string;
  priceXaf: number;
  priceNote?: string;
  badge?: string;
  description: string;
}

export interface TreatmentCategory {
  id: TreatmentCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  {
    id: "bilan",
    label: "Bilan & Prophylaxie",
    shortLabel: "Bilan & Prophylaxie",
    subtitle:
      "Diagnostic complet avec imagerie numérique haute définition et prophylaxie douce selon les normes européennes.",
  },
  {
    id: "esthetique",
    label: "Esthétique & Blanchiment",
    shortLabel: "Esthétique",
    subtitle:
      "Réhabilitation du sourire sur mesure : éclaircissement médical, facettes céramiques ultra-fines et composites esthétiques.",
  },
  {
    id: "implantologie",
    label: "Implantologie & Prothèses",
    shortLabel: "Implantologie",
    subtitle:
      "Implants en titane biocompatible, couronnes zircone CAD/CAM et réhabilitations prothétiques durables.",
  },
  {
    id: "orthodontie",
    label: "Orthodontie & Urgences",
    shortLabel: "Orthodontie & Urgences",
    subtitle:
      "Aligneurs transparents, orthodontie adulte & enfant, et prise en charge rapide des urgences dentaires à Bastos.",
  },
];

export const TREATMENTS: TreatmentItem[] = [
  // Bilan & Prophylaxie
  {
    id: "consultation-bilan-complet",
    category: "bilan",
    name: "Consultation & Bilan Bucco-Dentaire Complet",
    duration: "30 min",
    priceXaf: 15000,
    badge: "Recommandé",
    description:
      "Examen clinique complet, dépistage carieux et parodontal, radiographie rétro-alvéolaire et plan de traitement personnalisé.",
  },
  {
    id: "detartrage-polissage-airflow",
    category: "bilan",
    name: "Détartrage Ultrasonique & Polissage Prophylactique",
    duration: "45 min",
    priceXaf: 30000,
    badge: "Soin Phare",
    description:
      "Élimination douce du tartre supra et sous-gingival aux ultrasons suivie d'un aéropolissage anti-taches.",
  },
  {
    id: "soin-carie-composite",
    category: "bilan",
    name: "Traitement de Carie & Composite Esthétique",
    duration: "45 min",
    priceXaf: 35000,
    priceNote: "À partir de",
    description:
      "Restauration conservatrice biocompatible de teinte identique à l'émail naturel sous anesthésie locale indolore.",
  },
  {
    id: "traitement-endodontique",
    category: "bilan",
    name: "Traitement Endodontique (Dévitalisation Mécanisée)",
    duration: "60 min",
    priceXaf: 65000,
    priceNote: "À partir de",
    description:
      "Désinfection canalaire rotative sous contrôle radiographique numérique pour préserver la dent naturelle.",
  },

  // Esthétique & Blanchiment
  {
    id: "blanchiment-fauteuil-led",
    category: "esthetique",
    name: "Blanchiment Dentaire Médical au Fauteuil (LED)",
    duration: "60 min",
    priceXaf: 150000,
    badge: "Sourire Éclat",
    description:
      "Éclaircissement sécurisé sous contrôle du praticien avec protection gingivale et gel désensibilisant.",
  },
  {
    id: "facette-ceramique-emax",
    category: "esthetique",
    name: "Facette Céramique Esthétique (E-max)",
    duration: "2 séances",
    priceXaf: 250000,
    priceNote: "Par dent",
    badge: "Haute Esthétique",
    description:
      "Coquille en céramique ultra-fine façonnée sur mesure pour corriger teinte, forme et alignement du sourire.",
  },
  {
    id: "smile-design-consultation",
    category: "esthetique",
    name: "Étude Esthétique & Digital Smile Design",
    duration: "45 min",
    priceXaf: 40000,
    description:
      "Photographie clinique, analyse des proportions faciales et simulation prédictive de votre futur sourire.",
  },
  {
    id: "inlay-onlay-ceramique",
    category: "esthetique",
    name: "Inlay / Onlay Céramique Invisible",
    duration: "2 séances",
    priceXaf: 140000,
    description:
      "Reconstruction durable des dents postérieures fragilisées sans métal, respectant l'anatomie naturelle.",
  },

  // Implantologie & Prothèses
  {
    id: "bilan-implantaire-3d",
    category: "implantologie",
    name: "Bilan Implantaire & Planification Prothétique",
    duration: "45 min",
    priceXaf: 35000,
    description:
      "Évaluation osseuse complète, étude prothétique et devis détaillé pour remplacement d'une ou plusieurs dents.",
  },
  {
    id: "implant-dentaire-titane",
    category: "implantologie",
    name: "Pose d'Implant Dentaire Titane (Norme CE)",
    duration: "60 min",
    priceXaf: 550000,
    priceNote: "À partir de",
    badge: "Garantie Clinique",
    description:
      "Chirurgie implantaire en bloc aseptique avec implant en titane médical certifié et protocole atraumatique.",
  },
  {
    id: "couronne-zircone",
    category: "implantologie",
    name: "Couronne Tout-Céramique Zircone CAD/CAM",
    duration: "2 séances",
    priceXaf: 185000,
    badge: "Sans Métal",
    description:
      "Prothèse fixe ultra-résistante à la translucidité naturelle, usinée par ordinateur pour un ajustage micrométrique.",
  },
  {
    id: "bridge-prothese-amovible",
    category: "implantologie",
    name: "Prothèse Dentaire Confort (Stellite / Flexible)",
    duration: "3 séances",
    priceXaf: 160000,
    priceNote: "À partir de",
    description:
      "Réhabilitation prothétique légère, stable et esthétique assurant un confort masticatoire immédiat.",
  },

  // Orthodontie & Urgences
  {
    id: "bilan-orthodontique",
    category: "orthodontie",
    name: "Bilan Orthodontique & Empreintes",
    duration: "45 min",
    priceXaf: 30000,
    description:
      "Analyse de l'occlusion pour adultes et adolescents avec proposition multi-attaches ou aligneurs invisibles.",
  },
  {
    id: "aligneurs-transparents",
    category: "orthodontie",
    name: "Traitement par Aligneurs Transparents (Forfait Initial)",
    duration: "Suivi mensuel",
    priceXaf: 450000,
    priceNote: "À partir de",
    badge: "Discret",
    description:
      "Gouttières amovibles quasi invisibles conçues pour les diplomates, cadres et adultes exigeants.",
  },
  {
    id: "urgence-dentaire-bastos",
    category: "orthodontie",
    name: "Consultation d'Urgence & Soulagement Immédiat",
    duration: "30 min",
    priceXaf: 25000,
    badge: "Prioritaire",
    description:
      "Prise en charge rapide des douleurs aiguës, abcès, traumatismes ou descellements de couronnes.",
  },
  {
    id: "extraction-dentaire-atraumatique",
    category: "orthodontie",
    name: "Extraction Dentaire Atraumatique / Dent de Sagesse",
    duration: "40 min",
    priceXaf: 40000,
    priceNote: "À partir de",
    description:
      "Intervention douce sous anesthésie locale performante avec protocole de cicatrisation optimisé.",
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

export const PRIORITY_MODES = [
  {
    id: "standard",
    label: "Consultation Standard",
    description: "Créneau classique au cabinet",
  },
  {
    id: "diplomatic",
    label: "Accueil Diplomatique / VIP",
    description: "Discrétion renforcée & prise en charge dédiée",
  },
  {
    id: "urgent",
    label: "Urgence Dentaire",
    description: "Douleur aiguë, fracture ou gonflement",
  },
] as const;

export const INQUIRY_TOPICS = [
  "Convention Ambassade / Organisation Internationale",
  "Prise en Charge Assurance / Mutuelle Entreprise",
  "Urgence Dentaire / Douleur Aiguë",
  "Devis Implantologie ou Réhabilitation Esthétique",
  "Demande d'Information Générale",
] as const;

export function getTreatmentById(id: string): TreatmentItem | undefined {
  return TREATMENTS.find((item) => item.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function generateReferenceCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CRP-2026-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    message
  )}`;
}

export function getStatusLabelFr(status: string): string {
  switch (status) {
    case "pending":
      return "En attente de confirmation";
    case "confirmed":
      return "Rendez-vous confirmé";
    case "in_progress":
      return "Prise en charge en cours";
    case "ready":
      return "Dossier / Prothèse prêt(e)";
    case "completed":
      return "Soin terminé";
    case "cancelled":
      return "Annulé";
    default:
      return status;
  }
}
