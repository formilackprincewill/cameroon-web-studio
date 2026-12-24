import type { Metadata } from "next";
import AdminPortal from "@/components/AdminPortal";

export const metadata: Metadata = {
  title: "Resort & Events Admin Portal | Elongo Gardens Hotel & Resort",
  description:
    "PIN-protected owner and events management dashboard for Elongo Gardens Hotel & Resort, Kumba, Cameroon.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminPortal />;
}
