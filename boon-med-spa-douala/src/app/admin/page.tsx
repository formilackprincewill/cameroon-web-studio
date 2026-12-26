import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Espace Équipe | BOON Med Spa — Bonapriso, Douala",
  description:
    "Portail interne de gestion des rendez-vous et demandes VIP de BOON Med Spa à Bonapriso, Douala.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
