// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Text links with animated hover styles.
//
//   <StyledLink href="/about">About</StyledLink>                        // underline grows from the left
//   <StyledLink href="/about" variant="center" color="rose">About</StyledLink>
//   <StyledLink href="/start" variant="button" icon="🚀">Get started</StyledLink>
//
// variant: "underline" | "center" | "highlight" | "arrow" | "pill" | "button"
// Client-side navigation: as={Link} (next/link), or as={Link} hrefProp="to" (React Router).

const VARIANTS = {
    // line under the text, grows from the left on hover
    underline: "relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-(--c) after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
    // line under the text, grows from the centre
    center: "relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-(--c) after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
    // colored band that fills the text from the bottom
    highlight: "bg-[linear-gradient(var(--c-soft),var(--c-soft))] bg-[length:100%_0.3em] bg-bottom bg-no-repeat px-0.5 transition-[background-size] duration-300 hover:bg-[length:100%_100%]",
    // arrow that slides in after the text
    arrow: "group inline-flex items-center gap-1 transition-colors hover:text-(--c)",
    // soft pill behind the text
    pill: "rounded-full px-3 py-1 transition-colors hover:bg-(--c-soft) hover:text-(--c)",
    // solid button with icon, lifts and glows on hover
    button: "inline-flex items-center justify-center gap-2 rounded-xl bg-(--c) px-5 py-2.5 font-semibold text-white shadow-md transition duration-200 hover:scale-[1.02] hover:shadow-[0_10px_25px_var(--c-glow)]",
};

export default function StyledLink({
    href, children, variant = "underline", color = "blue", icon,
    as: Tag = "a", hrefProp = "href", className = "", style, ...props
}) {
    color = COLORS[color] ?? color;
    return (
        <Tag
            {...{ [hrefProp]: href }}
            className={`font-medium ${VARIANTS[variant]} ${className}`}
            style={{
                "--c": color,
                "--c-soft": `color-mix(in oklab, ${color} 22%, transparent)`,
                "--c-glow": `color-mix(in oklab, ${color} 35%, transparent)`,
                ...style,
            }}
            {...props}>
            {icon && <span className="text-lg">{icon}</span>}
            {children}
            {variant === "arrow" && <span aria-hidden className="-translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>}
        </Tag>
    );
}
