// OWNER: Madiha Shahid
// AdminDashboard: 3 live numbers: Total Dishes, Total Orders, Total Revenue.
// Fetches both the menu and the orders (same useEffect + fetch pattern as Lab 10).

import { useState, useEffect } from "react";
import { MENU_URL, ORDERS_URL } from "../api";
import { Loader } from "./Loader";
import { ErrorBox } from "./ErrorBox";

export function AdminDashboard() {
  const [dishes, setDishes] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Clicking "Try again" increases this number, which runs the useEffect again
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchStats = async () => {
      setLoading(true);
      setError(null);

      try {
        // Send both requests at the same time and wait for both to finish
        const [menuResponse, ordersResponse] = await Promise.all([
          fetch(MENU_URL),
          fetch(ORDERS_URL),
        ]);

        if (!menuResponse.ok || !ordersResponse.ok) {
          throw new Error("HTTP Error");
        }

        const menuJson = await menuResponse.json();
        const ordersJson = await ordersResponse.json();

        if (isMounted) {
          setDishes(menuJson);
          setOrders(ordersJson);
        }
      } catch (err) {
        console.error(err); // the real error shows in the browser console (F12)
        if (isMounted) {
          setError("Could not load dashboard data. Please check the server.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchStats();

    return () => {
      isMounted = false;
    };
  }, [reload]);

  if (loading) {
    return <Loader text="Loading dashboard..." />;
  }

  if (error) {
    return <ErrorBox message={error} onRetry={() => setReload(reload + 1)} />;
  }

  // Revenue = add up the total of every order (.reduce)
  const revenue = orders.reduce((sum, order) => sum + Number(order.total), 0);

  // Data for the 3 cards, rendered with .map()
  const stats = [
    { label: "Total Dishes", value: dishes.length },
    { label: "Total Orders", value: orders.length },
    { label: "Total Revenue", value: `Rs. ${revenue.toLocaleString()}` },
  ];

  return (
    <section>
      <p className="font-script text-2xl text-primary">Welcome back</p>
      <h2 className="text-4xl text-ink mb-8">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-surface border border-line rounded-xl p-6">
            <p className="text-xs uppercase tracking-widest text-muted">{stat.label}</p>
            <p className="font-display text-4xl text-primary mt-3">{stat.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
