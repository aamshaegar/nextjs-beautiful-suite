"use client";

import { useEffect, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Banner on smartphones suggesting to install the site as an app (PWA).
//  - Android/Chrome: opens the browser's install dialog.
//  - iPhone: Safari has no install API, so it explains "Share → Add to Home Screen".
// Hidden when already installed, on desktop, and for 7 days after "close".
// Your site needs a web manifest (app/manifest.js) for browsers to allow installing it.
//
//   <PwaInstallPrompt color="blue" icon="/icon-192.png" title="Install our app" />
//   <PwaInstallPrompt show />        // always shown (for testing on desktop)

const DISMISSED_KEY = "pwa-install-dismissed-until";
const WEEK = 7 * 24 * 60 * 60 * 1000;

export default function PwaInstallPrompt({
    color = "blue",
    icon,
    title = "Install the app",
    text = "Add it to your home screen for quick access.",
    show = false,
}) {
    color = COLORS[color] ?? color;
    const [installEvent, setInstallEvent] = useState(null);
    const [isIOS, setIsIOS] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (show) {
            const id = setTimeout(() => setIsVisible(true), 300);
            return () => clearTimeout(id);
        }
        const ua = navigator.userAgent;
        const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
        const dismissed = Date.now() < Number(localStorage.getItem(DISMISSED_KEY));
        if (!/Android|iPhone|iPod|Mobile/i.test(ua) || installed || dismissed) return;

        if (/iPhone|iPod/i.test(ua)) {
            const id = setTimeout(() => { setIsIOS(true); setIsVisible(true); }, 2500);
            return () => clearTimeout(id);
        }
        const onPrompt = (e) => {
            e.preventDefault(); // keep the event: we open the dialog ourselves
            setInstallEvent(e);
            setIsVisible(true);
        };
        window.addEventListener("beforeinstallprompt", onPrompt);
        return () => window.removeEventListener("beforeinstallprompt", onPrompt);
    }, [show]);

    const dismiss = () => {
        localStorage.setItem(DISMISSED_KEY, String(Date.now() + WEEK));
        setIsVisible(false);
    };

    const install = async () => {
        if (!installEvent) return dismiss();
        installEvent.prompt();
        const { outcome } = await installEvent.userChoice;
        setInstallEvent(null); // an install event can be used only once
        if (outcome === "accepted") setIsVisible(false);
        else dismiss();
    };

    return (
        <div
            role="dialog"
            aria-label={title}
            className={`pointer-events-none fixed inset-x-3 bottom-3 z-50 flex justify-center transition-[opacity,translate] duration-500 ${isVisible ? "opacity-100" : "translate-y-6 opacity-0"}`}>
            <div
                className={`flex w-full max-w-sm items-center gap-3 rounded-2xl border border-white/20 px-3 py-2.5 text-white shadow-2xl shadow-black/30 ${isVisible ? "pointer-events-auto" : ""}`}
                style={{ background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color} 55%, black))` }}>
                {icon
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={icon} alt="" className="h-11 w-11 shrink-0 rounded-xl bg-white" />
                    : <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-xl">📱</span>}

                <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-tight">{title}</p>
                    <p className="mt-0.5 text-xs leading-snug text-white/75">
                        {isIOS ? "Tap Share ⎋ then “Add to Home Screen”." : text}
                    </p>
                </div>

                <button type="button" onClick={isIOS ? dismiss : install}
                    className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold shadow-md transition hover:bg-white/90 active:scale-95"
                    style={{ color }}>
                    {isIOS ? "OK" : "Install"}
                </button>
                <button type="button" onClick={dismiss} aria-label="Close" className="shrink-0 p-1 text-white/70 hover:text-white">✕</button>
            </div>
        </div>
    );
}
