import Link from "next/link";

const GROUPS = [
  {
    label: "Start",
    pages: [
      { href: "/docs", label: "Getting started" },
      { href: "/docs/download", label: "Download script" },
      { href: "/docs/components", label: "Components overview" },
    ],
  },
  {
    label: "Frameworks",
    pages: [
      { href: "/docs/nextjs", label: "Next.js" },
      { href: "/docs/vite", label: "Vite" },
    ],
  },
  {
    label: "Guides",
    pages: [
      { href: "/docs/colors", label: "Colors & theming" },
      { href: "/docs/page-transitions", label: "Page transitions" },
      { href: "/docs/maps", label: "Maps" },
    ],
  },
  {
    label: "More",
    pages: [
      { href: "/docs/troubleshooting", label: "Troubleshooting" },
      { href: "/docs/contributing", label: "Contributing" },
    ],
  },
];

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  return (
    <div className="grid gap-10 md:grid-cols-[13rem_1fr]">
      <aside className="md:sticky md:top-20 md:self-start">
        <nav className="flex flex-wrap gap-x-6 gap-y-4 md:flex-col">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">{group.label}</p>
              <div className="flex flex-col">
                {group.pages.map((p) => (
                  <Link key={p.href} href={p.href} className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground">
                    {p.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>
      <article className="docs min-w-0 space-y-6">{children}</article>
    </div>
  );
}
