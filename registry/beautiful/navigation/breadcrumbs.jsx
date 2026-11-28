// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Breadcrumb trail. Give it the items, or just the current path and it builds them
// ("/docs/getting-started" → Home / Docs / Getting Started).
//
//   <Breadcrumbs path="/projects/new-site/settings" color="indigo" />
//   <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: "Shoes" }]} />
//
// Client-side navigation: linkAs={Link} (next/link), or linkAs={Link} linkProp="to" (React Router).

const fromPath = (path, home) => {
    const parts = path.split("/").filter(Boolean);
    return [
        { label: home, href: "/" },
        ...parts.map((part, i) => ({
            label: decodeURIComponent(part).replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
            href: "/" + parts.slice(0, i + 1).join("/"),
        })),
    ];
};

export default function Breadcrumbs({ items, path, home = "Home", separator = "/", color = "blue", linkAs: LinkTag = "a", linkProp = "href" }) {
    color = COLORS[color] ?? color;
    const crumbs = items ?? fromPath(path ?? "/", home);

    return (
        <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm">
                {crumbs.map((crumb, i) => {
                    const current = i === crumbs.length - 1;
                    return (
                        <li key={`${crumb.label}-${i}`} className="flex items-center gap-1.5">
                            {i > 0 && <span aria-hidden className="opacity-40">{separator}</span>}
                            {current || !crumb.href ? (
                                <span aria-current={current ? "page" : undefined} className="rounded-md px-2 py-0.5 font-semibold" style={{ color, background: `color-mix(in oklab, ${color} 12%, transparent)` }}>
                                    {crumb.label}
                                </span>
                            ) : (
                                <LinkTag {...{ [linkProp]: crumb.href }} className="rounded-md px-2 py-0.5 opacity-70 transition hover:opacity-100 hover:underline">
                                    {crumb.label}
                                </LinkTag>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
