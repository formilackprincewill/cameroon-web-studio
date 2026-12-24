import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Réception · Hôtel La Principauté Bonapriso",
  description:
    "Tableau de bord privé de la réception pour la gestion des réservations directes et demandes corporate.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
