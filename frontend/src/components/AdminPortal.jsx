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

  // AddDishForm se nayi dish add ho to refreshKey barhta hai,
  // aur MenuTable refreshKey badalte hi menu dobara fetch kar leti hai.
  const [refreshKey, setRefreshKey] = useState(0);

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
            className={`px-5 py-2 rounded-sm text-xs uppercase tracking-widest border transition ${
              tab === t.id
                ? "bg-primary border-primary text-page"
                : "border-line text-muted hover:border-primary hover:text-primary"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "dashboard" && <AdminDashboard />}

      {tab === "menu" && (
        <>
          <AddDishForm onAdded={() => setRefreshKey(refreshKey + 1)} />
          <MenuTable refreshKey={refreshKey} />
        </>
      )}

      {tab === "orders" && <OrdersPage />}
    </div>
  );
}
