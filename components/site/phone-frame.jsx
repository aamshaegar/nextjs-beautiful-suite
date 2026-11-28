"use client";

import { useState } from "react";

// A smartphone with the component's demo inside (an iframe, so breakpoints behave like on a real phone)
const DEVICES = {
    phone: { label: "Phone", width: 390, height: 780 },
    small: { label: "Small", width: 360, height: 700 },
    tablet: { label: "Tablet", width: 768, height: 900 },
};

export function PhoneFrame({ src, title }) {
    const [device, setDevice] = useState("phone");
    const [loaded, setLoaded] = useState(false);
    const [reload, setReload] = useState(0);
    const d = DEVICES[device];
    const scale = device === "tablet" ? 0.75 : 1;

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
                <div className="inline-flex gap-1 rounded-xl border bg-card/60 p-1">
                    {Object.entries(DEVICES).map(([id, dev]) => (
                        <button key={id} type="button" onClick={() => { setDevice(id); setLoaded(false); }}
                            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${id === device ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`}>
                            {dev.label} <span className="text-xs opacity-60">{dev.width}</span>
                        </button>
                    ))}
                </div>
                <button type="button" onClick={() => { setReload(reload + 1); setLoaded(false); }} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-muted">↻ Reload</button>
                <a href={src} target="_blank" rel="noreferrer" className="rounded-lg border px-3 py-1.5 text-sm hover:bg-muted">Open ↗</a>
            </div>

            <div className="flex justify-center overflow-x-auto py-2">
                <div style={{ width: (d.width + 28) * scale, height: (d.height + 28) * scale }}>
                    <div className="relative origin-top-left rounded-[3rem] border-[14px] border-neutral-900 bg-neutral-900 shadow-2xl ring-1 ring-white/10"
                        style={{ width: d.width + 28, height: d.height + 28, transform: `scale(${scale})` }}>
                        {/* notch */}
                        {device !== "tablet" && <div className="absolute top-0 left-1/2 z-10 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-neutral-900" />}
                        <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-background">
                            {!loaded && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
                                </div>
                            )}
                            <iframe key={`${device}${reload}`} src={src} title={`${title} on a ${d.label.toLowerCase()}`} loading="lazy"
                                onLoad={() => setLoaded(true)} className="h-full w-full border-0" style={{ opacity: loaded ? 1 : 0, transition: "opacity 300ms" }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
