"use client";

import { useEffect, useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Fades + slides its content in the first time it scrolls into view.
//
//   <Reveal>…</Reveal>
//   <Reveal delay={150} direction="zoom" color="#06b6d4">…</Reveal>
//
// direction: "none" | "up" | "down" | "left" | "right" | "zoom"
// color:     any CSS color — the content appears out of a veil of that color

const START = {
    none: "none",
    up: "translateY(28px)",
    down: "translateY(-28px)",
    left: "translateX(28px)",
    right: "translateX(-28px)",
    zoom: "translateY(16px) scale(0.95)",
};

export default function Reveal({ children, direction = "up", duration = 800, delay = 0, color, className = "" }) {
    color = COLORS[color] ?? color;
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const transition = `opacity ${duration}ms ease-out ${delay}ms, transform ${duration}ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}ms`;

    return (
        <div
            ref={ref}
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
