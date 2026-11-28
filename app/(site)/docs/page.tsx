import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/site/code-block";
import { GITHUB_URL, rawUrl, addCommand, PUBLIC_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Getting started" };

export default function DocsHome() {
  return (
    <>
      <h1>Getting started</h1>
      <p>
        Beautiful Suite is a set of copy-paste React components. Each component is <strong>one self-contained
        <code>.jsx</code> file</strong>: no shared helpers, no theme provider, no animation library. You download
        only the components you need and they become your code.
      </p>

      <h2>Requirements</h2>
      <ul>
        <li><strong>React 19</strong></li>
        <li><strong>Tailwind CSS v4</strong> (the color classes use v4 syntax such as <code>bg-(--color)</code>)</li>
        <li>
          Extra packages only for three components: <Link href="/components/pdf-reader">PDF Reader</Link> (<code>react-pdf</code>)
          and the <Link href="/docs/maps">maps</Link> (<code>maplibre-gl</code>). The download script installs them for you.
        </li>
      </ul>
      <p>
        Works with <Link href="/docs/nextjs">Next.js</Link> (App Router) and <Link href="/docs/vite">Vite</Link>.
      </p>

      <h2>Download components</h2>
      <p>Every component page has a <strong>Download</strong> button and ready-to-copy commands.</p>

      <h3>1 · Download script (recommended)</h3>
      <p>
        One command, no setup and no shadcn: it saves the components in <code>components/ui</code> (or{" "}
        <code>src/components/ui</code>) and installs the npm packages they need with your package manager. Needs Node 18+.
      </p>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`${addCommand("card", "pin-map")}

# see every component
${addCommand("list")}

# options: --dir src/ui   --force (overwrite)   --no-install
${addCommand("navbar", "--dir", "src/ui")}`} />
      <p>Windows PowerShell:</p>
      <CodeBlock title="powershell" lang="powershell" lineNumbers={false} code={`irm ${PUBLIC_URL}/add.mjs | node - card`} />

      <h3>2 · curl (one file)</h3>
      <p>Saves the file straight from GitHub into your project:</p>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false}
        code={`mkdir -p components/ui\ncurl -o components/ui/card.jsx ${rawUrl("registry/beautiful/collections/card.jsx")}`} />

      <h3>3 · shadcn CLI from GitHub</h3>
      <p>Downloads the file <em>and</em> installs the npm packages it needs. The project needs a <code>components.json</code> (run <code>npx shadcn@latest init</code> once).</p>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false}
        code={`npx shadcn@latest add ${rawUrl("public/r/card.json")}`} />

      <h3>4 · Clone everything</h3>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false}
        code={`git clone ${GITHUB_URL}.git\ncd nextjs-beautiful-suite\nnpm install\nnpm run dev`} />

      <h2>Colors</h2>
      <p>Every component takes a <code>color</code> prop: one of the named colors, or any CSS color.</p>
      <CodeBlock title="example.jsx" lineNumbers={false} code={`<Button color="violet">Named color</Button>
<Button color="#ff0066">Hex</Button>
<Button color="var(--brand)">CSS variable</Button>

// names: blue sky cyan teal emerald lime amber orange red rose pink violet indigo slate stone`} />
      <p>The list lives at the top of each file (<code>const COLORS = …</code>): edit it to add your brand colors. More in <Link href="/docs/colors">Colors &amp; theming</Link>.</p>

      <h2>Next steps</h2>
      <ul>
        <li><Link href="/docs/components">Components overview</Link>: every component, its packages and where it runs.</li>
        <li>Set up <Link href="/docs/nextjs">Next.js</Link> or <Link href="/docs/vite">Vite</Link>.</li>
        <li>Something not working? See <Link href="/docs/troubleshooting">Troubleshooting</Link>.</li>
      </ul>
    </>
  );
}
