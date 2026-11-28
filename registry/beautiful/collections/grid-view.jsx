"use client";

import { Children, useEffect, useState } from "react";

// Responsive grid whose items fade and rise in one after another.
//
//   <GridView columns={3}>
//       {items.map((item) => <Card key={item.id} {...item} />)}
//   </GridView>

const COLUMNS = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" };

export default function GridView({ children, columns = 3, stagger = 60, className = "" }) {
    const [isVisible, setIsVisible] = useState(false);
    useEffect(() => {
        const id = requestAnimationFrame(() => requestAnimationFrame(() => setIsVisible(true)));
        return () => cancelAnimationFrame(id);
    }, []);

    return (
        <div className={`grid grid-cols-1 gap-4 ${COLUMNS[columns]} ${className}`}>
            {Children.map(children, (child, i) => (
                <div style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "none" : "translateY(12px)",
                    transition: `opacity 400ms ease-out ${i * stagger}ms, transform 400ms ease-out ${i * stagger}ms`,
                }}>
                    {child}
                </div>
            ))}
        </div>
    );
}
