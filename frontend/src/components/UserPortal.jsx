// OWNER: Madiha Shahid (layout)
// UserPortal: the customer screen. Hero on top, then the menu with the My Order panel beside it.

import { Hero } from "./Hero";
import { MenuList } from "./MenuList";
import { MyOrder } from "./MyOrder";
import { restaurant } from "../data/restaurant";

export function UserPortal() {
  return (
    <>
      <Hero
        scriptText={restaurant.scriptText}
        image={restaurant.heroImage}
        title={restaurant.name}
        subtitle={restaurant.tagline}
        description={restaurant.description}
        buttonText="View Menu"
      />

      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        <MenuList />
        {/* id="my-order": the Navbar cart icon / "My Order" link scrolls here */}
        <div id="my-order">
          <MyOrder />
        </div>
      </div>
    </>
  );
}
