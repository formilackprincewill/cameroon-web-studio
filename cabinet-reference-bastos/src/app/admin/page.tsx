import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Staff | Cabinet Dentaire La Référence Plus — Bastos, Yaoundé",
  description:
    "Espace sécurisé par code PIN pour l'équipe clinique du Cabinet Dentaire La Référence Plus à Bastos, Yaoundé.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
