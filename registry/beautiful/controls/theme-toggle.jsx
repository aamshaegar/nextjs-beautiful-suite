"use client";

import { useSyncExternalStore } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Auto / Light / Dark switch. Saved in localStorage and applied on <html> as
// class="dark" and data-theme="light|dark" ("auto" follows the operating system).
//
//   <ThemeToggle />
//   <ThemeToggle color="white" textColor="#1d4ed8" />   // text of the selected option (default white)
//   <ThemeToggle color="violet" labels={{ system: "System", light: "Day", dark: "Night" }} />

const KEY = "theme";
const THEMES = ["system", "light", "dark"];
const ICONS = { system: "◐", light: "☀", dark: "☾" };

function apply(theme) {
    const root = document.documentElement;
    const dark = theme === "dark" || (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    root.classList.toggle("dark", dark);
    root.dataset.theme = dark ? "dark" : "light";
    if (theme === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
    window.dispatchEvent(new Event("theme-change"));
}

// the saved theme, read from localStorage (null on the server, which does not know it)
const subscribe = (onChange) => {
    window.addEventListener("theme-change", onChange);
    return () => window.removeEventListener("theme-change", onChange);
};
const readTheme = () => (THEMES.includes(localStorage.getItem(KEY)) ? localStorage.getItem(KEY) : "system");

export default function ThemeToggle({ color = "blue", textColor = "white", labels = { system: "Auto", light: "Light", dark: "Dark" } }) {
    color = COLORS[color] ?? color;
    const theme = useSyncExternalStore(subscribe, readTheme, () => null);

    return (
        <div role="radiogroup" aria-label="Theme" className="inline-flex gap-1 rounded-xl border border-black/10 bg-black/5 p-1 dark:border-white/10 dark:bg-white/5">
            {THEMES.map((value) => {
                const active = theme === value;
                return (
                    <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => apply(value)}
                        className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-300 ease-out ${active ? "shadow" : "opacity-70 hover:opacity-100"}`}
                        style={active ? { background: color, color: textColor } : undefined}>
                        <span aria-hidden>{ICONS[value]}</span>
                        {labels[value]}
                    </button>
                );
            })}
        </div>
    );
}
