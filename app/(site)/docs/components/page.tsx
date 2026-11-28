import type { Metadata } from "next";
import Link from "next/link";
import { components, getSource, getDependencies } from "@/lib/registry";

export const metadata: Metadata = { title: "Components overview" };

const GROUPS: Record<string, string> = {
  fade: "Fade effects", navigation: "Navigation", maps: "Maps", books: "Books", collections: "Collections",
  content: "Content", controls: "Controls", overlay: "Overlays", feedback: "Feedback", pages: "Pages", base: "Base",
};

// Generated from the component files: what each one needs and whether it runs on the server
export default async function ComponentsOverview() {
  const rows = await Promise.all(components.map(async (c) => {
    const [file] = await getSource(c);
    return {
      ...c,
      group: c.categories?.[0] ?? "base",
      client: file.code.trimStart().startsWith('"use client"'),
      extra: getDependencies(file.code).filter((d) => !d.builtIn && d.name !== "react").map((d) => d.name),
      file: file.path.split("/").pop(),
    };
  }));

  return (
    <>
      <h1>Components overview</h1>
      <p>
        All {rows.length} components at a glance. Every one is a single <code>.jsx</code> file with a <code>color</code> prop.
        <strong> Client</strong> components use state or browser APIs (they start with <code>&quot;use client&quot;</code>);
        the others also render in Next.js Server Components.
      </p>

      {Object.entries(GROUPS).map(([id, title]) => {
        const items = rows.filter((r) => r.group === id);
        if (!items.length) return null;
        return (
          <section key={id} className="space-y-3">
            <h2>{title}</h2>
            <div className="overflow-x-auto rounded-xl border">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 text-left text-xs tracking-wide text-muted-foreground uppercase">
                  <tr><th className="px-4 py-2 font-medium">Component</th><th className="px-4 py-2 font-medium">File</th><th className="px-4 py-2 font-medium">Runs</th><th className="px-4 py-2 font-medium">Extra package</th></tr>
                </thead>
                <tbody className="divide-y">
                  {items.map((r) => (
                    <tr key={r.name}>
                      <td className="px-4 py-2.5"><Link href={`/components/${r.name}`} className="font-medium text-primary hover:underline">{r.title}</Link></td>
                      <td className="px-4 py-2.5"><code>{r.file}</code></td>
                      <td className="px-4 py-2.5 text-muted-foreground">{r.client ? "client" : "server + client"}</td>
                      <td className="px-4 py-2.5">{r.extra.length ? r.extra.map((e) => <code key={e}>{e}</code>) : <span className="text-muted-foreground">—</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </>
  );
}
