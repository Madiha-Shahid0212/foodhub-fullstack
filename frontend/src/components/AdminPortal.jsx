// OWNER: Madiha Shahid (layout)
// AdminPortal: restaurant owner wali screen (Assignment 2).
// Tabs: Dashboard / Menu / Orders

import { useState } from "react";
import { AdminDashboard } from "./AdminDashboard";
import { MenuTable } from "./MenuTable";
import { AddDishForm } from "./AddDishForm";
import { OrdersPage } from "./OrdersPage";

export function AdminPortal() {
  const [tab, setTab] = useState("dashboard");

  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "menu", label: "Menu" },
    { id: "orders", label: "Orders" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg ${
              tab === t.id ? "bg-ember text-charcoal" : "bg-smoke"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "dashboard" && <AdminDashboard />}

      {tab === "menu" && (
        <>
          <AddDishForm />
          <MenuTable />
        </>
      )}

      {tab === "orders" && <OrdersPage />}
    </div>
  );
}
