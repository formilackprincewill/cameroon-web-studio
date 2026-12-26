import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Équipe — Le Glacier Moderne (LGM) Douala",
  description:
    "Tableau de bord sécurisé pour les salons Le Glacier Moderne (Akwa, Bonapriso, Bonamoussadi).",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
