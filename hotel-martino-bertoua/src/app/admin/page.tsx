import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Portail Staff & Direction | Hôtel Martino Bertoua",
  description:
    "Gestion interne des réservations et demandes séminaires de l'Hôtel Martino Bertoua.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
