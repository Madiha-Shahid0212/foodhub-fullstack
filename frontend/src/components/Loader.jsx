// OWNER: Madiha Shahid
// Loader: data aate waqt spinner. Poori app mein use hoga (menu, orders, dashboard).
// Props: text (optional), jaise "Loading menu..."

export function Loader({ text = "Loading..." }) {
  // TODO (Madiha): ghoomta hua spinner banao (Tailwind: animate-spin)
  return <p className="text-center text-cream/60 py-10">{text}</p>;
}
