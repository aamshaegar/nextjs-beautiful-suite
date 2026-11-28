"use client";

import { useEffect, useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Language picker: a button with the current flag that opens a list of languages.
// It does not change the language itself: hook onChange to your router / i18n library.
// A flag is an emoji ("🇮🇹") or an image URL ("/flags/it.svg").
//
//   const [lang, setLang] = useState("en");
//   <LanguageChange value={lang} onChange={setLang} />
//
//   // next-intl
//   const locale = useLocale(), router = useRouter(), pathname = usePathname();
//   <LanguageChange value={locale} onChange={(id) => router.replace(pathname, { locale: id })} variant="compact" showLabel={false} />
//
//   <LanguageChange color="violet" label="Lingua" languages={[{ id: "it", name: "Italiano", flag: "/flags/it.svg" }, { id: "en", name: "English", flag: "/flags/gb.svg" }]} />

const LANGUAGES = [
    { id: "en", name: "English", flag: "🇬🇧" },
    { id: "it", name: "Italiano", flag: "🇮🇹" },
    { id: "fr", name: "Français", flag: "🇫🇷" },
    { id: "de", name: "Deutsch", flag: "🇩🇪" },
    { id: "es", name: "Español", flag: "🇪🇸" },
];

function Flag({ flag }) {
    if (typeof flag === "string" && /[/.]/.test(flag))
        // eslint-disable-next-line @next/next/no-img-element -- tiny static image
        return <img src={flag} alt="" className="size-5 shrink-0 rounded-full object-cover" />;
    return <span aria-hidden className="flex size-5 shrink-0 items-center justify-center text-base leading-none">{flag}</span>;
}

export default function LanguageChange({
    value,
    onChange,
    languages = LANGUAGES,
    color = "blue",
    label = "Language",
    showLabel = true,
    variant = "default", // "default" | "compact"
    className = "",
}) {
    color = COLORS[color] ?? color;
    const [open, setOpen] = useState(false);
    const [inner, setInner] = useState(languages[0]?.id);
    const rootRef = useRef(null);
    const selected = value ?? inner;
    const current = languages.find((l) => l.id === selected) ?? languages[0];
    const compact = variant === "compact";

    useEffect(() => {
        if (!open) return;
        const close = (event) => !rootRef.current?.contains(event.target) && setOpen(false);
        const onKey = (event) => event.key === "Escape" && setOpen(false);
        document.addEventListener("pointerdown", close);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("pointerdown", close);
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const select = (id) => {
        setOpen(false);
        if (id === selected) return;
        setInner(id);
        onChange?.(id);
    };

    return (
        <div ref={rootRef} className={`relative ${showLabel ? "w-full" : "w-auto"} ${className}`}>
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label={label}
                aria-haspopup="listbox"
                aria-expanded={open}
                className={`flex w-full items-center border border-black/10 bg-white text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-white/10 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-white/5 ${
                    compact ? "min-h-10 gap-2 rounded-lg px-2.5 py-2" : "min-h-12 gap-3 rounded-xl px-3 py-2.5"
                } ${open ? "bg-gray-50 dark:bg-white/5" : ""}`}
                style={{ "--tw-ring-color": color }}>
                {showLabel && <span className="flex-1 truncate text-left">{label}</span>}
                <span className={showLabel ? "" : "ml-auto"}>
                    <Flag flag={current?.flag} />
                </span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden
                    className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}>
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </button>

            {open && (
                <ul role="listbox" aria-label={label}
                    className="absolute top-full right-0 z-50 mt-2 max-h-72 w-full min-w-52 overflow-y-auto rounded-xl border border-black/10 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-gray-900">
                    {languages.map((language) => {
                        const active = language.id === selected;
                        return (
                            <li key={language.id} role="option" aria-selected={active}>
                                <button
                                    type="button"
                                    onClick={() => select(language.id)}
                                    className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                                        active ? "font-medium" : "text-gray-700 hover:bg-black/5 dark:text-gray-300 dark:hover:bg-white/5"
                                    }`}
                                    style={{ "--tw-ring-color": color, ...(active && { color, background: `color-mix(in srgb, ${color} 12%, transparent)` }) }}>
                                    <Flag flag={language.flag} />
                                    <span className="flex-1">{language.name}</span>
                                    {active && (
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="size-4 shrink-0">
                                            <path d="M20 6 9 17l-5-5" />
                                        </svg>
                                    )}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
