import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Staff | Restaurant Le Paradise Bonapriso",
  description:
    "Tableau de bord réservations et privatisations pour l'équipe du Restaurant Le Paradise à Douala.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
