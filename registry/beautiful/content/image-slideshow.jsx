"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Cross-fading slideshow with prev/next buttons, dots and an optional caption.
// Pauses while hovered and when the tab is hidden.
//
//   <ImageSlideshow color="blue" items={[
//       { image: "/a.jpg", caption: "First" },
//       { image: "/b.jpg", caption: "Second" },
//   ]} />

export default function ImageSlideshow({ items, color = "blue", interval = 4500, fade = 1000, aspect = "16 / 9", className = "" }) {
    color = COLORS[color] ?? color;
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = items.length;
    const go = (i) => setIndex((i + count) % count);

    useEffect(() => {
        if (paused || count < 2) return;
        const id = setTimeout(() => !document.hidden && go(index + 1), interval);
        return () => clearTimeout(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index, paused, interval, count]);

    const arrow = "absolute top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-lg opacity-0 transition group-hover:opacity-100 hover:brightness-110";

    return (
        <figure className={className} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div className="group relative overflow-hidden rounded-xl" style={{ aspectRatio: aspect, background: color }}>
                {items.map((item, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        key={i}
                        src={item.image}
                        alt={item.caption ?? ""}
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{ opacity: i === index ? 1 : 0, transition: `opacity ${fade}ms ease-in-out` }}
                    />
                ))}
                {count > 1 && (
                    <>
                        <button type="button" aria-label="Previous" onClick={() => go(index - 1)} className={`${arrow} left-3`} style={{ background: color }}>‹</button>
                        <button type="button" aria-label="Next" onClick={() => go(index + 1)} className={`${arrow} right-3`} style={{ background: color }}>›</button>
                        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                            {items.map((_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    aria-label={`Slide ${i + 1}`}
                                    onClick={() => go(i)}
                                    className="h-2 rounded-full transition-all"
                                    style={{ width: i === index ? 20 : 8, background: i === index ? "white" : "rgb(255 255 255 / 0.5)" }}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
            {items[index]?.caption && (
                <figcaption className="mt-2 text-center text-sm" style={{ color }}>{items[index].caption}</figcaption>
            )}
        </figure>
    );
}
