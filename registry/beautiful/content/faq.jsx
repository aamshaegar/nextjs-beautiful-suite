"use client";

import { useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Questions and answers, optionally grouped in categories. One answer open at a time.
//
//   <Faq color="blue" items={[
//       { question: "Is it free?", answer: "Yes." },
//       { question: "Can I change colors?", answer: "Every component takes a color." },
//   ]} />
//
//   <Faq groups={{ General: [{ question, answer }, …], Billing: [ … ] }} />

function Item({ item, open, onToggle, color }) {
    return (
        <div className="overflow-hidden rounded-xl border border-black/10 bg-white text-neutral-800 transition-shadow"
            style={open ? { boxShadow: `0 0 0 2px ${color}` } : undefined}>
            <button type="button" aria-expanded={open} onClick={onToggle}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left font-medium">
                {item.question}
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                    style={{ background: color }}>+</span>
            </button>
            <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
                <div className="min-h-0 overflow-hidden">
                    <div className={`px-4 pb-4 text-sm leading-relaxed text-neutral-600 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>
                        {item.answer}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Faq({ items, groups, color = "blue" }) {
    color = COLORS[color] ?? color;
    const [open, setOpen] = useState(null);
    const sections = groups ? Object.entries(groups) : [[null, items]];

    return (
        <div className="space-y-6">
            {sections.map(([name, list]) => (
                <section key={name ?? "faq"} className="space-y-2">
                    {name && <h3 className="mb-3 text-sm font-semibold tracking-wider uppercase" style={{ color }}>{name}</h3>}
                    {list.map((item, i) => {
                        const id = `${name}-${i}`;
                        return <Item key={id} item={item} color={color} open={open === id} onToggle={() => setOpen(open === id ? null : id)} />;
                    })}
                </section>
            ))}
        </div>
    );
}
