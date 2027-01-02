import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Portail Officine (Staff) | Pharmacie de Beka Hosseré",
  description:
    "Portail protégé par code PIN pour l'équipe de la Pharmacie de Beka Hosseré à Ngaoundéré.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
