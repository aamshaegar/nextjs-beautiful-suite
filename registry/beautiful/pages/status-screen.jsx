
// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Full-page status screen: 404, errors, login required, coming soon…
// actions: [{ label, href } | { label, onClick }]; the first one is the main button.
//
//   <StatusScreen code="404" title="Page not found" message="It may have moved."
//       actions={[{ label: "Go home", href: "/" }]} />
//   <StatusScreen icon="🚧" title="Coming soon" message="This page is being built." color="amber" />
//
// Links are plain <a> by default. For client-side navigation pass your router's link:
//   import Link from "next/link";                 // Next.js
//   import { Link } from "react-router";          // Vite + React Router (uses `to`, see linkProp)
//   <StatusScreen linkAs={Link} … />  ·  <StatusScreen linkAs={Link} linkProp="to" … />

export default function StatusScreen({ code, icon = "🧭", title, message, actions = [], color = "blue", linkAs: LinkTag = "a", linkProp = "href", children }) {
    color = COLORS[color] ?? color;
    return (
        <main className="relative flex min-h-[80dvh] items-center justify-center overflow-hidden px-4 py-24">
            {/* soft background glows */}
            <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full opacity-25 blur-3xl" style={{ background: color }} />
            <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-40 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl" style={{ background: color }} />

            <section className="relative w-full max-w-md rounded-3xl bg-white/95 px-6 py-10 text-center text-neutral-800 shadow-2xl backdrop-blur md:px-10">
                <div className="mx-auto -mt-20 mb-4 flex h-20 w-20 animate-bounce items-center justify-center rounded-full text-4xl shadow-xl [animation-duration:2.5s]"
                    style={{ background: `color-mix(in oklab, ${color} 18%, white)` }}>
                    {icon}
                </div>
                {code && (
                    <p className="bg-clip-text text-6xl font-extrabold tracking-tight text-transparent md:text-7xl"
                        style={{ backgroundImage: `linear-gradient(90deg, color-mix(in oklab, ${color} 70%, black), ${color})` }}>
                        {code}
                    </p>
                )}
                <h1 className="mt-2 text-2xl font-bold md:text-3xl">{title}</h1>
                {message && <p className="mt-3 leading-relaxed text-neutral-500">{message}</p>}
                {children}
                {actions.length > 0 && (
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        {actions.map((a, i) => {
                            const className = "w-full rounded-lg px-6 py-2.5 text-center font-semibold transition hover:brightness-110 sm:w-auto";
                            const style = i === 0 ? { background: color, color: "white" } : { color, boxShadow: `inset 0 0 0 1.5px ${color}` };
                            return a.href
                                ? <LinkTag key={a.label} {...{ [linkProp]: a.href }} className={className} style={style}>{a.label}</LinkTag>
                                : <button key={a.label} type="button" onClick={a.onClick} className={className} style={style}>{a.label}</button>;
                        })}
                    </div>
                )}
            </section>
        </main>
    );
}
