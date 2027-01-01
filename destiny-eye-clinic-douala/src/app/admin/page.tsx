import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Personnel | Destiny Eye Clinic (Clinique des Yeux Logpom)",
  description:
    "Espace sécurisé du personnel de Destiny Eye Clinic à Logpom, Douala pour la gestion des rendez-vous ophtalmologiques et demandes mutuelles.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
