#!/usr/bin/env node
// Beautiful Suite downloader — adds components to your project, no shadcn needed.
//
//   curl -fsSL https://aamshaegar.github.io/nextjs-beautiful-suite/add.mjs | node - card pin-map
//   curl -fsSL https://aamshaegar.github.io/nextjs-beautiful-suite/add.mjs | node - list
//   (Windows PowerShell)  irm https://aamshaegar.github.io/nextjs-beautiful-suite/add.mjs | node - card
//
// Options:
//   --dir <folder>   where to save the files (default: src/components/ui if src/ exists, else components/ui)
//   --force          overwrite files that already exist
//   --no-install     do not install the npm packages the components need
//   --registry <url> another copy of the suite (default: BS_REGISTRY env, or the site below)
//
// Needs Node 18+ (built-in fetch). Reads <registry>/r/<name>.json: the file contents and the packages.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { basename, join } from "node:path";

const DEFAULT = "https://aamshaegar.github.io/nextjs-beautiful-suite";
const c = { bold: (s) => `\x1b[1m${s}\x1b[0m`, dim: (s) => `\x1b[2m${s}\x1b[0m`, green: (s) => `\x1b[32m${s}\x1b[0m`, yellow: (s) => `\x1b[33m${s}\x1b[0m`, red: (s) => `\x1b[31m${s}\x1b[0m`, blue: (s) => `\x1b[34m${s}\x1b[0m` };

// ---------- arguments ----------
const args = process.argv.slice(2);
const opt = (name) => {
    const i = args.indexOf(name);
    if (i === -1) return undefined;
    const value = args[i + 1];
    args.splice(i, 2);
    return value;
};
const flag = (name) => {
    const i = args.indexOf(name);
    if (i === -1) return false;
    args.splice(i, 1);
    return true;
};
const registry = (opt("--registry") ?? process.env.BS_REGISTRY ?? DEFAULT).replace(/\/$/, "");
const dir = opt("--dir") ?? (existsSync("src") ? join("src", "components", "ui") : join("components", "ui"));
const force = flag("--force");
const install = !flag("--no-install");
const names = args.filter((a) => !a.startsWith("-"));

const get = async (path) => {
    const res = await fetch(`${registry}${path}`);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} — ${registry}${path}`);
    return res.json();
};

// ---------- list ----------
if (!names.length || names[0] === "list") {
    const index = await get("/r/registry.json");
    console.log(`\n${c.bold("Beautiful Suite")} ${c.dim(`— ${index.items.length} components`)}\n`);
    for (const item of index.items) {
        console.log(`  ${c.blue(item.name.padEnd(20))} ${c.dim(item.description ?? "")}`);
    }
    console.log(`\n  ${c.dim("Add one:")} curl -fsSL ${registry}/add.mjs | node - ${c.bold("<name>")}\n`);
    process.exit(0);
}

// ---------- download ----------
mkdirSync(dir, { recursive: true });
const packages = new Set();
let failed = 0;

for (const name of names) {
    try {
        const item = await get(`/r/${name}.json`);
        for (const file of item.files) {
            const target = join(dir, basename(file.path));
            if (existsSync(target) && !force) {
                console.log(`${c.yellow("•")} ${target} ${c.dim("already exists (use --force to overwrite)")}`);
                continue;
            }
            writeFileSync(target, file.content);
            console.log(`${c.green("✓")} ${c.bold(item.title ?? name)} → ${target}`);
        }
        for (const dep of item.dependencies ?? []) packages.add(dep);
    } catch (error) {
        failed++;
        console.log(`${c.red("✗")} ${name}: ${error.message}`);
        console.log(c.dim(`  run with "list" to see the names`));
    }
}

// ---------- npm packages ----------
if (packages.size) {
    const deps = [...packages];
    const pm = existsSync("pnpm-lock.yaml") ? "pnpm" : existsSync("yarn.lock") ? "yarn" : existsSync("bun.lockb") || existsSync("bun.lock") ? "bun" : "npm";
    const cmd = [pm, pm === "npm" ? "install" : "add", ...deps];
    if (install) {
        console.log(`\n${c.dim("Installing")} ${deps.join(" ")} ${c.dim(`with ${pm}…`)}`);
        const run = spawnSync(cmd[0], cmd.slice(1), { stdio: "inherit", shell: process.platform === "win32" });
        if (run.status !== 0) { failed++; console.log(c.red(`Install failed: run "${cmd.join(" ")}" yourself.`)); }
    } else {
        console.log(`\n${c.yellow("Needs:")} ${cmd.join(" ")}`);
    }
    if (packages.has("maplibre-gl")) {
        console.log(c.yellow(`\nMaps: copy MapLibre's worker to public/ once:`));
        console.log(`  mkdir -p public/maplibre && cp node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs public/maplibre/`);
    }
}

console.log(failed ? "" : `\n${c.green("Done.")} ${c.dim("Requires React 19 + Tailwind CSS v4.")}\n`);
process.exit(failed ? 1 : 0);
