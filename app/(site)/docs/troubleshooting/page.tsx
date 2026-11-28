import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/site/code-block";

export const metadata: Metadata = { title: "Troubleshooting" };

const ISSUES: { q: string; a: React.ReactNode }[] = [
  {
    q: "Colors are missing, or hover / tint styles do nothing",
    a: <>The components use <strong>Tailwind CSS v4</strong> syntax (<code>bg-(--color)</code>, <code>bg-linear-to-r</code>). Tailwind v3 ignores it: upgrade with <code>npx @tailwindcss/upgrade</code>.</>,
  },
  {
    q: "Tailwind classes of a downloaded component are not applied",
    a: <>Tailwind v4 scans your project automatically, but skips folders listed in <code>.gitignore</code>. If you saved the components in an ignored folder, add it with <code>@source &quot;../path/to/components&quot;;</code> in your CSS.</>,
  },
  {
    q: "The map is blank or grey",
    a: <>The MapLibre worker is missing: check that <code>/maplibre/maplibre-gl-worker.mjs</code> opens in the browser (see <Link href="/docs/maps">Maps</Link>). Also give the map a height via <code>className</code>.</>,
  },
  {
    q: "PDF Reader stays on “Loading page 1…”",
    a: <>Make sure <code>react-pdf</code> is installed and the file URL opens in the browser. A PDF on another domain must allow it (CORS).</>,
  },
  {
    q: "“useState only works in Client Components”",
    a: <>Keep the <code>&quot;use client&quot;</code> line at the top of the downloaded file (Next.js needs it; Vite ignores it).</>,
  },
  {
    q: "Links do a full page reload",
    a: <>Components that render links use plain <code>&lt;a&gt;</code>. Pass your router&apos;s link: <code>linkAs={"{Link}"}</code> (Next.js), or <code>linkAs={"{Link}"} linkProp=&quot;to&quot;</code> (React Router).</>,
  },
  {
    q: "Pages appear twice, or old pages show up, in next dev",
    a: <>The dev cache got out of sync after moving files (or after running <code>next build</code> while <code>next dev</code> was running). Stop the server and clear it:</>,
  },
];

export default function DocsTroubleshooting() {
  return (
    <>
      <h1>Troubleshooting</h1>
      <div className="space-y-4">
        {ISSUES.map((issue, i) => (
          <section key={issue.q} className="rounded-xl border bg-card/40 p-5">
            <h3 className="!mt-0">{issue.q}</h3>
            <p className="mt-2">{issue.a}</p>
            {i === ISSUES.length - 1 && <div className="mt-3"><CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`rm -rf .next\nnpm run dev`} /></div>}
          </section>
        ))}
      </div>
      <p>Still stuck? Open an issue on <a href="https://github.com/aamshaegar/nextjs-beautiful-suite/issues" target="_blank" rel="noreferrer">GitHub</a>.</p>
    </>
  );
}
