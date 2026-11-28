"use client";

import { useEffect, useState } from "react";

// Page transition: wraps a whole page so it fades in (and rises slightly) every time it opens.
// Only opacity + translate are animated (GPU). Once visible nothing is left on the wrapper,
// so it never affects the layout of the page inside it.
//
// Next.js — app/template.jsx (a template mounts again on every navigation, the layout stays still):
//   export default function Template({ children }) {
//       return <FadeComponent>{children}</FadeComponent>;
//   }
//
// Vite + React Router — key on the path, so each page mounts again:
//   <FadeComponent key={location.pathname}><Outlet /></FadeComponent>
//
//   <FadeComponent duration={500} rise={0} />     // fade only, no movement

export default function FadeComponent({ children, duration = 600, rise = 12, delay = 0, className = "" }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // two frames: the hidden state is painted first, so the transition always runs
        let second = 0;
        const first = requestAnimationFrame(() => {
            second = requestAnimationFrame(() => setIsVisible(true));
        });
        return () => {
            cancelAnimationFrame(first);
            cancelAnimationFrame(second);
        };
    }, []);

    return (
        <div
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                translate: isVisible ? "none" : `0 ${rise}px`,
                transition: `opacity ${duration}ms ease-out ${delay}ms, translate ${duration}ms ease-out ${delay}ms`,
            }}>
            {children}
        </div>
    );
}
