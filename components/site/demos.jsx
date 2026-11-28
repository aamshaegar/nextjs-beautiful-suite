"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import FadeIn from "@/registry/beautiful/fade/fade-in";
import Reveal from "@/registry/beautiful/fade/reveal";
import CrossfadeImage from "@/registry/beautiful/fade/crossfade-image";
import ScrollHint from "@/registry/beautiful/fade/scroll-hint";
import Spinner from "@/registry/beautiful/feedback/spinner";
import PdfViewer from "@/registry/beautiful/overlay/pdf-viewer";
import CookieBanner from "@/registry/beautiful/overlay/cookie-banner";
import AutoAccordion from "@/registry/beautiful/content/auto-accordion";
import ImageSlideshow from "@/registry/beautiful/content/image-slideshow";
import ImageLightbox from "@/registry/beautiful/overlay/image-lightbox";
import PwaInstallPrompt from "@/registry/beautiful/overlay/pwa-install-prompt";
import SessionWatcher from "@/registry/beautiful/overlay/session-watcher";
import { Button } from "@/registry/beautiful/ui/button";
import ThemeToggle from "@/registry/beautiful/controls/theme-toggle";
import ViewToggle from "@/registry/beautiful/controls/view-toggle";
import LanguageChange from "@/registry/beautiful/controls/language-change";
import ClockBadge from "@/registry/beautiful/content/clock-badge";
import Faq from "@/registry/beautiful/content/faq";
import VideoCards from "@/registry/beautiful/content/video-cards";
import TeamGrid from "@/registry/beautiful/content/team-grid";
import StatusScreen from "@/registry/beautiful/pages/status-screen";
import StatusCard from "@/registry/beautiful/feedback/status-card";
import Card from "@/registry/beautiful/collections/card";
import GridView from "@/registry/beautiful/collections/grid-view";
import ListView from "@/registry/beautiful/collections/list-view";
import TableView from "@/registry/beautiful/collections/table-view";
import CardFan from "@/registry/beautiful/books/card-fan";
import FlipBook from "@/registry/beautiful/books/flip-book";
import PdfReader from "@/registry/beautiful/overlay/pdf-reader";
import Navbar from "@/registry/beautiful/navigation/navbar";
import StyledLink from "@/registry/beautiful/navigation/styled-link";
import FadeComponent from "@/registry/beautiful/fade/fade-component";
import Sidebar from "@/registry/beautiful/navigation/sidebar";
import AppHeader from "@/registry/beautiful/navigation/app-header";
import Breadcrumbs from "@/registry/beautiful/navigation/breadcrumbs";
import NotificationBadge from "@/registry/beautiful/feedback/notification-badge";
import InfoTooltip from "@/registry/beautiful/feedback/info-tooltip";
import SpinningRings from "@/registry/beautiful/content/spinning-rings";
import Orbit from "@/registry/beautiful/content/orbit";
import Steps from "@/registry/beautiful/content/steps";
import PillNavbar from "@/registry/beautiful/navigation/pill-navbar";
import PinMap from "@/registry/beautiful/maps/pin-map";
import StyledMap, { makeMapStyle } from "@/registry/beautiful/maps/styled-map";
import { IMAGES } from "./sample-images";
import { BASE_PATH } from "@/lib/site";

// Named colors shown as swatches (the components accept these names, or any CSS color)
const HEX = { blue: "#3b82f6", cyan: "#06b6d4", violet: "#8b5cf6", rose: "#f43f5e", amber: "#f59e0b", emerald: "#10b981" };
const COLORS = Object.keys(HEX);

// Color swatches + custom picker, shared by every demo
function ColorPicker({ color, onChange }) {
    return (
        <div className="flex items-center gap-2">
            {COLORS.map((c) => (
                <button key={c} aria-label={c} title={c} onClick={() => onChange(c)}
                    className={`h-6 w-6 rounded-full transition hover:scale-110 ${color === c ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : ""}`}
                    style={{ background: HEX[c] }} />
            ))}
            <code className="w-16 text-xs text-muted-foreground">{color}</code>
            <input type="color" value={HEX[color] ?? color} onChange={(e) => onChange(e.target.value)} className="h-7 w-7 cursor-pointer bg-transparent" />
        </div>
    );
}

function DemoCard({ color, title }) {
    return (
        <div className="w-40 rounded-xl border bg-card p-4" style={{ borderColor: HEX[color] ?? color }}>
            <div className="mb-3 h-2 w-10 rounded-full" style={{ background: HEX[color] ?? color }} />
            <p className="font-medium">{title}</p>
        </div>
    );
}

function FadeInDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [direction, setDirection] = useState("up");
    const [replay, setReplay] = useState(0);
    const change = (fn) => (v) => { fn(v); setReplay((n) => n + 1); };

    return (
        <div className="w-full space-y-8">
            <div key={replay} className="flex flex-wrap justify-center gap-4">
                {["One", "Two", "Three"].map((title, i) => (
                    <FadeIn key={title} direction={direction} delay={i * 150} color={color} className="rounded-xl">
                        <DemoCard color={color} title={title} />
                    </FadeIn>
                ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <ColorPicker color={color} onChange={change(setColor)} />
                <select value={direction} onChange={(e) => change(setDirection)(e.target.value)} className="rounded-lg border bg-card px-2 py-1.5">
                    {["up", "down", "left", "right", "zoom", "none"].map((d) => <option key={d}>{d}</option>)}
                </select>
                <button onClick={() => setReplay(replay + 1)} className="ml-auto rounded-lg border px-3 py-1.5 hover:bg-muted">↻ Replay</button>
            </div>
        </div>
    );
}

function RevealDemo() {
    const [color, setColor] = useState(COLORS[1]);
    return (
        <div className="w-full space-y-6">
            <p className="text-center text-sm text-muted-foreground">Change the color to replay; scroll to see items reveal.</p>
            <div key={color} className="grid gap-4 sm:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                    <Reveal key={n} delay={(n % 3) * 120} direction={n % 2 ? "up" : "zoom"} color={color} className="rounded-xl">
                        <DemoCard color={color} title={`Item ${n}`} />
                    </Reveal>
                ))}
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}


function CrossfadeDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setIndex((i) => (i + 1) % IMAGES.length), 2500);
        return () => clearInterval(id);
    }, []);

    return (
        <div className="w-full space-y-6">
            <CrossfadeImage src={IMAGES[index]} color={color} className="mx-auto aspect-[8/5] w-full max-w-md rounded-xl shadow-2xl" />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function ScrollHintDemo() {
    const [color, setColor] = useState(COLORS[0]);
    return (
        <div className="w-full space-y-6">
            <p className="text-center text-sm text-muted-foreground">Look at the bottom of the window ↓ — it fades out when you scroll.</p>
            <ScrollHint color={color} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function SpinnerDemo() {
    const [color, setColor] = useState(COLORS[0]);
    return (
        <div className="w-full space-y-8">
            <div className="flex items-center justify-center gap-8">
                <Spinner color={color} size={24} />
                <Spinner color={color} size={40} />
                <Spinner variant="glow" color={color} size={40} />
                <Spinner variant="glow" color={color} size={72} />
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function PdfViewerDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [pdf, setPdf] = useState("");
    const close = useCallback(() => setPdf(""), []);
    return (
        <div className="w-full space-y-8 text-center">
            <button onClick={() => setPdf(`${BASE_PATH}/sample.pdf`)} className="rounded-lg px-5 py-2.5 font-medium text-white" style={{ background: HEX[color] ?? color }}>
                Open sample PDF
            </button>
            <PdfViewer src={pdf} onClose={close} color={color} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function CookieBannerDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [replay, setReplay] = useState(0);
    return (
        <div className="w-full space-y-6">
            <p className="text-center text-sm text-muted-foreground">The banner slides in at the bottom of the window ↓</p>
            <CookieBanner key={replay} color={color} storageKey={`demo-cookie-${replay}`} />
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <ColorPicker color={color} onChange={setColor} />
                <button onClick={() => setReplay(replay + 1)} className="ml-auto rounded-lg border px-3 py-1.5 hover:bg-muted">↻ Show again</button>
            </div>
        </div>
    );
}

const ACCORDION = [
    { title: "Fade effects", content: <p>Entrances, scroll reveals and cross-fades.</p> },
    { title: "Overlays", content: <p>PDF viewer and cookie banner.</p> },
    { title: "Content", content: <p>Accordions and slideshows.</p> },
];

function AutoAccordionDemo() {
    const [color, setColor] = useState(COLORS[0]);
    return (
        <div className="w-full max-w-md space-y-6">
            <AutoAccordion items={ACCORDION} color={color} interval={4000} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function ImageSlideshowDemo() {
    const [color, setColor] = useState(COLORS[0]);
    return (
        <div className="w-full max-w-md space-y-6">
            <ImageSlideshow color={color} interval={3000} items={IMAGES.map((image, i) => ({ image, caption: `Slide ${i + 1}` }))} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function ImageLightboxDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [open, setOpen] = useState(null);
    const close = useCallback(() => setOpen(null), []);
    const images = IMAGES.map((src, i) => ({ src, caption: `Image ${i + 1}` }));
    return (
        <div className="w-full space-y-6">
            <p className="text-center text-sm text-muted-foreground">Click an image to open it full screen.</p>
            <div className="flex justify-center gap-3">
                {images.map((img, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={img.src} alt="" onClick={() => setOpen(i)}
                        className="h-24 w-36 cursor-zoom-in rounded-lg object-cover shadow-lg transition hover:scale-105" />
                ))}
            </div>
            <ImageLightbox images={images} index={open} onClose={close} color={color} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function PwaInstallPromptDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [replay, setReplay] = useState(0);
    return (
        <div className="w-full space-y-6">
            <p className="text-center text-sm text-muted-foreground">
                Shown here with <code>show</code>; on a real phone it appears by itself. Look at the bottom ↓
            </p>
            <PwaInstallPrompt key={replay} show color={color} />
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <ColorPicker color={color} onChange={setColor} />
                <button onClick={() => setReplay(replay + 1)} className="ml-auto rounded-lg border px-3 py-1.5 hover:bg-muted">↻ Show again</button>
            </div>
        </div>
    );
}

function SessionWatcherDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [expired, setExpired] = useState(false);
    return (
        <div className="w-full space-y-8 text-center">
            <button onClick={() => setExpired(true)} className="rounded-lg px-5 py-2.5 font-medium text-white" style={{ background: HEX[color] ?? color }}>
                Simulate expired session
            </button>
            <SessionWatcher expired={expired} onConfirm={() => setExpired(false)} color={color} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function ButtonDemo() {
    const [color, setColor] = useState(COLORS[0]);
    return (
        <div className="w-full space-y-8">
            <div className="flex flex-wrap items-center justify-center gap-3">
                {["solid", "gradient", "soft", "outline", "ghost"].map((v) => (
                    <Button key={v} variant={v} color={color}>{v}</Button>
                ))}
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

// Demo wrapper: the component + the color picker under it
function WithColor({ children, initial = COLORS[0], className = "" }) {
    const [color, setColor] = useState(initial);
    return (
        <div className={`w-full space-y-8 ${className}`}>
            <div className="flex justify-center">{children(color)}</div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

const ThemeToggleDemo = () => <WithColor>{(color) => <ThemeToggle color={color} />}</WithColor>;

function LanguageChangeDemo() {
    const [lang, setLang] = useState("en");
    return (
        <WithColor>
            {(color) => (
                <div className="flex w-64 flex-col items-center gap-6 pb-64">
                    <LanguageChange value={lang} onChange={setLang} color={color} />
                    <LanguageChange value={lang} onChange={setLang} color={color} variant="compact" showLabel={false} />
                    <p className="text-sm opacity-70">Selected: <code>{lang}</code></p>
                </div>
            )}
        </WithColor>
    );
}

function ViewToggleDemo() {
    const [view, setView] = useState("grid");
    return (
        <WithColor>
            {(color) => (
                <div className="flex flex-col items-center gap-6">
                    <ViewToggle value={view} onChange={setView} color={color} label="View" />
                    <div className={view === "grid" ? "grid grid-cols-3 gap-2" : "flex flex-col gap-2"}>
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div key={n} className={`rounded-lg border bg-card ${view === "grid" ? "h-14 w-20" : view === "list" ? "h-8 w-72" : "h-5 w-80"}`} />
                        ))}
                    </div>
                </div>
            )}
        </WithColor>
    );
}

const ClockBadgeDemo = () => <WithColor>{(color) => <ClockBadge color={color} />}</WithColor>;

const FAQ_GROUPS = {
    General: [
        { question: "Are the components free?", answer: "Yes — copy them or install them with the shadcn CLI." },
        { question: "Do I need extra packages?", answer: "No. Every component is plain React + Tailwind." },
    ],
    Styling: [{ question: "Can I change the colors?", answer: "Every component takes a color: a name like \"rose\" or any CSS color." }],
};
const FaqDemo = () => <WithColor className="max-w-xl">{(color) => <div className="w-full"><Faq groups={FAQ_GROUPS} color={color} /></div>}</WithColor>;

const VIDEOS = [
    { href: "#", image: IMAGES[0], title: "Getting started", description: "Install your first component.", play: true },
    { href: "#a", image: IMAGES[1], title: "Theming", description: "Colors for every component.", cta: "Read the guide" },
];
const VideoCardsDemo = () => <WithColor initial="rose">{(color) => <VideoCards videos={VIDEOS} color={color} className="w-full" />}</WithColor>;

const TEAM = [
    { name: "Ada Lovelace", role: "Engineer", description: "Wrote the first algorithm meant for a machine.", links: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Ada_Lovelace" }] },
    { name: "Alan Turing", role: "Researcher", description: "Founder of theoretical computer science." },
    { name: "Grace Hopper", role: "Designer", description: "Pioneer of programming languages." },
];
const TeamGridDemo = () => <WithColor initial="amber">{(color) => <div className="w-full"><TeamGrid members={TEAM} color={color} /></div>}</WithColor>;

const StatusScreenDemo = () => (
    <WithColor>
        {(color) => (
            <div className="w-full overflow-hidden rounded-xl border">
                <StatusScreen code="404" title="Page not found" message="The page you are looking for may have moved." color={color}
                    linkAs={Link} actions={[{ label: "Go home", href: "/" }, { label: "Components", href: "/components" }]} />
            </div>
        )}
    </WithColor>
);

const StatusCardDemo = () => <WithColor initial="emerald">{(color) => <StatusCard title="Signing you in…" text="One moment please." loading color={color} className="min-h-0 w-full" />}</WithColor>;

const BOOKS = [
    { id: 1, title: "Card title", subtitle: "Subtitle", label: "Label", value: "Value 1", tags: ["Tag 1", "Tag 2"],
      description: "A longer description to show the read-more button. It can hold any text you need: details, notes or a short summary, clamped to a few lines until it is expanded." },
    { id: 2, title: "Second card", subtitle: "Subtitle", label: "Label", value: "Value 2", tags: ["Tag 1"],
      description: "A short description." },
    { id: 3, title: "Third card", subtitle: "Subtitle", label: "Label", value: "Value 3", tags: ["Tag 2", "Tag 3"],
      description: "Another longer description, so the clamp and the read-more link show in the list layout too, with enough text to need more than three lines on most screens." },
];
const cardProps = (b, color) => ({
    title: b.title, subtitle: b.subtitle, description: b.description, tags: b.tags, color,
    image: IMAGES[b.id - 1], meta: [b.label, b.value], actions: [{ label: "Button 1" }, { label: "Button 2" }],
});

function CardDemo() {
    const [color, setColor] = useState(COLORS[0]);
    return (
        <div className="w-full space-y-8">
            <div className="grid gap-6 md:grid-cols-[18rem_1fr] md:items-start">
                <Card {...cardProps(BOOKS[0], color)} />
                <Card {...cardProps(BOOKS[2], color)} layout="list" icon="📘" />
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

// Same data in grid / list / table, switched with <ViewToggle>
function CollectionDemo({ initial }) {
    const [color, setColor] = useState(COLORS[0]);
    const [view, setView] = useState(initial);
    return (
        <div className="w-full space-y-6">
            <div className="flex justify-end"><ViewToggle value={view} onChange={setView} color={color} label="Change view" /></div>
            {view === "grid" && (
                <GridView key={`g${color}`}>{BOOKS.map((b) => <Card key={b.id} {...cardProps(b, color)} />)}</GridView>
            )}
            {view === "list" && (
                <ListView key={`l${color}`}>{BOOKS.map((b) => <Card key={b.id} layout="list" {...cardProps(b, color)} />)}</ListView>
            )}
            {view === "table" && (
                <TableView color={color} rows={BOOKS}
                    columns={[
                        { key: "title", label: "Title", width: "3fr" },
                        { key: "label", label: "Column 2", align: "center" },
                        { key: "value", label: "Column 3", align: "center" },
                        { key: "action", label: "", align: "right", render: () => <Button size="sm" variant="outline" color={color}>Button 1</Button> },
                    ]}
                    expand={(b) => (
                        <div className="space-y-2">
                            <p>{b.description}</p>
                            <p className="text-xs">Tags: {b.tags.join(", ")}</p>
                        </div>
                    )} />
            )}
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

const BOOK_TITLES = [
    ["The Silent Atlas", "M. Rivera"], ["Northern Lights", "A. Berg"], ["Paper Gardens", "L. Moreau"], ["Deep Blue", "K. Tanaka"],
    ["The Glass City", "R. Okafor"], ["Small Wonders", "E. Rossi"], ["Night Train", "J. Novak"], ["Wild Ink", "S. Patel"],
    ["Open Fields", "C. Dubois"], ["Salt & Stone", "H. Larsen"], ["Lantern Days", "Y. Kim"], ["Last Harbor", "T. Silva"],
];
const BOOK_COLORS = ["#1e3a8a", "#0e7490", "#7c3aed", "#be123c", "#b45309", "#047857", "#334155", "#9d174d", "#4338ca", "#0f766e", "#a16207", "#1d4ed8"];

// book pages as React nodes: a cover, then ruled pages
function bookPages(title, color) {
    const cover = (
        <div className="-m-5 flex h-[calc(100%+2.5rem)] flex-col justify-between p-6 text-white" style={{ background: HEX[color] ?? color }}>
            <div className="h-1.5 w-12 rounded-full bg-white/80" />
            <p className="text-2xl font-bold leading-tight">{title}</p>
            <p className="text-xs tracking-widest uppercase opacity-80">Beautiful Suite</p>
        </div>
    );
    const page = (n) => (
        <div className="flex h-full flex-col">
            <p className="font-serif text-lg font-semibold">Chapter {n}</p>
            <div className="mt-3 flex-1 space-y-2.5">
                {Array.from({ length: 9 }, (_, i) => <div key={i} className="h-1.5 rounded bg-neutral-200" style={{ width: `${95 - ((i * 17 + n * 7) % 35)}%` }} />)}
            </div>
            <p className="text-right text-xs text-neutral-400">{n}</p>
        </div>
    );
    return [cover, ...Array.from({ length: 6 }, (_, i) => page(i + 1)), <div key="end" className="flex h-full items-center justify-center text-neutral-400">The end</div>];
}

function CardFanDemo() {
    const [color, setColor] = useState("blue");
    const [count, setCount] = useState(5);
    const [layout, setLayout] = useState("fan");
    const [shape, setShape] = useState("book");
    const [hover, setHover] = useState("lift");
    const [mixed, setMixed] = useState(true);
    const [reading, setReading] = useState(null);

    // "mixed": every book its own color; otherwise all in the chosen color
    const items = BOOK_TITLES.slice(0, count).map(([title, subtitle], i) => ({ title, subtitle, color: BOOK_COLORS[i] }));
    const select = (value, set, options) => (
        <select value={value} onChange={(e) => set(e.target.value)} className="rounded-lg border bg-card px-2 py-1.5">
            {options.map((o) => <option key={o}>{o}</option>)}
        </select>
    );

    return (
        <div className="w-full space-y-6">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
                <label className="flex items-center gap-2">
                    Cards <input type="range" min={1} max={12} value={count} onChange={(e) => setCount(Number(e.target.value))} />
                    <code className="w-5">{count}</code>
                </label>
                {select(layout, setLayout, ["fan", "arc", "stack", "cascade", "spread"])}
                {select(shape, setShape, ["book", "card"])}
                {select(hover, setHover, ["lift", "tilt", "zoom", "none"])}
                <label className="flex items-center gap-2"><input type="checkbox" checked={mixed} onChange={(e) => setMixed(e.target.checked)} /> mixed colors</label>
            </div>

            {mixed ? (
                // mixed: each book gets its own cover image
                <CardFanMixed key={`${layout}${count}${shape}`} items={items} layout={layout} shape={shape} hover={hover} onOpen={setReading} />
            ) : (
                <CardFan key={`${layout}${count}${shape}${color}`} items={items} layout={layout} shape={shape} hover={hover} color={color} onOpen={setReading} />
            )}

            {reading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm" onClick={() => setReading(null)}>
                    <div onClick={(e) => e.stopPropagation()}>
                        <FlipBook pages={bookPages(reading.title, reading.color ?? color)} color={reading.color ?? color} />
                    </div>
                    <button onClick={() => setReading(null)} aria-label="Close" className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/10 text-white hover:bg-white/20">✕</button>
                </div>
            )}
            {!mixed && <ColorPicker color={color} onChange={setColor} />}
            <p className="text-center text-sm text-muted-foreground">Click a book to open it.</p>
        </div>
    );
}

// covers drawn as images, each in its own color (shows the `image` prop)
function CardFanMixed({ items, ...props }) {
    const withImages = items.map((it) => ({ ...it, image: coverImage(it.title, it.subtitle, it.color) }));
    return <CardFan items={withImages} {...props} />;
}

const coverImage = (title, author, color) => `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297"><defs><linearGradient id="g" x2="0.4" y2="1"><stop stop-color="${color}"/><stop offset="1" stop-color="#0b1020"/></linearGradient></defs><rect width="210" height="297" fill="url(#g)"/><rect x="22" y="30" width="40" height="5" rx="2.5" fill="#fff" opacity=".85"/><text x="22" y="190" font-family="Georgia,serif" font-size="24" font-weight="bold" fill="#fff">${title.split(" ").slice(0, 2).join(" ")}</text><text x="22" y="218" font-family="Georgia,serif" font-size="24" font-weight="bold" fill="#fff">${title.split(" ").slice(2).join(" ")}</text><text x="22" y="262" font-family="Arial" font-size="12" fill="#fff" opacity=".75">${author}</text></svg>`)}`;

function FlipBookDemo() {
    const [color, setColor] = useState("amber");
    return (
        <div className="w-full space-y-8 overflow-x-auto">
            <FlipBook pages={bookPages("My Book", color)} color={color} width={220} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function PdfReaderDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [controls, setControls] = useState(["pages", "zoom", "rotate"]);
    const toggle = (c) => setControls(controls.includes(c) ? controls.filter((x) => x !== c) : [...controls, c]);

    return (
        <div className="w-full space-y-6">
            {/* controls outside the reader: they drive it through the zoom / rotation props */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border bg-card/60 p-4 text-sm">
                <label className="flex items-center gap-3">
                    <span className="font-medium">Zoom</span>
                    <input type="range" min={0.3} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-40" />
                    <code className="w-12">{Math.round(zoom * 100)}%</code>
                </label>
                <div className="flex items-center gap-2">
                    <span className="font-medium">Rotate</span>
                    <button onClick={() => setRotation((r) => (r + 270) % 360)} className="rounded-lg border px-3 py-1.5 hover:bg-muted">⟲ Left</button>
                    <code className="w-10 text-center">{rotation}°</code>
                    <button onClick={() => setRotation((r) => (r + 90) % 360)} className="rounded-lg border px-3 py-1.5 hover:bg-muted">Right ⟳</button>
                </div>
                <div className="flex items-center gap-3">
                    <span className="font-medium">Toolbar</span>
                    {["pages", "zoom", "rotate"].map((c) => (
                        <label key={c} className="flex items-center gap-1.5">
                            <input type="checkbox" checked={controls.includes(c)} onChange={() => toggle(c)} /> {c}
                        </label>
                    ))}
                </div>
            </div>

            <PdfReader file={`${BASE_PATH}/sample-pages.pdf`} title="Sample document" color={HEX[color] ?? color} className="h-[36rem]"
                zoom={zoom} onZoomChange={setZoom} rotation={rotation} onRotationChange={setRotation} controls={controls} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

const NAV_LINKS = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { label: "Projects", children: [{ href: "#one", label: "Project one" }, { href: "#two", label: "Project two" }, { href: "#three", label: "Project three" }] },
    { href: "#contact", label: "Contact" },
];

function NavbarDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [variant, setVariant] = useState("gradient");
    const [active, setActive] = useState("#home");
    // the demo catches clicks so the links only change the "current page"
    const pick = (e) => {
        const a = e.target.closest("a[href^='#']");
        if (!a) return;
        e.preventDefault();
        setActive(a.getAttribute("href"));
    };
    return (
        <div className="w-full space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-sm">
                <select value={variant} onChange={(e) => setVariant(e.target.value)} className="rounded-lg border bg-card px-2 py-1.5">
                    {["solid", "gradient", "glass", "slanted", "floating", "light"].map((v) => <option key={v}>{v}</option>)}
                </select>
                <span className="text-muted-foreground">Click the links to move the “current page”. Narrow the window for the mobile menu.</span>
            </div>
            <div onClickCapture={pick} className="overflow-visible rounded-xl border bg-muted/40 pb-40">
                <Navbar key={variant} brand={<span>◆ Brand</span>} links={NAV_LINKS} active={active} variant={variant} color={color} sticky={false}
                    actions={["floating", "light"].includes(variant)
                        ? <StyledLink href="#login" variant="button" color={color} className="text-sm">Log in</StyledLink>
                        : <><StyledLink href="#login" variant="pill" color="white" className="text-sm text-white">Log in</StyledLink>
                            <StyledLink href="#signup" variant="button" color="white" className="!text-neutral-900 text-sm">Sign up</StyledLink></>} />
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function StyledLinkDemo() {
    const [color, setColor] = useState(COLORS[0]);
    return (
        <div className="w-full space-y-8">
            <div className="grid gap-6 sm:grid-cols-3">
                {["underline", "center", "highlight", "arrow", "pill", "button"].map((v) => (
                    <div key={v} className="flex flex-col items-center gap-2">
                        <StyledLink href="#" onClick={(e) => e.preventDefault()} variant={v} color={color} icon={v === "button" ? "🚀" : undefined}>
                            {v === "button" ? "Get started" : "Hover me"}
                        </StyledLink>
                        <code className="text-xs text-muted-foreground">{v}</code>
                    </div>
                ))}
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

// a mini "website": switching page mounts a new FadeComponent, like app/template.jsx does
const MINI_PAGES = {
    Home: { title: "Welcome", text: "Every page fades in and rises slightly when it opens." },
    About: { title: "About us", text: "The header stays still: only the page content fades." },
    Contact: { title: "Get in touch", text: "Try the duration and rise controls below." },
};

function FadeComponentDemo() {
    const [page, setPage] = useState("Home");
    const [duration, setDuration] = useState(600);
    const [rise, setRise] = useState(12);
    const [color, setColor] = useState(COLORS[0]);
    const hex = HEX[color] ?? color;
    return (
        <div className="w-full space-y-6">
            <div className="overflow-hidden rounded-xl border bg-white text-neutral-800 shadow-2xl">
                <div className="flex items-center gap-1 px-4 py-2.5 text-white" style={{ background: hex }}>
                    <b className="mr-4">◆ Site</b>
                    {Object.keys(MINI_PAGES).map((p) => (
                        <button key={p} onClick={() => setPage(p)}
                            className={`rounded-md px-3 py-1 text-sm transition ${p === page ? "bg-white/25" : "hover:bg-white/15"}`}>{p}</button>
                    ))}
                </div>
                <FadeComponent key={`${page}${duration}${rise}`} duration={duration} rise={rise} className="min-h-40 p-8">
                    <h3 className="text-2xl font-bold" style={{ color: hex }}>{MINI_PAGES[page].title}</h3>
                    <p className="mt-2 text-neutral-500">{MINI_PAGES[page].text}</p>
                    <div className="mt-5 grid grid-cols-3 gap-3">{[0, 1, 2].map((i) => <div key={i} className="h-14 rounded-lg bg-neutral-100" />)}</div>
                </FadeComponent>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-sm">
                <label className="flex items-center gap-2">Duration <input type="range" min={150} max={1500} step={50} value={duration} onChange={(e) => setDuration(Number(e.target.value))} /><code>{duration}ms</code></label>
                <label className="flex items-center gap-2">Rise <input type="range" min={0} max={40} value={rise} onChange={(e) => setRise(Number(e.target.value))} /><code>{rise}px</code></label>
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

const SIDEBAR_SECTIONS = [
    { label: "Main", links: [{ href: "#dashboard", label: "Dashboard", icon: "▦" }, { href: "#projects", label: "Projects", icon: "📁", badge: 3 }, { href: "#reports", label: "Reports", icon: "📊" }] },
    { label: "Settings", links: [{ href: "#users", label: "Users", icon: "👥" }, { href: "#account", label: "Account", icon: "⚙" }] },
];

function SidebarDemo() {
    const [color, setColor] = useState(COLORS[0]);
    const [active, setActive] = useState("#dashboard");
    const [collapsed, setCollapsed] = useState(false);
    const pick = (e) => {
        const a = e.target.closest("a[href^='#']");
        if (a) { e.preventDefault(); setActive(a.getAttribute("href")); }
    };
    return (
        <div className="w-full space-y-6">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={collapsed} onChange={(e) => setCollapsed(e.target.checked)} /> collapsed</label>
            <div onClickCapture={pick} className="flex h-[30rem] overflow-hidden rounded-xl border">
                <Sidebar brand={{ name: "My App", subtitle: "Admin panel" }} sections={SIDEBAR_SECTIONS} active={active} collapsed={collapsed}
                    color={HEX[color] ?? color} footer={{ label: "Log out", icon: "⎋" }} />
                <div className="flex-1 bg-muted/40 p-6 text-sm text-muted-foreground">Page content</div>
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function AppHeaderDemo() {
    const [color, setColor] = useState("indigo");
    const [count, setCount] = useState(4);
    return (
        <div className="w-full space-y-6">
            <div className="overflow-hidden rounded-xl border">
                <AppHeader icon="📄" eyebrow="Project" title="Annual report" subtitle="Last edit 2 hours ago" color={HEX[color] ?? color}
                    buttons={[{ icon: "🔔", label: "Notifications", onClick: () => setCount(0), count }, { icon: "?", label: "Help" }]}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: HEX[color] ?? color }}>AB</span>
                </AppHeader>
                <div className="h-24 bg-muted/40" />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <ColorPicker color={color} onChange={setColor} />
                <button onClick={() => setCount(count + 1)} className="ml-auto rounded-lg border px-3 py-1.5 hover:bg-muted">+1 notification</button>
            </div>
        </div>
    );
}

const BreadcrumbsDemo = () => (
    <WithColor>
        {(color) => (
            <div className="space-y-4" onClickCapture={(e) => e.preventDefault()}>
                <Breadcrumbs path="/projects/new-website/settings" color={color} />
                <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Shoes" }]} separator="›" color={color} />
            </div>
        )}
    </WithColor>
);

function NotificationBadgeDemo() {
    const [color, setColor] = useState("red");
    const [count, setCount] = useState(5);
    return (
        <div className="w-full space-y-8">
            <div className="flex flex-wrap items-center justify-center gap-10">
                <NotificationBadge count={count} color={HEX[color] ?? color} />
                <NotificationBadge count={count} variant="bubble" color={HEX[color] ?? color}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border bg-card text-xl">🔔</span>
                </NotificationBadge>
                <NotificationBadge count={count} variant="dot" color={HEX[color] ?? color} />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <ColorPicker color={color} onChange={setColor} />
                <div className="ml-auto flex gap-2">
                    <button onClick={() => setCount(Math.max(0, count - 1))} className="rounded-lg border px-3 py-1.5 hover:bg-muted">−1</button>
                    <button onClick={() => setCount(count + 1)} className="rounded-lg border px-3 py-1.5 hover:bg-muted">+1</button>
                    <button onClick={() => setCount(120)} className="rounded-lg border px-3 py-1.5 hover:bg-muted">120</button>
                </div>
            </div>
        </div>
    );
}

const InfoTooltipDemo = () => (
    <WithColor initial="violet">
        {(color) => (
            <div className="flex flex-wrap items-center justify-center gap-12 pt-16">
                <InfoTooltip text="Only admins can see this section." color={color}>Visibility</InfoTooltip>
                <InfoTooltip text="Opens below." side="bottom" color={color}>Bottom</InfoTooltip>
                <InfoTooltip text="Opens on the right." side="right" color={color} width={180}>Right</InfoTooltip>
            </div>
        )}
    </WithColor>
);

const ORBIT_ITEMS = [
    { label: "Projects", href: "#projects", icon: "◆" },
    { label: "Research", href: "#research", icon: "✦" },
    { label: "Archive", href: "#archive", icon: "❖" },
    { label: "Team", href: "#team", icon: "●" },
    { label: "Events", href: "#events", icon: "✺" },
    { label: "Contact", href: "#contact", icon: "✉" },
];
const ORBIT_RAINBOW = ["blue", "violet", "rose", "amber", "emerald", "cyan"];

function OrbitDemo() {
    const [color, setColor] = useState("violet");
    const [shape, setShape] = useState("petal");
    const [variant, setVariant] = useState("gradient");
    const [ringStyle, setRingStyle] = useState("dashed");
    const [speed, setSpeed] = useState(60);
    const [rainbow, setRainbow] = useState(false);
    const items = rainbow ? ORBIT_ITEMS.map((it, i) => ({ ...it, color: ORBIT_RAINBOW[i] })) : ORBIT_ITEMS;
    const select = (label, value, set, options) => (
        <label className="flex items-center gap-2">{label}
            <select value={value} onChange={(e) => set(e.target.value)} className="rounded-md border bg-background px-2 py-1">
                {options.map((o) => <option key={o}>{o}</option>)}
            </select>
        </label>
    );
    return (
        <div className="w-full space-y-6">
            <Orbit items={items} color={HEX[color] ?? color} shape={shape} variant={variant} ringStyle={ringStyle} rings={3}
                speed={speed} size={560} center={{ title: "Welcome", subtitle: "Pick a topic" }} />
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <ColorPicker color={color} onChange={setColor} />
                {select("Shape", shape, setShape, ["circle", "petal", "leaf", "rounded"])}
                {select("Style", variant, setVariant, ["glass", "solid", "gradient", "soft", "outline"])}
                {select("Rings", ringStyle, setRingStyle, ["solid", "dashed", "dotted", "double"])}
                <label className="flex items-center gap-2"><input type="checkbox" checked={rainbow} onChange={(e) => setRainbow(e.target.checked)} /> One color each</label>
                <label className="ml-auto flex items-center gap-2">Seconds per turn <input type="range" min={0} max={180} step={10} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} /><code>{speed || "still"}</code></label>
            </div>
        </div>
    );
}

function SpinningRingsDemo() {
    const [color, setColor] = useState("white");
    const [rings, setRings] = useState(2);
    return (
        <div className="w-full space-y-6">
            <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-xl" style={{ background: "linear-gradient(135deg, #1e1b4b, #312e81, #4338ca)" }}>
                <SpinningRings rings={rings} size={520} speed={40} color={HEX[color] ?? color} opacity={0.2} />
                <h3 className="relative text-3xl font-bold text-white">Hero title</h3>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <ColorPicker color={color} onChange={setColor} />
                <label className="ml-auto flex items-center gap-2">Rings <input type="range" min={1} max={4} value={rings} onChange={(e) => setRings(Number(e.target.value))} /><code>{rings}</code></label>
            </div>
        </div>
    );
}

const STEPS = [
    { title: "Describe your project", text: "Set your goals and build a path that fits." },
    { title: "Pick the questions", text: "Choose what to ask, for the right audience." },
    { title: "Collect the answers", text: "Get clear feedback and export the results." },
];
const StepsDemo = () => <WithColor initial="indigo">{(color) => <Steps key={color} title="How it works" steps={STEPS} color={color} className="w-full" />}</WithColor>;

const PILL_LINKS = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#terms", label: "Terms and conditions", short: "Terms" },
    { href: "#privacy", label: "Privacy" },
];

function PillNavbarDemo() {
    const [color, setColor] = useState("indigo");
    const [active, setActive] = useState("#home");
    const [logged, setLogged] = useState(false);
    const pick = (e) => {
        const a = e.target.closest("a[href^='#']");
        if (a) { e.preventDefault(); setActive(a.getAttribute("href")); }
    };
    return (
        <div className="w-full space-y-6">
            <div onClickCapture={pick} className="relative flex h-56 items-start justify-center overflow-hidden rounded-xl pt-6"
                style={{ background: `linear-gradient(160deg, color-mix(in oklab, ${HEX[color] ?? color} 25%, white), white)` }}>
                <PillNavbar fixed={false} links={PILL_LINKS} active={active} color={HEX[color] ?? color}
                    cta={logged ? { label: "Logout", icon: "⎋", onClick: () => setLogged(false) } : { label: "Login", icon: "→", onClick: () => setLogged(true) }} />
            </div>
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

const WORKER = `${BASE_PATH}/maplibre/maplibre-gl-worker.mjs`;
const PLACES = [
    { id: 1, lng: 12.4922, lat: 41.8902, title: "Colosseum", text: "Rome, Lazio" },
    { id: 2, lng: 14.4848, lat: 40.7484, title: "Pompeii", text: "Campania", color: "amber" },
    { id: 3, lng: 11.2558, lat: 43.7731, title: "Duomo", text: "Florence, Tuscany" },
    { id: 4, lng: 10.3966, lat: 43.7230, title: "Leaning Tower", text: "Pisa, Tuscany" },
    { id: 5, lng: 12.3155, lat: 45.4341, title: "St Mark's", text: "Venice, Veneto", color: "emerald" },
    { id: 6, lng: 7.6858, lat: 45.0703, title: "Mole Antonelliana", text: "Turin, Piedmont", color: "violet" },
    { id: 7, lng: 15.5794, lat: 38.1102, title: "Messina", text: "Sicily" },
    { id: 8, lng: 13.3615, lat: 38.1157, title: "Palermo", text: "Sicily" },
];

function PinMapDemo() {
    const [color, setColor] = useState("rose");
    const [selected, setSelected] = useState(null);
    const [theme, setTheme] = useState("osm");
    const mapStyle = theme === "osm" ? undefined : makeMapStyle(theme, HEX[color] ?? color);
    return (
        <div className="w-full space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-muted-foreground">Fly to:</span>
                {PLACES.slice(0, 5).map((p) => (
                    <button key={p.id} onClick={() => setSelected(p.id)}
                        className={`rounded-full border px-3 py-1 transition ${selected === p.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{p.title}</button>
                ))}
                <select value={theme} onChange={(e) => setTheme(e.target.value)} className="ml-auto rounded-lg border bg-card px-2 py-1.5">
                    {["osm", "light", "dark", "mono", "ancient"].map((t) => <option key={t}>{t}</option>)}
                </select>
            </div>
            <PinMap key={theme} className="h-[26rem] w-full" pins={PLACES} color={HEX[color] ?? color} selected={selected}
                onSelect={(p) => setSelected(p?.id ?? null)} mapStyle={mapStyle} workerUrl={WORKER} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

function StyledMapDemo() {
    const [color, setColor] = useState("blue");
    const [theme, setTheme] = useState("ancient");
    return (
        <div className="w-full space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-sm">
                {["light", "dark", "mono", "ancient"].map((t) => (
                    <button key={t} onClick={() => setTheme(t)}
                        className={`rounded-full border px-3 py-1 capitalize transition ${theme === t ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{t}</button>
                ))}
            </div>
            <StyledMap className="h-[26rem] w-full" theme={theme} color={HEX[color] ?? color} center={[11.25, 43.77]} zoom={12} workerUrl={WORKER} />
            <ColorPicker color={color} onChange={setColor} />
        </div>
    );
}

const demos = {
    "pin-map": PinMapDemo,
    "styled-map": StyledMapDemo,
    "pill-navbar": PillNavbarDemo,
    sidebar: SidebarDemo,
    "app-header": AppHeaderDemo,
    breadcrumbs: BreadcrumbsDemo,
    "notification-badge": NotificationBadgeDemo,
    "info-tooltip": InfoTooltipDemo,
    orbit: OrbitDemo,
    "spinning-rings": SpinningRingsDemo,
    steps: StepsDemo,
    "fade-component": FadeComponentDemo,
    navbar: NavbarDemo,
    "styled-link": StyledLinkDemo,
    "pdf-reader": PdfReaderDemo,
    "card-fan": CardFanDemo,
    "flip-book": FlipBookDemo,
    card: CardDemo,
    "grid-view": () => <CollectionDemo initial="grid" />,
    "list-view": () => <CollectionDemo initial="list" />,
    "table-view": () => <CollectionDemo initial="table" />,
    "theme-toggle": ThemeToggleDemo,
    "view-toggle": ViewToggleDemo,
    "language-change": LanguageChangeDemo,
    "clock-badge": ClockBadgeDemo,
    faq: FaqDemo,
    "video-cards": VideoCardsDemo,
    "team-grid": TeamGridDemo,
    "status-screen": StatusScreenDemo,
    "status-card": StatusCardDemo,
    "image-lightbox": ImageLightboxDemo,
    "pwa-install-prompt": PwaInstallPromptDemo,
    "session-watcher": SessionWatcherDemo,
    button: ButtonDemo,
    spinner: SpinnerDemo,
    "pdf-viewer": PdfViewerDemo,
    "cookie-banner": CookieBannerDemo,
    "auto-accordion": AutoAccordionDemo,
    "image-slideshow": ImageSlideshowDemo,
    "fade-in": FadeInDemo,
    reveal: RevealDemo,
    "crossfade-image": CrossfadeDemo,
    "scroll-hint": ScrollHintDemo,
};

// Server pages render <Demo name="…" /> (a client component can't be looked up from the server)
export function Demo({ name }) {
    const Component = demos[name];
    return Component ? <Component /> : null;
}

export const hasDemo = (name) => name in demos;
