// OWNER: Muhammad Hani  (Assignment 2)
// MenuTable: admin table of all dishes: Name, Category, Price, Status, Actions.
// On each row:
//   - Edit   -> open EditDishForm (price + availability)   -> PUT /api/menu/:id
//   - Delete -> after window.confirm("Delete?")            -> DELETE /api/menu/:id
// After any change, fetch the menu again so the table updates.
// Props: refreshKey  -> when it changes, fetch the menu again (useEffect dependency)

import { useState, useEffect } from "react";
import { MENU_URL, MENU_API } from "../api";
import { Loader } from "./Loader";
import { ErrorBox } from "./ErrorBox";
import { EditDishForm } from "./EditDishForm";

export function MenuTable({ refreshKey }) {
  // List of dishes
  const [dishes, setDishes] = useState([]);
  // Loading state
  const [loading, setLoading] = useState(true);
  // Fetch error
  const [error, setError] = useState(null);
  // Counter: increase it after edit/delete to fetch the table again
  const [reload, setReload] = useState(0);
  // The dish being edited (null means the form is closed)
  const [editingDish, setEditingDish] = useState(null);
  // Edit/Delete error (shown above the table)
  const [actionError, setActionError] = useState("");

  // Fetch the menu; run again when refreshKey or reload changes
  useEffect(() => {
    let isMounted = true;

    const fetchMenu = async () => {
      // Clear the old error and show loading again before each fetch
      setError(null);
      setLoading(true);

      try {
        const response = await fetch(MENU_URL);

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const json = await response.json();

        if (isMounted) {
          setDishes(json);
        }
      } catch {
        if (isMounted) {
          setError("Could not load the menu. Please check the server.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchMenu();

    return () => {
      isMounted = false;
    };
  }, [refreshKey, reload]);

  // Delete: ask for confirmation first, then send the DELETE request
  const handleDelete = async (dish) => {
    // If the user clicks Cancel, do nothing
    if (!window.confirm(`Delete "${dish.name}"?`)) {
      return;
    }

    try {
      // Send the DELETE request to the server
      const response = await fetch(`${MENU_API}/${dish.id}`, { method: "DELETE" });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      setActionError("");
      // Increase the counter so the table is fetched again
      setReload(reload + 1);
    } catch {
      setActionError("Could not delete the dish. Is the server running?");
    }
  };

  // Save from the edit form: send the PUT request to the server
  const handleSave = async (updated) => {
    try {
      const response = await fetch(`${MENU_API}/${updated.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: updated.price, is_available: updated.is_available }),
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      // Close the form and refresh the table
      setEditingDish(null);
      setActionError("");
      setReload(reload + 1);
    } catch {
      setActionError("Could not update the dish. Is the server running?");
    }
  };

  return (
    <div className="mt-8">
      {/* Loading spinner */}
      {loading && <Loader text="Loading menu..." />}

      {/* Fetch error */}
      {error && <ErrorBox message={error} />}

      {/* Edit/Delete error */}
      {actionError && <p className="text-sm text-primary mb-4">{actionError}</p>}

      {/* Edit form: show only when a dish has been chosen for editing */}
      {editingDish && (
        <div className="mb-6">
          {/* key: a different dish gets a fresh form, not the old dish's values */}
          <EditDishForm
            key={editingDish.id}
            dish={editingDish}
            onSave={handleSave}
            onCancel={() => setEditingDish(null)}
          />
        </div>
      )}

      {/* Table: show only when loading is done and there is no error */}
      {!loading && !error && (
        <div className="bg-surface border border-line rounded-xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-section text-muted text-xs uppercase tracking-widest">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {dishes.map((dish) => (
                <tr key={dish.id} className="border-t border-line">
                  <td className="px-4 py-3 text-ink">{dish.name}</td>
                  <td className="px-4 py-3 text-muted">{dish.category}</td>
                  <td className="px-4 py-3 text-primary">Rs. {dish.price}</td>
                  <td className="px-4 py-3">
                    {dish.is_available ? (
                      <span className="text-success">Available</span>
                    ) : (
                      <span className="text-muted">Sold out</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      {/* Edit: open the form */}
                      <button
                        onClick={() => setEditingDish(dish)}
                        className="border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-4 py-2 rounded-sm transition"
                      >
                        Edit
                      </button>
                      {/* Delete: after confirmation */}
                      <button
                        onClick={() => handleDelete(dish)}
                        className="border border-line text-muted hover:border-primary hover:text-primary text-xs uppercase tracking-widest px-4 py-2 rounded-sm transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
