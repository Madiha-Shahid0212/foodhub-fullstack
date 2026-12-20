// OWNER: Madiha Shahid (layout)
// UserPortal: customer wali screen. Hero upar, neeche menu aur side mein My Order panel.

import { Hero } from "./Hero";
import { MenuList } from "./MenuList";
import { MyOrder } from "./MyOrder";
import { restaurant } from "../data/restaurant";

export function UserPortal() {
  return (
    <>
      <Hero
        title={restaurant.name}
        subtitle={restaurant.tagline}
        description={restaurant.description}
        buttonText="View Menu"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        <MenuList />
        <MyOrder />
      </div>
    </>
  );
}
