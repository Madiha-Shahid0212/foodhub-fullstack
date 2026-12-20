// OWNER: Syed Hussain Askari Naqvi  (Assignment 2)
// OrdersPage: har order: Order #id, customer name, date, dishes ki list, total bill.
// Newest order sab se upar. Data: ORDERS_URL (src/api.js). Loader + ErrorBox use karna.
// BONUS: status chip (pending = yellow, delivered = green) + toggle button (PUT).

import { useEffect, useState } from "react";
import { ORDERS_API, ORDERS_URL } from "../api";
import { ErrorBox } from "./ErrorBox";
import { Loader } from "./Loader";

export function OrdersPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);
  const [statusError, setStatusError] = useState(null);

  // Fetch orders when the page loads.
  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      try {
        const response = await fetch(ORDERS_URL);

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const json = await response.json();

        if (isMounted) {
          setData(json);
        }
      } catch {
        if (isMounted) {
          setError("Orders load nahi ho sake. Server check karein.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      isMounted = false;
    };
  }, []);

  // Update an order's status and reflect the change after the server confirms it.
  async function toggleStatus(order) {
    const status = order.status === "delivered" ? "pending" : "delivered";
    setUpdatingOrderId(order.id);
    setStatusError(null);

    try {
      const response = await fetch(`${ORDERS_API}/${order.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      setData((prev) =>
        prev.map((item) => (item.id === order.id ? { ...item, status } : item)),
      );
    } catch {
      setStatusError({
        id: order.id,
        message: "Status update nahi ho saka. Server check karein.",
      });
    } finally {
      setUpdatingOrderId(null);
    }
  }

  if (loading) {
    return <Loader text="Loading orders..." />;
  }

  if (error) {
    return <ErrorBox message={error} />;
  }

  const sortedOrders = [...data].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at),
  );

  if (sortedOrders.length === 0) {
    return <p className="text-muted py-8">No orders yet</p>;
  }

  return (
    <section className="space-y-4">
      {sortedOrders.map((order) => (
        <article
          key={order.id}
          className="bg-surface border border-line rounded-xl p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl text-ink">
                Order #{order.id}
              </h2>
              <p className="text-muted mt-1">{order.customer_name}</p>
              <p className="text-sm text-muted">
                {new Date(order.created_at).toLocaleString("en-PK")}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={
                  order.status === "delivered"
                    ? "text-success border border-success px-3 py-1 rounded-sm text-xs"
                    : "bg-soft text-primary px-3 py-1 rounded-sm text-xs"
                }
              >
                {order.status}
              </span>
              <button
                type="button"
                onClick={() => toggleStatus(order)}
                disabled={updatingOrderId !== null}
                className="border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-4 py-2 rounded-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {updatingOrderId === order.id
                  ? "Updating..."
                  : order.status === "delivered"
                    ? "Mark pending"
                    : "Mark delivered"}
              </button>
            </div>
          </div>

          {statusError?.id === order.id && (
            <p className="text-sm text-primary mt-3">{statusError.message}</p>
          )}

          <ul className="border-t border-line mt-5 pt-4 space-y-2">
            {order.items.map((item, index) => (
              <li
                key={`${item.dish_id}-${index}`}
                className="flex justify-between gap-4 text-sm"
              >
                <span className="text-ink">
                  {item.name} x {item.quantity}
                </span>
                <span className="text-muted">Rs. {item.price}</span>
              </li>
            ))}
          </ul>

          <p className="font-display text-xl text-primary text-right mt-4">
            Total: Rs. {order.total}
          </p>
        </article>
      ))}
    </section>
  );
}
