export const BUSINESS_SLUG = "hillcrest-clinic" as const;
export const BUSINESS_NAME = "Hillcrest Group Clinic";
export const BUSINESS_LOCATION = "Limbe, Fako Division, South West Region, Cameroon";
export const DEMO_TRACKING_CODE = "HGC-2026-5901";

export const CLINIC_PHONES = [
  {
    label: "Primary Reception & WhatsApp",
    display: "+237 6 79 82 18 36",
    tel: "+237679821836",
    whatsapp: "237679821836",
  },
  {
    label: "24/7 Urgent Care & Triage",
    display: "+237 6 53 86 03 61",
    tel: "+237653860361",
    whatsapp: "237653860361",
  },
  {
    label: "Laboratory & Corporate Desk",
    display: "+237 6 53 86 03 33",
    tel: "+237653860333",
    whatsapp: "237653860333",
  },
] as const;

export type DepartmentTabId =
  | "general-specialist"
  | "laboratory-diagnostics"
  | "maternity-pediatrics"
  | "corporate-executive";

export interface ClinicalService {
  id: string;
  departmentId: DepartmentTabId;
  departmentLabel: string;
  name: string;
  feeXaf: number;
  durationOrTurnaround: string;
  summary: string;
  highlights: string[];
  badge?: string;
  recordKind: "consultation" | "laboratory" | "maternity" | "screening";
}

export interface DepartmentTab {
  id: DepartmentTabId;
  shortLabel: string;
  title: string;
  subtitle: string;
  leadStatement: string;
}

export const DEPARTMENT_TABS: DepartmentTab[] = [
  {
    id: "general-specialist",
    shortLabel: "General & Specialist",
    title: "General & Specialist Medicine",
    subtitle: "Outpatient consultations, chronic disease management & 24/7 urgent triage",
    leadStatement:
      "Evidence-based internal medicine, family care, and specialist referrals delivered with minimal wait times in Limbe.",
  },
  {
    id: "laboratory-diagnostics",
    shortLabel: "Lab & Diagnostics",
    title: "Laboratory & Diagnostics",
    subtitle: "Automated hematology, clinical chemistry, microbiology & imaging",
    leadStatement:
      "Same-day quality-controlled diagnostic panels with verified lab reports ready for clinical decision-making.",
  },
  {
    id: "maternity-pediatrics",
    shortLabel: "Maternity & Pediatrics",
    title: "Maternity & Pediatric Care",
    subtitle: "Antenatal clinics, ultrasound monitoring, child wellness & immunization",
    leadStatement:
      "Compassionate, continuous care for expectant mothers, newborns, and growing children across Fako Division.",
  },
  {
    id: "corporate-executive",
    shortLabel: "Corporate & Executive",
    title: "Corporate & Executive Health Checks",
    subtitle: "Comprehensive preventive screenings, pre-employment & industrial fitness",
    leadStatement:
      "Tailored medical checkups for maritime, oil & gas, banking, and corporate teams operating in Limbe and the South West.",
  },
];

export const CLINICAL_SERVICES: ClinicalService[] = [
  // 1. General & Specialist Medicine
  {
    id: "gen-consultation",
    departmentId: "general-specialist",
    departmentLabel: "General & Specialist Medicine",
    name: "General Practitioner Consultation",
    feeXaf: 10000,
    durationOrTurnaround: "30 mins · Same-day",
    summary:
      "Comprehensive clinical history, vital signs assessment, diagnosis, and tailored treatment plan with an attending physician.",
    highlights: ["Full vitals & physical exam", "Prescription & follow-up plan", "Digital visit summary"],
    badge: "Most Booked",
    recordKind: "consultation",
  },
  {
    id: "specialist-internal-med",
    departmentId: "general-specialist",
    departmentLabel: "General & Specialist Medicine",
    name: "Specialist Consultation (Internal Medicine / Cardio)",
    feeXaf: 20000,
    durationOrTurnaround: "45 mins · By appointment",
    summary:
      "Focused evaluation for hypertension, diabetes, cardiovascular risk, respiratory illness, and complex chronic conditions.",
    highlights: ["Hypertension & diabetes care", "Resting ECG review option", "Long-term management protocol"],
    recordKind: "consultation",
  },
  {
    id: "urgent-care-triage",
    departmentId: "general-specialist",
    departmentLabel: "General & Specialist Medicine",
    name: "24/7 Urgent Care & Acute Stabilization",
    feeXaf: 15000,
    durationOrTurnaround: "Immediate · 24/7",
    summary:
      "Rapid physician triage, IV fluid therapy, wound dressing, nebulization, and acute fever/malaria stabilization.",
    highlights: ["Immediate nurse & doctor triage", "On-site observation bay", "Direct lab fast-track"],
    badge: "24/7 Open",
    recordKind: "consultation",
  },
  {
    id: "chronic-care-followup",
    departmentId: "general-specialist",
    departmentLabel: "General & Specialist Medicine",
    name: "Hypertension & Diabetes Review Clinic",
    feeXaf: 12000,
    durationOrTurnaround: "30 mins · Includes BP & Glucose",
    summary:
      "Structured follow-up for patients managing blood pressure or blood sugar, including medication titration and lifestyle coaching.",
    highlights: ["Random/fasting blood glucose", "Blood pressure trend check", "Medication reconciliation"],
    recordKind: "consultation",
  },

  // 2. Laboratory & Diagnostics
  {
    id: "lab-malaria-typhoid-cbc",
    departmentId: "laboratory-diagnostics",
    departmentLabel: "Laboratory & Diagnostics",
    name: "Fever & Infection Panel (Malaria, Widal & CBC)",
    feeXaf: 12500,
    durationOrTurnaround: "Results in 90 mins",
    summary:
      "Gold-standard microscopy for malaria parasites, complete blood count (FBC), and enteric fever screening.",
    highlights: ["Thick & thin blood film", "Automated 5-part CBC", "Verified lab sign-off"],
    badge: "Rapid Turnaround",
    recordKind: "laboratory",
  },
  {
    id: "lab-metabolic-panel",
    departmentId: "laboratory-diagnostics",
    departmentLabel: "Laboratory & Diagnostics",
    name: "Comprehensive Liver, Kidney & Lipid Panel",
    feeXaf: 28000,
    durationOrTurnaround: "Results same day",
    summary:
      "Complete biochemical screen covering ALT/AST, creatinine, urea, uric acid, fasting glucose, and full cholesterol profile.",
    highlights: ["Renal & hepatic function", "HDL / LDL / Triglycerides", "Fasting blood glucose"],
    recordKind: "laboratory",
  },
  {
    id: "lab-ultrasound-scan",
    departmentId: "laboratory-diagnostics",
    departmentLabel: "Laboratory & Diagnostics",
    name: "Abdominal / Pelvic Diagnostic Ultrasound",
    feeXaf: 18000,
    durationOrTurnaround: "30 mins · Printed report",
    summary:
      "High-resolution ultrasound imaging for abdominal organs, renal tract, or pelvic evaluation with immediate clinician report.",
    highlights: ["High-definition imaging", "Immediate written report", "Physician review ready"],
    recordKind: "laboratory",
  },
  {
    id: "lab-cardiac-ecg",
    departmentId: "laboratory-diagnostics",
    departmentLabel: "Laboratory & Diagnostics",
    name: "12-Lead Electrocardiogram (ECG) & Cardiac Risk",
    feeXaf: 15000,
    durationOrTurnaround: "20 mins · Physician read",
    summary:
      "Resting 12-lead ECG tracing with rhythm analysis and blood pressure profiling for chest discomfort or pre-op clearance.",
    highlights: ["12-lead digital tracing", "Physician interpretation", "Pre-surgical clearance"],
    recordKind: "laboratory",
  },

  // 3. Maternity & Pediatric Care
  {
    id: "mat-antenatal-visit",
    departmentId: "maternity-pediatrics",
    departmentLabel: "Maternity & Pediatric Care",
    name: "Antenatal Clinic (ANC) & Obstetric Scan",
    feeXaf: 22000,
    durationOrTurnaround: "45 mins · Full maternal check",
    summary:
      "Routine pregnancy monitoring, fetal growth ultrasound, maternal blood pressure, urine protein screen, and nutritional guidance.",
    highlights: ["Obstetric ultrasound included", "Fetal heart & growth check", "Dedicated midwife & doctor"],
    badge: "Maternal Favorite",
    recordKind: "maternity",
  },
  {
    id: "ped-consultation",
    departmentId: "maternity-pediatrics",
    departmentLabel: "Maternity & Pediatric Care",
    name: "Pediatric Consultation & Child Wellness Check",
    feeXaf: 12000,
    durationOrTurnaround: "30 mins · Ages 0–16",
    summary:
      "Gentle, child-focused clinical assessment for acute pediatric illnesses, growth milestones, nutrition, and developmental tracking.",
    highlights: ["Weight & growth percentile", "Acute fever & respiratory care", "Parent care guidance"],
    recordKind: "maternity",
  },
  {
    id: "ped-immunization",
    departmentId: "maternity-pediatrics",
    departmentLabel: "Maternity & Pediatric Care",
    name: "Child Immunization & Vaccination Review",
    feeXaf: 10000,
    durationOrTurnaround: "20 mins · Cold-chain verified",
    summary:
      "Scheduled childhood vaccinations with strict cold-chain integrity, immunization card updates, and post-vaccine monitoring.",
    highlights: ["WHO-schedule compliant", "Updated vaccination booklet", "Nurse-led follow-up"],
    recordKind: "maternity",
  },
  {
    id: "mat-postnatal-pack",
    departmentId: "maternity-pediatrics",
    departmentLabel: "Maternity & Pediatric Care",
    name: "Postnatal Mother & Newborn Review",
    feeXaf: 16000,
    durationOrTurnaround: "40 mins · Mother + Baby",
    summary:
      "Dual clinical review covering maternal recovery, lactation support, newborn jaundice check, and umbilical healing.",
    highlights: ["Maternal recovery assessment", "Newborn weight & jaundice check", "Breastfeeding counseling"],
    recordKind: "maternity",
  },

  // 4. Corporate & Executive Health Checks
  {
    id: "corp-pre-employment",
    departmentId: "corporate-executive",
    departmentLabel: "Corporate & Executive Health Checks",
    name: "Pre-Employment & Fitness-to-Work Medical",
    feeXaf: 35000,
    durationOrTurnaround: "2 hours · Certificate same day",
    summary:
      "Standard occupational fitness exam including physical assessment, visual acuity, CBC, urinalysis, and stamped medical certificate.",
    highlights: ["Stamped fitness certificate", "Core lab & vision screen", "Accepted by regional employers"],
    badge: "Fast Certificate",
    recordKind: "screening",
  },
  {
    id: "corp-executive-wellness",
    departmentId: "corporate-executive",
    departmentLabel: "Corporate & Executive Health Checks",
    name: "Executive Comprehensive Health Screening",
    feeXaf: 75000,
    durationOrTurnaround: "Half-day · Full dossier",
    summary:
      "In-depth preventive package: specialist consult, 12-lead ECG, abdominal ultrasound, liver/kidney/lipid panel, HbA1c, and PSA/thyroid add-ons.",
    highlights: ["Full metabolic & cardiac workup", "Abdominal ultrasound & ECG", "Bound executive medical report"],
    badge: "Comprehensive",
    recordKind: "screening",
  },
  {
    id: "corp-maritime-offshore",
    departmentId: "corporate-executive",
    departmentLabel: "Corporate & Executive Health Checks",
    name: "Maritime, Oil & Gas Industrial Medical",
    feeXaf: 55000,
    durationOrTurnaround: "3 hours · Limbe port & refinery",
    summary:
      "Tailored occupational clearance for coastal engineering, SONARA-corridor contractors, and maritime crew.",
    highlights: ["Audiometry & vision screening", "Drug/alcohol & cardiac check", "Priority corporate billing"],
    recordKind: "screening",
  },
  {
    id: "corp-annual-group",
    departmentId: "corporate-executive",
    departmentLabel: "Corporate & Executive Health Checks",
    name: "Annual Corporate Staff Wellness Check (Per Employee)",
    feeXaf: 40000,
    durationOrTurnaround: "Flexible scheduling · 5+ staff",
    summary:
      "Preventive annual screening for Limbe businesses, NGOs, and hospitality teams with aggregate HR wellness reporting.",
    highlights: ["Volume corporate rates", "BP, diabetes & organ screen", "Dedicated account coordinator"],
    recordKind: "screening",
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:30",
  "14:00",
  "15:30",
  "17:00",
  "19:00 (Urgent / Evening)",
] as const;

export const INQUIRY_TOPICS = [
  "Corporate Insurance & HMO Empanelment",
  "Physician / Hospital Patient Referral",
  "Company Staff Health Screening (5+ Staff)",
  "Maritime / Industrial Occupational Medicals",
  "General Clinic & Billing Inquiry",
] as const;

export function getServiceById(id: string): ClinicalService | undefined {
  return CLINICAL_SERVICES.find((service) => service.id === id);
}

export function formatXaf(amount: number): string {
  return `${new Intl.NumberFormat("en-CM", {
    maximumFractionDigits: 0,
  }).format(amount)} XAF`;
}

export function generateReferenceCode(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `HGC-2026-${randomPart}`;
}

export function buildWhatsAppLink(
  message: string,
  phone: string = CLINIC_PHONES[0].whatsapp
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
