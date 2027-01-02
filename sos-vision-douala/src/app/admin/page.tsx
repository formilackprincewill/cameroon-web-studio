import type { Metadata } from "next";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Espace Personnel | SOS Vision Bonamoussadi",
  description:
    "Portail sécurisé de gestion des rendez-vous, commandes optiques et demandes d'assurances SOS Vision.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
