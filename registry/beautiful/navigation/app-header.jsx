// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Header of an app page: an icon box, a small label ("eyebrow"), the title and a subtitle on the left;
// icon buttons with count bubbles and any extra content on the right.
//
//   <AppHeader
//       icon="📄"
//       eyebrow="Project"
//       title="Annual report"
//       subtitle="Last edit 2 hours ago"
//       color="indigo"
//       buttons={[
//           { icon: "🔔", label: "Notifications", href: "/notify", count: 4 },
//           { icon: "?", label: "Help", href: "/faq" },
//       ]}
//   >
//       <img src="/avatar.jpg" className="h-9 w-9 rounded-full" alt="" />
//   </AppHeader>

export default function AppHeader({ icon, eyebrow, title, subtitle, buttons = [], color = "blue", sticky = false, linkAs: LinkTag = "a", linkProp = "href", children, className = "" }) {
    color = COLORS[color] ?? color;
    return (
        <header className={`${sticky ? "sticky top-0" : "relative"} z-30 flex h-[68px] items-center justify-between gap-4 border-b border-black/10 bg-white/95 px-5 text-neutral-800 shadow-sm backdrop-blur-xl ${className}`}>
            <div className="flex min-w-0 items-center gap-3">
                {icon && (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border text-lg"
                        style={{ background: `color-mix(in oklab, ${color} 12%, transparent)`, borderColor: `color-mix(in oklab, ${color} 25%, transparent)`, color }}>
                        {icon}
                    </span>
                )}
                <div className="min-w-0">
                    {eyebrow && <p className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">{eyebrow}</p>}
                    <h1 className="truncate text-sm font-semibold">{title}</h1>
                    {subtitle && <p className="truncate text-[11px]" style={{ color }}>{subtitle}</p>}
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
                {buttons.map((b) => {
                    const Tag = b.href ? LinkTag : "button";
                    return (
                        <Tag key={b.label} {...(b.href ? { [linkProp]: b.href } : { type: "button", onClick: b.onClick })}
                            title={b.label} aria-label={b.count ? `${b.label}, ${b.count} new` : b.label}
                            className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-lg text-neutral-500 transition-all duration-200 hover:border-black/10 hover:bg-neutral-100 active:scale-95">
                            <span className="transition-transform duration-200 group-hover:-rotate-6">{b.icon}</span>
                            {b.count > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white px-1 text-[10px] font-bold leading-none text-white" style={{ background: color }}>
                                    {b.count > 99 ? "99+" : b.count}
                                </span>
                            )}
                        </Tag>
                    );
                })}
                {children && <div className="ml-1 flex items-center gap-2 border-l border-black/10 pl-3">{children}</div>}
            </div>
        </header>
    );
}
