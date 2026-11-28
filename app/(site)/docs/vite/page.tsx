import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/site/code-block";
import { addCommand } from "@/lib/site";

export const metadata: Metadata = { title: "Vite" };

export default function DocsVite() {
  return (
    <>
      <h1>Vite</h1>
      <p>
        The components are plain React: they run in Vite unchanged. The <code>&quot;use client&quot;</code> line at
        the top is ignored by Vite, you can keep it or delete it.
      </p>

      <h2>1 · Create the app</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`npm create vite@latest my-app -- --template react\ncd my-app\nnpm install`} />

      <h2>2 · Add Tailwind CSS v4</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`npm install tailwindcss @tailwindcss/vite`} />
      <CodeBlock title="vite.config.js" code={`import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [react(), tailwindcss()],
});`} />
      <p>Replace the content of <code>src/index.css</code> with:</p>
      <CodeBlock title="src/index.css" lang="css" lineNumbers={false} code={`@import "tailwindcss";`} />

      <h2>3 · Add a component</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false}
        code={addCommand("card-fan")} />

      <h2>4 · Use it</h2>
      <CodeBlock title="src/App.jsx" code={`import CardFan from "./components/ui/card-fan";

const books = [
    { title: "First book", subtitle: "Author" },
    { title: "Second book", subtitle: "Author" },
    { title: "Third book", subtitle: "Author" },
];

export default function App() {
    return <CardFan items={books} layout="fan" shape="book" color="indigo" />;
}`} />

      <h2>Notes</h2>
      <ul>
        <li><strong>Links:</strong> components that render links use <code>&lt;a&gt;</code>. With React Router pass <code>linkAs={"{Link}"}</code> and <code>linkProp=&quot;to&quot;</code>.</li>
        <li><strong>PDF Reader:</strong> run <code>npm install react-pdf</code>. The PDF worker is loaded with <code>new URL(…, import.meta.url)</code>, which Vite supports out of the box.</li>
        <li><strong>Maps:</strong> run <code>npm install maplibre-gl</code> and copy its worker to <code>public/maplibre/</code>, see <Link href="/docs/maps">Maps</Link>.</li>
        <li><strong>shadcn CLI:</strong> also works in Vite. Add the <code>@</code> path alias first (see the <a href="https://ui.shadcn.com/docs/installation/vite" target="_blank" rel="noreferrer">shadcn Vite guide</a>), then use the command from any component page.</li>
      </ul>
    </>
  );
}
