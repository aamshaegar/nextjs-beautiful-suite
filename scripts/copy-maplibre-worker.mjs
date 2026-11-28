// Copies MapLibre's web worker to public/maplibre/ (the map components load it from there:
// bundlers break the path MapLibre uses to find it). Runs before dev and build.
import { copyFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const dist = join(dirname(require.resolve("maplibre-gl/package.json")), "dist");
const target = join(process.cwd(), "public", "maplibre");
mkdirSync(target, { recursive: true });
copyFileSync(join(dist, "maplibre-gl-worker.mjs"), join(target, "maplibre-gl-worker.mjs"));
console.log("maplibre worker -> public/maplibre/maplibre-gl-worker.mjs");
