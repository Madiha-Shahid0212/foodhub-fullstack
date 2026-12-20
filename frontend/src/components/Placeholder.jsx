// Sirf setup ke liye: jo component abhi bana nahi, wo ye dashed box dikhata hai.
// Jab sab components ban jayein to ye file delete kar dena.
export function Placeholder({ name, owner, children }) {
  return (
    <div className="border-2 border-dashed border-ember/60 rounded-xl p-4 m-2 text-center">
      <p className="font-bold text-flame">{name}</p>
      <p className="text-sm text-cream/60">TODO: {owner}</p>
      {children}
    </div>
  );
}
