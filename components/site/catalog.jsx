"use client";

import { useState } from "react";
import Link from "next/link";
import { Thumb } from "./thumbs";

// One box per category, in this order
const GROUPS = [
    { id: "fade", title: "Fade effects", text: "Entrances, scroll reveals and cross-fades." },
    { id: "maps", title: "Maps", text: "OpenStreetMap with custom pins and custom styles. Free tiles, no API key." },
    { id: "navigation", title: "Navigation", text: "Navbars, sidebar, app header, breadcrumbs and link styles." },
    { id: "books", title: "Books", text: "Fanned covers and a 3D flip book." },
    { id: "collections", title: "Collections", text: "Cards, grid, list and table views for your data." },
    { id: "content", title: "Content", text: "Accordions, slideshows, FAQs, cards and widgets." },
    { id: "controls", title: "Controls", text: "Toggles and switches." },
    { id: "overlay", title: "Overlays", text: "Modals, viewers and banners on top of the page." },
    { id: "feedback", title: "Feedback", text: "Loading, status, badges and tooltips." },
    { id: "pages", title: "Pages", text: "Whole-page screens: 404, errors, coming soon." },
    { id: "base", title: "Base", text: "Building blocks." },
];

// Components catalog with a search field (matches title, name and description)
export default function Catalog({ components }) {
    const [query, setQuery] = useState("");
    const q = query.trim().toLowerCase();
    const matches = components.filter((c) => !q || `${c.title} ${c.name} ${c.description}`.toLowerCase().includes(q));

    return (
        <div className="space-y-10">
            <div className="relative">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground">
                    <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
                </svg>
                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`Search ${components.length} components…`}
                    aria-label="Search components"
                    className="w-full rounded-xl border bg-card/60 py-3 pl-12 pr-4 outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
            </div>

            {!matches.length && <p className="py-10 text-center text-muted-foreground">No components match “{query}”.</p>}

            {GROUPS.map((group) => {
                const items = matches.filter((c) => c.categories?.includes(group.id));
                if (!items.length) return null;
                return (
                    <section key={group.id} id={group.id} className="scroll-mt-20 rounded-2xl border bg-card/40 p-6">
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold">{group.title}</h2>
                            <p className="text-sm text-muted-foreground">{group.text}</p>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {items.map((c) => (
                                <Link key={c.name} href={`/components/${c.name}`}
                                    className="group overflow-hidden rounded-xl border bg-background/60 transition hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
                                    <div className="pointer-events-none flex h-40 items-center justify-center overflow-hidden border-b bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] bg-[size:14px_14px]">
                                        <Thumb name={c.name} />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-medium group-hover:text-primary">{c.title}</h3>
                                        <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
