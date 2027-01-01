import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Staff | M Square Lounge Bastos",
  description:
    "Console d'administration sécurisée par code PIN pour la gestion des tables VIP et privatisations de M Square Lounge, Bastos, Yaoundé.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
