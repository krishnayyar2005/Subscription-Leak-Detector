// Category filter pills for the Subscriptions directory (matches old_frontend/subscription/subscription.html & js/script.js).
export default function FilterPills({ categories, activeFilter, loading, onSelect }) {
  return (
    <div
      className="filter-chips flex items-center gap-space-sm overflow-x-auto min-w-0 flex-1 pb-1 sm:pb-0"
      id="sub-filters"
    >
      {loading ? (
        // Before initial data loads, match the static "All" chip from the old HTML.
        <button
          type="button"
          disabled
          className="chip shrink-0 whitespace-nowrap px-3 py-1.5 font-label-sm text-label-sm border-2 border-on-surface rounded-full bg-primary text-on-primary"
        >
          All
        </button>
      ) : (
        categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={'pill shrink-0 whitespace-nowrap ' + (activeFilter === cat ? 'active' : '')}
            onClick={() => onSelect(cat)}
          >
            {cat}
          </button>
        ))
      )}
    </div>
  );
}
