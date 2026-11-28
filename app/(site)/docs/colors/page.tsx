import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/site/code-block";

export const metadata: Metadata = { title: "Colors & theming" };

const NAMED: Record<string, string> = {
  blue: "#3b82f6", sky: "#0ea5e9", cyan: "#06b6d4", teal: "#14b8a6", emerald: "#10b981", lime: "#84cc16",
  amber: "#f59e0b", orange: "#f97316", red: "#ef4444", rose: "#f43f5e", pink: "#ec4899",
  violet: "#8b5cf6", indigo: "#6366f1", slate: "#64748b", stone: "#78716c",
};

export default function DocsColors() {
  return (
    <>
      <h1>Colors &amp; theming</h1>
      <p>Every component takes a <code>color</code> prop. It accepts one of the named colors below, or any CSS color.</p>

      <h2>Named colors</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
        {Object.entries(NAMED).map(([name, hex]) => (
          <div key={name} className="overflow-hidden rounded-xl border">
            <div className="h-12" style={{ background: hex }} />
            <div className="px-3 py-2 text-xs"><p className="font-semibold text-foreground">{name}</p><p className="text-muted-foreground">{hex}</p></div>
          </div>
        ))}
      </div>

      <h2>Any CSS color</h2>
      <CodeBlock title="example.jsx" lineNumbers={false} code={`<Button color="rose">Named</Button>
<Button color="#ff0066">Hex</Button>
<Button color="rgb(16 185 129)">rgb()</Button>
<Button color="oklch(0.7 0.2 30)">oklch()</Button>
<Button color="var(--brand)">CSS variable</Button>`} />
      <p>
        Shades are made with <code>color-mix()</code>, so hover backgrounds, soft tints and glows always match the color you pass.
        Exception: the <Link href="/docs/maps">maps</Link> draw on a canvas, so they need a real color (name, hex, rgb…), not <code>var()</code>.
      </p>

      <h2>Your brand colors</h2>
      <p>Each file starts with its own <code>COLORS</code> list (no shared file, so a component never depends on another). Add your names there:</p>
      <CodeBlock title="components/ui/button.jsx" lineNumbers={false} code={`const COLORS = {
    blue: "#3b82f6", …,
    brand: "#0f766e",        // ← yours
    "brand-dark": "#134e4a",
};

<Button color="brand">Save</Button>`} />
      <p>Or keep one source of truth with a CSS variable, and pass <code>color=&quot;var(--brand)&quot;</code> everywhere:</p>
      <CodeBlock title="app/globals.css" lang="css" lineNumbers={false} code={`:root { --brand: #0f766e; }
.dark { --brand: #2dd4bf; }   /* lighter in dark mode */`} />

      <h2>Light and dark mode</h2>
      <p>
        Most components draw their own surfaces (white cards, colored bars), so they look the same in both modes. For a site-wide
        switch use <Link href="/components/theme-toggle">Theme Toggle</Link>: it saves the choice and sets <code>class=&quot;dark&quot;</code> on{" "}
        <code>&lt;html&gt;</code>. Tell Tailwind v4 to use that class:
      </p>
      <CodeBlock title="app/globals.css" lang="css" lineNumbers={false} code={`@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));`} />
      <p>To avoid a flash of the wrong theme on load, apply the saved choice before the page is painted, in <code>&lt;head&gt;</code>:</p>
      <CodeBlock title="app/layout.jsx" lineNumbers={false} code={`const themeScript = \`try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}\`;

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
            <body>{children}</body>
        </html>
    );
}`} />
    </>
  );
}
