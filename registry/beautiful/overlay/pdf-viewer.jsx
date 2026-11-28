"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Modal PDF viewer: fades in over the page, Esc / click outside closes it.
//
//   const [pdf, setPdf] = useState("");
//   <button onClick={() => setPdf("/docs/guide.pdf")}>Open</button>
//   <PdfViewer src={pdf} onClose={() => setPdf("")} color="blue" />

export default function PdfViewer({ src, onClose, title, color = "blue" }) {
    color = COLORS[color] ?? color;
    const [isVisible, setIsVisible] = useState(false);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        if (!src) return;
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
            setIsVisible(false);
            setLoaded(false);
        };
    }, [src, onClose]);

    if (!src) return null;
    const fileName = decodeURIComponent(src.split("/").pop().split("?")[0]);
    const heading = title || fileName;

    return createPortal(
        <div
            onClick={onClose}
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2 backdrop-blur-sm transition-opacity duration-200 sm:p-8 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            <div
                role="dialog"
                aria-modal="true"
                aria-label={heading}
                onClick={(e) => e.stopPropagation()}
                className={`flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white shadow-2xl transition-transform duration-200 ${isVisible ? "scale-100" : "scale-95"}`}>
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 text-white" style={{ background: color }}>
                    <span className="truncate font-semibold">{heading}</span>
                    <span className="flex shrink-0 items-center gap-2">
                        <a href={src} target="_blank" rel="noopener noreferrer" className="rounded-md px-3 py-1 text-sm hover:bg-white/20">Open</a>
                        <a href={src} download={fileName} className="rounded-md px-3 py-1 text-sm hover:bg-white/20">Download</a>
                        <button type="button" onClick={onClose} aria-label="Close" autoFocus className="rounded-md px-2 py-1 text-lg leading-none hover:bg-white/20">✕</button>
                    </span>
                </div>
                <div className="relative min-h-0 flex-1 bg-neutral-100">
                    {!loaded && <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">Loading…</div>}
                    <iframe src={src} title={heading} onLoad={() => setLoaded(true)} className="relative h-full w-full border-0" />
                </div>
            </div>
        </div>,
        document.body
    );
}
