import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Console (Frontend Demo) — BRO'S KITCHEN",
  description:
    "Frontend demonstration of Bro's Kitchen product management, billing calculations, sales analytics, date comparison, and PDF reporting.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
