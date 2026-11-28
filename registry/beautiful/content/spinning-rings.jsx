// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Decorative background: dashed rings that turn slowly in opposite directions.
// Put it inside a "relative" box (a hero section); it never catches clicks.
//
//   <section className="relative overflow-hidden">
//       <SpinningRings color="white" />
//       <h1>Hero title</h1>
//   </section>
//
//   <SpinningRings rings={3} size={700} speed={120} color="indigo" />

export default function SpinningRings({ rings = 2, size = 600, speed = 180, color = "white", opacity = 0.12 }) {
    color = COLORS[color] ?? color;
    return (
        <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            {Array.from({ length: rings }, (_, i) => {
                const s = size * (1 - i * 0.3);
                return (
                    <div key={i} className="absolute animate-spin rounded-full border-dashed motion-reduce:animate-none"
                        style={{
                            width: s,
                            height: s,
                            borderWidth: Math.max(4, 12 - i * 4),
                            borderColor: `color-mix(in oklab, ${color} ${Math.round((opacity + i * 0.05) * 100)}%, transparent)`,
                            animationDuration: `${speed - i * 30}s`,
                            animationDirection: i % 2 ? "reverse" : "normal",
                        }} />
                );
            })}
        </div>
    );
}
