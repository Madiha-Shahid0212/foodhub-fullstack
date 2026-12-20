// OWNER: Muhammad Hani  (Assignment 2)
// MenuTable: admin ke liye saari dishes ki table: Name, Category, Price, Available, Actions.
// Har row par:
//   - Edit   -> EditDishForm kholo (price + availability)  -> PUT /api/menu/:id
//   - Delete -> window.confirm("Delete?") ke baad         -> DELETE /api/menu/:id
// Change ke baad menu dobara fetch karo, taake table update ho.
// Props: refreshKey  -> ye badle to menu dobara fetch karo (useEffect dependency)

import { useState, useEffect } from "react";
import { MENU_URL, MENU_API } from "../api";
import { Loader } from "./Loader";
import { ErrorBox } from "./ErrorBox";
import { EditDishForm } from "./EditDishForm";

export function MenuTable({ refreshKey }) {
  // Dishes ki list
  const [dishes, setDishes] = useState([]);
  // Loading state
  const [loading, setLoading] = useState(true);
  // Fetch ka error
  const [error, setError] = useState(null);
  // Edit/Delete ke baad table dobara fetch karne ke liye counter
  const [reload, setReload] = useState(0);
  // Jis dish ko edit karna hai (null ho to form band)
  const [editingDish, setEditingDish] = useState(null);
  // Edit/Delete ka error (table ke upar dikhane ke liye)
  const [actionError, setActionError] = useState("");

  // Menu fetch karo; refreshKey ya reload badle to dobara
  useEffect(() => {
    let isMounted = true;

    const fetchMenu = async () => {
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
          setError("Menu load nahi ho saka. Server check karein.");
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

  // Delete: pehle confirm, phir server se delete
  const handleDelete = async (dish) => {
    // User ne cancel kiya to kuch na karo
    if (!window.confirm(`Delete "${dish.name}"?`)) {
      return;
    }

    try {
      // Server ko DELETE request bhejo
      const response = await fetch(`${MENU_API}/${dish.id}`, { method: "DELETE" });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      setActionError("");
      // Table dobara fetch karne ke liye counter barhao
      setReload(reload + 1);
    } catch {
      setActionError("Delete nahi ho saka. Server chal raha hai?");
    }
  };

  // Edit form se save hone par: server ko PUT request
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

      // Form band karo, table refresh karo
      setEditingDish(null);
      setActionError("");
      setReload(reload + 1);
    } catch {
      setActionError("Update nahi ho saka. Server chal raha hai?");
    }
  };

  return (
    <div className="mt-8">
      {/* Loading */}
      {loading && <Loader text="Loading menu..." />}

      {/* Fetch error */}
      {error && <ErrorBox message={error} />}

      {/* Edit/Delete ka error */}
      {actionError && <p className="text-sm text-primary mb-4">{actionError}</p>}

      {/* Edit form: sirf tab jab koi dish edit ke liye chuni ho */}
      {editingDish && (
        <div className="mb-6">
          <EditDishForm
            dish={editingDish}
            onSave={handleSave}
            onCancel={() => setEditingDish(null)}
          />
        </div>
      )}

      {/* Table: sirf tab jab loading khatam ho aur error na ho */}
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
                      {/* Edit: form kholo */}
                      <button
                        onClick={() => setEditingDish(dish)}
                        className="border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-4 py-2 rounded-sm transition"
                      >
                        Edit
                      </button>
                      {/* Delete: confirm ke baad */}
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
