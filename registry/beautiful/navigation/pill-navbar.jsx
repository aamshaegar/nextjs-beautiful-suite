// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Landing-page navbar: one rounded see-through pill, centred at the top of the page.
// Links fill with the color on hover; the call-to-action button is solid.
// No burger menu: on phones the items share the full width (use `short` for shorter phone labels).
//
//   <PillNavbar
//       color="indigo"
//       active="/about"
//       links={[
//           { href: "/", label: "Home" },
//           { href: "/about", label: "About" },
//           { href: "/terms", label: "Terms and conditions", short: "Terms" },
//       ]}
//       cta={{ label: "Login", icon: "→", onClick: () => login() }}      // or { label, href }
//   />
//
// fixed={false} keeps it in the page flow (default: fixed at the top).
// Client-side navigation: linkAs={Link} (next/link), or linkAs={Link} linkProp="to" (React Router).

export default function PillNavbar({ links = [], active, cta, color = "blue", fixed = true, linkAs: LinkTag = "a", linkProp = "href", className = "" }) {
    color = COLORS[color] ?? color;
    const item = "block rounded-xl px-3 py-2 text-center font-medium transition-colors duration-200 sm:rounded-full sm:px-4";

    return (
        <nav className={`${fixed ? "fixed top-4 right-3 left-3 z-40 sm:right-auto sm:left-1/2 sm:-translate-x-1/2" : "relative mx-auto w-full sm:w-fit"} ${className}`}
            style={{ "--pill": color }}>
            <ul className="flex items-center justify-center rounded-full border border-black/10 bg-white/80 px-2 py-2 text-xs text-neutral-800 shadow-lg shadow-black/10 backdrop-blur-md sm:gap-1 sm:text-sm">
                {links.map((link) => {
                    const on = active === link.href;
                    return (
                        <li key={link.href} className="flex-1 sm:flex-none">
                            <LinkTag {...{ [linkProp]: link.href }} aria-current={on ? "page" : undefined}
                                className={`${item} hover:bg-(--pill) hover:text-white ${on ? "underline decoration-2 underline-offset-4" : ""}`}
                                style={on ? { textDecorationColor: color } : undefined}>
                                {link.short ? (
                                    <>
                                        <span className="sm:hidden">{link.short}</span>
                                        <span className="hidden sm:inline">{link.label}</span>
                                    </>
                                ) : link.label}
                            </LinkTag>
                        </li>
                    );
                })}
                {cta && (
                    <li className="flex-1 sm:flex-none">
                        {(() => {
                            const Tag = cta.href ? LinkTag : "button";
                            return (
                                <Tag {...(cta.href ? { [linkProp]: cta.href } : { type: "button", onClick: cta.onClick })}
                                    className={`${item} flex w-full items-center justify-center gap-2 bg-(--pill) text-white hover:brightness-110 active:scale-95 sm:w-auto`}>
                                    {cta.icon && <span aria-hidden>{cta.icon}</span>}
                                    {cta.label}
                                </Tag>
                            );
                        })()}
                    </li>
                )}
            </ul>
        </nav>
    );
}
