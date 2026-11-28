"use client";

import { useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// Team cards. Clicking a card opens a window with the member's description
// (the browser's own <dialog>: Esc and a click outside close it).
//
//   <TeamGrid color="amber" members={[
//       { name: "Ada Lovelace", role: "Engineer", image: "/ada.jpg", description: "…",
//         links: [{ label: "Website", url: "https://…" }] },
//   ]} />

const initials = (name) => name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();

function Avatar({ member, size, color }) {
    return (
        <span className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 font-bold text-white shadow-lg"
            style={{ width: size, height: size, borderColor: color, background: color, fontSize: size * 0.32 }}>
            {member.image
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={member.image} alt="" className="h-full w-full object-cover" />
                : initials(member.name)}
        </span>
    );
}

export default function TeamGrid({ members, color = "blue", more = "Read more" }) {
    color = COLORS[color] ?? color;
    const dialog = useRef(null);
    const [member, setMember] = useState(null);

    const open = (m) => {
        setMember(m);
        dialog.current.showModal();
    };
    const close = () => dialog.current.close();

    return (
        <>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((m) => (
                    <li key={m.name}>
                        <button type="button" onClick={() => open(m)} aria-haspopup="dialog"
                            className="group flex h-full w-full flex-col items-center rounded-2xl border border-black/10 bg-white p-6 text-center text-neutral-800 transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                            <span className="transition-transform duration-500 group-hover:scale-105"><Avatar member={m} size={96} color={color} /></span>
                            <span className="mt-4 text-lg font-bold">{m.name}</span>
                            <span className="mt-1 text-sm text-neutral-500">{m.role}</span>
                            <span className="mt-4 text-xs font-semibold tracking-wider uppercase" style={{ color }}>{more}</span>
                        </button>
                    </li>
                ))}
            </ul>

            <dialog ref={dialog} onClose={() => setMember(null)} onClick={(e) => e.target === e.currentTarget && close()}
                className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-neutral-800 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm">
                {member && (
                    <div className="relative p-8 text-center">
                        <button type="button" onClick={close} aria-label="Close" className="absolute top-3 right-3 rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100">✕</button>
                        <div className="flex justify-center"><Avatar member={member} size={88} color={color} /></div>
                        <h3 className="mt-4 text-2xl font-bold">{member.name}</h3>
                        <p className="mt-1 text-sm" style={{ color }}>{member.role}</p>
                        <p className="mt-4 text-left leading-relaxed text-neutral-600">{member.description}</p>
                        {member.links?.length > 0 && (
                            <div className="mt-5 flex flex-wrap justify-center gap-4">
                                {member.links.map((link) => (
                                    <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="text-sm font-medium hover:underline" style={{ color }}>↗ {link.label}</a>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </dialog>
        </>
    );
}
