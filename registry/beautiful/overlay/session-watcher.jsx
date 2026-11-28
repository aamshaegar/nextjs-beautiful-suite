"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Watches the user's session and shows a dialog when it has expired.
// `check` is any function (sync or async) that returns true when the session is expired:
// it runs on mount, every `every` ms, and when the user comes back to the tab.
//
//   <SessionWatcher
//       check={async () => (await fetch("/api/me")).status === 401}
//       onConfirm={() => router.replace("/login")}
//       color="blue"
//   />
//
//   <SessionWatcher expired={session?.error === "RefreshAccessTokenError"} onConfirm={signIn} />

export default function SessionWatcher({
    check,
    expired = false,
    every = 5 * 60 * 1000,
    onConfirm,
    color = "blue",
    title = "Session expired",
    text = "Your session has expired. Please log in again to continue.",
    buttonText = "Log in again",
}) {
    color = COLORS[color] ?? color;
    const [isExpired, setIsExpired] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const show = expired || isExpired;

    useEffect(() => {
        if (!check) return;
        const run = async () => {
            if (await check()) setIsExpired(true);
        };
        run();
        const id = setInterval(run, every);
        const onVisible = () => document.visibilityState === "visible" && run();
        document.addEventListener("visibilitychange", onVisible);
        return () => {
            clearInterval(id);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, [check, every]);

    useEffect(() => {
        if (!show) return;
        requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
        return () => setIsVisible(false);
    }, [show]);

    if (!show) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}>
            <div
                role="alertdialog"
                aria-modal="true"
                aria-label={title}
                className={`w-full max-w-sm rounded-2xl bg-white p-6 text-center text-neutral-800 shadow-2xl transition-transform duration-300 ${isVisible ? "scale-100" : "scale-95"}`}>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl"
                    style={{ background: `color-mix(in oklab, ${color} 15%, transparent)`, color }}>
                    ⏱
                </div>
                <h2 className="mt-4 text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-sm text-neutral-500">{text}</p>
                <button
                    type="button"
                    autoFocus
                    onClick={() => { setIsExpired(false); onConfirm?.(); }}
                    className="mt-6 w-full rounded-lg px-5 py-2.5 font-medium text-white transition hover:brightness-110 active:scale-[0.98]"
                    style={{ background: color }}>
                    {buttonText}
                </button>
            </div>
        </div>
    );
}
