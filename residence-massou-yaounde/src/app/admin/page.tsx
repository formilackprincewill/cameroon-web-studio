import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Espace Staff · Résidence Massou Bastos Golf",
  description:
    "Portail sécurisé du personnel pour la gestion des réservations et demandes diplomatiques de la Résidence Massou Bastos Golf à Yaoundé.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
