import type { Metadata } from "next";

import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Админ-панель",
  description:
    "Управление товарами, категориями, заказами, пользователями, заявками, блогом, скидками и SEO.",
};

export default function AdminPage() {
  return (
    <section className="section">
      <h1 style={{ marginBottom: "0.8rem" }}>Админ-панель</h1>
      <AdminDashboard />
    </section>
  );
}
