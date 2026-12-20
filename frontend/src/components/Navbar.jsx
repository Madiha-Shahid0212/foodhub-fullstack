// OWNER: Madiha Shahid
// Navbar: logo/naam, cart badge, aur Admin <-> User toggle button.
// Props: restaurantName, isAdmin, onToggleAdmin

import { useCart } from "../context/CartContext";

export function Navbar({ restaurantName, isAdmin, onToggleAdmin }) {
  const { count } = useCart();

  // TODO (Madiha): achhi styling, logo icon, aur badge ko cart icon ke upar lagana
  return (
    <header className="bg-smoke border-b border-ember/30 px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-extrabold text-ember">{restaurantName}</h1>

      <div className="flex items-center gap-4">
        {!isAdmin && <span>🛒 Cart ({count})</span>}

        <button
          onClick={onToggleAdmin}
          className="bg-ember hover:bg-flame text-charcoal font-semibold px-4 py-2 rounded-lg"
        >
          {isAdmin ? "User View" : "Admin View"}
        </button>
      </div>
    </header>
  );
}
