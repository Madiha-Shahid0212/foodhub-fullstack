// OWNER: Madiha Shahid
// Navbar: logo/name, links, cart badge, and the Admin <-> User toggle button.
// Props: restaurantName, isAdmin, onToggleAdmin

import { useCart } from "../context/CartContext";

// List of links, rendered with .map() (each "href" is the id of a section on the page)
const links = [
  { label: "Home", href: "#top" },
  { label: "Menu", href: "#menu" },
  { label: "My Order", href: "#my-order" },
];

export function Navbar({ restaurantName, isAdmin, onToggleAdmin }) {
  // count = number of dishes in the cart (comes from CartContext, same everywhere)
  const { count } = useCart();

  return (
    <header id="top" className="sticky top-0 z-20 bg-page/85 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        {/* Logo: restaurant name */}
        <a href="#top" className="font-display text-lg md:text-xl uppercase tracking-[0.25em] text-ink">
          {restaurantName}
        </a>

        {/* Links: only in User view, and only on larger screens (md and up) */}
        {!isAdmin && (
          <nav className="hidden md:flex gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-widest text-muted hover:text-primary transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-5">
          {/* Cart icon + badge (only in User view) */}
          {!isAdmin && (
            <a href="#my-order" className="relative text-ink hover:text-primary transition" aria-label="Cart">
              {/* Shopping bag icon (SVG) */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 7h12l-1 13H7L6 7z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>

              {/* Badge: small gold circle on the icon's corner showing the count */}
              <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-primary text-page text-xs font-medium flex items-center justify-center">
                {count}
              </span>
            </a>
          )}

          {/* Admin / User toggle */}
          <button
            onClick={onToggleAdmin}
            className="border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-4 py-2 rounded-sm transition"
          >
            {isAdmin ? "User View" : "Admin View"}
          </button>
        </div>
      </div>
    </header>
  );
}
