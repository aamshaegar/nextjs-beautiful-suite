"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Informative cookie banner at the bottom of the page. Once accepted it stays hidden
// (remembered in localStorage under `storageKey`).
//
//   <CookieBanner color="blue">
//       We only use technical cookies. <a href="/privacy">Privacy policy</a>
//   </CookieBanner>

export default function CookieBanner({
    children = "This site uses only technical cookies, needed for it to work.",
    title = "Cookies",
    buttonText = "Got it",
    color = "blue",
    storageKey = "cookie-banner-dismissed",
}) {
    color = COLORS[color] ?? color;
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (localStorage.getItem(storageKey)) return;
        const id = setTimeout(() => setIsVisible(true), 300);
        return () => clearTimeout(id);
    }, [storageKey]);

    const accept = () => {
        localStorage.setItem(storageKey, "1");
        setIsVisible(false);
    };

    return (
        <div
            role="region"
            aria-label={title}
            className={`fixed inset-x-0 bottom-0 z-50 flex flex-col gap-4 border-t border-black/10 bg-white/95 px-4 py-4 text-neutral-800 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md transition-[opacity,translate] duration-500 sm:flex-row sm:items-center sm:gap-8 sm:px-8 ${isVisible ? "opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}>
            <div className="flex min-w-0 flex-1 items-center gap-4">
                <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl"
                    style={{ background: `color-mix(in oklab, ${color} 15%, transparent)`, color }}>
                    🍪
                </span>
                <div className="min-w-0 text-sm [&_a]:underline" style={{ "--tw-prose-links": color }}>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-neutral-500">{children}</p>
                </div>
            </div>
            <button
                type="button"
                onClick={accept}
                className="shrink-0 rounded-lg px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110 active:scale-[0.98]"
                style={{ background: color }}>
                {buttonText}
            </button>
        </div>
    );
}
