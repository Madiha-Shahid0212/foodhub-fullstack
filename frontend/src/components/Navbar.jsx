// OWNER: Madiha Shahid
// Navbar: logo/naam, cart badge, aur Admin <-> User toggle button.
// Props: restaurantName, isAdmin, onToggleAdmin

import { useCart } from "../context/CartContext";

export function Navbar({ restaurantName, isAdmin, onToggleAdmin }) {
  const { count } = useCart();

  // TODO (Madiha): nav links (Home, Menu, About), mobile menu, cart icon
  return (
    <header className="sticky top-0 z-10 bg-page/85 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl uppercase tracking-[0.25em] text-ink">{restaurantName}</h1>

        <div className="flex items-center gap-5">
          {!isAdmin && (
            <span className="text-sm text-muted tracking-wide">
              Cart{" "}
              <span className="ml-1 inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-primary text-page font-medium">
                {count}
              </span>
            </span>
          )}

          <button
            onClick={onToggleAdmin}
            className="border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-5 py-2 rounded-sm transition"
          >
            {isAdmin ? "User View" : "Admin View"}
          </button>
        </div>
      </div>
    </header>
  );
}
