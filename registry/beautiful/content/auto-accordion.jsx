"use client";

import { useEffect, useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Accordion that opens the next card by itself every `interval` ms while on screen.
// A thin bar shows the time left. It pauses on hover and stops for good once the user clicks a card.
//
//   <AutoAccordion color="blue" items={[
//       { title: "First", content: <p>…</p> },
//       { title: "Second", content: <p>…</p> },
//   ]} />

export default function AutoAccordion({ items, color = "blue", interval = 6000 }) {
    color = COLORS[color] ?? color;
    const ref = useRef(null);
    const [open, setOpen] = useState(0);
    const [auto, setAuto] = useState(true);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    const running = auto && inView && !paused && items.length > 1;

    useEffect(() => {
        if (!running) return;
        const id = setTimeout(() => setOpen((i) => (i + 1) % items.length), interval);
        return () => clearTimeout(id);
    }, [running, open, interval, items.length]);

    const toggle = (index) => {
        setAuto(false);
        setOpen((i) => (i === index ? -1 : index));
    };

    return (
        <div ref={ref} className="grid gap-3" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {items.map((item, index) => {
                const isOpen = index === open;
                return (
                    <div key={index} className="overflow-hidden rounded-xl text-white shadow-lg" style={{ background: color }}>
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => toggle(index)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left font-semibold">
                            {item.title}
                            <span className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>⌄</span>
                        </button>

                        {/* grid rows 0fr → 1fr animates the height; the content fades in after it */}
                        <div className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                            <div className="min-h-0 overflow-hidden">
                                <div className={`px-4 pb-4 transition-opacity duration-500 ${isOpen ? "opacity-100 delay-150" : "opacity-0"}`}>
                                    {item.content}
                                </div>
                            </div>
                        </div>

                        {auto && isOpen && items.length > 1 && (
                            <div className="h-1 bg-black/25">
                                <div
                                    key={open}
                                    className="h-full origin-left bg-white/70"
                                    style={{
                                        animation: `accordion-timer ${interval}ms linear forwards`,
                                        animationPlayState: running ? "running" : "paused",
                                    }}
                                />
                            </div>
                        )}
                    </div>
                );
            })}
            <style>{`@keyframes accordion-timer { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
        </div>
    );
}
