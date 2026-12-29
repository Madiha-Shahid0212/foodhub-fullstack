// OWNER: Madiha Shahid
// Loader: spinner shown while data is loading. Used across the app (menu, orders, dashboard).
// Props: text (optional), e.g. "Loading menu..."

export function Loader({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      {/* Round circle: thin border on 3 sides, gold on top. animate-spin rotates it. */}
      <div className="w-10 h-10 rounded-full border-2 border-line border-t-primary animate-spin"></div>

      <p className="text-sm text-muted tracking-widest uppercase">{text}</p>
    </div>
  );
}
