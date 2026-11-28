// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Grid of video / link cards (thumbnail + title + call to action), opened in a new tab.
//
//   <VideoCards color="rose" videos={[
//       { id: "dQw4w9WgXcQ", title: "A YouTube video" },              // thumbnail from the YouTube id
//       { href: "https://…", image: "/cover.jpg", title: "An article", cta: "Read" },
//   ]} />

export default function VideoCards({ videos, color = "blue", cta = "Watch on YouTube", className = "" }) {
    color = COLORS[color] ?? color;
    const single = videos.length === 1;

    return (
        <ul className={`grid gap-5 ${single ? "" : "sm:grid-cols-2"} ${className}`}>
            {videos.map((v) => {
                const isVideo = !!v.id;
                const href = isVideo ? `https://www.youtube.com/watch?v=${v.id}` : v.href;
                const image = isVideo ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : v.image;
                return (
                    <li key={href}>
                        <a href={href} target="_blank" rel="noopener noreferrer"
                            className={`group flex h-full flex-col overflow-hidden rounded-xl border border-black/10 bg-white text-neutral-800 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${single ? "sm:flex-row" : ""}`}>
                            <div className={`relative aspect-video overflow-hidden bg-neutral-200 ${single ? "shrink-0 sm:w-80" : ""}`}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                {(isVideo || v.play) && (
                                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/10">
                                        <span className="flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-transform duration-300 group-hover:scale-110" style={{ background: color }}>
                                            <svg viewBox="0 0 24 24" fill="white" className="ml-1 h-7 w-7"><path d="M8 5v14l11-7z" /></svg>
                                        </span>
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-1 flex-col gap-2 p-4">
                                <h3 className="font-semibold leading-snug">{v.title}</h3>
                                {v.description && <p className="text-sm text-neutral-500">{v.description}</p>}
                                <span className="mt-auto text-sm font-medium" style={{ color }}>↗ {v.cta ?? cta}</span>
                            </div>
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
