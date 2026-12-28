import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Réception | Hotel Zetta Douala",
  description:
    "Espace d'administration et de gestion des réservations de l'Hotel Zetta Douala (Makepe).",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
