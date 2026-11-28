"use client";

import { Children, useEffect, useState } from "react";

// Vertical list whose rows fade and slide in one after another.
//
//   <ListView>
//       {items.map((item) => <Card key={item.id} layout="list" {...item} />)}
//   </ListView>

export default function ListView({ children, stagger = 60, className = "" }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        const id = requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
        return () => cancelAnimationFrame(id);
    }, []);

    return (
        <div className={`flex flex-col gap-4 ${className}`}>
            {Children.map(children, (child, i) => (
                <div style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "none" : "translateX(-12px)",
                    transition: `opacity 400ms ease-out ${i * stagger}ms, transform 400ms ease-out ${i * stagger}ms`,
                }}>
                    {child}
                </div>
            ))}
        </div>
    );
}
