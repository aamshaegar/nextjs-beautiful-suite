"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Fades its content in on mount. Use it in app/template.jsx to fade every page in.
//
//   <FadeIn>…</FadeIn>
//   <FadeIn direction="up" delay={200} color="blue">…</FadeIn>
//
// direction: "none" | "up" | "down" | "left" | "right" | "zoom"
// color:     any CSS color — the content appears out of a veil of that color

const START = {
    none: "none",
    up: "translateY(16px)",
    down: "translateY(-16px)",
    left: "translateX(16px)",
    right: "translateX(-16px)",
    zoom: "scale(0.95)",
};

export default function FadeIn({ children, direction = "up", duration = 700, delay = 0, color, className = "" }) {
    color = COLORS[color] ?? color;
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // two frames: the hidden state is painted first, so the transition always runs
        let second = 0;
        const first = requestAnimationFrame(() => {
            second = requestAnimationFrame(() => setIsVisible(true));
        });
        return () => {
            cancelAnimationFrame(first);
            cancelAnimationFrame(second);
        };
    }, []);

    const transition = `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms ease-out ${delay}ms`;

    return (
        <div
            className={`relative ${className}`}
            style={{
                opacity: isVisible || color ? 1 : 0,
                transform: isVisible ? "none" : START[direction],
                transition,
            }}>
            {children}
            {color && (
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit]"
                    style={{ background: color, opacity: isVisible ? 0 : 1, transition }}
                />
            )}
        </div>
    );
}
