// OWNER: Madiha Shahid
// AdminDashboard: 3 live numbers: Total Dishes, Total Orders, Total Revenue.
// Data: MENU_URL aur ORDERS_URL se fetch (src/api.js). Loader + ErrorBox use karna.

import { Placeholder } from "./Placeholder";

export function AdminDashboard() {
  // TODO (Madiha): dono URLs fetch karo, 3 stat cards dikhao.
  // Revenue = orders.reduce((sum, o) => sum + o.total, 0)
  return <Placeholder name="AdminDashboard (3 stat cards)" owner="Madiha" />;
}
