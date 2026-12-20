// OWNER: Muhammad Hani
// CategoryFilter: an "All" button plus one button per category. The selected one is highlighted.
// Props: categories (array), selected, onSelect(category)

export function CategoryFilter({ categories, selected, onSelect }) {
  // Put "All" first, then every category, and make a button for each
  return (
    <div className="flex flex-wrap gap-3 justify-center mb-10">
      {["All", ...categories].map((category) => (
        <button
          key={category}
          // On click, make this category the selected one
          onClick={() => onSelect(category)}
          className={
            // Selected button is gold, the others use the outline style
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
