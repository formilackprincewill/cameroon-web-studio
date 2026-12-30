import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Staff · Kajazoma Art Gallery & Restaurant",
  description:
    "Espace de gestion des réservations, visites galerie et demandes privées pour l'équipe Kajazoma à Bastos, Yaoundé.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
