import Link from "next/link";
import { Button } from "@/registry/beautiful/ui/button";
import Orbit from "@/registry/beautiful/content/orbit";
import { components } from "@/lib/registry";

// One petal per category of the catalog, each in its own color
const CATEGORIES = [
  { id: "fade", label: "Fade", icon: "◐", color: "#3b82f6" },
  { id: "navigation", label: "Navigation", icon: "☰", color: "#8b5cf6" },
  { id: "content", label: "Content", icon: "❖", color: "#ec4899" },
  { id: "collections", label: "Collections", icon: "▦", color: "#f97316" },
  { id: "overlay", label: "Overlays", icon: "▣", color: "#f59e0b" },
  { id: "maps", label: "Maps", icon: "⌖", color: "#10b981" },
  { id: "books", label: "Books", icon: "❏", color: "#14b8a6" },
  { id: "feedback", label: "Feedback", icon: "✦", color: "#06b6d4" },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center gap-14 py-12">
      <section className="flex flex-col items-center gap-6 text-center">
        <h1 className="max-w-2xl text-5xl font-semibold tracking-tight">
          Beautiful components,{" "}
          <span className="bg-linear-to-r from-blue-600 via-sky-500 to-cyan-500 dark:from-blue-400 dark:via-sky-300 dark:to-cyan-200 bg-clip-text text-transparent">
            yours to own.
          </span>
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Copy the source or install with one command. No package lock-in — the code lands in your project.
        </p>
        <Link href="/components">
          <Button variant="gradient" size="lg">Browse components</Button>
        </Link>
      </section>

      <Orbit
        size={680}
        color="var(--color-primary)"
        shape="petal"
        variant="gradient"
        rings={3}
        ringStyle="dashed"
        speed={120}
        items={CATEGORIES.map((c) => ({ label: c.label, icon: c.icon, color: c.color, href: `/components#${c.id}` }))}
        center={{ title: `${components.length}`, subtitle: "components", href: "/components" }}
      />
    </div>
  );
}
