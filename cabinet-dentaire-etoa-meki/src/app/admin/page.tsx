import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Personnel | Cabinet Dentaire d'Etoa-Meki",
  description:
    "Espace réservé au personnel du Cabinet Dentaire d'Etoa-Meki pour la gestion des rendez-vous et demandes patients.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
