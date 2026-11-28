"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// A book that opens from its cover and turns its pages in 3D (pure CSS, no libraries).
// Click the right / left page, use the arrows, or the ← → keys.
// pages: image URLs or any React nodes. The first page is the cover.
//
//   <FlipBook color="amber" pages={["/cover.jpg", "/p1.jpg", "/p2.jpg", "/p3.jpg"]} />
//   <FlipBook pages={[<Cover />, <p>Page 1</p>, <p>Page 2</p>]} width={260} />

export default function FlipBook({ pages, width = 240, ratio = 297 / 210, color = "blue", duration = 900, className = "" }) {
    color = COLORS[color] ?? color;
    const [turned, setTurned] = useState(0); // how many leaves have been turned
    const leaves = Math.ceil(pages.length / 2);
    const height = Math.round(width * ratio);

    const next = () => setTurned((t) => Math.min(leaves, t + 1));
    const prev = () => setTurned((t) => Math.max(0, t - 1));

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [leaves]);

    // closed on the cover → centred on the right page; closed on the back → centred on the left page
    const shift = turned === 0 ? -width / 2 : turned === leaves ? width / 2 : 0;

    const face = (page, side) => (
        <div className="absolute inset-0 overflow-hidden bg-white [backface-visibility:hidden]"
            style={{ transform: side === "back" ? "rotateY(180deg)" : undefined, borderRadius: side === "back" ? "6px 0 0 6px" : "0 6px 6px 0" }}>
            {page === undefined ? null : typeof page === "string"
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={page} alt="" draggable={false} className="h-full w-full object-cover" />
                : <div className="h-full w-full p-5 text-sm text-neutral-700">{page}</div>}
            {/* soft shade along the spine */}
            <div className="pointer-events-none absolute inset-0"
                style={{ background: `linear-gradient(${side === "back" ? "270deg" : "90deg"}, rgba(0,0,0,0.18), transparent 12%)` }} />
        </div>
    );

    return (
        <div className={`flex flex-col items-center gap-6 ${className}`}>
            <div className="relative [perspective:2200px]" style={{ width: width * 2, height }}>
                <div className="absolute inset-0 transition-transform ease-in-out" style={{ transform: `translateX(${shift}px)`, transitionDuration: `${duration}ms` }}>
                    {/* the book's back board, under the open pages */}
                    {turned > 0 && turned < leaves && (
                        <div className="absolute -inset-2 rounded-lg shadow-2xl" style={{ background: `color-mix(in oklab, ${color} 55%, black)` }} />
                    )}
                    {Array.from({ length: leaves }, (_, i) => {
                        const isTurned = i < turned;
                        return (
                            <div key={i}
                                onClick={() => (isTurned ? prev() : next())}
                                className="absolute top-0 cursor-pointer shadow-lg transition-transform ease-in-out [transform-style:preserve-3d]"
                                style={{
                                    left: width,
                                    width,
                                    height,
                                    transformOrigin: "left center",
                                    transform: `rotateY(${isTurned ? -180 : 0}deg)`,
                                    transitionDuration: `${duration}ms`,
                                    // unturned leaves: first on top; turned leaves: last turned on top
                                    zIndex: isTurned ? i + 1 : leaves - i,
                                }}>
                                {face(pages[i * 2], "front")}
                                {face(pages[i * 2 + 1], "back")}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button type="button" onClick={prev} disabled={turned === 0} aria-label="Previous page"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-lg transition hover:brightness-110 disabled:opacity-30" style={{ background: color }}>‹</button>
                <span className="w-16 text-center text-sm tabular-nums opacity-70">{turned} / {leaves}</span>
                <button type="button" onClick={next} disabled={turned === leaves} aria-label="Next page"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-xl text-white shadow-lg transition hover:brightness-110 disabled:opacity-30" style={{ background: color }}>›</button>
            </div>
        </div>
    );
}
