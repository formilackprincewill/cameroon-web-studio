export type SubmissionKind = "appointment" | "admission";

export type SubmissionStatus =
  | "pending"
  | "confirmed"
  | "in_review"
  | "completed"
  | "cancelled";

export type InquiryStatus = "new" | "read" | "replied" | "resolved" | "archived";

export interface ClinicDepartment {
  id: string;
  name: string;
  shortName: string;
  feeXaf: number;
  category: string;
  summary: string;
  highlights: string[];
  hours: string;
  iconKey: "stethoscope" | "baby" | "flask" | "scissors" | "activity";
}

export interface EhimbsProgram {
  id: string;
  name: string;
  shortName: string;
  faculty: "Biomedical Sciences" | "Management Sciences";
  duration: string;
  credential: string;
  registrationFeeXaf: number;
  summary: string;
  clinicalTrack: string;
  careerPaths: string[];
  iconKey: "heartPulse" | "baby" | "microscope" | "activity" | "briefcase" | "building";
}

export const EJED_INSTITUTION = {
  businessSlug: "ejed-medical",
  foundationName: "Ejed Medical Foundation",
  clinicName: "Ejed Clinic",
  instituteAcronym: "EHIMBS",
  instituteFullName:
    "Ejed Higher Institute of Management and Biomedical Sciences",
  foundedDisplay: "Est. ~1976",
  founderName: "Late Dr. S.N. Nzume",
  directorName: "Dr. Nzume Gilbert Nkwelle",
  locationShort: "Buea Road (Adjacent to FOKOU), Kumba",
  fullAddress:
    "Buea Road (adjacent to FOKOU), P.O. Box 343, Kumba, South West Region, Cameroon",
  poBox: "P.O. Box 343, Kumba",
  region: "South West Region, Cameroon",
  whatsappDisplay: "+237 6 77 75 35 70",
  whatsappDigits: "237677753570",
  whatsappUrl: "https://wa.me/237677753570",
  additionalPhones: [
    { label: "Mobile Desk I", display: "+237 6 51 27 71 15", href: "tel:+237651277115" },
    { label: "Mobile Desk II", display: "+237 6 93 49 66 01", href: "tel:+237693496601" },
    { label: "Clinic Landline", display: "+237 2 22 23 04 68", href: "tel:+237222230468" },
  ],
  primaryEmail: "ejedmedical@gmail.com",
  altEmail: "ejedmedical@yahoo.com",
  admissionFeeXaf: 25000,
  demoAdminPin: "2370",
} as const;

export const CLINIC_DEPARTMENTS: ClinicDepartment[] = [
  {
    id: "general-outpatient",
    name: "General Outpatient Consultation",
    shortName: "General Outpatient",
    feeXaf: 5000,
    category: "Primary Care",
    summary:
      "Comprehensive primary healthcare, thorough clinical diagnosis, chronic disease management, and evidence-based prescriptions for adults and children.",
    highlights: [
      "Physician consultations & vital screening",
      "Hypertension, malaria & chronic care",
      "Same-day treatment plans & referrals",
    ],
    hours: "Mon – Sat · 08:00 – 17:00",
    iconKey: "stethoscope",
  },
  {
    id: "antenatal-midwifery",
    name: "Antenatal & Midwifery Care",
    shortName: "Antenatal & Midwifery",
    feeXaf: 5000,
    category: "Maternal Health",
    summary:
      "Dedicated maternal wellness, structured antenatal checkups, safe supervised deliveries, and compassionate postnatal mother-and-baby follow-up.",
    highlights: [
      "Routine antenatal monitoring & counseling",
      "24/7 skilled midwifery & safe delivery unit",
      "Postnatal & newborn wellness checks",
    ],
    hours: "Daily Maternity Care · 08:00 – 17:00",
    iconKey: "baby",
  },
  {
    id: "diagnostic-laboratory",
    name: "Medical Diagnostic Laboratory",
    shortName: "Diagnostic Lab",
    feeXaf: 10000,
    category: "Clinical Diagnostics",
    summary:
      "On-site clinical laboratory providing reliable hematology, microbiology, parasitology, clinical biochemistry, and preventive health screenings.",
    highlights: [
      "Full blood count & clinical hematology",
      "Microbiology, parasitology & urinalysis",
      "Rapid accurate turnaround for clinic doctors",
    ],
    hours: "Mon – Sat · 07:30 – 17:00",
    iconKey: "flask",
  },
  {
    id: "surgical-theater",
    name: "Surgical Consultation & Operating Theater",
    shortName: "Surgical Consultation",
    feeXaf: 15000,
    category: "Surgical Care",
    summary:
      "Pre-operative surgical evaluations, sterile minor and major operating theater procedures, wound care, and structured post-surgical recovery.",
    highlights: [
      "Specialist pre-operative assessment",
      "Equipped on-site operating theater",
      "Supervised post-operative ward follow-up",
    ],
    hours: "By Appointment · Mon – Sat",
    iconKey: "scissors",
  },
  {
    id: "physiotherapy-rehab",
    name: "Physiotherapy & Rehabilitation",
    shortName: "Physiotherapy",
    feeXaf: 10000,
    category: "Rehabilitation",
    summary:
      "Targeted musculoskeletal therapy, orthopedic & neurological rehabilitation, mobility restoration, and individualized pain management programs.",
    highlights: [
      "Post-injury & post-surgical mobility therapy",
      "Back, joint & neurological rehabilitation",
      "Personalized therapeutic exercise plans",
    ],
    hours: "Mon – Sat · 08:00 – 16:30",
    iconKey: "activity",
  },
];

export const EHIMBS_PROGRAMS: EhimbsProgram[] = [
  {
    id: "hnd-nursing",
    name: "HND in Nursing (MINESUP)",
    shortName: "HND Nursing",
    faculty: "Biomedical Sciences",
    duration: "3 Years · Full-Time",
    credential: "MINESUP National HND",
    registrationFeeXaf: 25000,
    summary:
      "Rigorous clinical nursing curriculum preparing registered-ready healthcare professionals through classroom science and direct inpatient ward rotations at Ejed Clinic.",
    clinicalTrack: "Direct bedside rotations inside Ejed Clinic wards & theater",
    careerPaths: ["Hospital Clinical Nurse", "Community Health Officer", "Ward Supervisor"],
    iconKey: "heartPulse",
  },
  {
    id: "hnd-midwifery",
    name: "HND in Midwifery (MINESUP)",
    shortName: "HND Midwifery",
    faculty: "Biomedical Sciences",
    duration: "3 Years · Full-Time",
    credential: "MINESUP National HND",
    registrationFeeXaf: 25000,
    summary:
      "Specialized maternal, obstetric, and neonatal health training combining reproductive science with supervised antenatal and maternity wing practice.",
    clinicalTrack: "Supervised maternity & antenatal practice at Ejed Clinic",
    careerPaths: ["Clinical Midwife", "Maternal Health Coordinator", "Neonatal Care Specialist"],
    iconKey: "baby",
  },
  {
    id: "hnd-medical-lab",
    name: "HND in Medical Laboratory Sciences (MINESUP)",
    shortName: "HND Medical Lab Sciences",
    faculty: "Biomedical Sciences",
    duration: "3 Years · Full-Time",
    credential: "MINESUP National HND",
    registrationFeeXaf: 25000,
    summary:
      "Hands-on diagnostic science in hematology, clinical chemistry, immunology, and microbiology backed by practical bench work in our operational clinic laboratory.",
    clinicalTrack: "Live diagnostic bench rotations in Ejed Medical Lab",
    careerPaths: ["Medical Lab Technologist", "Diagnostic Analyst", "Research Lab Assistant"],
    iconKey: "microscope",
  },
  {
    id: "hnd-physiotherapy",
    name: "HND in Physiotherapy (MINESUP)",
    shortName: "HND Physiotherapy",
    faculty: "Biomedical Sciences",
    duration: "3 Years · Full-Time",
    credential: "MINESUP National HND",
    registrationFeeXaf: 25000,
    summary:
      "Applied human anatomy, kinesiology, therapeutic exercise, and physical rehabilitation trained alongside experienced clinical practitioners.",
    clinicalTrack: "Guided musculoskeletal rehab cases in Ejed Physiotherapy Unit",
    careerPaths: ["Clinical Physiotherapist", "Sports & Orthopedic Rehab", "Hospital Rehab Specialist"],
    iconKey: "activity",
  },
  {
    id: "hnd-business-studies",
    name: "HND in Business Studies (MINESUP)",
    shortName: "HND Business Studies",
    faculty: "Management Sciences",
    duration: "2 Years · Full-Time",
    credential: "MINESUP National HND",
    registrationFeeXaf: 25000,
    summary:
      "Practical commercial administration, accounting principles, enterprise strategy, and entrepreneurship tailored for Cameroon's growing regional economy.",
    clinicalTrack: "Applied institutional case studies & enterprise internships",
    careerPaths: ["Business Operations Officer", "Commercial Analyst", "SME Entrepreneur"],
    iconKey: "briefcase",
  },
  {
    id: "hnd-management",
    name: "HND in Management (MINESUP)",
    shortName: "HND Management",
    faculty: "Management Sciences",
    duration: "2 Years · Full-Time",
    credential: "MINESUP National HND",
    registrationFeeXaf: 25000,
    summary:
      "Organizational leadership, human resource administration, project coordination, and healthcare/corporate management for public and private institutions.",
    clinicalTrack: "Hospital administration & organizational leadership practicum",
    careerPaths: ["Administrative Manager", "Hospital Operations Coordinator", "HR & Project Officer"],
    iconKey: "building",
  },
];

export const APPOINTMENT_TIME_SLOTS = [
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:30",
  "14:30",
  "15:30",
  "16:30",
] as const;

export const ACADEMIC_QUALIFICATIONS = [
  "GCE Advanced Level",
  "Baccalauréat",
  "GCE O-Level + Foundation",
  "Transfer / Mature Entry",
] as const;

export const INTAKE_TERMS = [
  "2026/2027 Academic Year",
  "2027/2028 Academic Year",
] as const;

export const SAMPLE_TRACKING_CODES = [
  {
    code: "EJED-2026-801",
    label: "Clinic Appointment Sample",
    kind: "appointment" as const,
  },
  {
    code: "EJED-2026-802",
    label: "EHIMBS HND Admission Sample",
    kind: "admission" as const,
  },
];

export function formatXaf(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toLocaleString("en-US")} XAF`;
}

export function resolveSubmissionFee(
  kind: SubmissionKind,
  departmentOrProgram: string
): number | null {
  if (kind === "appointment") {
    const dept = CLINIC_DEPARTMENTS.find((d) => d.name === departmentOrProgram);
    return dept ? dept.feeXaf : null;
  }
  const program = EHIMBS_PROGRAMS.find((p) => p.name === departmentOrProgram);
  return program ? program.registrationFeeXaf : null;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${EJED_INSTITUTION.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `EJED-2026-${num}`;
}

export function getStatusMeta(status: string): {
  label: string;
  bgClass: string;
  textClass: string;
  dotClass: string;
} {
  switch (status) {
    case "confirmed":
      return {
        label: "Confirmed",
        bgClass: "bg-[#E6F4F4] border-[#0E7C7B]/25",
        textClass: "text-[#0A6261]",
        dotClass: "bg-[#0E7C7B]",
      };
    case "in_review":
      return {
        label: "In Review",
        bgClass: "bg-[#EFF6FF] border-[#1D4ED8]/20",
        textClass: "text-[#1E40AF]",
        dotClass: "bg-[#2563EB]",
      };
    case "completed":
      return {
        label: "Completed",
        bgClass: "bg-[#ECFDF5] border-[#059669]/25",
        textClass: "text-[#047857]",
        dotClass: "bg-[#10B981]",
      };
    case "cancelled":
      return {
        label: "Cancelled",
        bgClass: "bg-[#FEF2F2] border-[#DC2626]/20",
        textClass: "text-[#B91C1C]",
        dotClass: "bg-[#EF4444]",
      };
    case "resolved":
    case "replied":
      return {
        label: status === "resolved" ? "Resolved" : "Replied",
        bgClass: "bg-[#ECFDF5] border-[#059669]/25",
        textClass: "text-[#047857]",
        dotClass: "bg-[#10B981]",
      };
    case "read":
      return {
        label: "Read",
        bgClass: "bg-[#EFF6FF] border-[#1D4ED8]/20",
        textClass: "text-[#1E40AF]",
        dotClass: "bg-[#2563EB]",
      };
    case "new":
      return {
        label: "New",
        bgClass: "bg-[#FAF4E8] border-[#B98B3E]/30",
        textClass: "text-[#8A6324]",
        dotClass: "bg-[#B98B3E]",
      };
    case "pending":
    default:
      return {
        label: "Pending",
        bgClass: "bg-[#FAF4E8] border-[#B98B3E]/30",
        textClass: "text-[#8A6324]",
        dotClass: "bg-[#B98B3E]",
      };
  }
}
