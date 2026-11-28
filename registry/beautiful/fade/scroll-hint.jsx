"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Floating "scroll down" arrow. Fades in only when the page has more content below,
// fades out as soon as the visitor starts scrolling.
//
//   <ScrollHint color="blue" />

export default function ScrollHint({ color = "blue", label = "Scroll down" }) {
    color = COLORS[color] ?? color;
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const update = () => {
            const moreBelow = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight) > 120;
            setIsVisible(moreBelow && window.scrollY < 80);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" })}
            className={`fixed bottom-6 left-1/2 z-40 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-lg transition-opacity duration-300 ${isVisible ? "opacity-100" : "pointer-events-none opacity-0"}`}
            style={{ background: color }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7 animate-bounce">
                <path d="m6 9 6 6 6-6" />
            </svg>
        </button>
    );
}
