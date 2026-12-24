import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Secrétariat & Portail Cabinet — Cabinet Dentaire d'Akwa (Dr Tatiana Tayou)",
  description:
    "Portail sécurisé de gestion des rendez-vous patients, urgences et messages du Cabinet Dentaire d'Akwa à Douala.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
