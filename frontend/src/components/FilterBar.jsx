const FILTERS = [
  { value: "all", label: "All" },
  { value: "incomplete", label: "Incomplete" },
  { value: "completed", label: "Completed" },
];

export function FilterBar({ current, onChange, counts }) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          className={`btn btn-filter${current === f.value ? " btn-filter--active" : ""}`}
          onClick={() => onChange(f.value)}
          aria-pressed={current === f.value}
        >
          {f.label}
          {counts && (
            <span className="filter-count">
              {f.value === "all" ? counts.total : f.value === "completed" ? counts.completed : counts.incomplete}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
