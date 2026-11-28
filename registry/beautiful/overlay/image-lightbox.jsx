"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Full-screen image viewer: fades in, ← → / Esc keys, arrows, thumbnails, swipe on phones,
// click the image to zoom.
//
//   const [open, setOpen] = useState(null);           // index of the image to show, or null
//   <img src={images[0]} onClick={() => setOpen(0)} />
//   <ImageLightbox images={images} index={open} onClose={() => setOpen(null)} color="blue" />
//
// images: ["/a.jpg", …] or [{ src: "/a.jpg", caption: "…" }, …]

export default function ImageLightbox({ images, index = null, onClose, color = "blue" }) {
    color = COLORS[color] ?? color;
    const open = index !== null && index !== undefined;
    const [current, setCurrent] = useState(index ?? 0);
    const [isVisible, setIsVisible] = useState(false);
    const [zoomed, setZoomed] = useState(false);
    const [touchX, setTouchX] = useState(null);

    const items = images.map((img) => (typeof img === "string" ? { src: img } : img));
    const count = items.length;
    const go = (step) => { setZoomed(false); setCurrent((i) => (i + step + count) % count); };

    // a new index opens the viewer at that image
    const [prevIndex, setPrevIndex] = useState(index);
    if (index !== prevIndex) {
        setPrevIndex(index);
        if (open) setCurrent(index);
    }

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
            setIsVisible(false);
            setZoomed(false);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, onClose, count]);

    if (!open || !count) return null;
    const item = items[current];
    const arrow = "absolute top-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full text-3xl text-white shadow-lg transition hover:brightness-110";

    return createPortal(
        <div
            onClick={onClose}
            onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - touchX;
                if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
            }}
            className={`fixed inset-0 z-50 flex flex-col bg-black/90 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            <div className="flex items-center justify-between px-4 py-3 text-white">
                <span className="text-sm text-white/70">{current + 1} / {count}</span>
                <button type="button" onClick={onClose} aria-label="Close" autoFocus
                    className="flex h-10 w-10 items-center justify-center rounded-full text-xl" style={{ background: color }}>✕</button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    key={current}
                    src={item.src}
                    alt={item.caption ?? ""}
                    onClick={(e) => { e.stopPropagation(); setZoomed(!zoomed); }}
                    className={`max-h-full max-w-full animate-[lightbox-in_300ms_ease-out] object-contain transition-transform duration-300 ${zoomed ? "scale-[2] cursor-zoom-out" : "cursor-zoom-in"}`}
                />
                {count > 1 && (
                    <>
                        <button type="button" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }} className={`${arrow} left-4`} style={{ background: color }}>‹</button>
                        <button type="button" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }} className={`${arrow} right-4`} style={{ background: color }}>›</button>
                    </>
                )}
            </div>

            {item.caption && <p className="py-2 text-center text-sm text-white">{item.caption}</p>}

            {count > 1 && (
                <div className="flex justify-center gap-2 overflow-x-auto p-3" onClick={(e) => e.stopPropagation()}>
                    {items.map((it, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            key={i}
                            src={it.src}
                            alt=""
                            onClick={() => { setZoomed(false); setCurrent(i); }}
                            className={`h-14 w-20 cursor-pointer rounded-md object-cover transition ${i === current ? "opacity-100" : "opacity-50 hover:opacity-80"}`}
                            style={{ outline: i === current ? `2px solid ${color}` : "none", outlineOffset: 2 }}
                        />
                    ))}
                </div>
            )}
            <style>{`@keyframes lightbox-in { from { opacity: 0; transform: scale(0.97) } }`}</style>
        </div>,
        document.body
    );
}
