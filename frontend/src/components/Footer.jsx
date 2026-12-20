// OWNER: Madiha Shahid
// Footer
// Props: restaurantName

export function Footer({ restaurantName }) {
  // TODO (Madiha): address, timings, contact add karo
  return (
    <footer className="bg-section border-t border-line text-center py-10 mt-16">
      <p className="font-display text-lg uppercase tracking-[0.25em] text-ink">{restaurantName}</p>
      <p className="text-xs text-muted mt-2">© 2026 All rights reserved.</p>
    </footer>
  );
}
