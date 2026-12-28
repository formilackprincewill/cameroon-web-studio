import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Espace Agence | Gracia's Auto Bonapriso, Douala",
  description:
    "Portail de gestion des réservations, chauffeurs VIP et demandes LLD / mariages pour Gracia's Auto.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
