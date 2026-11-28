import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/site/code-block";
import { addCommand } from "@/lib/site";

export const metadata: Metadata = { title: "Maps" };

export default function DocsMaps() {
  return (
    <>
      <h1>Maps</h1>
      <p>
        <Link href="/components/pin-map">Pin Map</Link> and <Link href="/components/styled-map">Styled Map</Link> show
        OpenStreetMap with <a href="https://maplibre.org" target="_blank" rel="noreferrer">MapLibre GL</a> and free vector tiles
        from <a href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a>: no API key, no account.
      </p>

      <h2>1 · Install</h2>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={addCommand("pin-map", "styled-map")} />
      <p>The script installs <code>maplibre-gl</code>. Without it: <code>npm install maplibre-gl</code>.</p>

      <h2>2 · Copy the worker (once)</h2>
      <p>
        MapLibre draws the map in a background worker. Bundlers (Next.js, Vite builds) break the path it uses to find that file,
        so the components load it from <code>/maplibre/maplibre-gl-worker.mjs</code>:
      </p>
      <CodeBlock title="terminal" lang="bash" lineNumbers={false} code={`mkdir -p public/maplibre
cp node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs public/maplibre/`} />
      <p>To keep it in step with the installed version, copy it automatically before dev and build:</p>
      <CodeBlock title="package.json" lang="json" lineNumbers={false} code={`"scripts": {
    "copy-map-worker": "node -e \\"require('fs').mkdirSync('public/maplibre',{recursive:true});require('fs').copyFileSync('node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs','public/maplibre/maplibre-gl-worker.mjs')\\"",
    "predev": "npm run copy-map-worker",
    "prebuild": "npm run copy-map-worker"
}`} />
      <p>Site served under a sub-path (GitHub Pages)? Pass it: <code>workerUrl=&quot;/my-repo/maplibre/maplibre-gl-worker.mjs&quot;</code>.</p>

      <h2>3 · Use them</h2>
      <CodeBlock title="app/page.jsx" code={`import PinMap from "@/components/ui/pin-map";

const places = [
    { id: 1, lng: 12.4922, lat: 41.8902, title: "Colosseum", text: "Rome", url: "https://…" },
    { id: 2, lng: 14.4848, lat: 40.7484, title: "Pompeii", color: "amber" },   // its own color
];

export default function Page() {
    return <PinMap className="h-[28rem]" pins={places} color="rose" center={[12.5, 42]} zoom={5} />;
}`} />
      <p>The map needs a height: give it one with <code>className</code> (e.g. <code>h-96</code>, <code>h-[70vh]</code>).</p>

      <h2>Custom styles</h2>
      <p>Styled Map builds the whole look from one color: <code>light</code>, <code>dark</code>, <code>mono</code> or <code>ancient</code> (parchment atlas).
        Use the same look under your pins with <code>makeMapStyle</code>:</p>
      <CodeBlock title="example.jsx" lineNumbers={false} code={`import PinMap from "@/components/ui/pin-map";
import { makeMapStyle } from "@/components/ui/styled-map";

<PinMap pins={places} mapStyle={makeMapStyle("ancient", "#7c2d12")} />`} />
      <p><code>mapStyle</code> also takes any MapLibre style URL, e.g. <code>https://tiles.openfreemap.org/styles/positron</code>.</p>

      <h2>Tiles and attribution</h2>
      <ul>
        <li>OpenFreeMap is free with no limits for normal sites. For very high traffic you can self-host the tiles and change <code>TILES</code> at the top of <code>styled-map.jsx</code>.</li>
        <li>Keep the attribution (the small ⓘ in the corner): OpenStreetMap data requires it.</li>
      </ul>
    </>
  );
}
