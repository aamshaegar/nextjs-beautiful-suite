"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Date + time pill ("Sat 15 Nov  18:42"). Rendered after mount only,
// so the server (other time zone) and the browser never disagree.
//
//   <ClockBadge />
//   <ClockBadge locale="it-IT" color="emerald" />

export default function ClockBadge({ locale, color = "blue", className = "" }) {
    color = COLORS[color] ?? color;
    const [now, setNow] = useState(null);

    useEffect(() => {
        const tick = () => setNow(new Date());
        tick();
        const id = setInterval(tick, 15_000);
        return () => clearInterval(id);
    }, []);

    return (
        <div
            className={`inline-flex h-9 min-w-40 items-center justify-center gap-3 rounded-lg px-4 text-sm font-medium whitespace-nowrap text-white shadow-lg backdrop-blur ${className}`}
            style={{ background: `color-mix(in oklab, ${color} 80%, transparent)` }}>
            {now ? (
                <>
                    <time dateTime={now.toISOString()}>
                        {now.toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short" })}
                    </time>
                    <span className="h-4 w-px bg-white/40" />
                    <span className="tabular-nums">{now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" })}</span>
                </>
            ) : (
                <span className="opacity-0">—</span>
            )}
        </div>
    );
}
