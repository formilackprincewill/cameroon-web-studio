export const BUSINESS_NAME = "Centre Médical le Samaritain";
export const BUSINESS_SLUG = "centre-samaritain-douala";
export const BUSINESS_ADDRESS =
  "Logpom (Carrefour Menuiserie / Carrefour Bassong), Douala, Cameroun";
export const BUSINESS_SHORT_ADDRESS = "Logpom, Douala";
export const BUSINESS_PHONES = [
  { display: "+237 6 99 80 72 33", href: "tel:+237699807233", label: "Urgences & Accueil" },
  { display: "+237 6 75 57 48 72", href: "tel:+237675574872", label: "Permanence Médicale" },
  { display: "+237 6 99 93 44 02", href: "tel:+237699934402", label: "Administration & Assurances" },
] as const;

export const WHATSAPP_NUMBER = "237699807233";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const HOURS_EMERGENCY = "Urgences & Hospitalisation 24h/24, 7j/7";
export const HOURS_CONSULTATIONS =
  "Consultations Spécialisées : Lun – Sam, 07h30 – 19h00";

export const DEMO_LOOKUP_CODE = "CMS-2027-7701";
export const DEMO_ADMIN_PIN = "2370";

export type MedicalDepartment =
  | "Tous"
  | "Médecine Générale"
  | "Laboratoire"
  | "Maternité & Pédiatrie"
  | "Soins & Urgences"
  | "Entreprises";

export interface MedicalService {
  id: string;
  name: string;
  department: Exclude<MedicalDepartment, "Tous">;
  priceXaf: number;
  durationLabel: string;
  description: string;
  badge?: string;
}

export const DEPARTMENTS: MedicalDepartment[] = [
  "Tous",
  "Médecine Générale",
  "Laboratoire",
  "Maternité & Pédiatrie",
  "Soins & Urgences",
  "Entreprises",
];

export const MEDICAL_SERVICES: MedicalService[] = [
  {
    id: "consultation-medecine-generale",
    name: "Consultation Médecine Générale",
    department: "Médecine Générale",
    priceXaf: 10000,
    durationLabel: "30 min",
    description:
      "Bilan clinique complet, diagnostic, prescription médicale et orientation personnalisée pour adultes et seniors.",
    badge: "Le plus demandé",
  },
  {
    id: "bilan-biologique-complet",
    name: "Bilan Biologique Complet",
    department: "Laboratoire",
    priceXaf: 25000,
    durationLabel: "Résultats sous 24h",
    description:
      "Hémogramme (NFS), glycémie à jeun, bilan rénal, hépatique et lipidique réalisés sur notre plateau technique moderne.",
    badge: "Laboratoire intégré",
  },
  {
    id: "consultation-pediatrie-vaccination",
    name: "Consultation Pédiatrie & Vaccination",
    department: "Maternité & Pédiatrie",
    priceXaf: 12000,
    durationLabel: "30 min",
    description:
      "Suivi de croissance du nourrisson et de l'enfant, calendrier vaccinal, prise en charge des fièvres et infections pédiatriques.",
  },
  {
    id: "suivi-prenatal-echographie",
    name: "Suivi Prénatal & Échographie",
    department: "Maternité & Pédiatrie",
    priceXaf: 20000,
    durationLabel: "45 min",
    description:
      "Consultation prénatale attentive avec échographie obstétricale, contrôle de vitalité fœtale et préparation à l'accouchement.",
    badge: "Maternité 24h/24",
  },
  {
    id: "consultation-gynecologie-obstetrique",
    name: "Consultation Gynécologie-Obstétrique",
    department: "Maternité & Pédiatrie",
    priceXaf: 15000,
    durationLabel: "35 min",
    description:
      "Suivi gynécologique complet, dépistage, contraception, bilan de fertilité et accompagnement de la santé féminine.",
  },
  {
    id: "soins-infirmiers-pansements",
    name: "Soins Infirmiers & Pansements",
    department: "Soins & Urgences",
    priceXaf: 8000,
    durationLabel: "20 – 30 min",
    description:
      "Injections, perfusions, pansements stériles post-opératoires, prise de tension et glycémie capillaire par nos infirmiers diplômés.",
  },
  {
    id: "visite-medicale-entreprise",
    name: "Visite Médicale d'Entreprise",
    department: "Entreprises",
    priceXaf: 18000,
    durationLabel: "40 min",
    description:
      "Certificat d'aptitude à l'embauche, visites périodiques annuelles et bilans de santé pour collaborateurs d'entreprises à Douala.",
  },
];

export const TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
] as const;

export const ACCEPTED_INSURANCES = [
  "AXA Assurances Cameroun",
  "Allianz Cameroun",
  "ACTIVA Assurances",
  "NSIA Assurances",
  "SAAR Assurances",
  "ASCOMA / Gras Savoye",
  "Mutuelles d'Entreprises",
] as const;

export function getServiceById(id: string): MedicalService | undefined {
  return MEDICAL_SERVICES.find((service) => service.id === id);
}

export function formatXaf(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;
}

export function generateAppointmentCode(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `CMS-2027-${randomDigits}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
