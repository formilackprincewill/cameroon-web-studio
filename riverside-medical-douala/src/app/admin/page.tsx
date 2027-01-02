import type { Metadata } from "next";
import { AdminPortal } from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Portail Staff Médical | Clinique Riverside Medical Center",
  description:
    "Espace sécurisé du personnel médical et administratif de la Clinique Riverside Medical Center à Bonamoussadi, Douala.",
};

export default function AdminPage() {
  return <AdminPortal />;
}
