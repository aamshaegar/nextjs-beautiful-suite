"use client";

import { useEffect, useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Orbital menu: links ("petals") turning slowly around a central circle, joined to it by arms.
// The labels counter-rotate, so they always stay upright. Hovering pauses the orbit.
// The whole flower scales down to fit its container, so it never overflows on small screens.
//
//   <Orbit
//       items={[
//           { label: "Projects", href: "/projects" },
//           { label: "Research", href: "/research", color: "violet" },
//           { label: "Team", href: "/team", icon: "★" },
//       ]}
//       center={{ title: "Welcome", subtitle: "Pick a topic", href: "/about" }}
//   />
//
//   <Orbit items={items} color="emerald" shape="petal" variant="gradient" speed={60} rings={3} ringStyle="dashed" />
//
// shape:     "circle" | "petal" (tip points to the centre) | "leaf" | "rounded"
// variant:   "glass" | "solid" | "gradient" | "soft" | "outline"   (petals; centerVariant for the centre)
// speed:     seconds per turn (0 = still); direction: "cw" | "ccw"
// rings:     0–3 decorative orbits; ringStyle: "solid" | "dashed" | "dotted" | "double"
// Client-side navigation: linkAs={Link} (next/link), or linkAs={Link} linkProp="to" (React Router).

const tone = (c, pct, to = "transparent") => `color-mix(in oklab, ${c} ${pct}%, ${to})`;

function look(variant, c) {
    switch (variant) {
        case "solid": return { background: c, color: "#fff", borderColor: tone(c, 70, "white") };
        case "gradient": return { background: `linear-gradient(140deg, ${tone(c, 60, "white")}, ${c} 55%, ${tone(c, 70, "black")})`, color: "#fff", borderColor: tone(c, 50, "white") };
        case "soft": return { background: tone(c, 16), color: c, borderColor: tone(c, 30) };
        case "outline": return { background: "transparent", color: c, borderColor: c, borderWidth: 2 };
        default: return { background: "color-mix(in oklab, white 14%, transparent)", borderColor: tone(c, 55), color: "inherit", backdropFilter: "blur(14px)" }; // glass
    }
}

const RADIUS = { circle: "50%", rounded: "32%", petal: "50% 50% 50% 8%", leaf: "8% 50%" };
// the corner each shape points with (petal: bottom-left, leaf: along the bottom-left / top-right axis)
const POINT = { petal: 135, leaf: 135 };

// scales the design-size flower to the width it is given
function useFit(size) {
    const ref = useRef(null);
    const [scale, setScale] = useState(1);
    useEffect(() => {
        const el = ref.current;
        const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / size)));
        observer.observe(el);
        return () => observer.disconnect();
    }, [size]);
    return [ref, scale];
}

/**
 * @typedef {{ label: string, href?: string, icon?: import("react").ReactNode, image?: string, color?: string }} OrbitItem
 * @param {{ items?: OrbitItem[], center?: { title?: string, subtitle?: string, href?: string }, [prop: string]: any }} props
 */
export default function Orbit({
    items = [],
    center,
    color = "blue",
    variant = "glass",
    centerVariant = "gradient",
    shape = "circle",
    size = 640,
    petalSize,
    centerSize,
    speed = 90,
    direction = "cw",
    rings = 2,
    ringStyle = "solid",
    arms = true,
    pauseOnHover = true,
    linkAs: LinkTag = "a",
    linkProp = "href",
    className = "",
}) {
    color = COLORS[color] ?? color;
    const [ref, scale] = useFit(size);
    const [shown, setShown] = useState(false);
    useEffect(() => {
        const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
        return () => cancelAnimationFrame(id);
    }, []);

    const p = petalSize ?? Math.round(size * 0.2);
    const c = centerSize ?? Math.round(size * 0.3);
    const radius = size / 2 - p * 0.68;
    const spin = (seconds, reverse) => ({
        animation: seconds ? `orbit-spin ${seconds}s linear infinite ${reverse ? "reverse" : "normal"}` : "none",
    });
    const reverse = direction === "ccw";
    const pause = pauseOnHover ? "group-hover/orbit:[animation-play-state:paused]" : "";
    const ringDiameters = [2 * radius, 2 * radius + p * 0.9, 2 * radius - p * 0.9].slice(0, rings);

    const Center = center?.href ? LinkTag : "div";
    const centerProps = center?.href ? { [linkProp]: center.href } : {};

    return (
        <div ref={ref} className={`relative mx-auto w-full ${className}`} style={{ maxWidth: size, height: size * scale }}>
            <style>{"@keyframes orbit-spin{to{transform:rotate(360deg)}}"}</style>
            <div className="group/orbit absolute top-0 left-1/2 origin-top" style={{ width: size, height: size, transform: `translateX(-50%) scale(${scale})` }}>

                {/* decorative rings: each turns at its own speed, alternating direction */}
                {ringDiameters.map((d, i) => (
                    <div key={i} aria-hidden className={`pointer-events-none absolute top-1/2 left-1/2 rounded-full motion-reduce:animate-none! ${pause}`}
                        style={{
                            width: d, height: d, marginLeft: -d / 2, marginTop: -d / 2,
                            border: `${ringStyle === "double" ? 4 : ringStyle === "solid" ? 1.5 : 2}px ${ringStyle} ${tone(color, 35 - i * 8)}`,
                            ...(ringStyle !== "solid" && spin(speed && speed * (1.6 + i * 0.7), (i % 2 === 0) === reverse)),
                        }} />
                ))}

                {/* the turning system: arms + petals */}
                <div className={`absolute inset-0 motion-reduce:animate-none! ${pause}`} style={spin(speed, reverse)}>
                    {items.map((item, i) => {
                        const deg = (i / items.length) * 360 - 90;
                        const rad = (deg * Math.PI) / 180;
                        const x = Math.cos(rad) * radius;
                        const y = Math.sin(rad) * radius;
                        const ic = COLORS[item.color] ?? item.color ?? color;
                        const tipTowardCentre = deg + 180 - (POINT[shape] ?? 0);
                        const Tag = item.href ? LinkTag : "div";
                        const linkProps = item.href ? { [linkProp]: item.href } : {};

                        return (
                            <div key={`${i}-${item.label}`}>
                                {arms && (
                                    <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-0.5 origin-left rounded-full"
                                        style={{
                                            width: radius - p / 2,
                                            transform: `rotate(${deg}deg)`,
                                            background: `linear-gradient(90deg, ${tone(ic, 10)}, ${tone(ic, 65)})`,
                                            opacity: shown ? 1 : 0,
                                            transition: `opacity 600ms ease-out ${300 + i * 90}ms`,
                                        }} />
                                )}
                                <div className="absolute top-1/2 left-1/2" style={{ width: p, height: p, transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}>
                                    {/* entrance: each petal pops out of the centre, one after the other */}
                                    <div className="h-full w-full" style={{
                                        opacity: shown ? 1 : 0,
                                        transform: shown ? "none" : `translate(${-x}px, ${-y}px) scale(0.3)`,
                                        transition: `opacity 700ms ease-out ${i * 90}ms, transform 900ms cubic-bezier(0.2, 0.8, 0.2, 1.1) ${i * 90}ms`,
                                    }}>
                                        <Tag {...linkProps} title={item.label} style={{ "--c": ic }}
                                            className="group/petal relative block h-full w-full outline-none transition-transform duration-300 ease-out hover:scale-110 focus-visible:scale-110">
                                            {/* glow */}
                                            <span aria-hidden className="absolute -inset-3 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover/petal:opacity-60 group-focus-visible/petal:opacity-60" style={{ background: ic }} />
                                            {/* the shape: fixed in the turning frame, so a petal always points to the centre */}
                                            <span aria-hidden className="absolute inset-0 overflow-hidden border shadow-[0_10px_30px_-12px_var(--c)] transition-shadow duration-300 group-hover/petal:shadow-[0_18px_44px_-10px_var(--c)]"
                                                style={{ ...look(variant, ic), borderRadius: RADIUS[shape] ?? "50%", transform: `rotate(${tipTowardCentre}deg)` }}>
                                                <span className="absolute inset-[7%] border border-current opacity-15" style={{ borderRadius: "inherit" }} />
                                                <span className="absolute -top-1/4 left-1/4 h-1/2 w-1/2 rounded-full bg-white/40 blur-xl" />
                                            </span>
                                            {/* label: counter-rotates with the same timing, so it stays upright */}
                                            <span className={`absolute inset-0 flex flex-col items-center justify-center gap-1 px-3 text-center motion-reduce:animate-none! ${pause}`}
                                                style={{ ...spin(speed, !reverse), color: look(variant, ic).color }}>
                                                {item.icon && <span className="text-2xl leading-none">{item.icon}</span>}
                                                {item.image && (
                                                    // eslint-disable-next-line @next/next/no-img-element -- small decorative image
                                                    <img src={item.image} alt="" className="h-2/5 w-2/5 rounded-full object-cover" />
                                                )}
                                                <span className="text-sm leading-snug font-semibold tracking-wide">{item.label}</span>
                                            </span>
                                        </Tag>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* centre */}
                {center && (
                    <Center {...centerProps}
                        className={`absolute top-1/2 left-1/2 flex flex-col items-center justify-center overflow-hidden rounded-full border p-6 text-center transition duration-500 ease-out ${center.href ? "hover:scale-105" : ""}`}
                        style={{
                            width: c, height: c, marginLeft: -c / 2, marginTop: -c / 2,
                            ...look(centerVariant, color),
                            boxShadow: `0 0 ${c * 0.45}px ${tone(color, 45)}`,
                            opacity: shown ? 1 : 0,
                            scale: shown ? undefined : "0.6",
                        }}>
                        <span aria-hidden className="absolute inset-[6%] rounded-full border border-current opacity-20" />
                        <span aria-hidden className="absolute inset-[16%] rounded-full border border-current opacity-10" />
                        {center.title && <span className="relative text-xl font-semibold tracking-wide sm:text-2xl">{center.title}</span>}
                        {center.subtitle && <span className="relative mt-1 text-sm opacity-85">{center.subtitle}</span>}
                    </Center>
                )}
            </div>
        </div>
    );
}
