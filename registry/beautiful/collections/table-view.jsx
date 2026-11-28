"use client";

import { Fragment, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Table with a colored header, hover rows and optional expandable details.
//
//   <TableView
//       color="blue"
//       columns={[
//           { key: "title", label: "Title", width: "3fr" },
//           { key: "year", label: "Year", align: "center" },
//           { key: "open", label: "", render: (row) => <button>Open</button> },
//       ]}
//       rows={rows}                                   // [{ id, title, year, … }]
//       expand={(row) => <p>{row.description}</p>}   // optional: click a row to show this
//   />

export default function TableView({ columns, rows, expand, color = "blue", empty = "No results", className = "" }) {
    color = COLORS[color] ?? color;
    const [open, setOpen] = useState(null);
    const template = columns.map((c) => c.width ?? "1fr").join(" ") + (expand ? " 2rem" : "");
    const align = (c) => (c.align === "center" ? "text-center" : c.align === "right" ? "text-right" : "text-left");

    return (
        <div className={`overflow-x-auto rounded-xl border border-black/10 bg-white text-sm text-neutral-800 shadow-md ${className}`}>
            <div className="min-w-[36rem]">
                <div className="grid items-center gap-4 px-5 py-3 text-xs font-semibold tracking-wide text-white uppercase" style={{ gridTemplateColumns: template, background: color }}>
                    {columns.map((c) => <div key={c.key} className={align(c)}>{c.label}</div>)}
                    {expand && <div />}
                </div>

                {!rows.length && <p className="p-8 text-center text-neutral-400">{empty}</p>}

                <div className="divide-y divide-black/5">
                    {rows.map((row, i) => {
                        const id = row.id ?? i;
                        const isOpen = open === id;
                        return (
                            <Fragment key={id}>
                                <div
                                    onClick={() => expand && setOpen(isOpen ? null : id)}
                                    className={`grid items-center gap-4 px-5 py-3.5 transition-colors ${expand ? "cursor-pointer" : ""}`}
                                    style={{ gridTemplateColumns: template, background: isOpen ? `color-mix(in oklab, ${color} 8%, white)` : undefined }}
                                    onMouseEnter={(e) => !isOpen && (e.currentTarget.style.background = `color-mix(in oklab, ${color} 5%, white)`)}
                                    onMouseLeave={(e) => !isOpen && (e.currentTarget.style.background = "")}>
                                    {columns.map((c) => (
                                        <div key={c.key} className={`min-w-0 truncate ${align(c)}`} onClick={c.render ? (e) => e.stopPropagation() : undefined}>
                                            {c.render ? c.render(row) : (row[c.key] ?? "–")}
                                        </div>
                                    ))}
                                    {expand && <span className={`text-center text-neutral-400 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>⌄</span>}
                                </div>
                                {expand && (
                                    <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                                        <div className="min-h-0 overflow-hidden">
                                            <div className="border-l-4 px-5 py-4 text-neutral-600" style={{ borderColor: color, background: `color-mix(in oklab, ${color} 4%, white)` }}>
                                                {expand(row)}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </Fragment>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
