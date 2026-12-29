import type { Metadata } from "next";
import { AdminPortalClient } from "@/components/AdminPortalClient";

export const metadata: Metadata = {
  title: "Staff Admin Portal | TG Hair Braiding Silver Spring, MD",
  description:
    "PIN-protected studio dashboard for managing TG Hair Braiding appointments and custom inquiries.",
};

export default function AdminPage() {
  return <AdminPortalClient />;
}
