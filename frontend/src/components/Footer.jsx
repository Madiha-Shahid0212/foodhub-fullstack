// OWNER: Madiha Shahid
// Footer: 3 columns: name + tagline, opening hours, contact.
// Props: restaurant (the whole object: name, tagline, timings, address, phone)

export function Footer({ restaurant }) {
  return (
    <footer className="bg-section border-t border-line mt-16">
      {/* 1 column on mobile, 3 columns on larger screens */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        {/* Column 1: name */}
        <div>
          <p className="font-display text-lg uppercase tracking-[0.25em] text-ink">{restaurant.name}</p>
          <p className="font-script text-2xl text-primary mt-2">{restaurant.tagline}</p>
        </div>

        {/* Column 2: opening hours */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-primary mb-3">Opening Hours</h3>
          <p className="text-sm text-muted">{restaurant.timings}</p>
        </div>

        {/* Column 3: contact */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-primary mb-3">Visit Us</h3>
          <p className="text-sm text-muted">{restaurant.address}</p>
          <p className="text-sm text-muted mt-1">{restaurant.phone}</p>
        </div>
      </div>

      {/* Copyright at the very bottom */}
      <p className="text-center text-xs text-muted border-t border-line py-4">
        © 2026 {restaurant.name}. All rights reserved.
      </p>
    </footer>
  );
}
