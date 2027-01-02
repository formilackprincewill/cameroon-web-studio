import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Officine | Pharmacie Populaire — Garoua",
  description:
    "Espace réservé à l'équipe de la Pharmacie Populaire — Garoua pour le suivi des ordonnances, commandes et demandes de disponibilité.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
