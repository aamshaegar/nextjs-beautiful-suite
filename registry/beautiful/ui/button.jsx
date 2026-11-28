// Button with five styles, three sizes and any color.

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};
//
//   <Button>Save</Button>
//   <Button variant="gradient" color="violet" size="lg">Get started</Button>
//   <Button variant="outline" color="#f43f5e">Delete</Button>
//
// variant: "solid" | "gradient" | "soft" | "outline" | "ghost"
// size:    "sm" | "md" | "lg"

const VARIANTS = {
    solid: "bg-(--btn) text-white shadow-sm hover:brightness-110",
    gradient: "bg-linear-to-r from-(--btn) to-[color-mix(in_oklab,var(--btn)_55%,white)] text-white shadow-lg shadow-[color-mix(in_oklab,var(--btn)_35%,transparent)] hover:brightness-110",
    soft: "bg-[color-mix(in_oklab,var(--btn)_15%,transparent)] text-(--btn) hover:bg-[color-mix(in_oklab,var(--btn)_25%,transparent)]",
    outline: "border border-(--btn) text-(--btn) hover:bg-[color-mix(in_oklab,var(--btn)_12%,transparent)]",
    ghost: "text-(--btn) hover:bg-[color-mix(in_oklab,var(--btn)_12%,transparent)]",
};

const SIZES = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-6 text-base",
};

export function Button({ variant = "solid", size = "md", color = "blue", className = "", style = {}, ...props }) {
    color = COLORS[color] ?? color;
    return (
        <button
            className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--btn) active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
            style={{ "--btn": color, ...style }}
            {...props}
        />
    );
}

export default Button;
