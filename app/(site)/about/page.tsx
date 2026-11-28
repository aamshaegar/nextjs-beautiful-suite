import type { Metadata } from "next";
import Link from "next/link";
import { components } from "@/lib/registry";
import { GITHUB_URL } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "Why Beautiful Suite exists and the websites it comes from." };

const SITES = [
  { name: "REAL-EI", url: "https://www.real-ei.it/welcome", color: "#2563eb" },
  { name: "Materialità Scolastica", url: "https://www.materialitascolastica.it/", color: "#b45309" },
  { name: "Cata-LOH", url: "https://www.cataloh.it/", color: "#9f1239" },
  { name: "IMP-ACTIVE", url: "https://imp-active.it/", color: "#047857" },
];

export default function About() {
  return (
    <div className="space-y-14">
      <header className="space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight">About</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Beautiful Suite is the container of the components I use in most of the websites I have created.
          Instead of copying the same fade effect, navbar or PDF viewer from one project to the next, every piece
          lives here once, made generic, colorable and ready to download.
        </p>
        <Link href="https://aamshaegar.github.io"
          className="group inline-flex items-center gap-3 rounded-2xl border bg-card/60 py-2 pr-5 pl-2 transition hover:border-primary/50 hover:shadow-lg">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">MC</span>
          <span>
            <span className="block text-sm font-semibold">About the author</span>
            <span className="block text-xs text-muted-foreground">Michele Colombino · Full Stack AI Developer</span>
          </span>
          <span className="ml-2 text-primary transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          [String(components.length), "components"],
          ["1 file", "per component, no shared helpers"],
          ["Any color", "named colors or any CSS color"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-2xl border bg-card/60 p-5">
            <p className="text-3xl font-semibold text-primary">{value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="text-2xl font-semibold">Where they come from</h2>
          <p className="mt-1 text-muted-foreground">The components were first built for these websites, and then collected here.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {SITES.map((site) => (
            <a key={site.name} href={site.url} target="_blank" rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl border bg-card/60 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: site.color }} />
              <span aria-hidden className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition-opacity group-hover:opacity-30" style={{ background: site.color }} />
              <p className="text-xl font-semibold">{site.name}</p>
              <p className="mt-1 truncate text-sm text-muted-foreground">{site.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</p>
              <p className="mt-5 text-sm font-medium" style={{ color: site.color }}>
                Visit the website <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card/40 p-6">
        <h2 className="text-xl font-semibold">Use them in your project</h2>
        <p className="text-muted-foreground">
          Browse the <Link href="/components" className="text-primary hover:underline">components</Link>, read the{" "}
          <Link href="/docs" className="text-primary hover:underline">docs</Link>, or get the source on{" "}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="text-primary hover:underline">GitHub</a>.
        </p>
      </section>
    </div>
  );
}
