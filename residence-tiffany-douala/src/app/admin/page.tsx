import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Portail Gestionnaire · Résidence Tiffany Makepe, Douala",
  description:
    "Tableau de bord de gestion des réservations, longs séjours et demandes clients — Résidence Tiffany Douala.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
