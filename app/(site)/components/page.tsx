import type { Metadata } from "next";
import { components } from "@/lib/registry";
import Catalog from "@/components/site/catalog";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Components</h1>
        <p className="text-muted-foreground">Every component takes a <code>color</code> — any CSS color.</p>
      </header>
      <Catalog components={components.map(({ name, title, description, categories }) => ({ name, title, description, categories }))} />
    </div>
  );
}
