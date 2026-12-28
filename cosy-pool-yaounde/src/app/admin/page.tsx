import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Équipe — Cosy Pool Restaurant & Lounge",
  description:
    "Tableau de bord de gestion des réservations piscine, tables et demandes de privatisation de Cosy Pool Bastos.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
