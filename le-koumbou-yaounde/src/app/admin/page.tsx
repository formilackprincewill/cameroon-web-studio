import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Équipe — Le Koumbou Odza",
  description:
    "Tableau de bord de gestion des réservations, grillades et privatisations de Le Koumbou (Odza, Yaoundé).",
};

export default function AdminPage() {
  return <AdminPortal />;
}
