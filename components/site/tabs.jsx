"use client";

import { useState } from "react";

// Simple tabs: labels on top, one panel shown at a time (panels are rendered on the server)
export function Tabs({ tabs }) {
    const [active, setActive] = useState(0);
    return (
        <div className="space-y-3">
            <div role="tablist" className="inline-flex gap-1 rounded-xl border bg-card/60 p-1">
                {tabs.map((t, i) => (
                    <button key={t.label} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
                        className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${i === active ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}>
                        {t.label}
                    </button>
                ))}
            </div>
            {tabs.map((t, i) => <div key={t.label} hidden={i !== active}>{t.panel}</div>)}
        </div>
    );
}
