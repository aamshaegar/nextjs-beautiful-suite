import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { components, getComponent, getSource, getUsage, getDependencies, installCommands } from "@/lib/registry";
import { Demo } from "@/components/site/demos";
import { CodeBlock } from "@/components/site/code-block";
import { Tabs } from "@/components/site/tabs";
import { DownloadButton } from "@/components/site/download-button";
import { PhoneFrame } from "@/components/site/phone-frame";
import { GITHUB_URL, GITHUB_BRANCH, BASE_PATH } from "@/lib/site";

export function generateStaticParams() {
  return components.map((c) => ({ name: c.name }));
}

export async function generateMetadata(props: PageProps<"/components/[name]">): Promise<Metadata> {
  const { name } = await props.params;
  const item = getComponent(name);
  return item ? { title: item.title, description: item.description } : {};
}

export default async function ComponentPage(props: PageProps<"/components/[name]">) {
  const { name } = await props.params;
  const item = getComponent(name);
  if (!item) notFound();
  const files = await getSource(item);
  const usage = getUsage(files[0].code);
  const deps = getDependencies(files.map((f) => f.code).join("\n"));
  const toInstall = deps.filter((d) => !d.builtIn).map((d) => d.name);
  const fileName = item.files[0].path.split("/").pop()!;
  const commands = installCommands(item, toInstall);

  return (
    <article className="space-y-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">{item.title}</h1>
        <p className="text-muted-foreground">{item.description}</p>
      </header>

      <div className="flex min-h-48 items-center justify-center rounded-xl border bg-card/40 bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] bg-[size:16px_16px] p-10">
        <Demo name={item.name} />
      </div>

      <section className="space-y-3">
        <div>
          <h2 className="text-xl font-semibold">Smartphone view</h2>
          <p className="text-sm text-muted-foreground">The same demo in a phone-sized window, so mobile layouts and breakpoints show exactly as on a real device.</p>
        </div>
        <div className="rounded-xl border bg-card/40 p-4">
          <PhoneFrame src={`${BASE_PATH}/preview/${item.name}${process.env.STATIC_EXPORT === "1" ? "/" : ""}`} title={item.title} />
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Installation</h2>
          <div className="flex items-center gap-2">
            <a href={`${GITHUB_URL}/blob/${GITHUB_BRANCH}/${item.files[0].path}`} target="_blank" rel="noreferrer"
              className="rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:bg-muted">View on GitHub</a>
            <DownloadButton code={files[0].code} fileName={fileName} />
          </div>
        </div>
        <Tabs tabs={commands.map((c) => ({
          label: c.label,
          panel: <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={c.code} />,
        }))} />
        <p className="text-sm text-muted-foreground">
          One self-contained file: it works in Next.js and Vite. See the <Link href="/docs" className="text-primary underline-offset-4 hover:underline">docs</Link> for setup.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Dependencies</h2>
        <div className="overflow-hidden rounded-xl border bg-card/40">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th className="px-4 py-2.5 font-medium">Package</th>
                <th className="px-4 py-2.5 font-medium">Used for</th>
                <th className="px-4 py-2.5 text-right font-medium">Install</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {deps.map((d) => (
                <tr key={d.name}>
                  <td className="px-4 py-2.5"><code className="text-sky-700 dark:text-sky-300">{d.name}</code></td>
                  <td className="px-4 py-2.5 text-muted-foreground">{d.why}</td>
                  <td className="px-4 py-2.5 text-right">
                    {d.builtIn
                      ? <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-700 dark:text-emerald-300">already in a Next.js app</span>
                      : <span className="rounded-md bg-amber-500/15 px-2 py-0.5 text-xs text-amber-700 dark:text-amber-300">required</span>}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="px-4 py-2.5"><code className="text-sky-700 dark:text-sky-300">tailwindcss</code> <span className="text-xs text-muted-foreground">v4</span></td>
                <td className="px-4 py-2.5 text-muted-foreground">Styling (uses v4 syntax such as <code>bg-(--color)</code>)</td>
                <td className="px-4 py-2.5 text-right"><span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-700 dark:text-emerald-300">in create-next-app</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        {toInstall.length > 0 ? (
          <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`npm install ${toInstall.join(" ")}`} />
        ) : (
          <p className="text-sm text-muted-foreground">No extra packages: it runs in any Next.js app with React 19 and Tailwind CSS v4.</p>
        )}
      </section>

      {usage && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Usage</h2>
          <CodeBlock title="example.jsx" lineNumbers={false} code={usage} />
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Source</h2>
        {files.map((f) => (
          <CodeBlock key={f.path} title={f.path} lang={f.path.split(".").pop()} code={f.code} />
        ))}
      </section>
    </article>
  );
}
