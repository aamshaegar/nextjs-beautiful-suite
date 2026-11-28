"use client";

import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// PDF reader, one page at a time: drag to move, Ctrl + wheel / buttons to zoom, rotate,
// page field + arrows (also ← → keys), loading and error states. Uses react-pdf (npm i react-pdf).
//
//   <PdfReader file="/docs/document.pdf" color="blue" className="h-[80vh]" />
//   <PdfReader file={blobUrl} initialPage={12} title="My document" />
//
// Zoom and rotation can also be driven from outside (your own controls):
//   <PdfReader file={url} zoom={zoom} rotation={rotation}
//       onZoomChange={setZoom} onRotationChange={setRotation} controls={["pages"]} />
//
// controls: which toolbar groups to show — "pages", "zoom", "rotate" (default: all)

// react-pdf runs in the browser only: loaded on demand (works in Next.js and Vite)
const loadPdf = () => import("react-pdf").then((m) => {
    m.pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
    return m;
});
const Document = lazy(() => loadPdf().then((m) => ({ default: m.Document })));
const Page = lazy(() => loadPdf().then((m) => ({ default: m.Page })));

// true in the browser, false while rendering on the server
const useIsClient = () => useSyncExternalStore(() => () => {}, () => true, () => false);

const ZMIN = 0.3, ZMAX = 3;
const clamp = (z) => Math.min(ZMAX, Math.max(ZMIN, Math.round(z * 100) / 100));

export default function PdfReader({
    file, title, initialPage = 1, color = "blue", className = "",
    zoom: zoomProp, rotation: rotationProp, onZoomChange, onRotationChange,
    controls = ["pages", "zoom", "rotate"],
}) {
    color = COLORS[color] ?? color;
    const box = useRef(null);
    const drag = useRef(null);
    const [pages, setPages] = useState(0);
    const [page, setPage] = useState(initialPage);
    const [input, setInput] = useState(null);       // page field while typing
    const [zoomState, setZoomState] = useState(zoomProp ?? 1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [rotationState, setRotationState] = useState(rotationProp ?? 0);
    const [error, setError] = useState(false);
    const [rendering, setRendering] = useState(true);
    const [dragging, setDragging] = useState(false);
    const isClient = useIsClient();

    // controlled when the prop is given, internal state otherwise
    const zoom = zoomProp ?? zoomState;
    const rotation = rotationProp ?? rotationState;
    const setZoom = (value) => {
        const next = clamp(typeof value === "function" ? value(zoom) : value);
        setZoomState(next);
        onZoomChange?.(next);
    };
    const setRotation = (value) => {
        const next = (((typeof value === "function" ? value(rotation) : value) % 360) + 360) % 360;
        setRotationState(next);
        onRotationChange?.(next);
    };
    const zoomRef = useRef(setZoom);
    useEffect(() => { zoomRef.current = setZoom; });

    const go = (n) => {
        const target = Math.min(pages || 1, Math.max(1, n));
        if (target === page) return;
        setPage(target);
        setRendering(true);
        setPan({ x: 0, y: 0 });
    };
    const reset = () => { setZoom(1); setPan({ x: 0, y: 0 }); setRotation(0); };

    // Ctrl + wheel (and trackpad pinch) zooms the page, not the browser
    useEffect(() => {
        const el = box.current;
        const onWheel = (e) => {
            if (!e.ctrlKey) return;
            e.preventDefault();
            zoomRef.current((z) => z * (e.deltaY < 0 ? 1.1 : 1 / 1.1));
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, []);

    useEffect(() => {
        const onKey = (e) => {
            if (e.target.tagName === "INPUT") return;
            if (e.key === "ArrowRight") go(page + 1);
            if (e.key === "ArrowLeft") go(page - 1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });

    const button = "flex h-9 w-9 items-center justify-center rounded-lg text-white/90 transition hover:bg-white/15 disabled:opacity-30 disabled:hover:bg-transparent";

    return (
        <div className={`relative flex min-h-[28rem] flex-col overflow-hidden rounded-xl border border-black/10 bg-neutral-200 ${className}`}>
            {/* toolbar */}
            <div className="z-10 flex flex-wrap items-center gap-1 px-3 py-2 text-white" style={{ background: color }}>
                {title && <span className="mr-auto truncate px-1 text-sm font-semibold">{title}</span>}
                {controls.includes("pages") && (
                    <div className={`flex items-center gap-1 ${title ? "" : "mr-auto"}`}>
                        <button type="button" className={button} onClick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page">‹</button>
                        <input
                            aria-label="Page"
                            inputMode="numeric"
                            value={input ?? page}
                            onFocus={(e) => { setInput(String(page)); e.target.select(); }}
                            onChange={(e) => setInput(e.target.value.replace(/\D/g, ""))}
                            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                            onBlur={() => { if (input) go(Number(input)); setInput(null); }}
                            className="w-11 rounded-md bg-white/15 py-1 text-center text-sm outline-none focus:bg-white/25"
                        />
                        <span className="text-sm text-white/70">/ {pages || "–"}</span>
                        <button type="button" className={button} onClick={() => go(page + 1)} disabled={page >= pages} aria-label="Next page">›</button>
                    </div>
                )}
                {controls.includes("zoom") && (
                    <div className="flex items-center gap-1">
                        <span className="mx-1 h-5 w-px bg-white/25" />
                        <button type="button" className={button} onClick={() => setZoom(zoom - 0.1)} disabled={zoom <= ZMIN} aria-label="Zoom out">−</button>
                        <input type="range" min={ZMIN} max={ZMAX} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))}
                            aria-label="Zoom" className="hidden w-24 accent-white sm:block" />
                        <button type="button" className={button} onClick={() => setZoom(zoom + 0.1)} disabled={zoom >= ZMAX} aria-label="Zoom in">+</button>
                        <button type="button" onClick={() => setZoom(1)} title="Reset zoom" className="w-12 rounded-md py-1 text-center text-sm tabular-nums hover:bg-white/15">{Math.round(zoom * 100)}%</button>
                    </div>
                )}
                {controls.includes("rotate") && (
                    <div className="flex items-center gap-1">
                        <span className="mx-1 h-5 w-px bg-white/25" />
                        <button type="button" className={button} onClick={() => setRotation(rotation - 90)} aria-label="Rotate left" title="Rotate left">⟲</button>
                        <span className="w-9 text-center text-xs tabular-nums text-white/80">{rotation}°</span>
                        <button type="button" className={button} onClick={() => setRotation(rotation + 90)} aria-label="Rotate right" title="Rotate right">⟳</button>
                    </div>
                )}
                <button type="button" className={`${button} ml-1 w-auto px-2 text-xs`} onClick={reset}>Reset</button>
            </div>

            {/* page: drag to move */}
            <div
                ref={box}
                onContextMenu={(e) => e.preventDefault()}
                onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY, pan }; e.currentTarget.setPointerCapture(e.pointerId); setDragging(true); }}
                onPointerMove={(e) => drag.current && setPan({ x: drag.current.pan.x + e.clientX - drag.current.x, y: drag.current.pan.y + e.clientY - drag.current.y })}
                onPointerUp={() => { drag.current = null; setDragging(false); }}
                className="relative flex flex-1 cursor-grab touch-none items-start justify-center overflow-hidden active:cursor-grabbing"
                style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.08) 1px, transparent 0)", backgroundSize: "16px 16px" }}>
                <div className="py-6 transition-transform duration-200 ease-out"
                    style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom}) rotate(${rotation}deg)`, transformOrigin: "top center", transitionProperty: dragging ? "none" : "transform" }}>
                    {isClient && <Suspense fallback={null}><Document
                        file={file}
                        loading={null}
                        onLoadSuccess={({ numPages }) => { setPages(numPages); setError(false); }}
                        onLoadError={() => setError(true)}>
                        <div className="shadow-2xl">
                            <Page
                                pageNumber={page}
                                width={560}
                                renderTextLayer={false}
                                renderAnnotationLayer={false}
                                loading={null}
                                onRenderSuccess={() => setRendering(false)}
                            />
                        </div>
                    </Document></Suspense>}
                </div>

                {rendering && !error && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-200/60 text-neutral-500 backdrop-blur-sm">
                        <span className="h-9 w-9 animate-spin rounded-full border-4 border-white" style={{ borderTopColor: color }} />
                        <p className="text-sm">Loading page {page}…</p>
                    </div>
                )}
                {error && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-neutral-200/90 text-neutral-600">
                        <span className="text-4xl">📄</span>
                        <p>PDF not available.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
