import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { GITHUB_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Contributing" };

export default function DocsContributing() {
  return (
    <>
      <h1>Contributing</h1>
      <p>How the suite is organised, and how to add a component.</p>

      <h2>Run it locally</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`git clone ${GITHUB_URL}.git
cd nextjs-beautiful-suite
npm install
npm run dev        # http://localhost:3000`} />

      <h2>Project structure</h2>
      <CodeBlock title="tree" lang="text" lineNumbers={false} code={`registry/beautiful/<group>/<name>.jsx   the components (what users download)
registry.json                           list of components: title, description, group, packages
public/r/                               generated JSON read by add.mjs and the shadcn CLI
public/add.mjs                          the download script
components/site/demos.jsx               live demo of each component
components/site/thumbs.jsx              looping preview in the catalog
app/(site)/                             the docs site pages
app/preview/[name]                      bare demo pages for the smartphone view`} />

      <h2>Rules for a component</h2>
      <ul>
        <li><strong>One file</strong>, no imports from the rest of the project. Only React (plus an npm package when unavoidable).</li>
        <li>A <code>color</code> prop, with the <code>COLORS</code> list at the top of the file.</li>
        <li>Plain JSX, Tailwind v4 classes, inline styles for computed values.</li>
        <li><code>&quot;use client&quot;</code> only when it uses state, effects or browser APIs.</li>
        <li>A header comment: what it does, then indented usage lines (<code>{"//   <Card … />"}</code>). They become the page&apos;s <em>Usage</em> box.</li>
        <li>Links: a <code>linkAs</code> prop (default <code>&quot;a&quot;</code>) so it works with any router.</li>
      </ul>

      <h2>Add a component</h2>
      <ol className="list-decimal space-y-1 pl-5">
        <li>Create <code>registry/beautiful/&lt;group&gt;/&lt;name&gt;.jsx</code>.</li>
        <li>Add it to <code>registry.json</code> with <code>categories: [&quot;&lt;group&gt;&quot;]</code> and any npm <code>dependencies</code>.</li>
        <li>Add a demo to <code>components/site/demos.jsx</code> and a preview to <code>components/site/thumbs.jsx</code>.</li>
        <li>Run <code>npm run registry:build</code>, then commit — including <code>public/r/</code>.</li>
      </ol>
      <p>The component page, its smartphone view, the install commands and the dependency list are generated automatically.</p>

      <h2>Deploy</h2>
      <p>
        Every push to <code>main</code> runs <code>.github/workflows/pages.yml</code>: a static export published on GitHub Pages.
        To fork it, set <code>NEXT_PUBLIC_GITHUB_REPO</code> and enable Pages (Settings → Pages → Source: GitHub Actions).
      </p>
    </>
  );
}
