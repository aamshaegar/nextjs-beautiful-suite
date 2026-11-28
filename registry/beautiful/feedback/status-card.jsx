// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Centred card for login / logout / "please wait" screens, with optional loading dots.
//
//   <StatusCard title="Signing you in…" text="One moment please." loading />
//   <StatusCard title="Logged out" color="emerald"><a href="/">Back home</a></StatusCard>

export default function StatusCard({ title, text, loading = false, color = "blue", children, className = "" }) {
    color = COLORS[color] ?? color;
    return (
        <div className={`flex min-h-[50dvh] items-center justify-center px-4 ${className}`}>
            <div className="w-full max-w-sm rounded-2xl border-t-4 bg-white p-8 text-center text-neutral-800 shadow-2xl" style={{ borderColor: color }}>
                <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
                {text && <p className="mt-2 text-sm text-neutral-500">{text}</p>}
                {loading && (
                    <div className="mt-6 flex justify-center gap-1.5" aria-hidden>
                        {[0, 150, 300].map((delay) => (
                            <span key={delay} className="h-2.5 w-2.5 animate-bounce rounded-full" style={{ background: color, animationDelay: `${delay}ms` }} />
                        ))}
                    </div>
                )}
                {children && <div className="mt-6">{children}</div>}
            </div>
        </div>
    );
}
