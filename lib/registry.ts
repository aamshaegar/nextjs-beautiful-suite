import { readFile } from "node:fs/promises";
import path from "node:path";
import registry from "@/registry.json";
import { rawUrl, SITE_URL, addCommand } from "@/lib/site";

export type RegistryItem = (typeof registry.items)[number];

/** Public UI components (excludes internal libs like `utils`). */
export const components = registry.items.filter((i) => i.type === "registry:ui");

export function getComponent(name: string) {
  return components.find((c) => c.name === name);
}

/** Reads component source at build time; cached so pages prerender statically. */
export async function getSource(item: RegistryItem) {
  return Promise.all(
    item.files.map(async (f) => ({
      path: f.path,
      code: await readFile(path.join(/*turbopackIgnore: true*/ process.cwd(), f.path), "utf8"),
    }))
  );
}

/** The ways to get one component: curl from GitHub, shadcn from GitHub, shadcn from the docs site. */
export function installCommands(item: RegistryItem, deps: string[]) {
  const file = item.files[0].path;
  const fileName = file.split("/").pop();
  const curl = [
    `mkdir -p components/ui`,
    `curl -o components/ui/${fileName} ${rawUrl(file)}`,
    ...(deps.length ? [`npm install ${deps.join(" ")}`] : []),
  ].join("\n");
  return [
    { id: "add", label: "Download script", code: addCommand(item.name) },
    { id: "curl", label: "curl (file only)", code: curl },
    { id: "github", label: "shadcn · GitHub", code: `npx shadcn@latest add ${rawUrl(`public/r/${item.name}.json`)}` },
    ...(SITE_URL ? [{ id: "site", label: "shadcn · site", code: `npx shadcn@latest add ${SITE_URL}/r/${item.name}.json` }] : []),
  ];
}

/** Usage snippet: the indented example lines ("//   <Fade …>") from the component's header comment. */
export function getUsage(code: string) {
  return code
    .split("\n")
    .filter((l) => /^\/\/ {3}\S/.test(l))
    .map((l) => l.slice(5))
    .join("\n");
}

/** What each npm package is for, shown on the component page. */
const PACKAGES: Record<string, { why: string; builtIn?: boolean }> = {
  react: { why: "Components, hooks and state", builtIn: true },
  "react-dom": { why: "Portals: overlays rendered on top of the page", builtIn: true },
  "react-pdf": { why: "Draws the PDF pages (installs pdfjs-dist with it)" },
  "pdfjs-dist": { why: "PDF engine used by react-pdf (installed with it)", builtIn: true },
  "maplibre-gl": { why: "Draws the map (copy its worker to public/maplibre/, see the component header)" },
};

/** npm packages a component imports, read from its source (import / import() / new URL("pkg/…")). */
export function getDependencies(code: string) {
  const specs = [...code.matchAll(/(?:from\s+|import\s+|import\(\s*|new URL\(\s*)["']([^"'.][^"']*)["']/g)].map((m) => m[1]);
  const names = specs
    .filter((s) => !s.startsWith("@/"))
    .map((s) => (s.startsWith("@") ? s.split("/").slice(0, 2).join("/") : s.split("/")[0]));
  return [...new Set(["react", ...names])].map((name) => ({ name, why: PACKAGES[name]?.why ?? "", builtIn: !!PACKAGES[name]?.builtIn }));
}
