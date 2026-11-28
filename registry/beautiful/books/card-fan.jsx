"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// A group of cards or books that spring in one after the other. The hovered one comes to the front.
// Works with any number of items: the spacing shrinks to fit.
// Items without an image get a cover drawn in the chosen color.
//
//   <CardFan items={[{ title: "Book one", subtitle: "Author", image: "/cover.jpg" }, …]} onOpen={(item) => {}} />
//   <CardFan items={items} layout="arc" shape="book" color="amber" />
//
// layout: "fan" | "arc" | "stack" | "cascade" | "spread"
// shape:  "card" (white frame) | "book" (spine and page edges)
// hover:  "lift" | "tilt" | "zoom" | "none"

// spring-like easing (overshoots a little, then settles)
const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

// where card i of count sits in each layout (x, y in px, rotation in degrees)
function position(layout, i, count, width) {
    const d = i - (count - 1) / 2;                      // -2 … 2 for 5 cards
    const step = Math.min(width * 0.65, 560 / Math.max(1, count - 1)); // spacing shrinks with more cards
    switch (layout) {
        case "arc":
            return { x: d * step, y: -Math.cos((d / Math.max(1, count)) * Math.PI) * 30 + 30, rotate: d * (40 / Math.max(1, count)) };
        case "stack":
            return { x: d * 4, y: -i * 3, rotate: ((i * 37) % 11) - 5 };
        case "cascade":
            return { x: (i - (count - 1) / 2) * Math.min(40, step / 2), y: (i - (count - 1) / 2) * 18, rotate: 0 };
        case "spread":
            return { x: d * Math.min(width + 16, 640 / Math.max(1, count)), y: 0, rotate: 0 };
        default: // fan
            return { x: d * step, y: d * d * (40 / Math.max(1, count)), rotate: d * (45 / Math.max(1, count)) };
    }
}

const HOVER = {
    lift: (p) => `translate(${p.x}px, ${p.y - 36}px) rotate(0deg) scale(1.1)`,
    tilt: (p) => `translate(${p.x}px, ${p.y - 20}px) rotate(${p.rotate}deg) scale(1.08) rotateY(-14deg)`,
    zoom: (p) => `translate(${p.x}px, ${p.y}px) rotate(${p.rotate}deg) scale(1.18)`,
    none: (p) => `translate(${p.x}px, ${p.y}px) rotate(${p.rotate}deg)`,
};

// drawn cover for items without an image
function Cover({ item, color }) {
    return (
        <div className="absolute inset-0 flex flex-col justify-between p-4 text-white"
            style={{ background: `linear-gradient(160deg, ${color}, color-mix(in oklab, ${color} 55%, black))` }}>
            <div className="h-1 w-10 rounded-full bg-white/80" />
            <div>
                <p className="text-lg leading-tight font-bold">{item.title}</p>
                {item.subtitle && <p className="mt-2 text-xs opacity-80">{item.subtitle}</p>}
            </div>
            <div className="h-px w-full bg-white/30" />
        </div>
    );
}

export default function CardFan({
    items, onOpen, layout = "fan", shape = "card", hover = "lift", width = 160, color = "blue", className = "",
}) {
    color = COLORS[color] ?? color;
    const [isVisible, setIsVisible] = useState(false);
    const [hovered, setHovered] = useState(null);
    const [entered, setEntered] = useState(false); // entrance finished: hover moves without delay
    const count = items.length;
    const book = shape === "book";

    useEffect(() => {
        const id = requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
        const done = setTimeout(() => setEntered(true), 1000 + count * 100);
        return () => { cancelAnimationFrame(id); clearTimeout(done); };
    }, [count]);

    return (
        <ul className={`relative mx-auto flex w-full items-center justify-center [perspective:1200px] ${className}`} style={{ height: width * 1.414 + 140 }}>
            {items.map((item, i) => {
                const p = position(layout, i, count, width);
                const delay = entered ? 0 : 200 + i * 90;
                const transform = !isVisible
                    ? "translate(0, 40px) rotate(0deg) scale(0.8)"
                    : hovered === i ? HOVER[hover](p) : `translate(${p.x}px, ${p.y}px) rotate(${p.rotate}deg)`;
                return (
                    <li key={i} className="absolute"
                        style={{
                            zIndex: hovered === i ? 100 : layout === "stack" || layout === "cascade" ? i : 50 - Math.round(Math.abs(i - (count - 1) / 2) * 2),
                            opacity: isVisible ? 1 : 0,
                            transform,
                            transition: `transform 700ms ${SPRING} ${delay}ms, opacity 300ms ease-out ${delay}ms`,
                        }}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(null)}>
                        <button type="button" onClick={() => onOpen?.(item)} aria-label={item.title}
                            className={`relative block transition-shadow duration-300 ${book ? "rounded-r-md rounded-l-sm" : "rounded-lg bg-white p-2 ring-1 ring-black/5"}`}
                            style={{ boxShadow: hovered === i ? "0 30px 60px -12px rgba(0,0,0,0.55)" : "0 18px 40px -14px rgba(0,0,0,0.45)" }}>
                            <div className={`relative aspect-[210/297] overflow-hidden ${book ? "rounded-r-md rounded-l-sm" : "rounded-md"}`} style={{ width }}>
                                {item.image
                                    // eslint-disable-next-line @next/next/no-img-element
                                    ? <img src={item.image} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                                    : <Cover item={item} color={color} />}
                                {book && (
                                    <>
                                        {/* spine: dark band with a highlight, on the left edge */}
                                        <div className="pointer-events-none absolute inset-y-0 left-0 w-3"
                                            style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.45), rgba(255,255,255,0.25) 45%, rgba(0,0,0,0.15))" }} />
                                        {/* glossy light across the cover */}
                                        <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-transparent via-white/10 to-white/25" />
                                    </>
                                )}
                            </div>
                            {/* page edges, visible on the right and bottom of a book */}
                            {book && (
                                <div className="absolute top-1 -right-1.5 bottom-0.5 -z-10 w-2 rounded-r-sm"
                                    style={{ background: "repeating-linear-gradient(90deg, #f5f1e8 0 1px, #dcd5c5 1px 2px)" }} />
                            )}
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}
