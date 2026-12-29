import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | Hillcrest Group Clinic Limbe",
  description:
    "PIN-protected clinical operations dashboard for Hillcrest Group Clinic staff in Limbe, Cameroon.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
