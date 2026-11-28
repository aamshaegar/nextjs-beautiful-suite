"use client";

import { useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Small "i" icon that shows a tooltip on hover or focus. Opens on the side with more room.
//
//   <InfoTooltip text="Visible only to admins." />
//   <InfoTooltip text="Any content" color="violet" side="bottom">Hover me</InfoTooltip>
//
// side: "auto" | "top" | "bottom" | "left" | "right"

const PLACE = {
    top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
    bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
    left: "right-full top-1/2 mr-2 -translate-y-1/2",
    right: "left-full top-1/2 ml-2 -translate-y-1/2",
};

export default function InfoTooltip({ text, side = "auto", color = "blue", width = 260, children }) {
    color = COLORS[color] ?? color;
    const ref = useRef(null);
    const [open, setOpen] = useState(false);
    const [place, setPlace] = useState("top");

    const show = () => {
        if (side === "auto") {
            const r = ref.current.getBoundingClientRect();
            setPlace(r.top > 120 ? "top" : "bottom");
        } else setPlace(side);
        setOpen(true);
    };

    return (
        <span ref={ref} className="relative inline-flex items-center gap-1.5" onMouseEnter={show} onMouseLeave={() => setOpen(false)} onFocus={show} onBlur={() => setOpen(false)}>
            {children}
            <button type="button" aria-label="More info" className="flex h-5 w-5 items-center justify-center rounded-full font-serif text-xs font-bold text-white italic transition-transform hover:scale-110" style={{ background: color }}>
                i
            </button>
            <span role="tooltip"
                className={`pointer-events-none absolute z-50 rounded-lg bg-white px-3.5 py-2.5 text-left text-sm font-normal text-neutral-700 shadow-xl ring-1 ring-black/10 transition duration-150 ${PLACE[place]} ${open ? "opacity-100" : "opacity-0"}`}
                style={{ width, borderTop: `3px solid ${color}` }}>
                {text}
            </span>
        </span>
    );
}
