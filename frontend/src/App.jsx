import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { UserPortal } from "./components/UserPortal";
import { AdminPortal } from "./components/AdminPortal";
import { restaurant } from "./data/restaurant";

function App() {
  // false = User portal, true = Admin portal (the Navbar toggle button switches it)
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        restaurantName={restaurant.name}
        isAdmin={isAdmin}
        onToggleAdmin={() => setIsAdmin(!isAdmin)}
      />

      <main className="flex-1">
        {isAdmin ? <AdminPortal /> : <UserPortal />}
      </main>

      <Footer restaurant={restaurant} />
    </div>
  );
}

export default App;
