// Loading indicator.

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};
//
//   <Spinner />
//   <Spinner color="rose" size={48} />
//   <Spinner variant="glow" color="sky" />    // gradient ring with a pulsing core
//   <PageSpinner />                            // fixed, always at the centre of the screen

export default function Spinner({ variant = "ring", color = "blue", size = 32, label = "Loading", className = "" }) {
    color = COLORS[color] ?? color;

    if (variant === "glow") {
        const ring = Math.max(4, size / 10);
        return (
            <span role="status" aria-label={label} className={`relative inline-block ${className}`}
                style={{ width: size, height: size, filter: `drop-shadow(0 8px 18px color-mix(in oklab, ${color} 40%, transparent))` }}>
                {/* gradient ring with a transparent tail */}
                <span className="absolute inset-0 animate-spin rounded-full"
                    style={{
                        animationDuration: "0.9s",
                        background: `conic-gradient(from 0deg, transparent, color-mix(in oklab, ${color} 50%, white) 120deg, ${color} 300deg)`,
                        mask: `radial-gradient(farthest-side, transparent calc(100% - ${ring + 1}px), #000 calc(100% - ${ring}px))`,
                    }} />
                {/* soft pulsing core */}
                <span className="absolute inset-[32%] animate-pulse rounded-full"
                    style={{
                        background: `radial-gradient(circle at 35% 35%, color-mix(in oklab, ${color} 45%, white), ${color})`,
                        boxShadow: `0 0 14px color-mix(in oklab, ${color} 60%, transparent)`,
                    }} />
            </span>
        );
    }

    return (
        <span role="status" aria-label={label} className={`inline-block animate-spin rounded-full ${className}`}
            style={{
                width: size,
                height: size,
                border: `${Math.max(2, size / 10)}px solid color-mix(in oklab, ${color} 20%, transparent)`,
                borderTopColor: color,
            }} />
    );
}

export function PageSpinner({ variant = "glow", size = 72, ...props }) {
    return (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
            <Spinner variant={variant} size={size} {...props} />
        </div>
    );
}
