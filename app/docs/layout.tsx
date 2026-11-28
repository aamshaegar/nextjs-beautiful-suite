import Link from "next/link";

const PAGES = [
  { href: "/docs", label: "Getting started" },
  { href: "/docs/nextjs", label: "Next.js" },
  { href: "/docs/vite", label: "Vite" },
  { href: "/docs/page-transitions", label: "Page transitions" },
];

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="grid gap-10 md:grid-cols-[12rem_1fr]">
      <aside className="md:sticky md:top-20 md:self-start">
        <p className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Docs</p>
        <nav className="flex gap-1 md:flex-col">
          {PAGES.map((p) => (
            <Link key={p.href} href={p.href} className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground">
              {p.label}
            </Link>
          ))}
        </nav>
      </aside>
      <article className="docs min-w-0 space-y-6">{children}</article>
    </div>
  );
}
