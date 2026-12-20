// OWNER: Muhammad Hani
// CategoryFilter: "All" + har category ka button. Jo select ho wo highlight ho.
// Props: categories (array), selected, onSelect(category)

export function CategoryFilter({ categories, selected, onSelect }) {
  // Pehle "All" lagao, phir sari categories; har ek ka button banao
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-10">
      {["All", ...categories].map((category) => (
        <button
          key={category}
          // Click par is category ko selected banao
          onClick={() => onSelect(category)}
          className={
            // Selected button gold, baaki outline style
            selected === category
              ? "bg-primary hover:bg-primary-hover text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition"
              : "border border-primary text-primary hover:bg-primary hover:text-page text-xs uppercase tracking-widest px-6 py-3 rounded-sm transition"
          }
        >
          {category}
        </button>
      ))}
    </div>
  );
}
