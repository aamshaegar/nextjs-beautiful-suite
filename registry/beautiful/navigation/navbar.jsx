"use client";

import { useEffect, useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Responsive navigation bar.
//  - desktop: soft pill on hover, the current page marked by an underline that grows from the centre,
//    dropdown menus for links with `children`;
//  - phones: burger button, the panel slides down and its items follow one after another (Esc closes it);
//  - `variant`: "solid" | "gradient" | "glass" (turns to blurred glass when the page scrolls) | "slanted" (angled end block)
//               | "floating" (rounded see-through pill that floats over the page) | "light" (white bar, colored text).
//
//   <Navbar
//       brand={<b>My Site</b>}
//       active="/about"
//       color="indigo"
//       variant="glass"
//       links={[
//           { href: "/", label: "Home" },
//           { href: "/about", label: "About" },
//           { label: "Projects", children: [{ href: "/p/one", label: "One" }, { href: "/p/two", label: "Two" }] },
//       ]}
//       actions={<a href="/login">Log in</a>}
//   />
//
// Client-side navigation: linkAs={Link} (next/link), or linkAs={Link} linkProp="to" (React Router).

const BACKGROUNDS = {
    solid: (c) => ({ background: c }),
    gradient: (c) => ({ background: `linear-gradient(90deg, color-mix(in oklab, ${c} 35%, black), color-mix(in oklab, ${c} 70%, black), ${c})` }),
    glass: (c) => ({ background: c }),
    slanted: (c) => ({ background: `linear-gradient(90deg, color-mix(in oklab, ${c} 30%, black), color-mix(in oklab, ${c} 55%, black))` }),
    floating: () => ({ background: "rgb(255 255 255 / 0.8)", backdropFilter: "blur(12px)" }),
    light: () => ({ background: "white" }),
};

// light variants: dark text on a white bar, the color goes to hover / current page
const LIGHT = ["floating", "light"];

export default function Navbar({
    brand, links = [], actions, active, color = "blue", variant = "solid",
    linkAs: LinkTag = "a", linkProp = "href", sticky = true, className = "",
}) {
    color = COLORS[color] ?? color;
    const [open, setOpen] = useState(false);          // mobile panel
    const [dropdown, setDropdown] = useState(null);   // label of the open desktop dropdown
    const [scrolled, setScrolled] = useState(false);
    const bar = useRef(null);

    const isActive = (href) => href && active && (active === href || (href !== "/" && active.startsWith(`${href}/`)));
    const linkTo = (href) => ({ [linkProp]: href });

    // glass: blurred see-through bar once the page is scrolled
    useEffect(() => {
        if (variant !== "glass") return;
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [variant]);

    // Esc closes menus; a click outside closes the dropdown; the page does not scroll behind the mobile panel
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && (setOpen(false), setDropdown(null));
        const onClick = (e) => !bar.current?.contains(e.target) && setDropdown(null);
        window.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onClick);
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onClick);
            document.body.style.overflow = "";
        };
    }, [open]);

    const glassy = variant === "glass" && scrolled;
    const light = LIGHT.includes(variant);
    const floating = variant === "floating";
    const linkClass = light
        ? `relative ${floating ? "rounded-full px-4" : "rounded-md px-3"} py-1.5 text-[15px] font-medium text-neutral-700 transition-colors duration-200 hover:bg-(--nav) hover:text-white`
        : "relative rounded-md px-3 py-1.5 text-[15px] font-medium text-white/80 transition-colors duration-200 hover:bg-white/12 hover:text-white";
    const underline = (on) => (
        <span aria-hidden className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-center rounded-full transition-transform duration-300 ${light ? "bg-(--nav)" : "bg-white"}`}
            style={{ transform: on ? "scaleX(1)" : "scaleX(0)" }} />
    );

    return (
        <header ref={bar} className={`${sticky ? "sticky top-0" : "relative"} z-40 w-full transition-all duration-300 ${light ? "text-neutral-800" : "text-white"} ${floating ? "px-3 pt-4" : ""} ${className}`}
            style={{
                "--nav": color,
                ...(floating ? {} : glassy
                    ? { background: `color-mix(in oklab, ${color} 18%, transparent)`, backdropFilter: "blur(16px)", boxShadow: "0 1px 0 rgb(255 255 255 / 0.1)" }
                    : { ...BACKGROUNDS[variant](color), boxShadow: light ? "0 1px 0 rgb(0 0 0 / 0.08)" : "0 8px 24px -12px rgb(0 0 0 / 0.5)" }),
            }}>
            <nav className={`mx-auto flex items-stretch gap-4 px-4 ${floating ? "h-14 max-w-4xl rounded-full border border-black/10 shadow-lg shadow-black/10" : "h-16 max-w-6xl"}`}
                style={floating ? BACKGROUNDS.floating() : undefined}>
                <div className="flex items-center text-lg font-bold" style={light ? { color } : undefined}>{brand}</div>

                {/* desktop links */}
                <ul className="hidden flex-1 items-center gap-1 md:flex">
                    {links.map((link) => (
                        <li key={link.label} className="relative">
                            {link.children ? (
                                <>
                                    <button type="button" aria-expanded={dropdown === link.label}
                                        onClick={() => setDropdown(dropdown === link.label ? null : link.label)}
                                        className={`${linkClass} flex items-center gap-1 ${dropdown === link.label ? (light ? "bg-(--nav) text-white" : "bg-white/12 text-white") : ""}`}>
                                        {link.label}
                                        <span className={`text-xs transition-transform duration-300 ${dropdown === link.label ? "rotate-180" : ""}`}>▾</span>
                                        {underline(link.children.some((c) => isActive(c.href)))}
                                    </button>
                                    <ul className={`absolute top-full left-0 mt-2 min-w-48 origin-top rounded-xl bg-white p-1.5 text-neutral-800 shadow-2xl ring-1 ring-black/5 transition duration-200 ${dropdown === link.label ? "scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0"}`}>
                                        {link.children.map((child) => (
                                            <li key={child.href}>
                                                <LinkTag {...linkTo(child.href)} onClick={() => setDropdown(null)}
                                                    className="block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-neutral-100"
                                                    style={isActive(child.href) ? { color, fontWeight: 600 } : undefined}>
                                                    {child.label}
                                                </LinkTag>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            ) : (
                                <LinkTag {...linkTo(link.href)} aria-current={isActive(link.href) ? "page" : undefined}
                                    className={`${linkClass} block ${isActive(link.href) ? (light ? "text-(--nav)" : "text-white") : ""}`}>
                                    {link.label}
                                    {underline(isActive(link.href))}
                                </LinkTag>
                            )}
                        </li>
                    ))}
                </ul>

                {/* actions (desktop) + burger (phones) */}
                <div className={`ml-auto flex items-center gap-2 ${variant === "slanted" ? "-mr-4 pr-4 pl-10 [clip-path:polygon(1.25rem_0,100%_0,100%_100%,0_100%)]" : ""}`}
                    style={variant === "slanted" ? { background: color } : undefined}>
                    {actions && <div className="hidden items-center gap-2 md:flex">{actions}</div>}
                    <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
                        className={`flex h-11 w-11 items-center justify-center rounded-lg transition md:hidden ${light ? "hover:bg-black/5" : "hover:bg-white/12"}`}>
                        <span className={`text-2xl leading-none transition-transform duration-300 ${open ? "rotate-90" : ""}`}>{open ? "✕" : "☰"}</span>
                    </button>
                </div>
            </nav>

            {/* mobile panel: slides down, then the items follow one after another */}
            <div className={`absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto px-4 pb-4 text-white shadow-2xl transition duration-300 md:hidden ${floating ? "mx-3 mt-2 rounded-2xl" : ""} ${open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}
                style={{ background: `color-mix(in oklab, ${color} 45%, black)` }}>
                <ul className="space-y-1 pt-3">
                    {links.flatMap((link) => link.children ? [{ heading: link.label }, ...link.children] : [link]).map((link, i) => (
                        <li key={`${link.label}-${i}`} className="transition duration-300"
                            style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms", opacity: open ? 1 : 0, transform: open ? "none" : "translateY(-6px)" }}>
                            {link.heading ? (
                                <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wider text-white/50 uppercase">{link.heading}</p>
                            ) : (
                                <LinkTag {...linkTo(link.href)} onClick={() => setOpen(false)}
                                    className="block rounded-lg px-3 py-2.5 font-medium text-white/90 transition-colors hover:bg-white/10"
                                    style={isActive(link.href) ? { background: "rgb(255 255 255 / 0.12)", color: "white" } : undefined}>
                                    {link.label}
                                </LinkTag>
                            )}
                        </li>
                    ))}
                    {actions && <li className="flex gap-2 border-t border-white/10 pt-3">{actions}</li>}
                </ul>
            </div>
        </header>
    );
}
