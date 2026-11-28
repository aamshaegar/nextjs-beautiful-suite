"use client";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Switch between table / list / grid views.
//
//   const [view, setView] = useState("grid");
//   <ViewToggle value={view} onChange={setView} color="blue" />
//   <ViewToggle value={view} onChange={setView} views={["list", "grid"]} label="Change view" />

const ICONS = {
    table: <path d="M3 5h18v14H3zM3 10h18M3 15h18M9 5v14" />,
    list: <path d="M4 6h16M4 12h16M4 18h16" />,
    grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
};

export default function ViewToggle({ value, onChange, views = ["table", "list", "grid"], color = "blue", label }) {
    color = COLORS[color] ?? color;
    return (
        <div className="flex items-center gap-2">
            {label && <span className="text-sm opacity-70">{label}</span>}
            <div className="inline-flex gap-1 rounded-xl border border-black/10 bg-black/5 p-1 dark:border-white/10 dark:bg-white/5">
                {views.map((view) => {
                    const active = value === view;
                    return (
                        <button
                            key={view}
                            type="button"
                            aria-label={view}
                            aria-pressed={active}
                            title={view}
                            onClick={() => onChange(view)}
                            className={`rounded-lg p-2 transition ${active ? "text-white shadow" : "opacity-60 hover:opacity-100"}`}
                            style={active ? { background: color } : undefined}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">{ICONS[view]}</svg>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
