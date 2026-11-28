"use client";

import { useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Content card: cover image, title, subtitle, description (with "Read more"), tags, meta and actions.
// layout "grid" = vertical card, "list" = horizontal row (use it inside <GridView> / <ListView>).
//
//   <Card
//       color="blue"
//       image="/cover.jpg"
//       title="Card title"
//       subtitle="Subtitle"
//       description="A short description of the card…"
//       tags={["Tag 1", "Tag 2"]}
//       meta={["Label", "Value"]}
//       actions={[{ label: "Button 1", onClick: () => {} }, { label: "Button 2", href: "/" }]}
//   />

export default function Card({
    title, subtitle, description, image, icon, tags = [], meta = [], actions = [],
    layout = "grid", color = "blue", clamp = 3, readMore = "Read more", readLess = "Read less", className = "",
}) {
    color = COLORS[color] ?? color;
    const [expanded, setExpanded] = useState(false);
    const list = layout === "list";

    return (
        <article className={`group flex h-full overflow-hidden rounded-xl border border-black/10 bg-white text-neutral-800 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg ${list ? "flex-row" : "flex-col"} ${className}`}>
            {image && (
                <div className={`shrink-0 overflow-hidden bg-neutral-100 ${list ? "w-28 sm:w-40" : "aspect-[4/3]"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
                <header className="flex items-start gap-3">
                    {icon && (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg"
                            style={{ background: `color-mix(in oklab, ${color} 14%, transparent)`, color }}>{icon}</span>
                    )}
                    <div className="min-w-0">
                        <h3 className="font-semibold leading-snug">{title}</h3>
                        {subtitle && <p className="mt-0.5 truncate text-xs text-neutral-500">{subtitle}</p>}
                    </div>
                </header>

                {description && (
                    <div>
                        <p className="text-sm leading-relaxed text-neutral-600" style={expanded ? undefined : { display: "-webkit-box", WebkitLineClamp: clamp, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                            {description}
                        </p>
                        {description.length > 140 && (
                            <button type="button" onClick={() => setExpanded(!expanded)} className="mt-1 text-xs font-medium hover:underline" style={{ color }}>
                                {expanded ? readLess : readMore}
                            </button>
                        )}
                    </div>
                )}

                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                            <span key={tag} className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                                style={{ background: `color-mix(in oklab, ${color} 12%, transparent)`, color }}>{tag}</span>
                        ))}
                    </div>
                )}

                <div className="flex-1" />

                {meta.length > 0 && (
                    <div className="flex items-center justify-between gap-3 text-xs text-neutral-500">
                        {meta.map((m, i) => <span key={i} className={`truncate ${i === meta.length - 1 ? "font-semibold" : ""}`}>{m}</span>)}
                    </div>
                )}

                {actions.length > 0 && (
                    <div className={`flex gap-2 ${list ? "self-end" : ""}`}>
                        {actions.map((a) => {
                            const Tag = a.href ? "a" : "button";
                            return (
                                <Tag key={a.label} href={a.href} onClick={a.onClick} type={a.href ? undefined : "button"}
                                    className={`rounded-lg border border-(--c) px-4 py-2 text-center text-xs font-medium text-(--c) transition hover:bg-(--c) hover:text-white ${list ? "" : "flex-1"}`}
                                    style={{ "--c": color }}>
                                    {a.label}
                                </Tag>
                            );
                        })}
                    </div>
                )}
            </div>
        </article>
    );
}
