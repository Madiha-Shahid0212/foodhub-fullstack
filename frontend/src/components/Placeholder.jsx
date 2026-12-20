// Sirf setup ke liye: jo component abhi bana nahi, wo ye dashed box dikhata hai.
// Jab sab components ban jayein to ye file delete kar dena.
export function Placeholder({ name, owner, children }) {
  return (
    <div className="border-2 border-dashed border-primary/40 bg-surface rounded-xl p-4 m-2 text-center">
      <p className="font-semibold text-primary">{name}</p>
      <p className="text-sm text-muted">TODO: {owner}</p>
      {children}
    </div>
  );
}
