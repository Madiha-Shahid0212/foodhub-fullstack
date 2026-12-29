// Setup only: a component that is not built yet shows this dashed box.
// Delete this file once all components are finished.
export function Placeholder({ name, owner, children }) {
  return (
    <div className="border-2 border-dashed border-primary/40 bg-surface rounded-xl p-4 m-2 text-center">
      <p className="font-semibold text-primary">{name}</p>
      <p className="text-sm text-muted">TODO: {owner}</p>
      {children}
    </div>
  );
}
