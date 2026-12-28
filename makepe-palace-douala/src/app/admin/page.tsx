import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Staff & Réception | Makepe Palace Hotel",
  description:
    "Espace réservé à la réception de Makepe Palace Hotel pour gérer les réservations et demandes d'événements.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
