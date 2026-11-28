"use client";

import { useEffect, useRef, useState } from "react";

// Named colors: use one of these, or any CSS color ("#ff0066", "rgb(0 0 0)", "var(--brand)")
const COLORS = {
    blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
    amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
    violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

// "How it works": numbered steps that fade in one after the other when scrolled into view.
//
//   <Steps title="How it works" color="indigo" steps={[
//       { title: "Describe your project", text: "Set your goals.", image: "/step1.png" },
//       { title: "Pick the questions", text: "Choose what to ask." },
//       { title: "Collect answers", text: "Export the results." },
//   ]} />

export default function Steps({ steps, title, color = "blue", className = "" }) {
    color = COLORS[color] ?? color;
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0.2 });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={ref} className={`rounded-2xl border border-black/10 bg-white px-6 py-12 text-neutral-800 shadow-lg sm:px-10 ${className}`}>
            {title && <h2 className="mb-12 text-center text-2xl font-bold md:text-3xl" style={{ color }}>{title}</h2>}
            <ol className="grid gap-10 md:grid-cols-3">
                {steps.map((step, i) => (
                    <li key={step.title} className="relative text-center"
                        style={{
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? "none" : "translateY(24px)",
                            transition: `opacity 700ms ease-out ${i * 150}ms, transform 700ms ease-out ${i * 150}ms`,
                        }}>
                        {/* line to the next step */}
                        {i < steps.length - 1 && (
                            <span aria-hidden className="absolute top-6 left-[calc(50%+2rem)] hidden h-0.5 w-[calc(100%-4rem+2.5rem)] md:block"
                                style={{ background: `linear-gradient(90deg, ${color}, color-mix(in oklab, ${color} 20%, transparent))` }} />
                        )}
                        {step.image
                            // eslint-disable-next-line @next/next/no-img-element
                            ? <img src={step.image} alt="" className="mx-auto mb-6 w-full max-w-xs rounded-lg border border-black/10 object-cover shadow-md" />
                            : <span className="relative mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white shadow-lg" style={{ background: color }}>{i + 1}</span>}
                        <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                        <p className="mx-4 leading-relaxed text-neutral-500">{step.text}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
