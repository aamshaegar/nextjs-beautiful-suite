import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { addCommand, PUBLIC_URL } from "@/lib/site";

export const metadata: Metadata = { title: "Download script" };

export default function DocsDownload() {
  return (
    <>
      <h1>Download script</h1>
      <p>
        <code>add.mjs</code> is a small Node script published with the site. It downloads components into your project and
        installs the npm packages they need — no shadcn, no config file, nothing to install first. Needs <strong>Node 18+</strong>.
      </p>

      <h2>Usage</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`# one or more components
${addCommand("card", "grid-view", "fade-in")}

# list every component with its description
${addCommand("list")}`} />
      <p>Windows PowerShell:</p>
      <CodeBlock title="powershell" lang="powershell" lineNumbers={false} code={`irm ${PUBLIC_URL}/add.mjs | node - card`} />

      <h2>What it does</h2>
      <ol className="list-decimal space-y-1 pl-5">
        <li>Reads <code>{PUBLIC_URL}/r/&lt;name&gt;.json</code> (the file contents and the packages).</li>
        <li>Saves each file in <code>src/components/ui/</code> if your project has a <code>src</code> folder, otherwise in <code>components/ui/</code>.</li>
        <li>Skips files that already exist, unless you pass <code>--force</code>.</li>
        <li>Installs the needed packages with your package manager (npm, pnpm, yarn or bun, detected from the lock file).</li>
        <li>For the maps, prints the one-time command to copy MapLibre&apos;s worker.</li>
      </ol>

      <h2>Options</h2>
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-sm">
          <tbody className="divide-y">
            {[
              ["--dir <folder>", "Where to save the files, e.g. --dir src/ui"],
              ["--force", "Overwrite files that already exist"],
              ["--no-install", "Do not install packages, only print the command"],
              ["--registry <url>", "Download from another copy of the suite (also: BS_REGISTRY env variable)"],
            ].map(([flag, text]) => (
              <tr key={flag}><td className="px-4 py-2.5 whitespace-nowrap"><code>{flag}</code></td><td className="px-4 py-2.5 text-muted-foreground">{text}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={addCommand("navbar", "sidebar", "--dir", "src/ui", "--no-install")} />

      <h2>Read it first</h2>
      <p>Piping a script into Node runs it. To see what it does before running it, download it and open it — it is about 100 lines:</p>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`curl -fsSL ${PUBLIC_URL}/add.mjs -o add.mjs
node add.mjs card`} />

      <h2>Other ways</h2>
      <ul>
        <li>The <strong>Download</strong> button on every component page saves the file directly.</li>
        <li><code>curl</code> one file from GitHub, or the shadcn CLI: see the Installation tabs on each component page.</li>
      </ul>
    </>
  );
}
