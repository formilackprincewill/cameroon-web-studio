export type ServiceCategory =
  | "Tous"
  | "Médecine & Bilan"
  | "Mère & Enfant"
  | "Spécialités"
  | "Urgences & Entreprises";

export interface MedicalService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, "Tous">;
  priceXaf: number;
  duration: string;
  badge?: string;
  description: string;
  includes: string[];
}

export const CLINIC_INFO = {
  name: "Clinique Southia",
  fullName: "Clinique Southia — Garoua",
  slug: "clinique-southia-garoua",
  region: "Région du Nord, Cameroun",
  quarter: "Quartier Marouaré",
  address:
    "Quartier Marouaré (Rue de la Grande Mosquée), Garoua, Région du Nord, Cameroun",
  hours:
    "Ouvert 24h/24 et 7j/7 — Urgences, Hospitalisation & Consultations Spécialisées",
  shortHours: "Ouvert 24h/24 & 7j/7",
  phones: [
    { label: "Urgences & WhatsApp", display: "+237 6 96 54 90 70", href: "tel:+237696549070" },
    { label: "Accueil & Rendez-Vous", display: "+237 6 51 88 88 93", href: "tel:+237651888893" },
    { label: "Permanence Médicale", display: "+237 6 99 21 68 83", href: "tel:+237699216883" },
    { label: "Standard Fixe", display: "+237 2 22 27 21 33", href: "tel:+237222272133" },
  ],
  whatsappUrl: "https://wa.me/237696549070",
  whatsappNumber: "237696549070",
  demoLookupCode: "CSG-2027-8701",
  demoAdminPin: "2370",
} as const;

export const HERO_HIGHLIGHTS = [
  {
    title: "Urgences & Hospitalisation 24h/24",
    detail: "Équipe de garde permanente, chambres climatisées et soins intensifs",
  },
  {
    title: "Médecine Générale & Interne",
    detail: "Prise en charge complète des pathologies aiguës et chroniques",
  },
  {
    title: "Maternité & Pédiatrie",
    detail: "Suivi prénatal, accouchements sécurisés et suivi vaccinal infantile",
  },
  {
    title: "Laboratoire d'Analyses & Échographie",
    detail: "Biologie médicale rapide et imagerie diagnostique sur place",
  },
  {
    title: "Prise en Charge Assurances",
    detail: "Conventions assurances santé, mutuelles et médecine d'entreprise",
  },
] as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Tous",
  "Médecine & Bilan",
  "Mère & Enfant",
  "Spécialités",
  "Urgences & Entreprises",
];

export const MEDICAL_SERVICES: MedicalService[] = [
  {
    id: "medecine-generale-bilan",
    name: "Consultation Médecine Générale + Bilan Biologique",
    category: "Médecine & Bilan",
    priceXaf: 25000,
    duration: "45 min",
    badge: "Recommandé",
    description:
      "Examen clinique complet par un médecin généraliste associé à un bilan biologique essentiel au laboratoire de la clinique.",
    includes: [
      "Examen clinique approfondi & prise des constantes",
      "NFS, glycémie à jeun & bilan palustre",
      "Compte-rendu médical & ordonnance personnalisée",
    ],
  },
  {
    id: "medecine-generale",
    name: "Consultation Médecine Générale",
    category: "Médecine & Bilan",
    priceXaf: 10000,
    duration: "30 min",
    description:
      "Diagnostic, traitement et orientation médicale pour adultes et adolescents, disponible en consultation programmée ou sans rendez-vous.",
    includes: [
      "Prise de tension, température et saturation",
      "Évaluation clinique complète",
      "Suivi thérapeutique & certificat médical si requis",
    ],
  },
  {
    id: "pediatrie-vaccination",
    name: "Consultation Pédiatrie & Vaccination",
    category: "Mère & Enfant",
    priceXaf: 12000,
    duration: "30 min",
    description:
      "Suivi de croissance, prise en charge des affections infantiles et administration du calendrier vaccinal en toute sérénité.",
    includes: [
      "Contrôle staturo-pondéral & développement",
      "Conseils nutritionnels et prévention palustre",
      "Mise à jour du carnet de vaccination",
    ],
  },
  {
    id: "gynecologie-echographie",
    name: "Gynécologie & Échographie Prénatale",
    category: "Mère & Enfant",
    priceXaf: 20000,
    duration: "40 min",
    badge: "Maternité",
    description:
      "Consultation gynécologique spécialisée et échographie obstétricale haute précision pour le suivi harmonieux de votre grossesse.",
    includes: [
      "Examen gynécologique & obstétrical",
      "Échographie pelvienne ou prénatale avec clichés",
      "Plan de suivi maternité & préparation à l'accouchement",
    ],
  },
  {
    id: "cardiologie-tension",
    name: "Cardiologie & Suivi Tensionnel",
    category: "Spécialités",
    priceXaf: 18000,
    duration: "40 min",
    description:
      "Évaluation cardiovasculaire, dépistage et équilibre de l'hypertension artérielle avec suivi personnalisé au long cours.",
    includes: [
      "Bilan tensionnel et auscultation cardio-pulmonaire",
      "Évaluation des facteurs de risque cardiovasculaire",
      "Ajustement thérapeutique & hygiène de vie",
    ],
  },
  {
    id: "urgences-petite-chirurgie",
    name: "Soins d'Urgence & Petite Chirurgie",
    category: "Urgences & Entreprises",
    priceXaf: 15000,
    duration: "Prise en charge immédiate",
    badge: "24h/24",
    description:
      "Accueil prioritaire pour plaies, sutures, pansements complexes, perfusions et stabilisation médicale rapide jour et nuit.",
    includes: [
      "Triage immédiat & mise en observation",
      "Sutures, drainage ou pansement stérile",
      "Suivi post-soins & kit de contrôle",
    ],
  },
  {
    id: "visite-medicale-entreprise",
    name: "Visite Médicale d'Entreprise",
    category: "Urgences & Entreprises",
    priceXaf: 18000,
    duration: "35 min",
    description:
      "Visite d'embauche, bilan périodique annuel et certificat d'aptitude au poste pour les sociétés, ONG et institutions du Nord.",
    includes: [
      "Examen d'aptitude physique & visuelle",
      "Dépistage tensionnel et métabolique",
      "Certificat d'aptitude réglementaire signé",
    ],
  },
];

export const TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "14:00",
  "15:00",
  "16:00",
  "17:30",
  "Urgence (Garde 24h/24)",
];

export const INSURANCE_OPTIONS = [
  "Paiement Direct (Patient)",
  "Assurance Privée (Activa / AXA / Allianz / Saham / Chanas)",
  "Convention Entreprise / ONG",
  "Mutuelle de Santé",
];

export const INQUIRY_SUBJECTS = [
  "Convention Assurance Santé",
  "Partenariat & Médecine d'Entreprise",
  "Demande de Devis Hospitalisation / Maternité",
  "Renseignement Laboratoire & Échographie",
  "Autre Demande Médicale",
];

export function getServiceById(id: string): MedicalService | undefined {
  return MEDICAL_SERVICES.find((service) => service.id === id);
}

export function formatXAF(amount: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(Math.round(amount))} FCFA`;
}

export function formatDateFr(dateStr?: string | null): string {
  if (!dateStr) return "—";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function formatStatusLabel(status?: string | null): string {
  switch ((status ?? "").toLowerCase()) {
    case "pending":
      return "En attente";
    case "confirmed":
      return "Confirmé";
    case "checked_in":
      return "Patient admis";
    case "completed":
      return "Terminé";
    case "cancelled":
      return "Annulé";
    case "new":
      return "Nouvelle";
    case "contacted":
      return "Contactée";
    case "resolved":
      return "Traitée";
    default:
      return status || "En attente";
  }
}

export function getStatusBadgeClass(status?: string | null): string {
  switch ((status ?? "").toLowerCase()) {
    case "confirmed":
    case "resolved":
      return "bg-emerald-50 text-emerald-800 border-emerald-200";
    case "checked_in":
    case "contacted":
      return "bg-sky-50 text-sky-800 border-sky-200";
    case "completed":
      return "bg-slate-100 text-slate-800 border-slate-300";
    case "cancelled":
      return "bg-rose-50 text-rose-800 border-rose-200";
    case "pending":
    case "new":
    default:
      return "bg-amber-50 text-amber-800 border-amber-200";
  }
}

export function buildWhatsAppBookingUrl(params: {
  referenceCode: string;
  patientName: string;
  serviceName: string;
  date: string;
  time: string;
  amountXaf: number;
}): string {
  const text = [
    `Bonjour Clinique Southia Garoua,`,
    `Je viens de prendre rendez-vous en ligne :`,
    `• Code dossier : ${params.referenceCode}`,
    `• Patient : ${params.patientName}`,
    `• Service : ${params.serviceName}`,
    `• Date & Heure : ${params.date} à ${params.time}`,
    `• Tarif indicatif : ${formatXAF(params.amountXaf)}`,
    `Merci de confirmer ma prise en charge.`,
  ].join("\n");

  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
