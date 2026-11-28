// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Count bubble for icons and links: a bell that rings now and then, or a plain dot/number.
// Shows "99+" above 99 and nothing when the count is 0.
//
//   <NotificationBadge count={5} />                          // pill with a ringing bell
//   <NotificationBadge count={12} variant="bubble">🔔</NotificationBadge>   // bubble on the corner of an icon
//   <NotificationBadge count={3} variant="dot" color="emerald" />

export default function NotificationBadge({ count = 0, variant = "bell", color = "red", max = 99, title, children }) {
    color = COLORS[color] ?? color;
    const shown = count > max ? `${max}+` : count;
    const label = title ?? `${count} new`;

    if (variant === "bubble") {
        return (
            <span className="relative inline-flex">
                {children}
                {count > 0 && (
                    <span aria-label={label} className="absolute -top-1.5 -right-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white px-1 text-[10px] font-bold leading-none text-white shadow-sm" style={{ background: color }}>
                        {shown}
                    </span>
                )}
            </span>
        );
    }

    if (!count) return null;

    if (variant === "dot") {
        return (
            <span aria-label={label} className="relative inline-flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full opacity-60" style={{ background: color }} />
                <span className="relative h-2.5 w-2.5 rounded-full" style={{ background: color }} />
            </span>
        );
    }

    return (
        <span title={label} aria-label={label} className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold leading-none text-white shadow-sm" style={{ background: color }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3 w-3 origin-top animate-[bell-ring_2.4s_ease-in-out_infinite] motion-reduce:animate-none">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            {shown}
            <style>{`@keyframes bell-ring { 0%, 60%, 100% { rotate: 0deg } 65% { rotate: 14deg } 72% { rotate: -12deg } 79% { rotate: 8deg } 86% { rotate: -4deg } }`}</style>
        </span>
    );
}
