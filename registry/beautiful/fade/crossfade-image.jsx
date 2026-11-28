"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// An image that cross-fades smoothly whenever `src` changes.
// The new image is loaded first, then faded in on top of the old one.
//
//   <CrossfadeImage src={images[i]} color="#0f172a" className="h-64 w-full rounded-xl" />
//
// color: any CSS color shown behind the images (also while the first one loads)

export default function CrossfadeImage({ src, alt = "", duration = 1200, color = "transparent", className = "" }) {
    color = COLORS[color] ?? color;
    const [current, setCurrent] = useState(src);
    const [previous, setPrevious] = useState(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        if (src === current) return;
        const img = new Image();
        img.src = src;
        img.onload = () => {
            setPrevious(current);
            setCurrent(src);
            setIsVisible(false);
            requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [src]);

    return (
        <div className={`relative overflow-hidden ${className}`} style={{ background: color }}>
            {previous && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previous} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                key={current}
                src={current}
                alt={alt}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ opacity: isVisible ? 1 : 0, transition: `opacity ${duration}ms ease-in-out` }}
            />
        </div>
    );
}
