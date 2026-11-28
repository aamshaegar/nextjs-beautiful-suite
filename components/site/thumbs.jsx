"use client";

import { useEffect, useState } from "react";
import FadeIn from "@/registry/beautiful/fade/fade-in";
import CrossfadeImage from "@/registry/beautiful/fade/crossfade-image";
import Spinner from "@/registry/beautiful/feedback/spinner";
import AutoAccordion from "@/registry/beautiful/content/auto-accordion";
import ImageSlideshow from "@/registry/beautiful/content/image-slideshow";
import { Button } from "@/registry/beautiful/ui/button";
import ClockBadge from "@/registry/beautiful/content/clock-badge";
import StatusCard from "@/registry/beautiful/feedback/status-card";
import CardFan from "@/registry/beautiful/books/card-fan";
import FlipBook from "@/registry/beautiful/books/flip-book";
import NotificationBadge from "@/registry/beautiful/feedback/notification-badge";
import SpinningRings from "@/registry/beautiful/content/spinning-rings";
import Orbit from "@/registry/beautiful/content/orbit";
import { IMAGES } from "./sample-images";

// Small looping previews (like a gif) for the components catalog.

// Re-mounts its children every `every` ms, so a mount animation plays again and again.
function Loop({ every = 2600, children }) {
    const [tick, setTick] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setTick((t) => t + 1), every);
        return () => clearInterval(id);
    }, [every]);
    return <div key={tick} className="contents">{children(tick)}</div>;
}

const Bar = ({ color, w = "w-16" }) => <div className={`h-2 ${w} rounded-full`} style={{ background: color }} />;

function MiniCard({ color }) {
    return (
        <div className="w-16 rounded-lg border bg-card p-2" style={{ borderColor: color }}>
            <Bar color={color} w="w-6" />
            <div className="mt-2 h-1.5 w-10 rounded-full bg-muted" />
            <div className="mt-1 h-1.5 w-8 rounded-full bg-muted" />
        </div>
    );
}

function FadeInThumb() {
    return (
        <Loop>
            {() => (
                <div className="flex gap-2">
                    {["#3b82f6", "#06b6d4", "#8b5cf6"].map((c, i) => (
                        <FadeIn key={c} delay={i * 180} color={c} className="rounded-lg">
                            <MiniCard color={c} />
                        </FadeIn>
                    ))}
                </div>
            )}
        </Loop>
    );
}

// Fake page scrolling inside the box: rows rise and fade in one after another
function RevealThumb() {
    return (
        <Loop every={3000}>
            {() => (
                <div className="flex w-40 flex-col gap-2">
                    {["#06b6d4", "#3b82f6", "#06b6d4"].map((c, i) => (
                        <FadeIn key={i} direction="up" delay={300 + i * 450} duration={600} className="rounded-md">
                            <div className="flex items-center gap-2 rounded-md border bg-card p-2">
                                <div className="h-4 w-4 rounded" style={{ background: c }} />
                                <Bar color="var(--color-muted)" w="w-20" />
                            </div>
                        </FadeIn>
                    ))}
                </div>
            )}
        </Loop>
    );
}


function CrossfadeThumb() {
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setI((n) => (n + 1) % IMAGES.length), 2000);
        return () => clearInterval(id);
    }, []);
    return <CrossfadeImage src={IMAGES[i]} duration={900} className="h-24 w-40 rounded-lg shadow-lg" />;
}

// A mini window: the arrow bobs, then fades away as the "page" scrolls
function ScrollHintThumb() {
    return (
        <Loop every={3200}>
            {() => (
                <div className="relative h-24 w-40 overflow-hidden rounded-lg border bg-card">
                    <div className="space-y-2 p-3 [animation:thumb-scroll_3.2s_ease-in-out_both]">
                        {[0, 1, 2, 3, 4].map((n) => <div key={n} className="h-2 rounded-full bg-muted" style={{ width: `${90 - n * 12}%` }} />)}
                    </div>
                    <div className="absolute bottom-2 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full text-white [animation:thumb-hide_3.2s_ease-in-out_both]"
                        style={{ background: "#3b82f6" }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4 animate-bounce"><path d="m6 9 6 6 6-6" /></svg>
                    </div>
                </div>
            )}
        </Loop>
    );
}

function SpinnerThumb() {
    return (
        <div className="flex items-center gap-5">
            <Spinner color="#3b82f6" size={22} />
            <Spinner color="#06b6d4" size={34} />
            <Spinner variant="glow" color="violet" size={46} />
        </div>
    );
}

// A mini page: the modal fades in, stays, fades out
function PdfViewerThumb() {
    return (
        <Loop every={3200}>
            {() => (
                <div className="relative h-24 w-40 overflow-hidden rounded-lg border bg-card">
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 [animation:thumb-modal_3.2s_ease-in-out_both]">
                        <div className="h-20 w-28 overflow-hidden rounded-md bg-white">
                            <div className="h-3" style={{ background: "#3b82f6" }} />
                            <div className="space-y-1.5 p-2">
                                {[90, 70, 80, 50].map((w) => <div key={w} className="h-1.5 rounded bg-neutral-300" style={{ width: `${w}%` }} />)}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </Loop>
    );
}

// A mini page: the banner slides up from the bottom, then is accepted
function CookieBannerThumb() {
    return (
        <Loop every={3200}>
            {() => (
                <div className="relative h-24 w-40 overflow-hidden rounded-lg border bg-card p-3">
                    {[90, 70, 80].map((w) => <div key={w} className="mb-2 h-2 rounded-full bg-muted" style={{ width: `${w}%` }} />)}
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-white px-2 py-2 [animation:thumb-banner_3.2s_ease-in-out_both]">
                        <span className="text-xs">🍪</span>
                        <div className="h-1.5 flex-1 rounded bg-neutral-300" />
                        <div className="h-4 w-8 rounded" style={{ background: "#3b82f6" }} />
                    </div>
                </div>
            )}
        </Loop>
    );
}

const MINI_ACCORDION = ["One", "Two", "Three"].map((title) => ({ title, content: <div className="h-3" /> }));

function AutoAccordionThumb() {
    return (
        <div className="w-44 origin-center scale-[0.8] text-sm">
            <AutoAccordion items={MINI_ACCORDION} interval={2000} />
        </div>
    );
}

function ImageSlideshowThumb() {
    return <ImageSlideshow items={IMAGES.map((image) => ({ image }))} interval={2000} fade={800} className="w-44" />;
}

// A mini page: an image opens full screen, then closes
function ImageLightboxThumb() {
    return (
        <Loop every={3200}>
            {() => (
                <div className="relative h-24 w-40 overflow-hidden rounded-lg border bg-card p-2">
                    <div className="flex gap-1.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        {IMAGES.map((src) => <img key={src} src={src} alt="" className="h-8 w-11 rounded object-cover" />)}
                    </div>
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-black/90 [animation:thumb-modal_3.2s_ease-in-out_both]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={IMAGES[0]} alt="" className="h-14 w-24 rounded object-cover" />
                        <div className="flex gap-1">{IMAGES.map((s, i) => <div key={s} className={`h-1.5 w-4 rounded ${i ? "bg-white/40" : "bg-white"}`} />)}</div>
                    </div>
                </div>
            )}
        </Loop>
    );
}

// A mini phone: the install banner rises from the bottom
function PwaInstallPromptThumb() {
    return (
        <Loop every={3200}>
            {() => (
                <div className="relative h-28 w-16 overflow-hidden rounded-xl border-2 border-muted-foreground/40 bg-card p-1.5">
                    {[80, 60, 70, 50].map((w) => <div key={w} className="mb-1.5 h-1.5 rounded-full bg-muted" style={{ width: `${w}%` }} />)}
                    <div className="absolute inset-x-1 bottom-1 flex items-center gap-1 rounded-md p-1 [animation:thumb-banner_3.2s_ease-in-out_both]"
                        style={{ background: "linear-gradient(135deg, #3b82f6, #1e3a8a)" }}>
                        <div className="h-3 w-3 rounded bg-white/30" />
                        <div className="h-1 flex-1 rounded bg-white/60" />
                        <div className="h-2 w-3 rounded-sm bg-white" />
                    </div>
                </div>
            )}
        </Loop>
    );
}

// A mini page: the "session expired" dialog pops up
function SessionWatcherThumb() {
    return (
        <Loop every={3200}>
            {() => (
                <div className="relative h-24 w-40 overflow-hidden rounded-lg border bg-card p-3">
                    {[90, 70, 80].map((w) => <div key={w} className="mb-2 h-2 rounded-full bg-muted" style={{ width: `${w}%` }} />)}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 [animation:thumb-modal_3.2s_ease-in-out_both]">
                        <div className="flex w-24 flex-col items-center gap-1.5 rounded-lg bg-white p-2">
                            <span className="text-xs">⏱</span>
                            <div className="h-1.5 w-14 rounded bg-neutral-300" />
                            <div className="h-3 w-full rounded" style={{ background: "#3b82f6" }} />
                        </div>
                    </div>
                </div>
            )}
        </Loop>
    );
}

function ButtonThumb() {
    return (
        <div className="flex flex-col items-center gap-2">
            <Button variant="gradient" size="sm">Gradient</Button>
            <div className="flex gap-2"><Button size="sm" variant="soft" color="rose">Soft</Button><Button size="sm" variant="outline" color="emerald">Outline</Button></div>
        </div>
    );
}

// Segmented control whose active option moves on its own
function Segmented({ options, color, every = 1200 }) {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setActive((i) => (i + 1) % options.length), every);
        return () => clearInterval(id);
    }, [options.length, every]);
    return (
        <div className="inline-flex gap-1 rounded-xl border bg-white/5 p-1">
            {options.map((o, i) => (
                <span key={i} className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-300"
                    style={i === active ? { background: color, color: "white" } : { opacity: 0.6 }}>{o}</span>
            ))}
        </div>
    );
}

const ThemeToggleThumb = () => <Segmented options={["◐ Auto", "☀ Light", "☾ Dark"]} color="#3b82f6" />;

function LanguageChangeThumb() {
    const flags = ["🇬🇧", "🇮🇹", "🇫🇷", "🇩🇪"];
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setI((n) => (n + 1) % flags.length), 1400);
        return () => clearInterval(id);
    }, [flags.length]);
    return (
        <div className="flex w-36 flex-col gap-1.5">
            <div className="flex items-center gap-2 rounded-lg border bg-card px-2.5 py-1.5 text-xs">
                <span className="flex-1">Language</span>
                <span>{flags[i]}</span>
                <span className="opacity-60">▾</span>
            </div>
            <div className="flex flex-col gap-1 rounded-lg border bg-card p-1">
                {flags.map((f, n) => (
                    <div key={f} className="flex items-center gap-2 rounded px-1.5 py-0.5 text-[10px] transition-colors"
                        style={n === i ? { background: "#3b82f61f", color: "#3b82f6" } : undefined}>
                        <span>{f}</span><span className="h-1.5 flex-1 rounded bg-current opacity-30" />
                    </div>
                ))}
            </div>
        </div>
    );
}

function ViewToggleThumb() {
    const [grid, setGrid] = useState(true);
    useEffect(() => {
        const id = setInterval(() => setGrid((g) => !g), 1600);
        return () => clearInterval(id);
    }, []);
    return (
        <div className={`w-36 gap-1.5 transition-all ${grid ? "grid grid-cols-3" : "flex flex-col"}`}>
            {[1, 2, 3, 4, 5, 6].slice(0, grid ? 6 : 4).map((n) => (
                <div key={n} className={`rounded border bg-card ${grid ? "h-9" : "h-3.5"}`} style={{ borderColor: "#06b6d466" }} />
            ))}
        </div>
    );
}

const ClockBadgeThumb = () => <ClockBadge color="indigo" />;

function FaqThumb() {
    const [open, setOpen] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setOpen((i) => (i + 1) % 3), 1500);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="w-44 space-y-1.5">
            {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-md bg-white px-2 py-1.5">
                    <div className="flex items-center justify-between">
                        <div className="h-1.5 w-20 rounded bg-neutral-400" />
                        <span className={`flex h-3 w-3 items-center justify-center rounded-full text-[8px] text-white transition-transform ${open === i ? "rotate-45" : ""}`} style={{ background: "#3b82f6" }}>+</span>
                    </div>
                    <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}>
                        <div className="min-h-0 overflow-hidden"><div className="mt-1.5 h-1.5 w-28 rounded bg-neutral-200" /></div>
                    </div>
                </div>
            ))}
        </div>
    );
}

function VideoCardsThumb() {
    return (
        <div className="flex gap-2">
            {IMAGES.slice(0, 2).map((src, i) => (
                <div key={src} className={`w-20 overflow-hidden rounded-md bg-white ${i === 0 ? "animate-pulse [animation-duration:2s]" : ""}`}>
                    <div className="relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src} alt="" className="h-11 w-full object-cover" />
                        <span className="absolute inset-0 m-auto flex h-5 w-5 items-center justify-center rounded-full" style={{ background: "#f43f5e" }}>
                            <svg viewBox="0 0 24 24" fill="white" className="ml-0.5 h-3 w-3"><path d="M8 5v14l11-7z" /></svg>
                        </span>
                    </div>
                    <div className="space-y-1 p-1.5"><div className="h-1.5 rounded bg-neutral-400" /><div className="h-1 w-8 rounded" style={{ background: "#f43f5e" }} /></div>
                </div>
            ))}
        </div>
    );
}

// Three avatars; one card opens as a dialog
function TeamGridThumb() {
    return (
        <Loop every={3200}>
            {() => (
                <div className="relative flex h-24 w-44 items-center justify-center gap-2 overflow-hidden rounded-lg">
                    {["AL", "AT", "GH"].map((n) => (
                        <div key={n} className="flex w-12 flex-col items-center rounded-md bg-white py-1.5">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold text-white" style={{ background: "#f59e0b" }}>{n}</span>
                            <div className="mt-1 h-1 w-7 rounded bg-neutral-300" />
                        </div>
                    ))}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70 [animation:thumb-modal_3.2s_ease-in-out_both]">
                        <div className="flex w-24 flex-col items-center gap-1 rounded-lg bg-white p-2">
                            <span className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white" style={{ background: "#f59e0b" }}>AL</span>
                            <div className="h-1.5 w-14 rounded bg-neutral-400" />
                            <div className="h-1 w-16 rounded bg-neutral-200" />
                        </div>
                    </div>
                </div>
            )}
        </Loop>
    );
}

function StatusScreenThumb() {
    return (
        <div className="relative flex h-24 w-40 items-center justify-center overflow-hidden rounded-lg">
            <div className="absolute -top-6 -left-6 h-16 w-16 rounded-full bg-blue-500/40 blur-xl" />
            <div className="relative flex w-24 flex-col items-center rounded-lg bg-white px-2 pt-4 pb-2">
                <span className="absolute -top-3 animate-bounce text-lg [animation-duration:2.5s]">🧭</span>
                <span className="bg-linear-to-r from-blue-800 to-blue-500 bg-clip-text text-xl font-extrabold text-transparent">404</span>
                <div className="mt-1 h-3 w-14 rounded" style={{ background: "#3b82f6" }} />
            </div>
        </div>
    );
}

const StatusCardThumb = () => (
    <div className="w-48 scale-75"><StatusCard title="Signing in…" loading color="emerald" className="min-h-0" /></div>
);

const MiniBook = ({ i, list }) => (
    <div className={`overflow-hidden rounded-md bg-white ${list ? "flex h-7 w-40" : "w-12"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMAGES[i % 3]} alt="" className={list ? "h-full w-9 object-cover" : "h-8 w-full object-cover"} />
        <div className="flex-1 space-y-1 p-1"><div className="h-1.5 rounded bg-neutral-400" /><div className="h-1 w-6 rounded bg-blue-400" /></div>
    </div>
);

function CardThumb() {
    return (
        <div className="w-28 overflow-hidden rounded-lg bg-white shadow-lg transition hover:-translate-y-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMAGES[0]} alt="" className="h-14 w-full object-cover" />
            <div className="space-y-1.5 p-2">
                <div className="h-2 w-20 rounded bg-neutral-500" />
                <div className="h-1.5 rounded bg-neutral-200" />
                <div className="flex gap-1"><span className="h-2 w-7 rounded bg-blue-100" /><span className="h-2 w-5 rounded bg-blue-100" /></div>
                <div className="h-3 rounded border border-blue-500" />
            </div>
        </div>
    );
}

// items appear one after another, then the loop restarts
function StaggerThumb({ list }) {
    return (
        <Loop every={2800}>
            {() => (
                <div className={list ? "flex flex-col gap-1.5" : "grid grid-cols-3 gap-1.5"}>
                    {[0, 1, 2, 3, 4, 5].slice(0, list ? 4 : 6).map((i) => (
                        <FadeIn key={i} direction={list ? "right" : "up"} delay={i * 140} duration={450}><MiniBook i={i} list={list} /></FadeIn>
                    ))}
                </div>
            )}
        </Loop>
    );
}

function TableViewThumb() {
    const [open, setOpen] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setOpen((i) => (i + 1) % 3), 1500);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="w-44 overflow-hidden rounded-md bg-white">
            <div className="flex gap-2 px-2 py-1.5" style={{ background: "#3b82f6" }}>
                <div className="h-1.5 flex-[3] rounded bg-white/70" /><div className="h-1.5 flex-1 rounded bg-white/70" /><div className="h-1.5 flex-1 rounded bg-white/70" />
            </div>
            {[0, 1, 2].map((i) => (
                <div key={i} className="border-t border-neutral-100">
                    <div className="flex gap-2 px-2 py-1.5" style={{ background: open === i ? "#eff6ff" : undefined }}>
                        <div className="h-1.5 flex-[3] rounded bg-neutral-400" /><div className="h-1.5 flex-1 rounded bg-neutral-200" /><div className="h-1.5 flex-1 rounded bg-neutral-200" />
                    </div>
                    <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}>
                        <div className="min-h-0 overflow-hidden"><div className="mx-2 mb-1.5 border-l-2 border-blue-500 py-1 pl-1.5"><div className="h-1 w-24 rounded bg-neutral-300" /></div></div>
                    </div>
                </div>
            ))}
        </div>
    );
}

// the real fan, scaled down, replayed every few seconds
// the real fan, scaled down, cycling through its layouts
const FAN = ["One", "Two", "Three", "Four", "Five"].map((title) => ({ title }));
const FAN_LAYOUTS = ["fan", "arc", "stack", "cascade"];
const CardFanThumb = () => (
    <Loop every={3000}>
        {(tick) => <div className="w-[48rem] scale-[0.3]"><CardFan items={FAN} layout={FAN_LAYOUTS[tick % 4]} shape="book" color="blue" /></div>}
    </Loop>
);

// the real book, small, turning a page by itself
function FlipBookThumb() {
    const [k, setK] = useState(0);
    useEffect(() => {
        const id = setInterval(() => {
            setK((n) => n + 1);
            window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight" }));
        }, 1400);
        return () => clearInterval(id);
    }, []);
    const pages = ["#f59e0b", "#fff", "#fff", "#fff", "#fff", "#fff"].map((bg, i) => (
        <div key={i} className="-m-5 h-[calc(100%+2.5rem)] p-2" style={{ background: bg }}>
            {i > 0 && [0, 1, 2, 3].map((l) => <div key={l} className="mb-1.5 h-1 rounded bg-neutral-200" />)}
        </div>
    ));
    return <div className="[&_button]:hidden [&_span]:hidden"><FlipBook key={Math.floor(k / 4)} pages={pages} width={60} duration={700} color="amber" /></div>;
}

// toolbar + a page that zooms in and out
function PdfReaderThumb() {
    return (
        <div className="h-28 w-44 overflow-hidden rounded-md bg-neutral-200">
            <div className="flex items-center gap-1 px-1.5 py-1" style={{ background: "#3b82f6" }}>
                <div className="h-1.5 w-10 rounded bg-white/70" /><div className="ml-auto h-2.5 w-5 rounded bg-white/25" /><div className="h-2.5 w-2.5 rounded bg-white/25" /><div className="h-2.5 w-2.5 rounded bg-white/25" />
            </div>
            <div className="flex justify-center pt-2">
                <div className="h-24 w-16 origin-top animate-[thumb-zoom_3s_ease-in-out_infinite] bg-white p-1.5 shadow-lg">
                    <div className="h-1.5 w-8 rounded bg-neutral-500" />
                    {[0, 1, 2, 3].map((l) => <div key={l} className="mt-1 h-1 rounded bg-neutral-200" />)}
                    <div className="mt-2 h-5 rounded-sm" style={{ background: "#3b82f6" }} />
                </div>
            </div>
        </div>
    );
}

// a mini bar whose current-page underline moves from link to link
function NavbarThumb() {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setActive((i) => (i + 1) % 3), 1300);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="w-48 overflow-hidden rounded-md shadow-lg">
            <div className="flex items-center gap-2 px-2 py-2" style={{ background: "linear-gradient(90deg, #0b1b3f, #1e3a8a, #3b82f6)" }}>
                <span className="text-[10px] text-white">◆</span>
                {[0, 1, 2].map((i) => (
                    <span key={i} className="relative h-1.5 w-8 rounded bg-white/60">
                        <span className="absolute inset-x-0 -bottom-1.5 h-0.5 rounded bg-white transition-transform duration-300" style={{ transform: active === i ? "scaleX(1)" : "scaleX(0)" }} />
                    </span>
                ))}
                <span className="ml-auto h-3 w-8 rounded bg-white" />
            </div>
            <div className="h-14 bg-white/5" />
        </div>
    );
}

// underlines that grow and shrink by themselves
function StyledLinkThumb() {
    const [on, setOn] = useState(false);
    useEffect(() => {
        const id = setInterval(() => setOn((v) => !v), 1200);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="flex flex-col items-center gap-3 text-sm font-medium">
            <span className="relative">Underline<span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded bg-blue-500 transition-transform duration-300" style={{ transform: on ? "scaleX(1)" : "scaleX(0)" }} /></span>
            <span className="relative">Centre<span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-center rounded bg-rose-500 transition-transform duration-300" style={{ transform: on ? "scaleX(0)" : "scaleX(1)" }} /></span>
            <span className="rounded-lg bg-blue-500 px-3 py-1 text-white transition duration-300" style={{ transform: on ? "scale(1.06)" : "none", boxShadow: on ? "0 8px 20px rgb(59 130 246 / 0.4)" : "none" }}>🚀 Button</span>
        </div>
    );
}

// mini browser: the page content fades in again on every "navigation"
function FadeComponentThumb() {
    return (
        <div className="w-44 overflow-hidden rounded-md bg-white shadow-lg">
            <div className="flex gap-1.5 px-2 py-1.5" style={{ background: "#3b82f6" }}>
                {[0, 1, 2].map((i) => <span key={i} className="h-1.5 w-6 rounded bg-white/70" />)}
            </div>
            <Loop every={1800}>
                {(tick) => (
                    <FadeIn direction="up" duration={600} className="space-y-1.5 p-2.5">
                        <div className="h-2.5 rounded bg-blue-500" style={{ width: `${40 + (tick % 3) * 15}%` }} />
                        <div className="h-1.5 w-full rounded bg-neutral-200" />
                        <div className="h-1.5 w-4/5 rounded bg-neutral-200" />
                        <div className="grid grid-cols-3 gap-1 pt-1">{[0, 1, 2].map((i) => <div key={i} className="h-5 rounded bg-neutral-100" />)}</div>
                    </FadeIn>
                )}
            </Loop>
        </div>
    );
}

// the active pill moves down the menu
function SidebarThumb() {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setActive((i) => (i + 1) % 4), 1100);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="flex h-28 w-44 overflow-hidden rounded-md bg-white shadow-lg">
            <div className="w-24 space-y-1 border-r border-neutral-100 p-1.5">
                <div className="mb-2 flex items-center gap-1"><span className="h-4 w-4 rounded bg-blue-100" /><span className="h-1.5 w-10 rounded bg-neutral-400" /></div>
                {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-1 rounded px-1 py-1 transition-colors duration-300" style={{ background: active === i ? "#dbeafe" : undefined }}>
                        <span className="h-2 w-2 rounded-sm" style={{ background: active === i ? "#3b82f6" : "#d4d4d4" }} />
                        <span className="h-1 flex-1 rounded" style={{ background: active === i ? "#3b82f6" : "#e5e5e5" }} />
                    </div>
                ))}
            </div>
            <div className="flex-1 bg-neutral-50" />
        </div>
    );
}

function AppHeaderThumb() {
    const [n, setN] = useState(1);
    useEffect(() => {
        const id = setInterval(() => setN((v) => (v % 9) + 1), 900);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="w-48 overflow-hidden rounded-md bg-white shadow-lg">
            <div className="flex items-center gap-1.5 border-b border-neutral-100 px-2 py-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-indigo-100 text-[9px]">📄</span>
                <div className="space-y-1"><div className="h-1 w-8 rounded bg-neutral-300" /><div className="h-1.5 w-14 rounded bg-neutral-500" /></div>
                <span className="relative ml-auto text-xs">🔔<span className="absolute -top-1.5 -right-2 flex h-3 min-w-3 items-center justify-center rounded-full bg-indigo-500 px-0.5 text-[7px] font-bold text-white">{n}</span></span>
                <span className="ml-2 h-4 w-4 rounded-full bg-indigo-500" />
            </div>
            <div className="h-12 bg-neutral-50" />
        </div>
    );
}

const BreadcrumbsThumb = () => (
    <div className="flex items-center gap-1 text-[11px]">
        <span className="opacity-60">Home</span><span className="opacity-30">/</span><span className="opacity-60">Projects</span><span className="opacity-30">/</span>
        <span className="rounded bg-blue-500/15 px-1.5 py-0.5 font-semibold text-blue-500">Settings</span>
    </div>
);

function NotificationBadgeThumb() {
    const [n, setN] = useState(3);
    useEffect(() => {
        const id = setInterval(() => setN((v) => (v % 12) + 1), 1000);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="flex items-center gap-6">
            <NotificationBadge count={n} />
            <NotificationBadge count={n} variant="bubble"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-lg">🔔</span></NotificationBadge>
            <NotificationBadge count={1} variant="dot" color="emerald" />
        </div>
    );
}

function InfoTooltipThumb() {
    const [on, setOn] = useState(false);
    useEffect(() => {
        const id = setInterval(() => setOn((v) => !v), 1400);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="relative flex flex-col items-center pt-10">
            <span className={`absolute top-0 w-32 rounded-md border-t-2 border-violet-500 bg-white px-2 py-1.5 shadow-lg transition-opacity duration-200 ${on ? "opacity-100" : "opacity-0"}`}>
                <span className="block h-1.5 w-24 rounded bg-neutral-300" /><span className="mt-1 block h-1.5 w-16 rounded bg-neutral-200" />
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500 font-serif text-xs font-bold text-white italic">i</span>
        </div>
    );
}

const OrbitThumb = () => (
    <div className="w-28">
        <Orbit size={112} speed={14} rings={1} shape="petal" variant="gradient" color="violet" arms={false}
            items={["blue", "violet", "rose", "amber", "emerald"].map((color) => ({ label: "", color }))}
            center={{ title: "" }} />
    </div>
);

const SpinningRingsThumb = () => (
    <div className="relative h-28 w-44 overflow-hidden rounded-md" style={{ background: "linear-gradient(135deg, #1e1b4b, #4338ca)" }}>
        <SpinningRings size={150} speed={20} opacity={0.3} />
    </div>
);

const StepsThumb = () => (
    <Loop every={3000}>
        {() => (
            <div className="flex items-center gap-1">
                {[1, 2, 3].map((n, i) => (
                    <FadeIn key={n} delay={i * 300} duration={500} className="flex items-center gap-1">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">{n}</span>
                        {n < 3 && <span className="h-0.5 w-8 rounded bg-indigo-400/60" />}
                    </FadeIn>
                ))}
            </div>
        )}
    </Loop>
);

// the hover fill moves along the pill
function PillNavbarThumb() {
    const [on, setOn] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setOn((i) => (i + 1) % 3), 1000);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white px-1.5 py-1.5 shadow-lg">
            {[0, 1, 2].map((i) => (
                <span key={i} className="rounded-full px-2.5 py-1 transition-colors duration-300" style={{ background: on === i ? "#6366f1" : "transparent" }}>
                    <span className="block h-1.5 w-6 rounded" style={{ background: on === i ? "white" : "#a3a3a3" }} />
                </span>
            ))}
            <span className="rounded-full px-2.5 py-1" style={{ background: "#6366f1" }}><span className="block h-1.5 w-7 rounded bg-white" /></span>
        </div>
    );
}

// a drawn mini map: streets, water and pins that drop in
const MiniMap = ({ land, water, road, major }) => (
    <svg viewBox="0 0 176 112" className="h-full w-full">
        <rect width="176" height="112" fill={land} />
        <path d="M0 80 Q40 60 70 78 T176 70 V112 H0Z" fill={water} />
        <path d="M0 30 L176 46 M40 0 L64 112 M120 0 L104 112" stroke={road} strokeWidth="5" />
        <path d="M0 58 Q80 40 176 20" stroke={major} strokeWidth="4" fill="none" />
        <rect x="76" y="10" width="18" height="12" fill={road} opacity=".6" /><rect x="132" y="28" width="14" height="16" fill={road} opacity=".6" />
    </svg>
);

const PinMapThumb = () => (
    <Loop every={3000}>
        {() => (
            <div className="relative h-28 w-44 overflow-hidden rounded-md shadow-lg">
                <MiniMap land="#f1f5f9" water="#bfdbfe" road="#ffffff" major="#fda4af" />
                {[[40, 30, "#f43f5e"], [96, 52, "#f59e0b"], [134, 22, "#f43f5e"]].map(([x, y, c], i) => (
                    <div key={i} className="absolute" style={{ left: x, top: y }}><FadeIn direction="down" delay={200 + i * 250} duration={500}>
                        <svg viewBox="0 0 24 32" width="16" height="22"><path d="M12 1C6 1 1.5 5.5 1.5 11.3 1.5 19 12 31 12 31s10.5-12 10.5-19.7C22.5 5.5 18 1 12 1Z" fill={c} stroke="rgba(0,0,0,.3)" /><circle cx="12" cy="11.5" r="4.4" fill="white" /></svg>
                    </FadeIn></div>
                ))}
            </div>
        )}
    </Loop>
);

const MAP_THEMES = [
    { land: "#ecdcb4", water: "#b5bfa4", road: "#c9a978", major: "#7a4b2a" },
    { land: "#0f172a", water: "#0c4a6e", road: "#334155", major: "#22d3ee" },
    { land: "#eef2ff", water: "#a5b4fc", road: "#ffffff", major: "#6366f1" },
];
function StyledMapThumb() {
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setI((n) => (n + 1) % MAP_THEMES.length), 1600);
        return () => clearInterval(id);
    }, []);
    return (
        <div className="relative h-28 w-44 overflow-hidden rounded-md shadow-lg">
            {MAP_THEMES.map((t, n) => (
                <div key={n} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: n === i ? 1 : 0 }}><MiniMap {...t} /></div>
            ))}
        </div>
    );
}

const thumbs = {
    "pin-map": PinMapThumb,
    "styled-map": StyledMapThumb,
    "pill-navbar": PillNavbarThumb,
    sidebar: SidebarThumb,
    "app-header": AppHeaderThumb,
    breadcrumbs: BreadcrumbsThumb,
    "notification-badge": NotificationBadgeThumb,
    "info-tooltip": InfoTooltipThumb,
    orbit: OrbitThumb,
    "spinning-rings": SpinningRingsThumb,
    steps: StepsThumb,
    "fade-component": FadeComponentThumb,
    navbar: NavbarThumb,
    "styled-link": StyledLinkThumb,
    "pdf-reader": PdfReaderThumb,
    "card-fan": CardFanThumb,
    "flip-book": FlipBookThumb,
    card: CardThumb,
    "grid-view": () => <StaggerThumb />,
    "list-view": () => <StaggerThumb list />,
    "table-view": TableViewThumb,
    "theme-toggle": ThemeToggleThumb,
    "view-toggle": ViewToggleThumb,
    "language-change": LanguageChangeThumb,
    "clock-badge": ClockBadgeThumb,
    faq: FaqThumb,
    "video-cards": VideoCardsThumb,
    "team-grid": TeamGridThumb,
    "status-screen": StatusScreenThumb,
    "status-card": StatusCardThumb,
    "image-lightbox": ImageLightboxThumb,
    "pwa-install-prompt": PwaInstallPromptThumb,
    "session-watcher": SessionWatcherThumb,
    button: ButtonThumb,
    spinner: SpinnerThumb,
    "pdf-viewer": PdfViewerThumb,
    "cookie-banner": CookieBannerThumb,
    "auto-accordion": AutoAccordionThumb,
    "image-slideshow": ImageSlideshowThumb,
    "fade-in": FadeInThumb,
    reveal: RevealThumb,
    "crossfade-image": CrossfadeThumb,
    "scroll-hint": ScrollHintThumb,
};

// Server pages render <Thumb name="…" /> (a client component can't be looked up from the server)
export function Thumb({ name }) {
    const Component = thumbs[name];
    return Component ? <Component /> : null;
}

export const hasThumb = (name) => name in thumbs;
