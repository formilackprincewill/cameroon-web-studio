import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Portail Staff & Direction | Clinique Southia Garoua",
  description:
    "Gestion interne des rendez-vous médicaux et demandes assurances de la Clinique Southia à Garoua.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
