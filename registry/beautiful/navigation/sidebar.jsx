// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// App sidebar: brand on top, links grouped in sections, the current page as a soft pill with a dot,
// badges next to links that have something waiting, a footer action. collapsed = icons only.
//
//   <Sidebar
//       brand={{ name: "My App", subtitle: "Admin" }}
//       active="/users"
//       color="indigo"
//       sections={[
//           { label: "Main", links: [{ href: "/", label: "Dashboard", icon: "▦" }, { href: "/users", label: "Users", icon: "👥", badge: 3 }] },
//           { label: "Settings", links: [{ href: "/account", label: "Account", icon: "⚙" }] },
//       ]}
//       footer={{ label: "Log out", icon: "⎋", onClick: () => {} }}
//   />
//
// Client-side navigation: linkAs={Link} (next/link), or linkAs={Link} linkProp="to" (React Router).

export default function Sidebar({
    brand, sections = [], active, footer, collapsed = false, color = "blue",
    linkAs: LinkTag = "a", linkProp = "href", className = "",
}) {
    color = COLORS[color] ?? color;
    const isActive = (href) => active === href || (href !== "/" && active?.startsWith(`${href}/`));
    const initials = brand?.name?.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

    return (
        <aside className={`flex h-full flex-col border-r border-black/10 bg-white text-neutral-800 shadow-lg transition-[width] duration-300 ${collapsed ? "w-20" : "w-72"} ${className}`}>
            {brand && (
                <div className="flex shrink-0 items-center gap-3 border-b border-black/10 px-5 py-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg font-bold" style={{ background: `color-mix(in oklab, ${color} 14%, transparent)`, color }}>
                        {brand.logo ?? initials}
                    </span>
                    {!collapsed && (
                        <div className="min-w-0">
                            <p className="truncate text-lg leading-tight font-bold">{brand.name}</p>
                            {brand.subtitle && <p className="truncate text-xs text-neutral-500">{brand.subtitle}</p>}
                        </div>
                    )}
                </div>
            )}

            <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-5">
                {sections.map((section) => (
                    <div key={section.label}>
                        {!collapsed && <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">{section.label}</p>}
                        <div className="space-y-1">
                            {section.links.map((link) => {
                                const on = isActive(link.href);
                                return (
                                    <LinkTag key={link.href} {...{ [linkProp]: link.href }} title={collapsed ? link.label : undefined}
                                        aria-current={on ? "page" : undefined}
                                        className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200 ${collapsed ? "justify-center" : ""} ${on ? "font-semibold shadow-sm" : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"}`}
                                        style={on ? { background: `color-mix(in oklab, ${color} 12%, transparent)`, color } : undefined}>
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-base transition-transform duration-200 group-hover:scale-110">{link.icon}</span>
                                        {!collapsed && <span className="truncate">{link.label}</span>}
                                        {!collapsed && (link.badge > 0
                                            ? <span className="ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold text-white" style={{ background: "#ef4444" }}>{link.badge > 99 ? "99+" : link.badge}</span>
                                            : on && <span className="ml-auto h-1.5 w-1.5 rounded-full" style={{ background: color }} />)}
                                    </LinkTag>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {footer && (
                <div className="shrink-0 border-t border-black/10 p-3">
                    <button type="button" onClick={footer.onClick}
                        className={`group flex w-full items-center gap-3 rounded-lg border border-black/10 px-3 py-2.5 text-sm font-medium text-neutral-500 transition hover:border-red-500/30 hover:bg-red-500/5 hover:text-red-600 ${collapsed ? "justify-center" : ""}`}>
                        <span className="transition-transform duration-200 group-hover:-translate-x-0.5">{footer.icon}</span>
                        {!collapsed && footer.label}
                    </button>
                </div>
            )}
        </aside>
    );
}
