import type { Metadata } from "next";
import AdminPortalClient from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Réception & Administration — Saint James Hôtel Bonamoussadi",
  description:
    "Espace réservé à l'équipe de réception du Saint James Hôtel Bonamoussadi pour gérer les réservations et demandes clients.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
